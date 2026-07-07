const { GoogleGenAI } = require("@google/genai")
const { z } = require("zod")
const { zodToJsonSchema } = require("zod-to-json-schema")
const puppeteer = require("puppeteer")
const prompts = require("../prompts")

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
})

// Gemini API rejects the $schema field added by zodToJsonSchema by default
function toGeminiSchema(zodSchema) {
    const schema = zodToJsonSchema(zodSchema, { $refStrategy: 'none' })
    delete schema.$schema
    return schema
}

// Retry wrapper for transient network errors (ENOTFOUND, fetch failed, 429)
async function withRetry(fn, retries = 3, delayMs = 1000) {
    for (let attempt = 1; attempt <= retries; attempt++) {
        try {
            return await fn()
        } catch (err) {
            const isLastAttempt = attempt === retries
            const isRetryable = err?.code === 'ENOTFOUND' ||
                err?.cause?.code === 'ENOTFOUND' ||
                err?.message?.includes('fetch failed') ||
                err?.status === 429 ||
                err?.status === 503
            if (isLastAttempt || !isRetryable) throw err
            console.warn(`[AI] Attempt ${attempt} failed (${err?.code || err?.status || 'network'}), retrying in ${delayMs}ms...`)
            await new Promise(r => setTimeout(r, delayMs))
            delayMs *= 2
        }
    }
}

const interviewReportSchema = z.object({
    matchScore: z.number().describe("A score between 0 and 100 indicating how well the candidate's profile matches the job describe"),
    questions: z.array(z.object({
        type: z.enum(["technical", "behavioral"]).describe("The type of the question"),
        difficulty: z.enum(["easy", "medium", "hard"]).describe("The difficulty of the question"),
        topic: z.string().describe("The core topic this question tests"),
        question: z.string().describe("The interview question to ask"),
        intention: z.string().describe("The intention of interviewer behind asking this question"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc.")
    })).describe("List of exactly 10 questions that can be asked in the interview"),
    matchedSkills: z.array(z.string()).describe("List of skills from the JD that the candidate possesses"),
    skillGaps: z.array(z.string()).describe("List of skill gaps in the candidate's profile"),
    strengths: z.array(z.string()).describe("List of candidate's strengths based on resume matching JD"),
    preparationPlan: z.array(z.object({
        day: z.number(),
        focus: z.string(),
        topics: z.array(z.object({
            name: z.string(),
            subtopics: z.array(z.string()),
            resources: z.array(z.object({
                title: z.string(),
                url: z.string().describe("A search query URL like https://www.youtube.com/results?search_query=topic or https://www.google.com/search?q=topic to avoid 404s"),
                type: z.enum(["youtube", "article", "docs"])
            }))
        }))
    })).describe("A day-wise preparation plan"),
    title: z.string().describe("The title of the job for which the interview report is generated"),
})

async function generateInterviewReport({ resume, selfDescription, jobDescription }) {
    const prompt = prompts.generateInterviewReportPrompt(resume, selfDescription, jobDescription);
    const response = await withRetry(() => ai.models.generateContent({
        model: "gemini-flash-lite-latest",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: toGeminiSchema(interviewReportSchema),
        }
    }))
    return JSON.parse(response.text)
}

async function evaluateAnswer(question, userAnswer, modelAnswer) {
    const schema = z.object({
        score: z.number(),
        feedback: z.string(),
        suggestion: z.string(),
        modelAnswer: z.string()
    })
    const prompt = prompts.evaluateAnswerPrompt(question, userAnswer, modelAnswer);
    const response = await withRetry(() => ai.models.generateContent({
        model: "gemini-flash-lite-latest",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: toGeminiSchema(schema),
        }
    }))
    return JSON.parse(response.text)
}

async function getHint(question, modelAnswer) {
    const schema = z.object({
        hint: z.string()
    })
    const prompt = prompts.getHintPrompt(question, modelAnswer);
    const response = await withRetry(() => ai.models.generateContent({
        model: "gemini-flash-lite-latest",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: toGeminiSchema(schema),
        }
    }))
    return JSON.parse(response.text)
}

async function generateImprovement(weakAnswersText) {
    const schema = z.object({
        improvement: z.string()
    })
    const prompt = prompts.generateSessionImprovementPrompt(weakAnswersText);
    const response = await withRetry(() => ai.models.generateContent({
        model: "gemini-flash-lite-latest",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: toGeminiSchema(schema),
        }
    }))
    return JSON.parse(response.text)
}

async function generatePdfFromHtml(htmlContent) {
    const browser = await puppeteer.launch()
    const page = await browser.newPage();
    await page.setContent(htmlContent, { waitUntil: "networkidle0" })
    const pdfBuffer = await page.pdf({
        format: "A4", margin: { top: "20mm", bottom: "20mm", left: "15mm", right: "15mm" }
    })
    await browser.close()
    return pdfBuffer
}

async function generateResumePdf({ resume, selfDescription, jobDescription }) {
    const resumePdfSchema = z.object({ html: z.string() })
    const prompt = prompts.generateResumePdfPrompt(resume, selfDescription, jobDescription);
    const response = await withRetry(() => ai.models.generateContent({
        model: "gemini-flash-lite-latest",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: toGeminiSchema(resumePdfSchema),
        }
    }))
    const jsonContent = JSON.parse(response.text)
    return await generatePdfFromHtml(jsonContent.html)
}

module.exports = { 
    generateInterviewReport, 
    generateResumePdf,
    evaluateAnswer,
    getHint,
    generateImprovement
}
const pdfParse = require("pdf-parse");

// (Keep these if you want later, not used now)
// const { generateInterviewReport, generateResumePdf } = require("../services/ai.service")
// const interviewReportModel = require("../models/interviewReport.model")


/**
 * @description Controller to generate interview report
 */
async function generateInterViewReportController(req, res) {
  try {
    let resumeText = "";

    // ✅ Handle resume safely (optional)
    if (req.file) {
      const data = await pdfParse(req.file.buffer);
      resumeText = data.text;
    }

    const { selfDescription, jobDescription } = req.body;

    console.log("REQUEST BODY:", req.body);

    // ✅ Validation
    if (!jobDescription) {
      return res.status(400).json({
        error: "Job Description is required"
      });
    }

    // ✅ TEMP AI RESPONSE (replace later with Gemini)
    const interviewReport = {
      technicalQuestions: [
        "Explain React lifecycle",
        "What is MongoDB?",
        "Difference between REST and GraphQL"
      ],
      behavioralQuestions: [
        "Tell me about yourself",
        "Describe a challenge you faced"
      ],
      skillGaps: [
        "Improve DSA",
        "Practice system design basics"
      ],
      preparationPlan: [
        "Revise core subjects",
        "Build 2-3 projects",
        "Practice mock interviews"
      ],
      resume: resumeText,
      selfDescription,
      jobDescription
    };

    return res.status(200).json({
      message: "Interview report generated successfully",
      interviewReport
    });

  } catch (error) {
    console.error("ERROR:", error);
    return res.status(500).json({
      error: "Internal Server Error"
    });
  }
}


/**
 * @description Get interview report by ID (disabled user check)
 */
async function getInterviewReportByIdController(req, res) {
  return res.status(200).json({
    message: "Dummy fetch success",
    interviewReport: {}
  });
}


/**
 * @description Get all interview reports (dummy)
 */
async function getAllInterviewReportsController(req, res) {
  return res.status(200).json({
    message: "Dummy list",
    interviewReports: []
  });
}


/**
 * @description Generate resume PDF (disabled for now)
 */
async function generateResumePdfController(req, res) {
  return res.status(200).json({
    message: "PDF generation disabled for now"
  });
}


module.exports = {
  generateInterViewReportController,
  getInterviewReportByIdController,
  getAllInterviewReportsController,
  generateResumePdfController
};
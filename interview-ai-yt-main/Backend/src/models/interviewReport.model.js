const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    type: { type: String, enum: ["technical", "behavioral"], required: true },
    difficulty: { type: String, enum: ["easy", "medium", "hard"], required: true },
    topic: { type: String, required: true },
    question: { type: String, required: true },
    intention: { type: String, required: true },
    answer: { type: String, required: true }
}, { _id: false })

const answerSchema = new mongoose.Schema({
    questionText: { type: String, required: true },
    userAnswer: { type: String, required: true },
    score: { type: Number, required: true },
    feedback: { type: String, required: true },
    suggestion: { type: String, required: true },
    modelAnswer: { type: String, required: true }
}, { _id: false })

const resourceSchema = new mongoose.Schema({
    title: { type: String, required: true },
    url: { type: String, required: true },
    type: { type: String, enum: ["youtube", "article", "docs"], required: true }
}, { _id: false })

const topicSchema = new mongoose.Schema({
    name: { type: String, required: true },
    subtopics: [{ type: String }],
    resources: [resourceSchema]
}, { _id: false })

const preparationPlanSchema = new mongoose.Schema({
    day: { type: Number, required: true },
    focus: { type: String, required: true },
    topics: [topicSchema]
}, { _id: false })

const interviewReportSchema = new mongoose.Schema({
    jobDescription: { type: String, required: true },
    resume: { type: String },
    selfDescription: { type: String },
    title: { type: String, required: true },
    matchScore: { type: Number, min: 0, max: 100 },
    matchedSkills: [{ type: String }],
    skillGaps: [{ type: String }],
    strengths: [{ type: String }],
    preparationPlan: [preparationPlanSchema],
    questions: [questionSchema],
    answers: [answerSchema],
    sessionScore: { type: Number },
    improvementArea: { type: String },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "users" }
}, {
    timestamps: true
})

const interviewReportModel = mongoose.model("InterviewReport", interviewReportSchema);
module.exports = interviewReportModel;
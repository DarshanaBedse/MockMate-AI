const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
  question: String,
  answer: String,
  score: Number,
  feedback: String,
});

const reportSchema = new mongoose.Schema({
  overall_score: Number,
  strengths: [String],
  weaknesses: [String],
  suggestions: [String],
});

const interviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    jobTitle: String,
    company: String,
    jobDescription: String,

    resumeFile: {
      filename: String,
      path: String,
      originalName: String,
    },

    parsedResume: Object,

    questions: [questionSchema],

    finalReport: reportSchema,

    status: {
      type: String,
      default: "created", // created | in-progress | completed
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Interview", interviewSchema);

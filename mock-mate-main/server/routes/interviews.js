const express = require('express');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');
const Interview = require('../models/Interview');

const {
  parseResume,
  startInterview,
  submitAnswer,
  endInterview
} = require("../services/aiService");

const router = express.Router();


// =======================================================
// CREATE INTERVIEW + PARSE RESUME
// =======================================================

router.post("/", protect, upload.single("resume"), async (req, res) => {
  try {
    const { jobTitle, company, jobDescription } = req.body;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Resume file is required"
      });
    }

    const interview = await Interview.create({
      user: req.user._id,
      jobTitle,
      company,
      jobDescription,
      resumeFile: {
        filename: req.file.filename,
        path: req.file.path,
        originalName: req.file.originalname
      }
    });

    // 🔥 CALL AI SERVICE FOR RESUME PARSING
    const parsed = await parseResume(req.file.path);

    interview.parsedResume = parsed.parsed_data;
    await interview.save();

    res.status(201).json({
      success: true,
      interview
    });

  } catch (error) {
    console.error("Create Interview Error:", error);
    res.status(500).json({ message: "Interview creation failed" });
  }
});


// START INTERVIEW
router.post("/:id/start", protect, async (req, res) => {
  try {
    const interview = await Interview.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!interview) {
      return res.status(404).json({
        success: false,
        message: "Interview not found"
      });
    }

    if (interview.status === "completed") {
      return res.json({
        message: "Interview already completed",
        completed: true,
        finalReport: interview.finalReport
      });
    }

    if (!interview.parsedResume) {
      return res.status(400).json({
        success: false,
        message: "Resume not parsed yet"
      });
    }

    interview.status = "in-progress";
    await interview.save();

    const aiResponse = await startInterview({
      interview_id: interview._id.toString(),
      resume: JSON.stringify(interview.parsedResume),
      job_description: interview.jobDescription
    });

    res.json(aiResponse);

  } catch (error) {
    console.error("Start Interview Error:", error);
    res.status(500).json({ message: "Failed to start interview" });
  }
});


// SUBMIT ANSWER
router.post("/:id/answer", protect, async (req, res) => {
  try {
    const { question, answer } = req.body;

    const interview = await Interview.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!interview) {
      return res.status(404).json({
        success: false,
        message: "Interview not found"
      });
    }

    const aiResponse = await submitAnswer({
      interview_id: req.params.id,
      question,
      answer
    });

    //STORE QUESTION + ANSWER + SCORE
    interview.questions.push({
      question,
      answer,
      score: aiResponse.evaluation.score,
      feedback: aiResponse.evaluation.feedback
    });

    await interview.save();

    res.json(aiResponse);

  } catch (error) {
    console.error("Submit Answer Error:", error);
    res.status(500).json({ message: "Failed to submit answer" });
  }
});


// END INTERVIEW
router.post("/:id/end", protect, async (req, res) => {
  try {
    const interview = await Interview.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!interview) {
      return res.status(404).json({
        success: false,
        message: "Interview not found"
      });
    }

    const aiResponse = await endInterview({
      interview_id: req.params.id
    });

    // 🔥 SAVE FINAL REPORT
    interview.finalReport = aiResponse.final_report;
    interview.status = "completed";

    await interview.save();

    res.json(aiResponse);

  } catch (error) {
    console.error("End Interview Error:", error);
    res.status(500).json({ message: "Failed to end interview" });
  }
});

// GET ALL INTERVIEWS (FOR DASHBOARD)
router.get('/', protect, async (req, res, next) => {
  try {
    const interviews = await Interview.find({ user: req.user._id })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      interviews
    });

  } catch (error) {
    console.error("Fetch Interviews Error:", error);
    next(error);
  }
});


// GET SINGLE INTERVIEW
router.get('/:id', protect, async (req, res, next) => {
  try {
    const interview = await Interview.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!interview) {
      return res.status(404).json({
        success: false,
        message: 'Interview not found'
      });
    }

    res.json({
      success: true,
      interview
    });
  } catch (error) {
    next(error);
  }
});


module.exports = router;

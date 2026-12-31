const axios = require('axios');
const path = require('path');
const fs = require('fs');
const Interview = require('../models/Interview');

const PYTHON_SERVICE_URL = process.env.PYTHON_SERVICE_URL || 'http://localhost:8000';

const sendResumeForParsing = async (interviewId, resumePath) => {
  try {
    // ✅ Convert relative path (uploads/resumes/xyz.pdf) to absolute path
    const absolutePath = path.resolve(resumePath);

    // ✅ Check if file exists before sending
    if (!fs.existsSync(absolutePath)) {
      throw new Error(`Resume file not found at: ${absolutePath}`);
    }

    console.log(`Sending resume to Python service: ${absolutePath}`);

    // ✅ Send absolute path to FastAPI
    const response = await axios.post(
      `${PYTHON_SERVICE_URL}/parse-resume-from-path`,
      {
        file_path: absolutePath,
        interview_id: interviewId,
      },
      {
        timeout: 30000,
      }
    );

    // ✅ Save parsed data if successful
    if (response.data.success) {
      await Interview.findByIdAndUpdate(interviewId, {
        parsedResume: response.data.data,
        templateFeedback: response.data.template_feedback,
        status: 'resume_parsed',
      });

      console.log(`Resume parsed successfully for interview ${interviewId}`);
      return response.data;
    } else {
      throw new Error(response.data.message);
    }
  } catch (error) {
    console.error('Python service error:', error.response?.data || error.message);

    await Interview.findByIdAndUpdate(interviewId, {
      status: 'parse_failed',
      'resumeFile.parsingError': error.message,
    });

    throw error;
  }
};

module.exports = {
  sendResumeForParsing,
};

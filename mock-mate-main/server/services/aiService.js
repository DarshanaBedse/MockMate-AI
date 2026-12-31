const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");

const AI_BASE_URL = "http://localhost:8000";

// ============================
// Resume Parsing
// ============================

exports.parseResume = async (filePath) => {
  try {
    const formData = new FormData();
    formData.append("file", fs.createReadStream(filePath));

    const response = await axios.post(
      `${AI_BASE_URL}/resume/parse`,
      formData,
      {
        headers: formData.getHeaders(),
      }
    );

    return response.data;
  } catch (error) {
    console.error("AI Resume Parse Error:", error.message);
    throw error;
  }
};

// ============================
// Start Interview
// ============================

exports.startInterview = async (data) => {
  try {
    const response = await axios.post(
      `${AI_BASE_URL}/interview/start`,
      data
    );

    return response.data;
  } catch (error) {
    console.error("AI Start Error:", error.message);
    throw error;
  }
};

// ============================
// Submit Answer
// ============================

exports.submitAnswer = async (data) => {
  try {
    const response = await axios.post(
      `${AI_BASE_URL}/interview/answer`,
      data
    );

    return response.data;
  } catch (error) {
    console.error("AI Answer Error:", error.message);
    throw error;
  }
};

// ============================
// End Interview
// ============================

exports.endInterview = async (data) => {
  try {
    const response = await axios.post(
      `${AI_BASE_URL}/interview/end`,
      data
    );

    return response.data;
  } catch (error) {
    console.error("AI End Error:", error.message);
    throw error;
  }
};

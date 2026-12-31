# 🎯 MockMate AI – Voice-Enabled GenAI Mock Interview Platform

An AI-powered mock interview platform that helps candidates prepare for technical interviews through personalized questions, voice-based interactions and AI-driven performance evaluation.

## 📌 Overview

MockMate AI is a voice-enabled Generative AI mock interview system designed to simulate real interview experiences.

The platform uses resume and job description information to generate relevant interview questions, conduct interactive interview sessions and evaluate candidate responses.

It provides personalized feedback to help candidates identify improvement areas and enhance their interview preparation.

## ✨ Key Features

- **Resume-Based Question Generation:** Generates personalized interview questions based on candidate resumes.
- **Job Description Analysis:** Uses job descriptions to create role-specific interview questions.
- **Voice-Based Interaction:** Supports speech-to-text and text-to-speech functionality.
- **AI-Powered Evaluation:** Analyzes candidate responses and generates performance feedback.
- **Follow-up Questions:** Generates contextual follow-up questions based on candidate answers.
- **Performance Analysis:** Provides feedback on answer quality, communication and interview performance.
- **Document Processing:** Extracts relevant information from uploaded resumes and job descriptions.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Programming Language | Python, JavaScript |
| Frontend | React.js |
| Backend | FastAPI |
| AI / GenAI | OpenAI API, Gemini API |
| NLP | Natural Language Processing |
| Speech-to-Text | OpenAI Whisper |
| Text-to-Speech | pyttsx3 |
| Database | MongoDB |
| API Integration | REST APIs |
| Version Control | Git, GitHub |

## 🏗️ System Architecture

```text
              Candidate
                  |
                  v
           React.js Frontend
                  |
                  v
           FastAPI Backend
                  |
          +-------+--------+
          |       |        |
          v       v        v
       Resume   Interview  Speech
      Processing Logic   Processing
          |       |        |
          +-------+--------+
                  |
                  v
             LLM APIs
          (OpenAI / Gemini)
                  |
                  v
          Answer Evaluation
                  |
                  v
          Feedback Generation
                  |
                  v
               MongoDB
```

## 🔄 Application Workflow

1. Candidate uploads a resume and provides a job description.
2. The system processes the documents and extracts relevant information.
3. AI generates personalized interview questions.
4. Candidate participates in a mock interview using voice-based interaction.
5. Speech-to-text converts spoken responses into text.
6. AI evaluates answers and generates relevant feedback.
7. Interview performance information is stored for review.

## 📂 Project Structure

```text
MockMate-AI/
│
├── ai_service/
│   └── AI and NLP processing components
│
├── frontend/
│   └── React.js application
│
├── server/
│   └── Backend application and API components
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/DarshanaBedse/MockMate-AI.git
```

### 2. Navigate to the project directory

```bash
cd MockMate-AI
```

### 3. Install dependencies

Install the frontend, backend and AI service dependencies using their respective dependency files.

**Frontend:**

```bash
cd frontend
npm install
```

**Backend and AI Service:**

Install dependencies using the respective `requirements.txt` or `package.json` files available in those folders.

### 4. Configure environment variables

Create the required `.env` files based on your application configuration.

Example:

```env
OPENAI_API_KEY=your_openai_api_key
GEMINI_API_KEY=your_gemini_api_key
MONGODB_URI=your_mongodb_connection_string
```

Use only the variables required by your implementation. Never upload actual API keys or credentials to GitHub.

### 5. Run the application

Start the frontend, backend and AI service separately using the commands defined in their respective configuration files.

Refer to each service's setup instructions for the exact commands.

## 🔐 Important Technical Concepts

- Large Language Model (LLM) integration.
- Natural Language Processing.
- Speech-to-Text and Text-to-Speech.
- Resume and document processing.
- Contextual question generation.
- AI-based response evaluation.
- REST API integration.
- Database management using MongoDB.

## 📸 Screenshots

Add actual screenshots of the application here:

- Home / Landing Page
- Resume Upload Interface
- Interview Session
- AI Feedback and Performance Report

## 🔮 Future Improvements

- Real-time interview analytics.
- More advanced communication evaluation.
- Additional interview categories and difficulty levels.
- Improved feedback personalization.
- Enhanced interview history and progress tracking.

## 👩‍💻 Author

**Darshana Bedse**

Artificial Intelligence and Machine Learning Graduate

- GitHub: [@DarshanaBedse](https://github.com/DarshanaBedse)
- LinkedIn: [Add your LinkedIn profile]

---

⭐ Built to make interview preparation smarter through Generative AI and voice-enabled technology.

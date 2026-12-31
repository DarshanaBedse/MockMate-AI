import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

interface Evaluation {
  score: number;
  feedback: string;
}

interface FinalReport {
  overall_score?: number;
  strengths?: string[];
  weaknesses?: string[];
  suggestions?: string[];
  skill_mastery?: Record<string, number>;
}

export default function InterviewSession() {
  const { id } = useParams();

  const [question, setQuestion] = useState("");
  const [questionNumber, setQuestionNumber] = useState(0);
  const [answer, setAnswer] = useState("");
  const [evaluation, setEvaluation] = useState<Evaluation | null>(null);
  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [finalReport, setFinalReport] = useState<FinalReport | null>(null);

  const token = localStorage.getItem("token");

  // ========================
  // START INTERVIEW
  // ========================

  useEffect(() => {
    const startInterview = async () => {
      setLoading(true);

      const res = await fetch(
        `http://localhost:5000/api/interviews/${id}/start`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      if (data.completed) {
        setFinalReport(data.final_report || data.finalReport);
        setLoading(false);
        return;
      }

      setQuestion(data.question);
      setQuestionNumber(data.question_number);
      setLoading(false);
    };

    startInterview();
  }, [id, token]);

  // ========================
  // SUBMIT ANSWER
  // ========================

  const handleSubmit = async () => {
    if (!answer.trim()) return;

    setLoading(true);

    const res = await fetch(
      `http://localhost:5000/api/interviews/${id}/answer`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          question,
          answer,
        }),
      }
    );

    const data = await res.json();

    setEvaluation(data.evaluation);
    setAnswer("");

    if (data.next_question) {
      setQuestion(data.next_question);
      setQuestionNumber(data.question_number);
    } else {
      setCompleted(true);
    }

    setLoading(false);
  };

  // ========================
  // END INTERVIEW
  // ========================

  const handleEndInterview = async () => {
    const res = await fetch(
      `http://localhost:5000/api/interviews/${id}/end`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await res.json();

    // SAFE KEY HANDLING
    setFinalReport(data.final_report || data.finalReport);
  };

  // ========================
  // LOADING
  // ========================

  if (loading) {
    return <div className="p-10 text-center">Loading...</div>;
  }

  // ========================
  // FINAL REPORT VIEW
  // ========================

  if (finalReport) {
    return (
      <div className="max-w-3xl mx-auto p-8">
        <h2 className="text-2xl font-bold mb-4">Final Report</h2>

        <p className="mb-4 text-lg">
          Overall Score: {finalReport.overall_score ?? 0}/10
        </p>

        {/* Strengths */}
        <div className="mb-4">
          <h3 className="font-semibold">Strengths</h3>
          <ul className="list-disc ml-6">
            {finalReport.strengths?.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>

        {/* Weaknesses */}
        <div className="mb-4">
          <h3 className="font-semibold">Weaknesses</h3>
          <ul className="list-disc ml-6">
            {finalReport.weaknesses?.map((w, i) => (
              <li key={i}>{w}</li>
            ))}
          </ul>
        </div>

        {/* Suggestions */}
        <div className="mb-4">
          <h3 className="font-semibold">Suggestions</h3>
          <ul className="list-disc ml-6">
            {finalReport.suggestions?.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>

        {/* Skill Mastery (if exists) */}
        {finalReport.skill_mastery && (
          <div className="mt-6">
            <h3 className="font-semibold mb-2">Skill Mastery</h3>
            <ul className="list-disc ml-6">
              {Object.entries(finalReport.skill_mastery).map(
                ([skill, value]) => (
                  <li key={skill}>
                    {skill}: {value}%
                  </li>
                )
              )}
            </ul>
          </div>
        )}
      </div>
    );
  }

  // ========================
  // INTERVIEW VIEW
  // ========================

  return (
    <div className="max-w-3xl mx-auto p-8">
      <h2 className="text-xl font-semibold mb-4">
        Question {questionNumber}
      </h2>

      <div className="bg-gray-100 p-4 rounded mb-4">
        {question}
      </div>

      <textarea
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        className="w-full border p-3 rounded mb-4"
        rows={5}
        placeholder="Type your answer here..."
      />

      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Submit Answer
      </button>

      {evaluation && (
        <div className="mt-6 p-4 bg-green-100 rounded">
          <p><strong>Score:</strong> {evaluation.score}/10</p>
          <p><strong>Feedback:</strong> {evaluation.feedback}</p>
        </div>
      )}

      {completed && (
        <button
          onClick={handleEndInterview}
          className="mt-6 bg-purple-600 text-white px-4 py-2 rounded"
        >
          View Final Report
        </button>
      )}
    </div>
  );
}

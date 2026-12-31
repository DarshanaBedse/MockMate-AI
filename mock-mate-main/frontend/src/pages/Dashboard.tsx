import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchInterviews } from "../services/dashboardService";

interface Interview {
  _id: string;
  jobTitle: string;
  company: string;
  status: string;
  createdAt: string;
  finalReport?: {
    overall_score?: number;
  };
}

export default function Dashboard() {
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const userName = localStorage.getItem("userName");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    const loadInterviews = async () => {
      try {
        const data = await fetchInterviews(token);
        setInterviews(data || []);
      } catch (error) {
        console.error("Dashboard fetch error:", error);
      }
    };

    loadInterviews();
  }, [token, navigate]);

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      
      {/* ========================= HEADER ========================= */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-semibold">
          Welcome, {userName || "Student"}
        </h1>
        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* ========================= CREATE INTERVIEW ========================= */}
      <div className="mb-8">
        <button
          onClick={() => navigate("/create-interview")}
          className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700"
        >
          + Create Interview
        </button>
      </div>

      {/* ========================= INTERVIEW LIST ========================= */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Your Interviews</h2>

        {interviews.length === 0 ? (
          <p className="text-gray-600">No interviews found.</p>
        ) : (
          <div className="grid gap-4">
            {interviews.map((interview) => (
              <div
                key={interview._id}
                className="bg-white p-5 rounded shadow flex justify-between items-center"
              >
                {/* Left Side Info */}
                <div>
                  <p className="font-semibold text-lg">
                    {interview.jobTitle}
                  </p>

                  <p className="text-sm text-gray-600">
                    {interview.company}
                  </p>

                  <p className="text-xs text-gray-400">
                    {new Date(interview.createdAt).toLocaleString()}
                  </p>

                  <p className="text-sm mt-2">
                    Status:{" "}
                    <span
                      className={`font-semibold ${
                        interview.status === "completed"
                          ? "text-green-600"
                          : interview.status === "in-progress"
                          ? "text-yellow-600"
                          : "text-blue-600"
                      }`}
                    >
                      {interview.status}
                    </span>
                  </p>

                  {/* Show score if completed */}
                  {interview.status === "completed" &&
                    interview.finalReport?.overall_score !== undefined && (
                      <p className="text-sm mt-1 text-gray-700">
                        Score:{" "}
                        <strong>
                          {interview.finalReport.overall_score}/10
                        </strong>
                      </p>
                    )}
                </div>

                {/* Right Side Button */}
                <div>
                  {interview.status !== "completed" ? (
                    <button
                      onClick={() =>
                        navigate(`/interview/${interview._id}`)
                      }
                      className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                    >
                      {interview.status === "created"
                        ? "Start Interview"
                        : "Continue"}
                    </button>
                  ) : (
                    <button
                      onClick={() =>
                        navigate(`/interview/${interview._id}`)
                      }
                      className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
                    >
                      View Report
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

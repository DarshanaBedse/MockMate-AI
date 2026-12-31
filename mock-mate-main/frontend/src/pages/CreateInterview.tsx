import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createInterview } from "../services/interviewService";

export default function CreateInterview() {
  const [jobTitle, setJobTitle] = useState("");
  const [company, setCompany] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [resume, setResume] = useState<File | null>(null);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleSubmit = async () => {
    if (!jobTitle || !company || !jobDescription || !resume) {
      alert("All fields are required");
      return;
    }

    if (!token) {
      navigate("/login");
      return;
    }

    const formData = new FormData();
    formData.append("jobTitle", jobTitle);
    formData.append("company", company);
    formData.append("jobDescription", jobDescription);
    formData.append("resume", resume);

    try {
      const data = await createInterview(formData, token);

      console.log("Create Interview Response:", data);

      if (!data.success) {
        alert(data.message || "Failed to create interview");
        return;
      }

      alert("Interview created successfully");
      navigate("/dashboard");
    } catch (error) {
      console.error("Create Interview Error:", error);
      alert("Server error while creating interview");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-lg">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Create Interview
        </h2>

        <input
          className="w-full p-2 mb-4 border rounded"
          placeholder="Job Title"
          value={jobTitle}
          onChange={(e) => setJobTitle(e.target.value)}
        />

        <input
          className="w-full p-2 mb-4 border rounded"
          placeholder="Company Name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <textarea
          className="w-full p-2 mb-4 border rounded"
          placeholder="Job Description"
          rows={4}
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
        />

        <input
          type="file"
          accept=".pdf"
          className="w-full p-2 mb-6 border rounded"
          onChange={(e) => {
            if (e.target.files) {
              setResume(e.target.files[0]);
            }
          }}
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Create Interview
        </button>

        <button
          onClick={() => navigate("/dashboard")}
          className="w-full mt-4 text-gray-600 underline"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

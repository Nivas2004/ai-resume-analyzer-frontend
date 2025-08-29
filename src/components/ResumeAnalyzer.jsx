import React, { useState } from "react";
import axios from "axios";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const ResumeAnalyzer = () => {
  const [resume, setResume] = useState(null);
  const [jd, setJd] = useState(null);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!resume || !jd) {
      alert("Please upload both Resume and Job Description!");
      return;
    }

    const formData = new FormData();
    formData.append("resume", resume);
    formData.append("jd", jd);

    try {
      const response = await axios.post("https://ai-resume-analyzer-backend-b75y.onrender.com/analyze/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResult(response.data);
    } catch (error) {
      console.error("Error analyzing:", error);
    }
  };

  const COLORS = ["#4ade80", "#f87171"];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white/70 backdrop-blur-lg p-10 rounded-2xl shadow-2xl w-full max-w-2xl border border-gray-200">
        <h1 className="text-4xl font-extrabold text-center mb-8 text-gray-800">
          📄 AI Resume Analyzer
        </h1>

        {/* Upload Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="file"
            accept=".pdf,.docx,.txt"
            onChange={(e) => setResume(e.target.files[0])}
            className="block w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-300 outline-none bg-white"
          />
          <input
            type="file"
            accept=".pdf,.docx,.txt"
            onChange={(e) => setJd(e.target.files[0])}
            className="block w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-300 outline-none bg-white"
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition shadow-md"
          >
            🚀 Analyze
          </button>
        </form>

        {/* Results */}
        {result && (
          <div className="mt-8 text-gray-800">
            <h2 className="text-2xl font-semibold mb-4">Analysis Result:</h2>
            <p><strong>Resume Skills:</strong> {result.resume_skills.join(", ")}</p>
            <p><strong>Job Skills:</strong> {result.job_skills.join(", ")}</p>
            <p><strong>Missing Skills:</strong> {result.missing_skills.join(", ")}</p>
            <p className="text-xl font-bold mt-3">Match Score: {result.match_score}%</p>

            {/* Pie Chart */}
            <div className="flex justify-center mt-6 bg-white p-4 rounded-xl shadow-lg">
              <PieChart width={320} height={320}>
                <Pie
                  data={[
                    { name: "Matched", value: result.match_score },
                    { name: "Missing", value: 100 - result.match_score },
                  ]}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={110}
                  fill="#8884d8"
                  dataKey="value"
                  label
                >
                  {[
                    { name: "Matched", value: result.match_score },
                    { name: "Missing", value: 100 - result.match_score },
                  ].map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeAnalyzer;

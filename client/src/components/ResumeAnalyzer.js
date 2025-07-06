import React, { useState } from 'react';
import axios from 'axios';
import careerCourses from '../data/careerCourses';
import JobSuggestions from '../components/JobSuggestions';


const ResumeAnalyzer = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return alert("Please upload a PDF resume");

    const formData = new FormData();
    formData.append('resume', file);

    try {
      setLoading(true);
      const res = await axios.post('http://localhost:5001/analyze-resume', formData);
      console.log("API Response:", res.data);
      setPreview(res.data.extracted);
      setRecommendations(res.data.recommendations);
    } catch (err) {
      console.error("❌ Error uploading resume:", err);
      alert("Failed to analyze resume");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-300 to-indigo-500 p-8 flex items-center justify-center">
      <div className="bg-white p-10 rounded-xl shadow-xl max-w-2xl w-full">
        <h2 className="text-2xl font-bold mb-4 text-center">📄 Resume Analyzer</h2>

        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setFile(e.target.files[0])}
          className="mb-4"
        />

        <button
          onClick={handleUpload}
          className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 transition"
        >
          Analyze Resume
        </button>

        {loading && <p className="mt-4 text-sm text-gray-600">Analyzing...</p>}

        {preview && (
          <>
            <h3 className="text-lg font-semibold mt-6">📝 Extracted Text (preview)</h3>
            <p className="text-gray-700 text-sm mt-2 bg-gray-100 p-3 rounded max-h-60 overflow-auto">{preview}</p>
          </>
        )}

        {Array.isArray(recommendations) && recommendations.length > 0 && (
          <>
            <h3 className="text-lg font-semibold mt-6">🎯 Career Suggestions</h3>
            <ul className="list-disc ml-6 mt-2">
              {recommendations.map((rec, i) => (
                <li key={i} className="text-green-700">
                  {rec.role} — matched {rec.match} skills
                </li>
              ))}
            </ul>

            <h3 className="text-lg font-semibold mt-6">📚 Suggested Learning Paths</h3>
            <div className="space-y-4 mt-2">
              {recommendations.map((rec, index) => (
                <div key={index} className="bg-indigo-50 p-3 rounded">
                  <h4 className="font-bold text-indigo-700 mb-2">{rec.role}</h4>
                  <ul className="list-disc ml-5 text-sm text-gray-700">
                    {(careerCourses?.[rec.role] || []).map((course, i) => (
                      <li key={i}>
                        <a
                          href={course.link.startsWith('http') ? course.link : `https://${course.link}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          {course.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              {recommendations.length > 0 && (
  <JobSuggestions career={recommendations[0]?.role} />
)}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ResumeAnalyzer;

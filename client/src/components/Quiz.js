import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

const Quiz = () => {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const res = await API.get('/quiz/questions', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        setQuestions(res.data);
      } catch (err) {
        alert('Failed to load quiz');
        navigate('/dashboard');
      }
    };

    fetchQuiz();
  }, [navigate]);

  const handleChange = (qId, option) => {
    setAnswers({ ...answers, [qId]: option });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post(
        '/quiz/submit',
        { answers },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      // Save result in localStorage or pass through navigate
      localStorage.setItem('careerResult', res.data.recommendation);
      navigate('/result');
    } catch (err) {
      alert('Failed to submit quiz');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-300 to-purple-400 p-6 flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-xl w-full max-w-2xl"
      >
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          🧠 Career Quiz
        </h2>
        {questions.map((q) => (
          <div key={q._id} className="mb-6">
            <p className="font-semibold mb-2">{q.question}</p>
            <div className="space-y-2">
              {q.options.map((opt, i) => (
                <label key={i} className="block">
                  <input
                    type="radio"
                    name={q._id}
                    value={opt}
                    required
                    checked={answers[q._id] === opt}
                    onChange={() => handleChange(q._id, opt)}
                    className="mr-2"
                  />
                  {opt}
                </label>
              ))}
            </div>
          </div>
        ))}

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          🚀 Submit Quiz
        </button>
      </form>
    </div>
  );
};

export default Quiz;

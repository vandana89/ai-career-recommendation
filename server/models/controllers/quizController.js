const Quiz = require('../models/Quiz');

// Get all quiz questions
exports.getQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.find();
    res.json(quiz);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Add new quiz question (Admin)
exports.addQuestion = async (req, res) => {
  const { question, options } = req.body;
  try {
    const newQ = await Quiz.create({ question, options });
    res.status(201).json(newQ);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// Submit quiz and get recommendation
exports.submitQuiz = async (req, res) => {
  const { answers } = req.body; // answers is array of selected option scores

  try {
    const totalScore = answers.reduce((sum, val) => sum + val, 0);

    let career = 'Undecided';

    if (totalScore >= 25) {
      career = 'Software Developer';
    } else if (totalScore >= 18) {
      career = 'Data Analyst';
    } else if (totalScore >= 12) {
      career = 'Content Writer';
    } else {
      career = 'Human Resources';
    }

    res.json({ recommendedCareer: career, totalScore });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const QuizQuestion = require('../models/QuizQuestion');

exports.getQuizQuestions = async (req, res) => {
  try {
    const questions = await QuizQuestion.find();
    res.json(questions);
  } catch (err) {
    res.status(500).json({ message: 'Failed to load questions' });
  }
};
// Sample logic based on answers to recommend a career
exports.submitQuiz = async (req, res) => {
  const { answers } = req.body;

  if (!answers || Object.keys(answers).length === 0) {
    return res.status(400).json({ message: 'No answers provided' });
  }

  // Example logic (can be replaced with real ML later)
  const flatAnswers = Object.values(answers).join(' ').toLowerCase();

  let recommendation = 'Software Developer'; // default

  if (flatAnswers.includes('biology')) recommendation = 'Biologist';
  else if (flatAnswers.includes('art')) recommendation = 'Designer';
  else if (flatAnswers.includes('computer')) recommendation = 'Software Engineer';
  else if (flatAnswers.includes('math')) recommendation = 'Data Analyst';
  else if (flatAnswers.includes('machines')) recommendation = 'Robotics Engineer';

  res.json({ recommendation });
};


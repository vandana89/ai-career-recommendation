const express = require('express');
const router = express.Router();
const { getQuiz, addQuestion, submitQuiz } = require('../controllers/quizController');
const { getQuizQuestions} = require('../controllers/quizController');
const verifyToken = require('../middleware/auth');
const protect = require('../middleware/authMiddleware');

// Existing routes
router.get('/questions', verifyToken, getQuizQuestions);
router.post('/submit', verifyToken, submitQuiz); // <-- Make sure this line exists

router.get('/', protect, getQuiz);
router.post('/add', protect, addQuestion);

// ✅ Add this new route:
router.post('/submit', protect, submitQuiz);

module.exports = router;

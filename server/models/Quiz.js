const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [
    {
      text: String,
      score: Number // score to help determine career
    }
  ]
});

module.exports = mongoose.model('Quiz', quizSchema);

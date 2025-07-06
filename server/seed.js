const mongoose = require('mongoose');
const dotenv = require('dotenv');
const QuizQuestion = require('./models/QuizQuestion');

dotenv.config();

mongoose.connect(process.env.MONGO_URI).then(async () => {
  await QuizQuestion.deleteMany();
  await QuizQuestion.insertMany([
    {
      question: "What subjects do you enjoy most?",
      options: ["Math", "Biology", "Art", "Computer Science"]
    },
    {
      question: "Do you prefer working with people or machines?",
      options: ["People", "Machines", "Both", "Neither"]
    }
  ]);
  console.log('Quiz questions inserted ✅');
  process.exit();
});

import QuizResult from "../models/QuizResult.js";

export const submitQuiz = async (req, res) => {
  try {
    const { user, course, score } = req.body;

    const passed = score >= 70;

    const result = await QuizResult.create({
      user,
      course,
      score,
      passed,
    });

    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
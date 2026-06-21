import express from "express";
import { submitQuiz } from "../controllers/quizController.js";

const router = express.Router();

router.post("/", submitQuiz);

export default router;
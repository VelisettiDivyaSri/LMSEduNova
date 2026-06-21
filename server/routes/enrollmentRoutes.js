import express from "express";
import {
  enrollCourse,
  getEnrollments,
  getUserEnrollments,
  updateProgress,
} from "../controllers/enrollmentController.js";

const router = express.Router();

// Enroll in a course
router.post("/", enrollCourse);

// Get all enrollments (Admin)
router.get("/", getEnrollments);

// Get logged-in user's enrollments
router.get("/:userId", getUserEnrollments);
router.put("/:id", updateProgress);

export default router;
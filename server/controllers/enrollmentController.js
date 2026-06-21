import Enrollment from "../models/Enrollment.js";

export const enrollCourse = async (req, res) => {
  try {
    const { user, course } = req.body;

    const exists = await Enrollment.findOne({
      user,
      course,
    });

    if (exists) {
      return res.status(400).json({
        message: "Already Enrolled",
      });
    }

    const enrollment = await Enrollment.create({
      user,
      course,
    });

    res.status(201).json(enrollment);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find()
      .populate("user")
      .populate("course");

    res.json(enrollments);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getUserEnrollments = async (req, res) => {
  try {
    const { userId } = req.params;

    const enrollments = await Enrollment.find({
      user: userId,
    }).populate("course");

    res.json(enrollments);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
export const updateProgress = async (req, res) => {
  try {
    const { progress } = req.body;

    const enrollment = await Enrollment.findByIdAndUpdate(
      req.params.id,
      { progress },
      { new: true }
    );

    res.json(enrollment);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

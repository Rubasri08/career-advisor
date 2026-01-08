import express from "express";
import quizQuestions from "../data/quizSeed.js";
import calculateStream from "../utils/streamCalculator.js";

const router = express.Router();

/* GET all quiz questions */
router.get("/", (req, res) => {
  res.json(quizQuestions);
});

/* POST answers and calculate stream */
router.post("/", (req, res) => {
  const { answers } = req.body;

  if (!answers || !Array.isArray(answers)) {
    return res.status(400).json({ message: "Invalid answers" });
  }

  const result = calculateStream(answers);
  res.json(result);
});

export default router;

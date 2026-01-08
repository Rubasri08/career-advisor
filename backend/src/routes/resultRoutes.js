import express from "express";
import careers from "../data/careers.js";
import calculateStream from "../utils/streamCalculator.js";

const router = express.Router();

router.post("/", (req, res) => {
  const { answers } = req.body;

  // 🔴 If answers not sent
  if (!answers || !Array.isArray(answers) || answers.length === 0) {
    return res.status(400).json({ message: "Answers are required" });
  }

  // ✅ Calculate stream from answers
  const { stream } = calculateStream(answers);

  if (!stream) {
    return res.status(400).json({ message: "Unable to determine stream" });
  }

  // 🔍 Fetch career data
  const data = careers[stream];

  if (!data) {
    return res.status(404).json({ message: "No career data found" });
  }

  // ✅ Send result to frontend
  res.json({
    stream,
    careers: data.streams,
    salaryRange: data.salaryRange,
  });
});

export default router;

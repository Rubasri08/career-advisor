import express from "express";
import cors from "cors";
import quizRoutes from "./routes/quizRoutes.js";
import resultRoutes from "./routes/resultRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/quiz", quizRoutes);
app.use("/api/result", resultRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Career Advisor API Running" });
});

export default app;

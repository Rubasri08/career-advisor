import mongoose from "mongoose";

const careerSchema = new mongoose.Schema({
  degree: String,               // B.Sc Physics
  stream: String,               // Science
  careers: [String],            // Jobs
  govtExams: [String],          // UPSC, SSC, TNPSC
  higherStudies: [String],      // M.Sc, MBA
  avgSalary: String             // ₹3–6 LPA
});

export default mongoose.model("Career", careerSchema);

import mongoose from "mongoose";

const collegeSchema = new mongoose.Schema({
  name: String,
  district: String,
  degrees: [String],
  medium: [String],
  hostel: Boolean,
  cutoff: String,
  location: {
    lat: Number,
    lng: Number
  }
});

export default mongoose.model("College", collegeSchema);

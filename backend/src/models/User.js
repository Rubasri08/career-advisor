import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    classLevel: {
      type: String,
      required: true
    },
    location: {
      type: String
    }
  },
  { timestamps: true }
);

export default mongoose.model("User", UserSchema);

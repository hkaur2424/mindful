import mongoose, { Schema } from "mongoose";

const assessmentSchema = new Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: false },
    scores: { type: Object, required: true },
    aiResult: { type: String, required: true },
    learningPlan: { type: Array, required: false },
    phase: { type: String, required: false },
  },
  { timestamps: true }
);

const Assessment = mongoose.model("Assessment", assessmentSchema);
export { Assessment };

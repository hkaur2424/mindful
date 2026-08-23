import mongoose, { Schema } from "mongoose";

const progressSchema = new Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: false },
    moduleType: { type: String, required: true },
    initialScore: { type: Number, required: true },
    finalScore: { type: Number, required: true },
  },
  { timestamps: true }
);

const ModuleProgress = mongoose.model("ModuleProgress", progressSchema);
export { ModuleProgress };

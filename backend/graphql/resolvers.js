import { ModuleProgress } from "../models/progress.model.js";
import { Assessment } from "../models/assessment.model.js";

export const resolvers = {
  Query: {
    getUserProgress: async (_, { userId }) => {
      try {
        return await ModuleProgress.find({ userId }).sort({ createdAt: 1 });
      } catch (err) {
        console.error("Error fetching progress:", err);
        return [];
      }
    },
    getUserAssessments: async (_, { userId }) => {
      try {
        return await Assessment.find({ userId }).sort({ createdAt: -1 });
      } catch (err) {
        console.error("Error fetching assessments:", err);
        return [];
      }
    }
  },
  Mutation: {
    saveModuleProgress: async (_, { userId, moduleType, initialScore, finalScore }) => {
      try {
        const newProgress = new ModuleProgress({
          userId,
          moduleType,
          initialScore,
          finalScore
        });
        const savedProgress = await newProgress.save();
        return savedProgress;
      } catch (err) {
        console.error("Error saving progress:", err);
        throw new Error("Failed to save progress");
      }
    }
  },
  Progress: {
    id: (parent) => parent._id.toString(),
    createdAt: (parent) => parent.createdAt.toISOString()
  },
  Assessment: {
    id: (parent) => parent._id.toString(),
    scores: (parent) => JSON.stringify(parent.scores),
    createdAt: (parent) => parent.createdAt.toISOString()
  }
};

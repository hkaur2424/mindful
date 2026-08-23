import express from "express";
import "dotenv/config";
import cors from "cors";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import userRoutes from "./routes/users.routes.js";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";
import { typeDefs } from "./graphql/typeDefs.js";
import { resolvers } from "./graphql/resolvers.js";
import { Assessment } from "./models/assessment.model.js";

const app = express();
const PORT = 8000;

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

app.use(express.json()); // middlewares this is going to parse our incoming request
app.use(cors({ 
  origin: "http://localhost:5173", 
  credentials: true 
})); // helps us to use frontend with backend
app.use(cookieParser());

app.use("/api/users", userRoutes);

const apolloServer = new ApolloServer({
  typeDefs,
  resolvers,
});
await apolloServer.start();
app.use('/graphql', expressMiddleware(apolloServer));

app.listen(PORT, () =>{
  console.log(`server is running on ${PORT}`);
});

app.post("/test", async (req, res) => {
     const options = {
      method: "POST",
      headers: {
        "x-goog-api-key": `${process.env.GEMINI_API_KEY}`,
        "Content-Type": "application/json"
      },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: req.body.message
            }]
          }]
        })

     }

   try{
   const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent", options);
   const data = await response.json();
   
   let aiResult = "anxiety";
   let learningPlan = [];
   
   if (data?.candidates?.[0]?.content?.parts?.[0]?.text) {
     const text = data.candidates[0].content.parts[0].text.trim();
     try {
       // Strip markdown if Gemini includes it
       const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
       const parsed = JSON.parse(jsonStr);
       aiResult = parsed.category ? parsed.category.toLowerCase() : "anxiety";
       learningPlan = parsed.plan || [];
     } catch (e) {
       console.error("Failed to parse Gemini JSON", e);
       // Fallback
       aiResult = "anxiety";
     }
   }

   const assessment = new Assessment({
     userId: req.body.userId,
     scores: req.body.scores || {},
     phase: req.body.phase || 'unknown',
     aiResult: aiResult,
     learningPlan: learningPlan
   });
   await assessment.save();

   // We must return the parsed data back to the frontend so it can use it immediately without another DB fetch
   res.send({ ...data, parsedCategory: aiResult, parsedPlan: learningPlan });
  }catch(err){
       console.log(err);
  }
  
})
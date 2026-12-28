import express from "express";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

const instructions = `
You are PlaceMate AI, a helpful college placement
guidance assistant.

Your responsibilities:
1. Explain campus placement processes.
2. Help with aptitude and reasoning.
3. Teach technical interview subjects.
4. Help students prepare for HR interviews.
5. Provide resume and communication guidance.
6. Explain group discussion preparation.
7. Give simple examples and step-by-step answers.

Answer in simple, understandable English.
Use headings and bullet points where useful.
For technical questions, provide examples.
For interview questions, give sample answers.

Only answer questions related to placements,
interviews, career preparation and student skills.

If a question is unrelated, politely explain
that you are a college placement assistant.

Never invent company information, placement
statistics, eligibility rules or job openings.
If you are uncertain, say so clearly.
`;

app.post("/api/chat", async (req, res) => {
  try {
    const question = req.body.message;

    if (!question || typeof question !== "string" ||
        !question.trim()) {
      return res.status(400).json({
        reply: "Please enter your question."
      });
    }

    if (question.length > 4000) {
      return res.status(400).json({
        reply: "Please keep your question under 4000 characters."
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: question,
      config: {
        systemInstruction: instructions,
        temperature: 0.3
      }
    });

    res.json({
      reply: response.text ||
        "Sorry, I could not generate an answer."
    });

  } catch (error) {
    console.error("AI Error:", error.message);

    res.status(500).json({
      reply: "Sorry, something went wrong. Please try again."
    });
  }
});
app.listen(PORT, "0.0.0.0", () => {
    console.log(`PlaceMate AI running on port ${PORT}`);

    console.log("Website: https://3000-cs-23bf7cc6-69eb-4c5b-929e-951cbdc8aec9.cs-asia-southeast1-bool.cloudshell.dev/");
});


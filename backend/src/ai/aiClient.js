import Groq from "groq-sdk";
import dotenv from "dotenv"

dotenv.config();

const groq = process.env.GROQ_API_KEY
  ? new Groq({
      apiKey: process.env.GROQ_API_KEY,
    })
  : {
      chat: {
        completions: {
          create: async () => {
            throw new Error("GROQ_API_KEY is not configured.");
          },
        },
      },
    };

export default groq;
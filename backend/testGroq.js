import { planTrip } from "./src/ai/tripPlanner.js";
import dotenv from "dotenv";
dotenv.config();

async function testTrip() {
  try {
    console.log("Testing planTrip with openai/gpt-oss-120b...");
    process.env.GROQ_MODEL = "openai/gpt-oss-120b";
    const res = await planTrip({
      destination: "Goa",
      budget: 15000,
      days: 3,
      people: 2,
      interests: ["Beaches", "Nightlife"]
    });
    console.log("SUCCESS! Result shape:", Object.keys(res), res);
  } catch (err) {
    console.error("FAILED:", err.message);
  }
}

testTrip();

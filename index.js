import "dotenv/config";
// import { ChatOpenAI } from "@langchain/openai";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

const model = new ChatGoogleGenerativeAI({
  model: "gemini-3.5-flash", // or try another model if this one stays overloaded
  temperature: 0.7,
  maxRetries: 1,
});

try {
  console.log("Sending Request to Gemini...");
  console.time("Response Time");

  const response = await model.invoke("what is javascript?");

  console.log(response.content);
} catch (error) {
  console.log("Error:", error.message);
} finally {
  console.timeEnd("Response Time");
}

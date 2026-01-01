
const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config({ path: ".env.local" });

async function listModels() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        console.error("No API key found in .env.local");
        return;
    }

    const genAI = new GoogleGenerativeAI(apiKey);

    console.log("Testing specific common model names...");
    const modelsToTest = ["gemini-1.5-flash", "gemini-1.5-flash-001", "gemini-2.5-flash", "gemini-1.5-pro", "gemini-pro"];

    for (const modelName of modelsToTest) {
        try {
            console.log(`Testing '${modelName}'...`);
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent("Hello?");
            console.log(`SUCCESS: Model '${modelName}' is available!`);
            return; // Found one!
        } catch (e) {
            console.log(`FAILED: Model '${modelName}' - ${e.message.split(':')[0]}`);
        }
    }
}

listModels();

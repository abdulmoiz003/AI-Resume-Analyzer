
import { GoogleGenerativeAI } from "@google/generative-ai";
import * as dotenv from "dotenv";

// Load environment variables from .env.local
dotenv.config({ path: ".env.local" });

async function listModels() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        console.error("No API key found in .env.local");
        return;
    }

    const genAI = new GoogleGenerativeAI(apiKey);

    try {
        // Note: older versions of the SDK might not have listModels on the main class
        // but usually it's on the client or via a specific manager. 
        // Let's try to get a model and fail, or is there a list method?
        // The current SDK often doesn't expose listModels directly on genAI instance easily in all versions.
        // Actually, checking docs: genAI.getGenerativeModel is the main entry.
        // There isn't always a direct 'listModels' in the high level GoogleGenerativeAI class in Node.
        // It is usually `genAI.getGenerativeModel(...). ...`
        // Wait, the error message literally says: "Call ListModels to see the list of available models"
        // Does the Node SDK verify this? 

        // Let's rely on the assumption that if I request a model that works, it works.
        // But since I need to KNOW what works, and I can't easily list them without maybe `fetch`ing directly if the SDK doesn't expose it.

        console.log("Testing specific common model names...");
        const modelsToTest = ["gemini-1.5-flash", "gemini-1.5-flash-001", "gemini-2.5-flash", "gemini-1.5-pro", "gemini-pro"];

        for (const modelName of modelsToTest) {
            try {
                const model = genAI.getGenerativeModel({ model: modelName });
                const result = await model.generateContent("Hello?");
                console.log(`SUCCESS: Model '${modelName}' is available.`);
                return; // Found one!
            } catch (e: any) {
                console.log(`FAILED: Model '${modelName}' - ${e.message.split(':')[0]}`);
            }
        }
    } catch (error) {
        console.error("Error:", error);
    }
}

listModels();

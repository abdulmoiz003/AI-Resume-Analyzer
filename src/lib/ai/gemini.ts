import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export interface AnalysisResult {
  atsScore: number;
  overallFeedback: string;
  strengths: string[];
  weaknesses: string[];
  sections: {
    summary: SectionAnalysis;
    experience: SectionAnalysis;
    skills: SectionAnalysis;
    education: SectionAnalysis;
  };
  keywords: {
    found: string[];
    missing: string[];
    density: number;
  };
  suggestions: Suggestion[];
}

export interface SectionAnalysis {
  score: number;
  feedback: string;
  improvements: string[];
}

export interface Suggestion {
  priority: "high" | "medium" | "low";
  category: string;
  description: string;
  example?: string;
}

export async function analyzeResume(resumeText: string, jobDescription?: string): Promise<AnalysisResult> {
  console.log("analyzeResume called");
  console.log("API Key present:", !!process.env.GEMINI_API_KEY);
  console.log("Resume text length:", resumeText.length);

  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = `You are an expert ATS (Applicant Tracking System) resume analyzer and career coach. Analyze the following resume and provide detailed feedback.

${jobDescription ? `Job Description:\n${jobDescription}\n\n` : ''}Resume Content:
${resumeText}

Provide a comprehensive analysis in the following JSON format:
{
  "atsScore": <number 0-100>,
  "overallFeedback": "<brief overall assessment>",
  "strengths": ["<strength 1>", "<strength 2>", ...],
  "weaknesses": ["<weakness 1>", "<weakness 2>", ...],
  "sections": {
    "summary": {
      "score": <number 0-100>,
      "feedback": "<feedback>",
      "improvements": ["<improvement 1>", ...]
    },
    "experience": {
      "score": <number 0-100>,
      "feedback": "<feedback>",
      "improvements": ["<improvement 1>", ...]
    },
    "skills": {
      "score": <number 0-100>,
      "feedback": "<feedback>",
      "improvements": ["<improvement 1>", ...]
    },
    "education": {
      "score": <number 0-100>,
      "feedback": "<feedback>",
      "improvements": ["<improvement 1>", ...]
    }
  },
  "keywords": {
    "found": ["<keyword 1>", "<keyword 2>", ...],
    "missing": ["<missing keyword 1>", ...],
    "density": <number 0-100>
  },
  "suggestions": [
    {
      "priority": "high|medium|low",
      "category": "<category>",
      "description": "<description>",
      "example": "<optional example>"
    }
  ]
}

Focus on:
1. ATS compatibility (formatting, keywords, structure)
2. Content quality (action verbs, quantifiable achievements)
3. Completeness (all necessary sections present)
4. Professional presentation
5. Keyword optimization${jobDescription ? ' for the provided job description' : ''}

Return ONLY valid JSON, no additional text.`;

  try {
    console.log("Sending request to Gemini API...");
    const result = await model.generateContent(prompt);
    console.log("Gemini API responded");

    const response = await result.response;
    const text = response.text();
    console.log("Response text length:", text.length);
    console.log("First 200 chars:", text.substring(0, 200));

    // Extract JSON from response (handle markdown code blocks)
    let jsonText = text.trim();
    if (jsonText.startsWith('```json')) {
      jsonText = jsonText.slice(7);
    }
    if (jsonText.startsWith('```')) {
      jsonText = jsonText.slice(3);
    }
    if (jsonText.endsWith('```')) {
      jsonText = jsonText.slice(0, -3);
    }

    console.log("Parsing JSON...");
    const analysis: AnalysisResult = JSON.parse(jsonText.trim());
    console.log("Analysis parsed successfully, ATS Score:", analysis.atsScore);
    return analysis;
  } catch (error) {
    console.error("Error analyzing resume:", error);
    console.error("Error stack:", error instanceof Error ? error.stack : "No stack");
    throw new Error(`Analysis failed: ${error instanceof Error ? error.message : "Unknown error"}`);
  }
}

export async function rewriteContent(text: string, type: "professional" | "creative" | "executive" | "concise", context?: string): Promise<string[]> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = `You are an expert professional resume writer and career coach. Your task is to rewrite the following text to be more impactful, professional, and ATS-friendly.

Original Text:
"${text}"

Rewrite Goal: Make it ${type}.
${context ? `Context: ${context}` : ""}

Provide 3 distinct, high-quality rewritten versions of the text.
1. The first version should be a direct polish (stronger verbs, better flow).
2. The second version should be a more results-oriented rewrite (emphasizing achievements).
3. The third version should be a concise, punchy alternative.

Format the output as a simple JSON array of strings, e.g.:
["Option 1 text...", "Option 2 text...", "Option 3 text..."]

Return ONLY valid JSON.`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    let jsonText = response.text().trim();

    if (jsonText.startsWith('```json')) jsonText = jsonText.slice(7);
    if (jsonText.startsWith('```')) jsonText = jsonText.slice(3);
    if (jsonText.endsWith('```')) jsonText = jsonText.slice(0, -3);

    return JSON.parse(jsonText.trim());
  } catch (error) {
    console.error("Error rewriting content:", error);
    throw new Error("Failed to rewrite content");
  }
}

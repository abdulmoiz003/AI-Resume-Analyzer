import { NextRequest, NextResponse } from "next/server";
import { parsePDF, parseDOCX } from "@/lib/parsers";
import { analyzeResume } from "@/lib/ai/gemini";

export async function POST(request: NextRequest) {
    console.log("=== Analysis API Called ===");

    try {
        console.log("Reading form data...");
        const formData = await request.formData();
        const file = formData.get("file") as File;
        const jobDescription = formData.get("jobDescription") as string | null;

        console.log("File received:", file?.name, file?.type, file?.size);

        if (!file) {
            return NextResponse.json(
                { error: "No file provided" },
                { status: 400 }
            );
        }

        // Validate file type
        const fileType = file.type;
        if (fileType !== "application/pdf" && fileType !== "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
            return NextResponse.json(
                { error: "Invalid file type. Please upload a PDF or DOCX file." },
                { status: 400 }
            );
        }

        // Validate file size (10MB max)
        if (file.size > 10 * 1024 * 1024) {
            return NextResponse.json(
                { error: "File size exceeds 10MB limit" },
                { status: 400 }
            );
        }

        // Convert file to buffer
        console.log("Converting file to buffer...");
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        console.log("Buffer created, size:", buffer.length);

        // Parse resume based on file type
        console.log("Parsing file...");
        let resumeText: string;
        if (fileType === "application/pdf") {
            console.log("Parsing as PDF...");
            resumeText = await parsePDF(buffer);
        } else {
            console.log("Parsing as DOCX...");
            resumeText = await parseDOCX(buffer);
        }
        console.log("Text extracted, length:", resumeText.length);

        // Validate extracted text
        if (!resumeText || resumeText.trim().length < 100) {
            return NextResponse.json(
                { error: "Could not extract sufficient text from the resume. Please ensure the file is not corrupted or image-based." },
                { status: 400 }
            );
        }

        // Analyze resume with AI
        console.log("Calling Gemini AI for analysis...");
        const analysis = await analyzeResume(resumeText, jobDescription || undefined);
        console.log("Analysis complete!");

        return NextResponse.json({
            success: true,
            analysis,
            resumeText, // Return full text for rewriting
            metadata: {
                fileName: file.name,
                fileSize: file.size,
                fileType: fileType,
                textLength: resumeText.length,
                analyzedAt: new Date().toISOString()
            }
        });

    } catch (error) {
        console.error("Analysis error:", error);
        return NextResponse.json(
            {
                error: "Failed to analyze resume",
                details: error instanceof Error ? error.message : "Unknown error"
            },
            { status: 500 }
        );
    }
}

import { NextRequest, NextResponse } from "next/server";
import { rewriteContent } from "@/lib/ai/gemini";

export async function POST(request: NextRequest) {
    try {
        const { text, type, context } = await request.json();

        if (!text) {
            return NextResponse.json(
                { error: "Text is required" },
                { status: 400 }
            );
        }

        const rewrites = await rewriteContent(text, type || "professional", context);

        return NextResponse.json({
            success: true,
            rewrites
        });

    } catch (error) {
        console.error("Rewrite error:", error);
        return NextResponse.json(
            { error: "Failed to rewrite content" },
            { status: 500 }
        );
    }
}

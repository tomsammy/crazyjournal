import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

interface LetterSubmission {
  id: string;
  timestamp: string;
  essaySlug: string;
  essayTitle: string;
  letter: string;
  senderName?: string;
  senderEmail?: string;
  allowPublish: boolean;
  userAgent?: string;
}

const LETTERS_FILE = path.join(process.cwd(), "content", "letters.json");

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { essaySlug, essayTitle, letter, senderName, senderEmail, allowPublish } = body;

    if (!letter || typeof letter !== "string" || letter.trim().length < 5) {
      return NextResponse.json(
        { error: "Please enter your thoughts before submitting (at least 5 characters)." },
        { status: 400 }
      );
    }

    const submission: LetterSubmission = {
      id: `letter_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      timestamp: new Date().toISOString(),
      essaySlug: essaySlug || "unknown",
      essayTitle: essayTitle || "Unknown Essay",
      letter: letter.trim(),
      senderName: senderName?.trim() || "Anonymous Reader",
      senderEmail: senderEmail?.trim() || undefined,
      allowPublish: Boolean(allowPublish),
      userAgent: req.headers.get("user-agent") || undefined,
    };

    // Safely write to persistent storage
    let existingLetters: LetterSubmission[] = [];
    try {
      if (fs.existsSync(LETTERS_FILE)) {
        const fileData = fs.readFileSync(LETTERS_FILE, "utf8");
        existingLetters = JSON.parse(fileData);
      }
    } catch {
      existingLetters = [];
    }

    existingLetters.unshift(submission);
    fs.writeFileSync(LETTERS_FILE, JSON.stringify(existingLetters, null, 2), "utf8");

    return NextResponse.json({
      success: true,
      message: "Thank you for writing. Your note has been delivered directly to founding editor Adebayo Samuel Tomori.",
    });
  } catch (error) {
    console.error("Failed to process letter to editor:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred while delivering your letter. Please try again." },
      { status: 500 }
    );
  }
}

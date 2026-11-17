import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { sender, message } = body;

    if (!message || typeof message !== "string" || message.trim().length === 0) {
      return NextResponse.json(
        { error: "Transmission payload cannot be empty." },
        { status: 400 }
      );
    }

    // Successfully received transmission
    return NextResponse.json({
      success: true,
      message: "Signal dispatched successfully.",
      timestamp: new Date().toISOString(),
      sender: sender?.trim() || "ANONYMOUS_TERMINAL_USER",
    });
  } catch {
    return NextResponse.json(
      { error: "Malformed transmission buffer." },
      { status: 500 }
    );
  }
}

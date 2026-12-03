import { NextResponse } from "next/server";
import { MailerConfigError, sendContactEmail } from "@/lib/mailer";

const MAX_SENDER_LENGTH = 200;
const MAX_MESSAGE_LENGTH = 5000;

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Malformed transmission buffer." },
        { status: 400 }
      );
    }

    const { sender, message } = body as {
      sender?: unknown;
      message?: unknown;
    };

    if (typeof message !== "string" || message.trim().length === 0) {
      return NextResponse.json(
        { error: "Transmission payload cannot be empty." },
        { status: 400 }
      );
    }

    const normalizedMessage = message.trim();
    if (normalizedMessage.length > MAX_MESSAGE_LENGTH) {
      return NextResponse.json(
        {
          error: `Transmission payload exceeds ${MAX_MESSAGE_LENGTH} character limit.`,
        },
        { status: 400 }
      );
    }

    const normalizedSender =
      typeof sender === "string" && sender.trim().length > 0
        ? sender.trim().slice(0, MAX_SENDER_LENGTH)
        : "ANONYMOUS_TERMINAL_USER";

    await sendContactEmail({
      sender: normalizedSender,
      message: normalizedMessage,
    });

    return NextResponse.json({
      success: true,
      message: "Signal dispatched successfully.",
      timestamp: new Date().toISOString(),
      sender: normalizedSender,
    });
  } catch (error) {
    if (error instanceof MailerConfigError) {
      console.error("[contact-api] Configuration error:", error.message);
      return NextResponse.json({ error: error.message }, { status: 503 });
    }

    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: "Malformed transmission buffer." },
        { status: 400 }
      );
    }

    console.error("[contact-api] Failed to send contact email:", error);
    return NextResponse.json(
      { error: "Failed to dispatch signal via email." },
      { status: 500 }
    );
  }
}

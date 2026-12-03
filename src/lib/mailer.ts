import nodemailer from "nodemailer";

export class MailerConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MailerConfigError";
  }
}

export interface ContactEmailPayload {
  sender: string;
  message: string;
}

const DEFAULT_RECIPIENT = "chauhananshit48@gmail.com";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function extractReplyToEmail(sender: string): string | undefined {
  const match = sender.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  return match ? match[0] : undefined;
}

export async function sendContactEmail({
  sender,
  message,
}: ContactEmailPayload): Promise<{ messageId: string; recipient: string }> {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();

  if (!user || !pass) {
    throw new MailerConfigError(
      "Email service is not configured. Set SMTP_USER and SMTP_PASS in your environment variables."
    );
  }

  const host = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const parsedPort = Number.parseInt(process.env.SMTP_PORT?.trim() || "465", 10);
  const port = Number.isFinite(parsedPort) ? parsedPort : 465;
  const secure = port === 465;
  const recipient =
    process.env.CONTACT_RECIPIENT_EMAIL?.trim() || DEFAULT_RECIPIENT;
  const fromAddress = process.env.SMTP_FROM?.trim() || user;
  const replyTo = extractReplyToEmail(sender);

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user,
      pass,
    },
  });

  const timestamp = new Date().toISOString();
  const safeSender = escapeHtml(sender);
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

  const info = await transporter.sendMail({
    from: `"Portfolio Terminal" <${fromAddress}>`,
    to: recipient,
    ...(replyTo ? { replyTo } : {}),
    subject: `[PORTFOLIO_LINK] New Transmission from ${sender}`,
    text: [
      "NEW PORTFOLIO TRANSMISSION RECEIVED",
      "-----------------------------------",
      `Sender: ${sender}`,
      `Timestamp: ${timestamp}`,
      "",
      "Message:",
      message,
    ].join("\n"),
    html: `
      <div style="font-family: monospace; background: #0e120e; color: #33ff66; padding: 20px; border: 1px solid #33ff66;">
        <h2 style="margin: 0 0 12px; color: #ffb000;">COMMS_LINK://ESTABLISH_LINK.SH</h2>
        <p style="margin: 4px 0;"><strong>SENDER:</strong> ${safeSender}</p>
        <p style="margin: 4px 0;"><strong>TIMESTAMP:</strong> ${escapeHtml(timestamp)}</p>
        <hr style="border: 0; border-top: 1px solid #33ff66; margin: 16px 0;" />
        <p style="margin: 0 0 8px; color: #ffb000;"><strong>TRANSMISSION_PAYLOAD:</strong></p>
        <div style="background: #080a08; padding: 12px; border: 1px solid #2b4d34; color: #e5e5e5; line-height: 1.5;">
          ${safeMessage}
        </div>
      </div>
    `,
  });

  return {
    messageId: info.messageId,
    recipient,
  };
}

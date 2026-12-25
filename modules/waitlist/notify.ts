export type WaitlistNotificationEntry = {
  email: string;
  currentTool: string;
  headache: string | null;
  createdAt: Date;
};

export async function sendWaitlistNotification(
  entry: WaitlistNotificationEntry,
): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("RESEND_API_KEY is not set, skipping waitlist notification.");
    return;
  }

  const from =
    process.env.WAITLIST_FROM_EMAIL || "Sklad-pro Waitlist <noreply@sirenvenue.sk>";
  const subject = `Sklad-pro waitlist: ${entry.email}`;
  const text = [
    `Email: ${entry.email}`,
    `Current tool: ${entry.currentTool}`,
    `Headache: ${entry.headache ?? "Not provided"}`,
    `Time: ${entry.createdAt.toISOString()}`,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: ["info@sirenvenue.sk"],
        subject,
        text,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.warn(`Waitlist notification failed with status ${response.status}.`);
    }
  } catch {
    console.warn("Waitlist notification could not be sent.");
  }
}

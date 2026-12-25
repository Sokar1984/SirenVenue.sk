import { prisma } from "./db";
import {
  sendWaitlistNotification,
  type WaitlistNotificationEntry,
} from "./notify";

export { sendWaitlistNotification };

export const WAITLIST_TOOLS = [
  "Excel / Google Sheets",
  "Artlogic",
  "ArtBinder",
  "FileMaker",
  "Other",
] as const;

export type WaitlistTool = (typeof WAITLIST_TOOLS)[number];

export type WaitlistInput = {
  email: string;
  currentTool: WaitlistTool;
  headache: string | null;
};

export type WaitlistEntry = {
  id: string;
  email: string;
  currentTool: string;
  headache: string | null;
  createdAt: Date;
};

export type ParseWaitlistResult =
  | { ok: true; value: WaitlistInput }
  | { ok: false; message: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function parseWaitlistInput(body: unknown): ParseWaitlistResult {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { ok: false, message: "Invalid request body." };
  }

  const record = body as Record<string, unknown>;

  if (typeof record.email !== "string") {
    return { ok: false, message: "Email is required." };
  }
  const email = record.email.trim().toLowerCase();
  if (email.length === 0) {
    return { ok: false, message: "Email is required." };
  }
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return { ok: false, message: "Email is not valid." };
  }

  if (typeof record.currentTool !== "string") {
    return { ok: false, message: "Current tool is required." };
  }
  if (!(WAITLIST_TOOLS as readonly string[]).includes(record.currentTool)) {
    return { ok: false, message: "Current tool is not supported." };
  }
  const currentTool = record.currentTool as WaitlistTool;

  let headache: string | null = null;
  if (record.headache !== undefined && record.headache !== null) {
    if (typeof record.headache !== "string") {
      return { ok: false, message: "Headache must be text." };
    }
    const trimmed = record.headache.trim();
    if (trimmed.length > 200) {
      return { ok: false, message: "Headache must be 200 characters or less." };
    }
    headache = trimmed.length > 0 ? trimmed : null;
  }

  return { ok: true, value: { email, currentTool, headache } };
}

export async function createWaitlistEntry(
  value: WaitlistInput,
): Promise<WaitlistEntry> {
  const row = await prisma.waitlistEntry.create({
    data: {
      email: value.email,
      currentTool: value.currentTool,
      headache: value.headache,
    },
    select: {
      id: true,
      email: true,
      currentTool: true,
      headache: true,
      createdAt: true,
    },
  });
  return row;
}

export async function listWaitlistEntries(
  limit = 100,
): Promise<WaitlistEntry[]> {
  const rows = await prisma.waitlistEntry.findMany({
    orderBy: { createdAt: "desc" },
    take: limit,
    select: {
      id: true,
      email: true,
      currentTool: true,
      headache: true,
      createdAt: true,
    },
  });
  return rows;
}

export type { WaitlistNotificationEntry };

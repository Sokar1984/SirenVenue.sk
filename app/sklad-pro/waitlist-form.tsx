"use client";

import { useState } from "react";

// Modules/waitlist/index.ts imports Prisma through ./db, so importing
// WAITLIST_TOOLS here would pull Prisma into the client bundle. The five
// options are duplicated here to keep the client clean.
const WAITLIST_TOOLS = [
  "Excel / Google Sheets",
  "Artlogic",
  "ArtBinder",
  "FileMaker",
  "Other",
] as const;

type Status = "idle" | "busy" | "sent" | "error";

export function WaitlistForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "");
    const currentTool = String(data.get("currentTool") ?? "");
    const headache = String(data.get("headache") ?? "");

    setStatus("busy");
    setError(null);

    try {
      const response = await fetch("/api/v1/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, currentTool, headache }),
      });

      if (response.status === 201) {
        setStatus("sent");
        return;
      }

      if (response.status === 429) {
        setError("Too many attempts. Please try again in a minute.");
      } else {
        setError(
          "Something went wrong. Please try again, or write to info@sirenvenue.sk.",
        );
      }
      setStatus("error");
    } catch {
      setError(
        "Something went wrong. Please try again, or write to info@sirenvenue.sk.",
      );
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <p className="sp-confirm" role="status">
        You&apos;re on the list. We onboard galleries in small batches via email,
        no cold calls, no spam. You&apos;ll hear from info@sirenvenue.sk when your
        slot opens.
      </p>
    );
  }

  return (
    <form className="sp-form" onSubmit={onSubmit}>
      <div className="sp-field">
        <label className="sp-label" htmlFor="sp-email">
          Work email
        </label>
        <input
          className="sp-input"
          id="sp-email"
          name="email"
          type="email"
          autoComplete="email"
          required
        />
      </div>

      <div className="sp-field">
        <label className="sp-label" htmlFor="sp-tool">
          Current inventory tool
        </label>
        <select
          className="sp-input sp-select"
          id="sp-tool"
          name="currentTool"
          defaultValue=""
          required
        >
          <option value="" disabled>
            Choose one
          </option>
          {WAITLIST_TOOLS.map((tool) => (
            <option key={tool} value={tool}>
              {tool}
            </option>
          ))}
        </select>
      </div>

      <div className="sp-field">
        <label className="sp-label" htmlFor="sp-headache">
          Biggest weekly headache
        </label>
        <input
          className="sp-input"
          id="sp-headache"
          name="headache"
          type="text"
          maxLength={200}
          placeholder="e.g., fair pricelists, consignment splits, printing labels"
        />
      </div>

      <button className="sp-button" type="submit" disabled={status === "busy"}>
        Join the Waitlist
      </button>

      {error ? (
        <p className="sp-error" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );
}

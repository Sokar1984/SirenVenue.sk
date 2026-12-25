"use client";

import { useCallback, useEffect, useState } from "react";
import { LoginForm } from "./login-form";

type Entry = {
  id: string;
  email: string;
  currentTool: string;
  headache: string | null;
  createdAt: string;
};

type View = "loading" | "signed-out" | "signed-in" | "error";

export function WaitlistPanel() {
  const [view, setView] = useState<View>("loading");
  const [entries, setEntries] = useState<Entry[]>([]);

  const load = useCallback(async () => {
    try {
      const response = await fetch("/api/v1/admin/waitlist", {
        cache: "no-store",
      });
      if (response.status === 401) {
        setView("signed-out");
        return;
      }
      if (!response.ok) {
        setView("error");
        return;
      }
      const body = (await response.json().catch(() => null)) as
        | { entries?: Entry[] }
        | null;
      setEntries(Array.isArray(body?.entries) ? body.entries : []);
      setView("signed-in");
    } catch {
      setView("error");
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function onLogout() {
    try {
      await fetch("/api/v1/admin/logout", { method: "POST" });
    } catch {
      // Logout is best effort, the view resets either way.
    }
    setEntries([]);
    setView("signed-out");
  }

  if (view === "loading") {
    return <p className="admin-status">Načítavam…</p>;
  }

  if (view === "signed-out") {
    return <LoginForm onSuccess={() => void load()} />;
  }

  if (view === "error") {
    return (
      <p className="admin-status" role="alert">
        Zoznam sa nepodarilo načítať.
      </p>
    );
  }

  return (
    <section className="admin-waitlist">
      <div className="admin-waitlist-head">
        <h2 className="admin-waitlist-title">Sklad-pro waitlist</h2>
        <button
          type="button"
          className="admin-waitlist-logout"
          onClick={() => void onLogout()}
        >
          Odhlásiť
        </button>
      </div>
      {entries.length === 0 ? (
        <p className="admin-status">Zatiaľ žiadne prihlásenia.</p>
      ) : (
        <ul className="admin-waitlist-list">
          {entries.map((entry) => (
            <li key={entry.id} className="admin-waitlist-item">
              <p className="admin-waitlist-email">{entry.email}</p>
              <p className="admin-waitlist-meta">
                <span>{entry.currentTool}</span>
              </p>
              {entry.headache ? (
                <p className="admin-waitlist-note">{entry.headache}</p>
              ) : null}
              <p className="admin-waitlist-date">
                {new Date(entry.createdAt).toLocaleString("sk-SK", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

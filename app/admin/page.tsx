import { WaitlistPanel } from "./waitlist-panel";

/** Admin surface: a quiet sign-in, then the Sklad-pro waitlist. */
export default function AdminPage() {
  return (
    <main className="admin-main">
      <img src="/brand/sv-monogram.svg" alt="SirenVenue" className="admin-mark" width={36} height={45} />
      <h1 className="admin-title">Admin</h1>
      <WaitlistPanel />
    </main>
  );
}

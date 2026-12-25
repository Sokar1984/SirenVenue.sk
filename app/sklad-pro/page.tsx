import type { Metadata } from "next";
import Link from "next/link";
import { WaitlistForm } from "./waitlist-form";

const SUBHEADLINE =
  "Built from real gallery operations. Sklad-pro connects your stock, fair pricelists, consignment splits, and QR wall labels directly to AI via MCP, so your team stops rebuilding spreadsheets before every opening.";

export const metadata: Metadata = {
  title: "Sklad-pro, early access",
  description: SUBHEADLINE,
  robots: { index: true, follow: true },
  alternates: { canonical: "https://sirenvenue.sk/sklad-pro" },
};

const FEATURES = [
  {
    title: "Live Fair Pricelists",
    body: "Pull available works, VAT/margin-scheme pricing, and images into a client-ready sheet in seconds.",
  },
  {
    title: "Consignment & Margin Control",
    body: "Track artist splits, gallery margins, and payout status without spreadsheet errors.",
  },
  {
    title: "Instant Labels & QR Prep",
    body: "Generate print-ready exhibition wall labels and QR inventory tags straight from live stock.",
  },
  {
    title: "Native MCP Search",
    body: "Ask ChatGPT for available works by artist, size, location, or price, answered from your real inventory.",
  },
];

export default function SkladProPage() {
  return (
    <>
      <main className="sp-shell">
        <nav className="sp-top" aria-label="Main site">
          <Link className="sp-back" href="/">
            SirenVenue
          </Link>
        </nav>

        <section className="sp-hero">
          <p className="sp-eyebrow">SKLAD-PRO · EARLY ACCESS</p>
          <h1 className="sp-title">
            Your gallery&apos;s live inventory, right inside ChatGPT.
          </h1>
          <p className="sp-sub">{SUBHEADLINE}</p>
          <a className="sp-cta" href="#waitlist">
            Request Early Access
          </a>
          <p className="sp-trust">
            Async onboarding · No sales calls required · EU VAT &amp; margin-scheme
            ready
          </p>
        </section>

        <section className="sp-section" aria-labelledby="sp-features-title">
          <h2 className="sp-section-title" id="sp-features-title">
            What Unlocks with Sklad-pro
          </h2>
          <ul className="sp-cards">
            {FEATURES.map((feature) => (
              <li className="sp-card" key={feature.title}>
                <h3 className="sp-card-title">{feature.title}</h3>
                <p className="sp-card-body">{feature.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section
          className="sp-form-section"
          id="waitlist"
          aria-label="Request early access"
        >
          <WaitlistForm />
        </section>
      </main>

      <footer className="sp-foot">
        <span>
          Sklad-pro · Built for independent contemporary art galleries ·{" "}
          <a href="mailto:info@sirenvenue.sk">info@sirenvenue.sk</a>
        </span>
      </footer>
    </>
  );
}

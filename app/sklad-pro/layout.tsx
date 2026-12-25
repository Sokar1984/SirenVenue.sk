import { headers } from "next/headers";
import { geist, serif } from "@/modules/tokens";
import "../globals.css";

export default async function SkladProLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  await headers();
  return (
    <html lang="en">
      <body>
        <div className={`sp-root ${geist.variable} ${serif.variable}`}>
          {children}
        </div>
      </body>
    </html>
  );
}

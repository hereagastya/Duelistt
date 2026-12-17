import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Duelistt · Know who to follow up with.";
export const size = { width: 1200, height: 628 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public", "logo.png"));
  return new ImageResponse(
    <div style={{
      display: "flex", flexDirection: "column", width: "100%", height: "100%",
      background: "linear-gradient(155deg, #b7dcff, #fffdf5)",
      color: "#102744", padding: 74, justifyContent: "space-between",
    }}>
      <div style={{ display: "flex", alignItems: "center", fontSize: 42, fontWeight: 700 }}>
        {/* ImageResponse renders a PNG server-side from embedded image bytes. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" width={64} height={64} src={`data:image/png;base64,${logo.toString("base64")}`} style={{ marginRight: 14 }} />
        Duelistt
      </div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 108, fontWeight: 700, lineHeight: 1, letterSpacing: -5 }}>
        <span>Know who to</span>
        <span style={{ color: "#1852bb" }}>follow up with.</span>
      </div>
      <div style={{ fontSize: 34 }}>A daily follow-up list for solo founders doing cold outreach.</div>
    </div>,
    size,
  );
}

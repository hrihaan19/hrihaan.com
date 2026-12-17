import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Hrihaan Bhutani: I work on how the environment affects students.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PAPER = "#f8faf7";
const INK = "#0f241c";
const MUTED = "#5c6f66";
const EMERALD = "#10b981";

// Google serves a static TTF to non-browser clients, which is the format ImageResponse needs.
async function loadFont(weight: number, opticalSize: number) {
  const css = await fetch(
    `https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@${opticalSize},${weight}`,
    { cache: "force-cache" },
  ).then((res) => res.text());
  const url = css.match(/src: url\((.+?)\) format\('truetype'\)/)?.[1];
  if (!url) throw new Error("Bricolage Grotesque TTF not found");
  return fetch(url, { cache: "force-cache" }).then((res) => res.arrayBuffer());
}

export default async function Image() {
  const portrait = await readFile(join(process.cwd(), "public/hrihaan.png"), "base64");

  const fonts = await Promise.all([loadFont(700, 96), loadFont(500, 24)])
    .then(([bold, medium]) => [
      { name: "Bricolage Grotesque", data: bold, weight: 700 as const, style: "normal" as const },
      { name: "Bricolage Grotesque", data: medium, weight: 500 as const, style: "normal" as const },
    ])
    .catch(() => undefined);

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          width: "100%",
          height: "100%",
          background: PAPER,
          color: INK,
          fontFamily: "Bricolage Grotesque",
        }}
      >
        <svg
          width="60"
          height="440"
          viewBox="0 0 60 440"
          style={{ position: "absolute", left: 120, top: 202 }}
        >
          <path
            d="M30 0Q50 40 30 80T30 160T30 240T30 320T30 400T30 480"
            fill="none"
            stroke={EMERALD}
            strokeWidth="4"
          />
        </svg>

        <div
          style={{
            position: "absolute",
            left: 75,
            top: 56,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 150,
            height: 150,
            borderRadius: 75,
            border: `4px solid ${EMERALD}`,
            background: PAPER,
          }}
        >
          <div
            style={{
              width: 130,
              height: 130,
              borderRadius: 65,
              backgroundImage: `url(data:image/png;base64,${portrait})`,
              backgroundSize: "240px 240px",
              backgroundPosition: "-52px -9px",
              backgroundRepeat: "no-repeat",
            }}
          />
        </div>

        <div
          style={{
            position: "absolute",
            left: 132,
            top: 284,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 36,
            height: 36,
            borderRadius: 18,
            background: PAPER,
          }}
        >
          <div style={{ width: 18, height: 18, borderRadius: 9, background: EMERALD }} />
        </div>

        <div
          style={{
            position: "absolute",
            left: 270,
            top: 56,
            display: "flex",
            alignItems: "center",
            height: 150,
            fontSize: 40,
            fontWeight: 700,
            letterSpacing: "-0.02em",
          }}
        >
          hrihaan bhutani
        </div>

        <div
          style={{
            position: "absolute",
            left: 270,
            top: 256,
            display: "flex",
            flexDirection: "column",
            width: 860,
          }}
        >
          <div
            style={{ fontSize: 80, fontWeight: 700, lineHeight: 1.04, letterSpacing: "-0.035em" }}
          >
            i work on how the environment affects students.
          </div>
          <div style={{ marginTop: 26, fontSize: 30, fontWeight: 500, color: MUTED }}>
            co-founder of rise. researcher. former student board trustee.
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}

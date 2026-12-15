import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — Bengkel Motor ${site.address.city}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  let logo: string | null = null;

  try {
    const file = await readFile(
      join(process.cwd(), "public", "images", "logo.png"),
    );
    logo = `data:image/png;base64,${file.toString("base64")}`;
  } catch {
    logo = null;
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          background:
            "linear-gradient(120deg, #0b0b0f 0%, #101017 55%, #141420 100%)",
          fontFamily: "Arial, Helvetica, sans-serif",
          position: "relative",
          padding: "64px 72px",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -140,
            right: -100,
            width: 460,
            height: 460,
            borderRadius: 999,
            background: "rgba(240,124,255,0.16)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -180,
            left: 120,
            width: 520,
            height: 520,
            borderRadius: 999,
            background: "rgba(10,108,196,0.22)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 56,
            right: 72,
            width: 10,
            height: 518,
            background: "#f07cff",
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 48,
          }}
        >
          {logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={logo}
              width={300}
              height={300}
              alt=""
              style={{ objectFit: "contain" }}
            />
          ) : null}

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontSize: 22,
                letterSpacing: 7,
                fontWeight: 700,
                color: "#56b0f5",
              }}
            >
              BENGKEL MOTOR • {site.address.city.toUpperCase()}
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                marginTop: 18,
              }}
            >
              <span
                style={{
                  fontSize: 96,
                  lineHeight: 0.92,
                  fontWeight: 900,
                  fontStyle: "italic",
                  color: "#ffffff",
                }}
              >
                M2R
              </span>
              <span
                style={{
                  fontSize: 96,
                  lineHeight: 0.92,
                  fontWeight: 900,
                  fontStyle: "italic",
                  color: "#f07cff",
                }}
              >
                GARAGE
              </span>
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 22,
                fontSize: 30,
                color: "#d8d8e4",
                maxWidth: 620,
                lineHeight: 1.3,
              }}
            >
              Menerima segala rasa-rasa motor Anda
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                marginTop: 26,
                fontSize: 22,
                color: "#9fa0b5",
              }}
            >
              <span style={{ display: "flex", color: "#f07cff" }}>
                wa.me/{site.whatsapp.number}
              </span>
              <span style={{ display: "flex" }}>•</span>
              <span style={{ display: "flex" }}>{site.address.city}</span>
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}

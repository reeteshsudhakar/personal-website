import { ImageResponse } from "next/og";
import sharp from "sharp";
import type { Metadata } from "next";

export const size = { width: 1200, height: 630 };
const backgrounds: Record<string, string> = {
    "/": "intro-hero-background.jpg",
    "/resume": "intro-hero-background.jpg",
    "/experience": "chicago.jpg",
    "/press": "contact-hero-background.png",
    "/quote": "chicago.jpg",
};

export function previewTitle(metadata: Metadata, path: string) {
    const value = metadata.title;
    const title = value && typeof value === "object" ? ("absolute" in value ? value.absolute : value.default) : value;
    return path === "/" || !title ? "Reetesh Sudhakar" : title.replace(/ \| Dev Tools$/, "");
}

export async function renderPreview(title: string, path: string) {
    const home = path === "/";
    const background = backgrounds[path] ?? "working-on-background.png";
    const overlay = new ImageResponse(
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                width: "100%",
                height: "100%",
                paddingLeft: 80,
                color: "#fffdf4",
                backgroundImage: "linear-gradient(90deg, #081e29 0%, rgba(8,30,41,0.88) 36%, rgba(8,30,41,0.05) 78%)",
            }}
        >
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    fontSize: 30,
                    letterSpacing: 3,
                    color: "#87efdb",
                    fontWeight: 700,
                }}
            >
                <div style={{ width: 54, height: 5, background: "#87efdb", marginRight: 20 }} />
                {home ? "SOFTWARE ENGINEER" : "REETESH SUDHAKAR"}
            </div>
            <div
                style={{
                    display: "flex",
                    width: home ? 600 : 840,
                    fontSize: home || title.length <= 13 ? 124 : title.length <= 30 ? 88 : 64,
                    fontWeight: 700,
                    letterSpacing: -4,
                    lineHeight: 1.04,
                    marginTop: 28,
                }}
            >
                {title.length > 70 ? title.slice(0, 69) + "…" : title}
            </div>
            <div style={{ display: "flex", fontSize: 32, marginTop: 38, color: "#e3ede9" }}>reeteshsudhakar.com</div>
        </div>,
        size,
    );

    const jpeg = await sharp(`public/heros/${background}`)
        .resize(size)
        .modulate({ brightness: background === "chicago.jpg" ? 0.9 : 1.55 })
        .composite([{ input: Buffer.from(await overlay.arrayBuffer()) }])
        .jpeg({ quality: 88 })
        .toBuffer();
    return new Response(new Uint8Array(jpeg), { headers: { "Content-Type": "image/jpeg" } });
}

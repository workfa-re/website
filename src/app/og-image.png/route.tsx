import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { socialPreview } from "@/config/brand";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export async function GET() {
    const [landscape, mark] = await Promise.all([
        readFile(path.join(process.cwd(), "public/photos/weinberg.jpg")),
        readFile(path.join(process.cwd(), "public/brand/jobbridge-mark.png")),
    ]);

    return new ImageResponse(
        <div style={{
            display: "flex", flexDirection: "column", width: "100%", height: "100%",
            padding: "64px 78px", color: "#0d233f", backgroundColor: "#c5e1fc",
        }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`data:image/jpeg;base64,${landscape.toString("base64")}`} alt="" width={1200} height={800}
                style={{ position: "absolute", left: 0, top: 0 }} />
            <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%",
                backgroundImage: "linear-gradient(145deg, rgba(235,246,255,0.87), rgba(220,237,255,0.6) 40%, rgba(216,236,255,0) 83%)" }} />
            <div style={{ display: "flex", alignItems: "center", fontSize: 41, letterSpacing: -1.6 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 68, height: 68,
                    marginRight: 16, background: "#1645c9", borderRadius: "50%" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`data:image/png;base64,${mark.toString("base64")}`} alt="" width={44} height={27} />
                </div>
                {siteConfig.name}
            </div>
            <div style={{ display: "flex", flexDirection: "column", marginTop: 31, fontSize: 101, letterSpacing: -5.5, lineHeight: 1.03 }}>
                <span>Dein erster Job.</span>
                <span style={{ color: "#1042b1" }}>Aber sicher.</span>
            </div>
            <div style={{ marginTop: 19, fontSize: 34 }}>{siteConfig.defaultTitle}</div>
        </div>,
        { width: socialPreview.width, height: socialPreview.height },
    );
}

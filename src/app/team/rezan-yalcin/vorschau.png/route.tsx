import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";
import { getTeamMember } from "@/content/team";

export const dynamic = "force-static";

export async function GET() {
    const member = getTeamMember("rezan");
    if (!member?.profileImage || member.profilePending) return new Response(null, { status: 404 });

    const [portrait, mark] = await Promise.all([
        readFile(path.join(process.cwd(), "public", member.profileImage.src)),
        readFile(path.join(process.cwd(), "public/brand/jobbridge-mark.png")),
    ]);

    return new ImageResponse(
        <div style={{
            display: "flex", alignItems: "center", gap: 65, padding: 60,
            width: "100%", height: "100%", background: "#edf5ff", color: "#0d233f",
        }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`data:image/jpeg;base64,${portrait.toString("base64")}`} alt="" width={436} height={510}
                style={{ objectFit: "cover", borderRadius: 36 }} />
            <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 36, letterSpacing: -1.6 }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center",
                        width: 60, height: 60, borderRadius: 30, background: "#1645c9" }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`data:image/png;base64,${mark.toString("base64")}`} alt="" width={39} height={24} />
                    </div>
                    {siteConfig.name}
                </div>
                <div style={{ marginTop: 64, fontSize: 92, letterSpacing: -4, lineHeight: 1.1 }}>
                    {member.displayName}
                </div>
                <div style={{ marginTop: 14, color: "#515761", fontSize: 42, letterSpacing: -1, lineHeight: 1.25, textWrap: "balance" }}>
                    {member.profileRole ?? member.role}
                </div>
            </div>
        </div>,
        { width: 1200, height: 630 },
    );
}

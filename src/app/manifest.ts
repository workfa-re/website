import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: `${siteConfig.name} – ${siteConfig.defaultTitle}`,
        short_name: siteConfig.name,
        description: siteConfig.defaultDescription,
        start_url: "/",
        display: "standalone",
        background_color: "#f8fafc",
        theme_color: "#f8fafc",
        icons: [
            {
                src: "/brand/jobbridge-icon-192.png",
                sizes: "192x192",
                type: "image/png",
            },
            {
                src: "/brand/jobbridge-icon-512.png", sizes: "512x512", type: "image/png",
            },
        ],
    };
}

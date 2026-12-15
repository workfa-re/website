import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { socialPreview } from "@/config/brand";

export function pageTitle(label: string): string {
    return label.includes(siteConfig.name) ? label : `${label} | ${siteConfig.name}`;
}

export function pageMeta(path: string, label: string, description: string): Metadata {
    const title = pageTitle(label);
    return {
        title: { absolute: title },
        description,
        alternates: { canonical: path, types: { "application/rss+xml": "/feed.xml" } },
        openGraph: { type: "website", locale: "de_DE", siteName: siteConfig.name, title, description, url: path, images: [socialPreview] },
        twitter: { card: "summary_large_image", title, description, images: [socialPreview.url] },
    };
}

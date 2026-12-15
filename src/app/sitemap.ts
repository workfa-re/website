import { join } from "node:path";
import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { allInsights, getInsightAbsoluteUrl } from "@/content/insights";
import { teamMembers, type TeamMember } from "@/content/team";
import { staticPagePaths } from "@/lib/static-pages";

const absolute = (path: string) => new URL(path, siteConfig.url).href;

// Discover routes once during the Next build. Never use a deploy timestamp
// or an external publisher's publication date as our page's last modification.
export default function sitemap(): MetadataRoute.Sitemap {
    const profiles: readonly TeamMember[] = teamMembers;
    const pages = staticPagePaths(join(process.cwd(), "src/app"))
        .filter(path => !profiles.some(member => member.profilePath === path))
        .map(path => ({
            url: absolute(path),
            images: path === "/" ? [absolute("/photos/garten.jpg")] : undefined,
        }));

    const insights = allInsights.map(post => ({
        url: getInsightAbsoluteUrl(post),
        lastModified: post.kind === "own" ? post.updatedAt : undefined,
        images: post.image && (post.kind === "external" || !post.image.previewOnly)
            ? [absolute(post.image.src)] : undefined,
    }));

    const team = profiles.filter(member => !member.profilePending).map(member => ({
        url: absolute(member.profilePath),
        images: member.profileImage ? [absolute(member.profileImage.src)] : undefined,
    }));

    return [...pages, ...insights, ...team];
}

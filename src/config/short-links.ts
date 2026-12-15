import { allInsights, getInsightPath } from "@/content/insights";
import { teamMembers, type TeamMember } from "@/content/team";
import { fixedShortLinks, websiteOrigin } from "./domains";

// Published codes stay stable even when an article changes title, order or URL.
export const shortLinks = new Map(fixedShortLinks);

function register(code: string, path: string) {
    if (!/^[a-z0-9-]{1,64}$/.test(code) || shortLinks.has(code)) {
        throw new Error(`Invalid or duplicate short link "${code}" for ${path}`);
    }
    if (!/^\/(team|einblicke)\/[a-z0-9-]+$/.test(path)) {
        throw new Error(`Invalid share destination "${path}"`);
    }
    shortLinks.set(code, `${websiteOrigin}/${path.slice(1)}`);
}

for (const article of allInsights) register(article.shortCode, getInsightPath(article));
teamMembers.forEach((member: TeamMember) => {
    if (!member.profilePending && member.shortCode) register(member.shortCode, member.profilePath);
});

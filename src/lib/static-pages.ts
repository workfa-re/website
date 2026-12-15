import { readdirSync } from "node:fs";
import { join } from "node:path";

// Route groups do not add a URL segment. Content collections supply their own
// concrete URLs. Keep redirects and preview pages together in (unlisted).
export function staticPagePaths(root: string) {
    const paths: string[] = [];

    function visit(directory: string, route: string) {
        for (const entry of readdirSync(directory, { withFileTypes: true })) {
            const name = entry.name;
            if (entry.isFile() && /^page\.[jt]sx?$/.test(name)) {
                paths.push(route || "/");
            }
            if (!entry.isDirectory() || name === "(unlisted)" || ["_", "@", ".", "["].includes(name[0])) continue;
            const group = name.startsWith("(") && name.endsWith(")");
            visit(join(directory, name), group ? route : `${route}/${name}`);
        }
    }

    visit(root, "");
    return paths.sort();
}

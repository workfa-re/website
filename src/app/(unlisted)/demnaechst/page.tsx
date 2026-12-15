import { PlaceholderPage } from "@/components/PlaceholderPage";
import { pageMeta } from "@/lib/page-meta";

export const metadata = {
    ...pageMeta("/demnaechst", "In Vorbereitung", "Dieser Bereich ist in Vorbereitung."),
    robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};
export default function ComingSoon() {
    return <PlaceholderPage title="Dieser Bereich ist in Vorbereitung." />;
}

import { PlaceholderPage } from "@/components/PlaceholderPage";

export const metadata = {
    title: "Seite nicht gefunden",
    robots: null, // Next supplies noindex for 404 responses.
};

export default function NotFound() {
    return <PlaceholderPage title="Diese Seite gibt es hier nicht." />;
}

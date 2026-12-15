import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SafetyPage } from "@/components/safety/SafetyPage";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta("/sicherheit", "Sicherheit und Hilfe",
    "Was sollst du vor dem ersten Treffen klären? Mit der Checkliste bereitest du dich auf deinen Job vor und erfährst, wo du bei Problemen Hilfe bekommst.");

export default function SicherheitPage() {
    return <>
        <Breadcrumbs trail={[{ name: "Sicherheit und Hilfe", path: "/sicherheit" }]} />
        <SafetyPage />
    </>;
}

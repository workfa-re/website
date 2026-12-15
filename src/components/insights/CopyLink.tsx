"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { shortDomain } from "@/config/domains";

function useCopy(text: string) {
    const [state, setState] = useState<"idle" | "copied" | "error">("idle");

    useEffect(() => {
        if (state !== "copied") return;
        const timer = setTimeout(() => setState("idle"), 4500);
        return () => clearTimeout(timer);
    }, [state]);

    async function copy() {
        try {
            await navigator.clipboard.writeText(text);
            setState("copied");
        } catch {
            setState("error");
        }
    }

    return { state, copy };
}

export function CopyText({ text, label }: { text: string; label: string }) {
    const { state, copy } = useCopy(text);
    return (
        <button type="button" className="copy-action" onClick={copy}>
            {state === "copied" ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
            <span aria-live="polite">{state === "idle" ? label : state === "copied" ? "Kopiert" : "Bitte den Text markieren und kopieren"}</span>
        </button>
    );
}

export function CopyLink({ code }: { code: string }) {
    const shortLink = `${shortDomain}/${code}`;
    const url = `https://${shortLink}`;
    const { state, copy } = useCopy(url);
    const copied = state === "copied";
    return <>
        <button type="button" className="copy-action" onClick={copy} title={copied ? undefined : url} data-copied={copied || undefined}>
            {copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
            <span aria-live="polite">
                {copied ? <><span className="sr-only">Link kopiert </span>{shortLink}</> : "Link kopieren"}
            </span>
        </button>
        {state === "error" && (
            <label className="copy-fallback">
                <span role="status">Kurzlink manuell kopieren</span>
                <input type="text" readOnly value={url} onFocus={event => event.target.select()} />
            </label>
        )}
    </>;
}

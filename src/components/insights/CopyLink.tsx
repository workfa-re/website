"use client";
import { useState, useEffect } from "react";
import { Copy, Check } from "lucide-react";

export function CopyLink({url}: { url:string }) {
    const [state, setState] = useState<"idle" | "copied" | "error">("idle");
    useEffect(() => {
        if (state === "idle") return;
        const timer = setTimeout(() => setState("idle"), 3600);
        return () => clearTimeout(timer);
    }, [state]);
    return <button type="button" className="glass-button" onClick={async () => {
        try {
            await navigator.clipboard.writeText(url);
            setState("copied");
        } catch { setState("error"); }
    }}>
        {state === "copied" ? <Check size={17} aria-hidden="true"/> : <Copy size={17} aria-hidden="true"/>}
        <span aria-live="polite">{state === "idle" ? "Link kopieren" : state === "copied" ? "Kopiert" : "Bitte die Adresszeile kopieren"}</span>
    </button>;
}

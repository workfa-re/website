"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import styles from "./ContactPage.module.css";

export function CopyEmailButton({ email }: { email: string }) {
    const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
    const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const activeRequest = useRef(0);

    useEffect(() => () => {
        activeRequest.current += 1;
        if (resetTimer.current) clearTimeout(resetTimer.current);
    }, []);

    async function copyEmail() {
        const request = ++activeRequest.current;
        if (resetTimer.current) clearTimeout(resetTimer.current);
        let result: "copied" | "error";

        try {
            await navigator.clipboard.writeText(email);
            result = "copied";
        } catch {
            result = "error";
        }

        if (request !== activeRequest.current) return;
        setStatus(result);
        resetTimer.current = setTimeout(() => setStatus("idle"), 2500);
    }

    return (
        <span className={styles.copyControl}>
            <button
                type="button"
                onClick={copyEmail}
                className={`glass-control ${styles.copyButton}`}
                aria-label={`${email} kopieren`}
                title="E-Mail-Adresse kopieren"
            >
                {status === "copied" ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
            </button>
            <span role="status" className={status === "idle" ? "sr-only" : styles.copyFeedback}>
                {status === "copied" ? "Adresse kopiert" : status === "error" ? "Bitte Adresse markieren und kopieren." : ""}
            </span>
        </span>
    );
}

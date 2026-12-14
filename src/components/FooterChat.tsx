"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Loader2, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

const CHAT_LABEL = `${siteConfig.name} Chat`;
const CHAT_OPEN_LABEL = `${CHAT_LABEL} öffnen`;
const CHAT_SCRIPT_ID = "chatbot";
const CHAT_WIDGET_STYLE_ID = "jobbridge-chat-widget-overrides";
const CHAT_SCRIPT_SRC =
    "https://res.public.onecdn.static.microsoft/customerconnect/v1/7dttl/init.js";
const CHAT_ENVIRONMENT_ID = "5775358a-419f-e9cd-b8ef-33eda7dcd054";
const CHAT_REGION = "europe";
const CHAT_HOST_SELECTOR = "[data-chatclient-host]";
const TEAMS_BUTTON_SELECTOR = "img.chatclient-button";
const TEAMS_LOADER_SELECTOR = ".chatclient-loader";
const TEAMS_IFRAME_SELECTOR =
    "iframe[id^='teams-chat-bot-iframe'], iframe[title='Customer Connect chat bot assistant']";

type ChatStatus = "idle" | "loading" | "ready" | "error";

let chatScriptPromise: Promise<void> | null = null;

const CHAT_WIDGET_OVERRIDE_CSS = `
${CHAT_HOST_SELECTOR} img.chatclient-button,
${CHAT_HOST_SELECTOR} .chatclient-loader {
  position: absolute !important;
  right: 1.25rem !important;
  bottom: 1.25rem !important;
}

${CHAT_HOST_SELECTOR} img.chatclient-button {
  width: 3rem !important;
  height: 3rem !important;
  opacity: 0 !important;
  pointer-events: none !important;
}

${CHAT_HOST_SELECTOR} .chatclient-loader {
  width: 2.75rem !important;
  height: 2.75rem !important;
  border-width: 2px !important;
}

${CHAT_HOST_SELECTOR} iframe[id^="teams-chat-bot-iframe"] {
  z-index: 10000 !important;
}

@media (max-width: 640px) {
  ${CHAT_HOST_SELECTOR} img.chatclient-button,
  ${CHAT_HOST_SELECTOR} .chatclient-loader {
    right: 1rem !important;
    bottom: 1rem !important;
  }
}
`;

function getTeamsButton() {
    return document.querySelector<HTMLImageElement>(TEAMS_BUTTON_SELECTOR);
}

function getTeamsIframe() {
    return document.querySelector<HTMLIFrameElement>(TEAMS_IFRAME_SELECTOR);
}

function getChatHost() {
    return document.querySelector<HTMLElement>(CHAT_HOST_SELECTOR);
}

function moveTeamsWidgetIntoChatHost() {
    const chatHost = getChatHost();

    if (!chatHost) {
        return;
    }

    document
        .querySelectorAll<HTMLElement>(
            `${TEAMS_BUTTON_SELECTOR}, ${TEAMS_LOADER_SELECTOR}, ${TEAMS_IFRAME_SELECTOR}`,
        )
        .forEach((element) => {
            if (element.parentElement !== chatHost) {
                chatHost.appendChild(element);
            }
        });
}

function relabelTeamsWidget() {
    moveTeamsWidgetIntoChatHost();

    const teamsButton = getTeamsButton();

    if (teamsButton) {
        if (teamsButton.alt !== CHAT_OPEN_LABEL) {
            teamsButton.alt = CHAT_OPEN_LABEL;
        }

        if (teamsButton.ariaLabel !== CHAT_OPEN_LABEL) {
            teamsButton.ariaLabel = CHAT_OPEN_LABEL;
        }

        if (teamsButton.title !== CHAT_OPEN_LABEL) {
            teamsButton.title = CHAT_OPEN_LABEL;
        }
    }

    const iframe = getTeamsIframe();

    if (iframe) {
        if (iframe.title !== CHAT_LABEL) {
            iframe.title = CHAT_LABEL;
        }

        if (iframe.getAttribute("aria-label") !== CHAT_LABEL) {
            iframe.setAttribute("aria-label", CHAT_LABEL);
        }
    }
}

function installChatWidgetOverrides() {
    if (document.getElementById(CHAT_WIDGET_STYLE_ID)) {
        return;
    }

    const style = document.createElement("style");
    style.id = CHAT_WIDGET_STYLE_ID;
    style.textContent = CHAT_WIDGET_OVERRIDE_CSS;

    document.head.appendChild(style);
}

function ensureTeamsChatScript() {
    installChatWidgetOverrides();

    if (getTeamsButton() || getTeamsIframe()) {
        relabelTeamsWidget();
        return Promise.resolve();
    }
    if (chatScriptPromise) return chatScriptPromise;

    // A previous attempt can load successfully without creating a widget.
    // Retry with a fresh script and bound the whole wait, including network time.
    document.getElementById(CHAT_SCRIPT_ID)?.remove();
    chatScriptPromise = new Promise<void>((resolve, reject) => {
        const script = document.createElement("script");
        script.id = CHAT_SCRIPT_ID;
        script.src = CHAT_SCRIPT_SRC;
        script.async = true;
        script.crossOrigin = "anonymous";
        script.setAttribute("environmentId", CHAT_ENVIRONMENT_ID);
        script.setAttribute("region", CHAT_REGION);

        const observer = new MutationObserver(checkReady);
        const timeout = window.setTimeout(failed, 8000);

        function cleanup() {
            window.clearTimeout(timeout);
            observer.disconnect();
            script.removeEventListener("load", checkReady);
            script.removeEventListener("error", failed);
        }
        function checkReady() {
            if (!getTeamsButton() && !getTeamsIframe()) return;
            cleanup();
            resolve();
        }
        function failed() {
            cleanup();
            script.remove();
            reject(new Error("Teams chat unavailable."));
        }

        observer.observe(document.body, { childList: true, subtree: true });
        script.addEventListener("load", checkReady);
        script.addEventListener("error", failed);
        document.body.appendChild(script);
    }).finally(() => { chatScriptPromise = null; });
    return chatScriptPromise;
}

function openTeamsChat() {
    relabelTeamsWidget();

    const iframe = getTeamsIframe();

    if (iframe) {
        iframe.contentWindow?.focus();
        return;
    }

    const teamsButton = getTeamsButton();

    if (!teamsButton) {
        throw new Error("Teams chat button is unavailable.");
    }

    teamsButton.click();
}

function getButtonLabel(status: ChatStatus) {
    if (status === "loading") {
        return "Chat öffnet …";
    }

    if (status === "error") {
        return "Chat erneut öffnen";
    }

    return "Chat öffnen";
}

export function FooterChat() {
    if (!siteConfig.supportChatAvailable) {
        return (
            <section id="chat" className="chat-line" aria-label={CHAT_LABEL}>
                <div>
                    <h2>Support-Chat</h2>
                    <p id="chat-outage">Der Chat ist derzeit nicht verfügbar. Schreib uns an <a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>.</p>
                </div>
                <button type="button" className="glass-button" aria-describedby="chat-outage" disabled>
                    <MessageCircle size={18} aria-hidden="true" /> Chat öffnen
                </button>
            </section>
        );
    }

    return <TeamsChat />;
}

function TeamsChat() {
    const [status, setStatus] = useState<ChatStatus>("idle");
    const isOpeningRef = useRef(false);

    useEffect(() => {
        installChatWidgetOverrides();
        relabelTeamsWidget();

        const observer = new MutationObserver(relabelTeamsWidget);

        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["alt", "aria-label", "title"],
        });

        return () => observer.disconnect();
    }, []);

    const openChat = useCallback(async () => {
        if (isOpeningRef.current) {
            return;
        }

        isOpeningRef.current = true;
        setStatus("loading");

        try {
            await ensureTeamsChatScript();
            if (!getChatHost()) return;
            openTeamsChat();
            setStatus("ready");
        } catch {
            setStatus("error");
        } finally {
            isOpeningRef.current = false;
        }
    }, []);

    const isLoading = status === "loading";

    return (
        <>
            <style id={CHAT_WIDGET_STYLE_ID}>{CHAT_WIDGET_OVERRIDE_CSS}</style>
            <section data-chatclient-host id="chat" className="chat-line" aria-label={CHAT_LABEL}>
                <div>
                    <h2>Lieber schreiben?</h2>
                    <p>Für eine kurze Frage kannst du hier den Support-Chat öffnen.</p>
                    <p className="chat-privacy">Erst beim Öffnen stellen wir eine Verbindung zu Microsoft Teams her. <a href="/datenschutz#kontakt-und-chat">Datenschutz</a></p>
                    <div role="status">{status === "error" && <>Der Chat ist gerade nicht erreichbar. Schreib uns an <a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>.</>}</div>
                </div>
                <button type="button" onClick={openChat} disabled={isLoading} className="glass-button">
                    {isLoading ? <Loader2 className="motion-safe:animate-spin" size={18} aria-hidden="true" /> : <MessageCircle size={18} aria-hidden="true" />}
                    {getButtonLabel(status)}
                </button>
            </section>
        </>
    );
}

"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { type KeyboardEvent, type MouseEvent, useEffect, useId, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { mainNavItems, siteConfig } from "@/config/site";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const MENU_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
export function sectionState(pathname: string, href: string) {
    if (pathname === href) return "page";
    if (pathname.startsWith(href + "/") || (href === "/einblicke" && pathname.startsWith("/team/"))) return "location";
    return undefined;
}

type MenuPhase = "closed" | "open" | "closing";

function MenuWord({ label, active, reducedMotion }: { label: string; active: boolean; reducedMotion: boolean }) {
    return (
        <span className="menu-word relative block h-[1.14em] overflow-hidden">
            <motion.span
                className="block"
                animate={{ y: active && !reducedMotion ? "-100%" : "0%" }}
                transition={{ duration: reducedMotion ? 0 : 0.42, ease: MENU_EASE }}
            >
                {label}
            </motion.span>
            <motion.span
                aria-hidden
                className="absolute inset-x-0 top-full block"
                animate={{ y: active && !reducedMotion ? "-100%" : "0%" }}
                transition={{ duration: reducedMotion ? 0 : 0.42, ease: MENU_EASE }}
            >
                {label}
            </motion.span>
        </span>
    );
}

function MenuItem({
    item,
    index,
    isCurrent,
    reducedMotion,
    onNavigate,
}: {
    item: (typeof mainNavItems)[number];
    index: number;
    isCurrent: ReturnType<typeof sectionState>;
    reducedMotion: boolean;
    onNavigate: (event: MouseEvent<HTMLAnchorElement>, href: string) => void;
}) {
    const [active, setActive] = useState(false);

    return (
        <motion.a
            href={item.href}
            aria-label={item.label}
            aria-current={isCurrent}
            onClick={(event) => onNavigate(event, item.href)}
            onHoverStart={() => setActive(!isCurrent)}
            onHoverEnd={() => setActive(false)}
            onFocus={() => setActive(!isCurrent)}
            onBlur={() => setActive(false)}
            className="hero-menu-link rounded-lg"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
                duration: reducedMotion ? 0 : 0.42,
                delay: reducedMotion ? 0 : .08 + index * .045,
                ease: EASE,
            }}
        >
            <MenuWord label={item.label} active={active} reducedMotion={reducedMotion} />
        </motion.a>
    );
}

export function SiteMenuButton({ className = "" }: { className?: string }) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const pendingHrefRef = useRef<string | null>(null);
    const [phase, setPhase] = useState<MenuPhase>("closed");
    const dialogId = useId();
    const pathname = usePathname() ?? "/";
    const controlClass = pathname === "/" ? "glass-control" : "nav-control";
    const router = useRouter();
    const reducedMotion = useReducedMotionPreference();
    const isPresented = phase !== "closed";

    useEffect(() => {
        if (!isPresented) return;

        const previousBodyOverflow = document.body.style.overflow;
        const previousHtmlOverflow = document.documentElement.style.overflow;
        document.body.style.overflow = "hidden";
        document.documentElement.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousBodyOverflow;
            document.documentElement.style.overflow = previousHtmlOverflow;
        };
    }, [isPresented]);

    useEffect(() => {
        if (phase === "open" && !dialogRef.current?.open) {
            dialogRef.current?.showModal();
        }

        if (phase !== "closed") return;

        const href = pendingHrefRef.current;
        pendingHrefRef.current = null;
        if (!href) return;

        if (href.startsWith("/") && !href.startsWith("//") && !href.includes("#") && href !== window.location.pathname) {
            router.push(href);
        } else {
            window.location.assign(href);
        }
    }, [phase, router]);

    function closeMenu() {
        setPhase((current) => (current === "closed" ? current : "closing"));
    }

    function finishClosing() {
        if (phase !== "closing") return;

        dialogRef.current?.close();
        setPhase("closed");
        triggerRef.current?.focus({ preventScroll: true });
    }

    function handleNavigation(event: MouseEvent<HTMLAnchorElement>, href: string) {
        if (
            event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
            event.shiftKey || event.altKey || event.currentTarget.target === "_blank"
        ) {
            return;
        }

        event.preventDefault();
        const currentPage = href === pathname && !window.location.hash;
        pendingHrefRef.current = currentPage ? null : href;
        if (currentPage) window.scrollTo({ top: 0 });
        // A selected link must still navigate if the opening animation was interrupted.
        dialogRef.current?.close();
        setPhase("closed");
    }

    function keepFocusInMenu(event: KeyboardEvent<HTMLDialogElement>) {
        if (event.key !== "Tab") return;

        const controls = event.currentTarget.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
        const first = controls[0];
        const last = controls[controls.length - 1];

        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
        }
    }

    return (
        <>
            <button
                ref={triggerRef}
                type="button"
                onClick={() => setPhase("open")}
                aria-label="Menü öffnen"
                aria-haspopup="dialog"
                aria-expanded={isPresented}
                aria-controls={dialogId}
                className={`${controlClass} menu-trigger ${className}`}
            >
                <span className="menu-trigger-icon flex">
                    <Menu className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
                </span>
            </button>

            <motion.dialog
                ref={dialogRef}
                id={dialogId}
                aria-label="Navigation"
                data-lenis-prevent=""
                className="site-menu-dialog"
                initial={false}
                animate={{ opacity: phase === "open" ? 1 : 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.2, ease: EASE }}
                onAnimationComplete={finishClosing}
                onCancel={(event) => {
                    event.preventDefault();
                    closeMenu();
                }}
                onClose={() => {
                    setPhase("closed");
                    triggerRef.current?.focus({ preventScroll: true });
                }}
                onKeyDown={keepFocusInMenu}
            >
                {isPresented ? (
                    <div className="menu-sheet">
                        <motion.div aria-hidden="true" className="menu-glass"
                            initial={reducedMotion ? false : { y: "-100%" }}
                            animate={{ y: "0%" }}
                            transition={{ duration: reducedMotion ? 0 : .55, ease: EASE }} />
                        <Link className="wordmark menu-home" href="/" prefetch={false} aria-label="JobBridge Startseite"
                            onClick={event => handleNavigation(event, "/")}>
                            {pathname === "/" ?
                                <span className="glass-control" aria-hidden="true"><span className="bridge-mark" /></span> :
                                <span className="bridge-mark" aria-hidden="true" />}
                            {siteConfig.name}
                        </Link>

                        <motion.button
                            type="button"
                            onClick={closeMenu}
                            aria-label="Menü schließen"
                            className={`${controlClass} absolute right-6 top-6 z-20 sm:right-10 sm:top-10`}
                            initial="rest"
                            animate="rest"
                            whileHover="hover"
                            autoFocus
                        >
                            <motion.span
                                className="flex"
                                variants={{
                                    rest: { rotate: 0, scale: 1 },
                                    hover: reducedMotion ? { rotate: 0, scale: 1 } : { rotate: 90, scale: 1.05 },
                                }}
                                transition={{ duration: reducedMotion ? 0 : 0.35, ease: EASE }}
                            >
                                <X className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
                            </motion.span>
                        </motion.button>

                        <nav aria-label="Hauptnavigation" className="hero-menu-nav">
                            <div className="hero-menu-items">
                                {mainNavItems.map((item, index) => (
                                    <MenuItem
                                        key={item.href}
                                        item={item}
                                        index={index}
                                        isCurrent={sectionState(pathname, item.href)}
                                        reducedMotion={reducedMotion}
                                        onNavigate={handleNavigation}
                                    />
                                ))}
                            </div>
                        </nav>

                    </div>
                ) : null}
            </motion.dialog>
        </>
    );
}

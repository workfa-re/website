import Image from "next/image";
import type { ReactNode } from "react";
import type { TeamMember } from "@/content/team";
import styles from "./FounderIntro.module.css";

type IntroProps = {
    member: TeamMember;
    toolbar: ReactNode;
    children: ReactNode;
};

export function FounderIntro({ member, toolbar, children }: IntroProps) {
    const photo = member.profileImage;
    return (
        <header className={styles.hero}>
            <div className={`wrap ${styles.stage}`}>
                <div className={styles.tools}>{toolbar}</div>
                <div className={styles.intro}>{children}</div>
                {photo && (
                    <div className={styles.portrait}>
                        {/* Keep the original URL in the HTML. Only the displayed crop is masked. */}
                        <Image src={photo.src} alt={photo.alt} width={1459} height={1054} preload unoptimized />
                    </div>
                )}
            </div>
        </header>
    );
}

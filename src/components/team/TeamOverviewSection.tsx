import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { teamMembers, type TeamMember } from "@/content/team";

export function MemberVisual({ member, prominent = false }: { member: TeamMember; prominent?: boolean }) {
    const photo = member.profileImage;
    if (photo) return <div className="person-photo">
        <Image src={photo.src} alt={photo.alt} fill preload={prominent} loading={prominent ? undefined : "eager"}
            sizes={prominent ? "(min-width: 760px) 410px, 250px" : "(min-width: 800px) 140px, 104px"}
            style={{objectPosition:photo.position}}/>
    </div>;
    return <div className="role-drawing">
        <Image src="/illustrations/notizbuch.svg"
            alt="" width={220} height={188} unoptimized/>
    </div>;
}

export function TeamOverviewSection() {
    return <section id="team" aria-labelledby="team-heading" className="journal-section">
        <h2 id="team-heading">Das Team hinter JobBridge</h2>
        <ul className="people">
            {teamMembers.filter((member: TeamMember) => !member.profilePending).map(member =>
                <li key={member.slug}>
                    <Link href={member.profilePath}>
                        <MemberVisual member={member}/>
                        <div>
                            <h3>{member.displayName}</h3>
                            <p>{member.role}</p>
                            <span>Zum Profil <ArrowUpRight size={17} aria-hidden="true"/></span>
                        </div>
                    </Link>
                </li>)}
            <li className="private-member">
                <div className="role-drawing">
                    <Image src="/illustrations/kompass.svg" alt="" width={220} height={188} unoptimized/>
                </div>
                <div>
                    <h3><span className="sr-only">Name nicht öffentlich</span>
                        <span className="redacted" aria-hidden="true" />
                    </h3>
                    <p>Business Angel</p>
                </div>
            </li>
        </ul>
    </section>;
}

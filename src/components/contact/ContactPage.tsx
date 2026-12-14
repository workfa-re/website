import Image from "next/image";
import { FooterChat } from "@/components/FooterChat";
import { CopyEmailButton } from "./CopyEmailButton";

export type ContactDepartment = {
    id: string;
    title: string;
    description: string;
    email: string;
    subject?: string;
};

export function ContactPage({ departments }: { departments: readonly ContactDepartment[] }) {
    return <article className="wrap page guide">
        <header className="guide-intro contact-intro">
            <h1>Wie können wir dir helfen?</h1>
            <Image src="/illustrations/post.svg" width={390} height={248} alt="" loading="eager" unoptimized />
        </header>
        <div className="contact-grid">
            {departments.map(({ id, title, email, description, subject }) =>
                <section key={id} id={id} tabIndex={-1}>
                    <h2>{title}</h2>
                    <p>{description}</p>
                    <div className="address">
                        <a href={`mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`}>{email}</a>
                        <CopyEmailButton email={email}/>
                    </div>
                </section>
            )}
        </div>
        <FooterChat />
    </article>;
}

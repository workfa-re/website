import Image from "next/image";
import { categories, categoryDescriptions, type Category } from "@/content/jobs";

export function CategoryArt({ category }: { category: Category }) {
    return <Image alt="" width={160} height={150} className="job-art"
        src={`/illustrations/categories/${category}.svg`} unoptimized />;
}

export function JobCategory({ category }: { category: Category }) {
    return (
        <li className="job-category" id={`kategorie-${category}`}>
            <span className="old-target" id={`beispiel-${category}`} aria-hidden="true" />
            <CategoryArt category={category} />
            <h3>{categories[category]}</h3>
            <p>{categoryDescriptions[category]}</p>
        </li>
    );
}

import { getImageProps, type StaticImageData } from "next/image";
import { featuredCategories } from "@/content/jobs";
import garden from "./garten.jpg";
import gardenMobile from "./garten-mobil.jpg";
import phone from "./handy.jpg";
import walk from "./hund.jpg";
import styles from "./HeroPhotos.module.css";

type FeaturedJob = (typeof featuredCategories)[number];

function photo(src: StaticImageData, sizes: string, first = false) {
    return getImageProps({
        src, alt: "", sizes, loading: "eager", fetchPriority: first ? "high" : "low",
    }).props;
}

// The browser chooses one garden angle before fetching. Never load a third-party image on the page.
const mobileGarden = photo(gardenMobile, "115vw", true);
const photos = {
    garden: { className: styles.garden, image: photo(garden, "(max-width: 1280px) 110vw, 100vw", true) },
    it_help: { className: styles.phone, image: photo(phone, "(max-width: 1280px) 115vw, 100vw") },
    pets: { className: styles.walk, image: photo(walk, "(max-width: 1200px) 115vw, 100vw") },
} satisfies Record<FeaturedJob, { className: string; image: ReturnType<typeof photo> }>;

export function HeroPhotos({ active }: { active: FeaturedJob }) {
    return (
        <div className={styles.backdrop} aria-hidden="true">
            {featuredCategories.map(id => (
                <div key={id} className={`${styles.view} ${photos[id].className}`} data-active={id === active}>
                    {/* The full-bleed background and the action share one cached source. */}
                    {[styles.edge, styles.subject].map(layer => (
                        <picture key={layer} className={layer}>
                            {id === "garden" && (
                                <source media="(max-width: 559px), (max-width: 850px) and (min-height: 521px)" sizes={mobileGarden.sizes} srcSet={mobileGarden.srcSet} />
                            )}
                            <img {...photos[id].image} alt="" />
                        </picture>
                    ))}
                </div>
            ))}
        </div>
    );
}

import Image from "@/components/SmartImage";
import { Reveal } from "@/components/Reveal";
import { PRODUCT_CATEGORIES, PROJECTS } from "@/content/company";

/** The five genuine Desmi product families. Anchors are linked from the header menu. */
export function ProductCategories() {
  return (
    <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
      {PRODUCT_CATEGORIES.map((category, index) => {
        const customers = PROJECTS.filter((p) => p.category_slug === category.slug).map(
          (p) => p.customer,
        );
        const contain = category.fit === "contain";
        return (
          <Reveal as="li" key={category.slug} delay={index * 0.05}>
            <article
              id={category.slug}
              className="glass-card glass-card-hover h-full scroll-mt-28 overflow-hidden"
            >
              <div
                className={`relative aspect-[4/3] w-full overflow-hidden ${
                  contain ? "bg-gradient-to-b from-white to-mist" : "bg-mist"
                }`}
              >
                <Image
                  src={category.image}
                  alt={category.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  className={contain ? "object-contain p-4" : "object-cover"}
                />
              </div>
              <div className="p-5">
                <h3 className="text-[1.1rem] leading-snug">{category.label}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-ink">{category.summary}</p>
                {customers.length > 0 ? (
                  <p className="mt-3 border-t border-silver/60 pt-3 text-[0.82rem] text-steel">
                    {customers.join(" · ")}
                  </p>
                ) : null}
              </div>
            </article>
          </Reveal>
        );
      })}
    </ul>
  );
}

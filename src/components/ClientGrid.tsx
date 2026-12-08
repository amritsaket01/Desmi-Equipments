import Image from "@/components/SmartImage";
import { CLIENT_LOGOS } from "@/content/company";

type ClientGridProps = {
  compact?: boolean;
};

/**
 * Client logos taken from the Desmi company profile. Shown grayscale by default,
 * transitioning to colour on hover/focus. Logos are never stretched: each sits in a
 * square tile with object-contain.
 */
export function ClientGrid({ compact = false }: ClientGridProps) {
  return (
    <div>
      <ul
        className={`grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 ${
          compact ? "lg:grid-cols-7" : "lg:grid-cols-5 xl:grid-cols-7"
        }`}
      >
        {CLIENT_LOGOS.map((client) => (
          <li key={client.name} className="group">
            <div className="glass-card glass-card-hover relative aspect-square overflow-hidden p-3">
              <div className="relative h-full w-full">
                <Image
                  src={client.logo}
                  alt={`${client.name} logo`}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 22vw, 150px"
                  className="object-contain grayscale transition duration-500 group-hover:grayscale-0"
                />
              </div>
            </div>
            <p className="mt-2 text-center text-[0.82rem] leading-tight text-steel">
              {client.name}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

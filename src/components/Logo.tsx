type LogoProps = {
  /** "light" = white wordmark for dark / photographic backgrounds */
  tone?: "dark" | "light";
  className?: string;
  showUnit?: boolean;
};

/**
 * Desmi wordmark with a fabricated-steel "D" monogram.
 * Recoloured for the sky-steel / navy identity.
 */
export function Logo({ tone = "dark", className = "", showUnit = true }: LogoProps) {
  const light = tone === "light";
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 40 40"
        className="h-10 w-10 shrink-0 sm:h-11 sm:w-11"
        role="img"
        aria-label="Desmi Equipments monogram"
      >
        <path d="M3 2h17.5L38 21.5V38H3z" fill={light ? "#F8FAFC" : "#0E2238"} />
        <path d="M3 2h17.5L38 21.5H3z" fill={light ? "#DDE8F2" : "#1F4468"} />
        <rect x="9" y="11" width="5" height="19" fill={light ? "#0E2238" : "#F8FAFC"} />
        <path
          d="M14 11h5.5c6 0 9.5 3.6 9.5 9.5S25.5 30 19.5 30H14v-5h5.2c2.9 0 4.6-1.5 4.6-4.5s-1.7-4.5-4.6-4.5H14z"
          fill={light ? "#0E2238" : "#F8FAFC"}
        />
        <path d="M3 34.5h35V38H3z" fill="#6FA8DC" />
      </svg>
      <span className="flex flex-col">
        <span
          className={`font-display text-[1.3rem] leading-none font-extrabold tracking-[0.1em] transition-colors duration-300 sm:text-[1.45rem] ${
            light ? "text-white" : "text-navy"
          }`}
        >
          DESMI
        </span>
        {showUnit ? (
          <span
            className={`mt-1 font-display text-[0.55rem] leading-none font-semibold tracking-[0.22em] uppercase transition-colors duration-300 sm:text-[0.58rem] ${
              light ? "text-glacier" : "text-steel"
            }`}
          >
            Equipments Pvt. Ltd.
          </span>
        ) : null}
      </span>
    </span>
  );
}

import Link from "next/link";

interface WordmarkProps {
  /** "dark" for dark backgrounds (white text), "light" for light backgrounds. */
  variant?: "dark" | "light";
  /** Hide the strapline (tight spaces such as the mobile drawer header). */
  showTagline?: boolean;
  /** Render as a plain block instead of a link (e.g. when already inside one). */
  asLink?: boolean;
  className?: string;
}

/**
 * The redesign wordmark: stacked REVOLUTION / MEDIA with MEDIA in brand gold,
 * and the strapline beneath. Typographic rather than an image so it stays
 * crisp at any size and inherits the brand font.
 */
export function Wordmark({
  variant = "dark",
  showTagline = true,
  asLink = true,
  className = "",
}: WordmarkProps) {
  const primary = variant === "dark" ? "text-soft-white" : "text-midnight";
  const tagline = variant === "dark" ? "text-soft-white/60" : "text-midnight/60";

  const inner = (
    <span className="flex flex-col leading-none">
      <span
        className={`whitespace-nowrap text-base font-bold uppercase tracking-[0.1em] ${primary}`}
      >
        Revolution
      </span>
      <span className="mt-0.5 flex items-center gap-1.5">
        <span className="whitespace-nowrap text-base font-bold uppercase tracking-[0.1em] text-gold">
          Media
        </span>
        <span aria-hidden="true" className="h-[2px] w-5 bg-gold" />
      </span>
      {showTagline && (
        <span
          className={`mt-1 whitespace-nowrap text-[10px] leading-none tracking-wide ${tagline}`}
        >
          More Guests. Fewer Commissions.
        </span>
      )}
    </span>
  );

  if (!asLink) {
    return <span className={`inline-flex ${className}`}>{inner}</span>;
  }

  return (
    <Link
      href="/"
      aria-label="Revolution Media, more guests, fewer commissions"
      className={`inline-flex rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${className}`}
    >
      {inner}
    </Link>
  );
}

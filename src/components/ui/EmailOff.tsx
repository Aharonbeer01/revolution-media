// Cloudflare Email Obfuscation rewrites plain addresses into "[email protected]".
// It skips anything between <!--email_off--> comments, which JSX cannot emit,
// so these helpers render the address through raw HTML.
const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function EmailText({ email }: { email: string }) {
  return <span dangerouslySetInnerHTML={{ __html: `<!--email_off-->${esc(email)}<!--/email_off-->` }} />;
}

export function EmailLink({
  email,
  href,
  className,
  track,
}: {
  email: string;
  href?: string;
  className?: string;
  track?: string;
}) {
  const h = href ?? `mailto:${email}`;
  const cls = (className ? ` class="${esc(className)}"` : "") + (track ? ` data-track="${esc(track)}"` : "");
  return (
    <span
      dangerouslySetInnerHTML={{
        __html: `<!--email_off--><a href="${esc(h)}"${cls}>${esc(email)}</a><!--/email_off-->`,
      }}
    />
  );
}

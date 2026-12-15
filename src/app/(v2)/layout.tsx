import "@/v2/site.css";
import top from "@/v2/fragments/chrome-top";
import bottom from "@/v2/fragments/chrome-bottom";
import { SITE_JS } from "@/v2/version";
import { getPosts, postsJson } from "@/v2/blog";
import { dmSans, rootMetadata, RootHeadTags, RootBodyTags } from "@/lib/root-shell";

/*
 * Root layout for the rebuilt pages. The markup comes from the approved mockup
 * (design/mockup.html), rendered once by scripts/v2/build.py, so every page is
 * complete HTML from the server. site.js then adds the interactions.
 *
 * This is a separate root layout from app/(classic), so moving between a
 * classic page and a rebuilt page is always a full page load.
 */

export const metadata = rootMetadata;

// The post list below comes from Sanity; refresh it hourly.
export const revalidate = 3600;

export default async function V2Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const posts = await getPosts();
  return (
    <html lang="en" className={dmSans.variable}>
      <head>
        <RootHeadTags />
      </head>
      <body>
        <RootBodyTags />
        <a className="skip" href="#main">
          Skip to main content
        </a>
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: top }} />
        {children}
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: bottom }} />
        <script id="rma-posts" type="application/json" dangerouslySetInnerHTML={{ __html: postsJson(posts) }} />
        <script src={SITE_JS} defer />
      </body>
    </html>
  );
}

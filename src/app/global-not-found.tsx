import type { Metadata } from "next";
import "@/v2/site.css";
import top from "@/v2/fragments/chrome-top";
import bottom from "@/v2/fragments/chrome-bottom";
import { SITE_JS } from "@/v2/version";
import { View } from "@/v2/View";
import { notFoundHtml } from "@/v2/notfound";
import { dmSans, RootHeadTags, RootBodyTags } from "@/lib/root-shell";

/*
 * The 404 page for any address that matches nothing. With two root layouts
 * (classic and v2) there is no shared layout to hold a normal not-found page,
 * so this one is a full document in the rebuilt design.
 */

export const metadata: Metadata = {
  title: "Page not found | Revolution Media Agency",
  robots: { index: false },
};

const html = notFoundHtml;

export default function GlobalNotFound() {
  return (
    <html lang="en" className={dmSans.variable}>
      <head>
        <RootHeadTags />
      </head>
      <body>
        <RootBodyTags />
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: top }} />
        <View view="notfound" html={html} />
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: bottom }} />
        <script src={SITE_JS} defer />
      </body>
    </html>
  );
}

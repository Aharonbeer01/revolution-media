import home from "@/v2/fragments/home";
import { View } from "@/v2/View";
import { getPosts, postRow } from "@/v2/blog";

export const revalidate = 3600;

// The hero film: a button on the hero scene opens it (public/v2/film). Bump the
// versions whenever those files change, so browsers fetch the new copies.
const FILM_CSS = "/v2/film/hero-film.css?v=7916cfd53f";
const FILM_JS = "/v2/film/film.js?v=20dcb95c42";
const FILM_UI = "/v2/film/hero-film.js?v=16aad596ca";

export default async function HomePage() {
  const posts = await getPosts();
  const html = posts.length
    ? home.replace(/(<ul[^>]*id="homePosts"[^>]*>)[\s\S]*?<\/ul>/, (_, open) => open + posts.slice(0, 3).map(postRow).join("") + "</ul>")
    : home;
  return (
    <>
      <link rel="stylesheet" href={FILM_CSS} precedence="default" />
      <View view="home" html={html} />
      <script src={FILM_JS} defer />
      <script src={FILM_UI} defer />
    </>
  );
}

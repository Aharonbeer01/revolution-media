import home from "@/v2/fragments/home";
import { View } from "@/v2/View";
import { getPosts, postRow } from "@/v2/blog";

export const revalidate = 3600;

export default async function HomePage() {
  const posts = await getPosts();
  const html = posts.length
    ? home.replace(/(<ul[^>]*id="homePosts"[^>]*>)[\s\S]*?<\/ul>/, (_, open) => open + posts.slice(0, 3).map(postRow).join("") + "</ul>")
    : home;
  return <View view="home" html={html} />;
}

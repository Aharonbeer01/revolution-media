import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const secret = request.headers.get("x-sanity-webhook-secret");

  if (secret !== process.env.SANITY_REVALIDATE_SECRET) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
  }

  revalidatePath("/blog");
  if (body?.slug?.current) {
    revalidatePath(`/blog/${body.slug.current}`);
  }
  revalidatePath("/sitemap.xml");
  // Every rebuilt page carries the post list (search, home, topic pages, llms.txt).
  revalidatePath("/", "layout");
  revalidatePath("/llms.txt");

  return NextResponse.json({ revalidated: true, now: Date.now() });
}

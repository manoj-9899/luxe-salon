import { createOgImageResponse } from "@/lib/seo/og";

export const runtime = "edge";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const title = searchParams.get("title")?.slice(0, 120) ?? "Luxe Studio";
  const subtitle = searchParams.get("subtitle")?.slice(0, 160) ?? undefined;
  const tag = searchParams.get("tag")?.slice(0, 40) ?? undefined;

  return createOgImageResponse({ title, subtitle, tag });
}

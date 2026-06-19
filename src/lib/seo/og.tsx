import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";
import { localArea } from "@/lib/seo/constants";

export const ogSize = { width: 1200, height: 630 };

export interface OgImageParams {
  title: string;
  subtitle?: string;
  tag?: string;
}

export function buildOgImageUrl(params: OgImageParams): string {
  const search = new URLSearchParams();
  search.set("title", params.title);
  if (params.subtitle) search.set("subtitle", params.subtitle);
  if (params.tag) search.set("tag", params.tag);
  return `/og?${search.toString()}`;
}

export function createOgImageResponse({
  title,
  subtitle,
  tag,
}: OgImageParams): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background:
            "linear-gradient(155deg, #0b0b0b 0%, #141414 45%, #2a2724 100%)",
          padding: 64,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div
            style={{
              fontSize: 22,
              color: "#c9a86a",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            {siteConfig.shortName}
          </div>
          {tag ? (
            <div
              style={{
                fontSize: 18,
                color: "#8a8278",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              {tag}
            </div>
          ) : null}
        </div>

        <div>
          <div
            style={{
              width: 72,
              height: 2,
              background: "#c9a86a",
              marginBottom: 28,
            }}
          />
          <div
            style={{
              fontSize: title.length > 40 ? 52 : 64,
              fontWeight: 400,
              color: "#f7f4ee",
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div
              style={{
                fontSize: 26,
                color: "#c4bdb2",
                marginTop: 20,
                lineHeight: 1.35,
                maxWidth: 900,
              }}
            >
              {subtitle}
            </div>
          ) : null}
        </div>

        <div style={{ fontSize: 20, color: "#8a8278" }}>
          {localArea.neighborhood}, {localArea.city} · {siteConfig.tagline}
        </div>
      </div>
    ),
    { ...ogSize }
  );
}

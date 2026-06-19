import Link from "next/link";
import { GALLERY_CATEGORY_LABELS } from "@/lib/content/mappers";
import type { GalleryCategory } from "@/lib/supabase/types";

export function GalleryFilters({
  searchParams,
}: {
  searchParams: Record<string, string | undefined>;
}) {
  const q = searchParams.q ?? "";
  const category = searchParams.category ?? "all";
  const featured = searchParams.featured ?? "all";
  const status = searchParams.status ?? "active";

  return (
    <form method="get" className="flex flex-wrap gap-3 mb-6 items-end">
      <div className="flex-1 min-w-[160px]">
        <label className="text-[10px] uppercase tracking-wider text-warm-muted block mb-1">
          Search
        </label>
        <input
          name="q"
          defaultValue={q}
          placeholder="Title…"
          className="w-full text-sm rounded-sm border border-warm-300/40 px-3 py-2"
        />
      </div>
      <div>
        <label className="text-[10px] uppercase tracking-wider text-warm-muted block mb-1">
          Category
        </label>
        <select
          name="category"
          defaultValue={category}
          className="text-sm rounded-sm border border-warm-300/40 px-3 py-2"
        >
          <option value="all">All</option>
          {(Object.keys(GALLERY_CATEGORY_LABELS) as GalleryCategory[]).map((c) => (
            <option key={c} value={c}>
              {GALLERY_CATEGORY_LABELS[c]}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="text-[10px] uppercase tracking-wider text-warm-muted block mb-1">
          Status
        </label>
        <select
          name="status"
          defaultValue={status}
          className="text-sm rounded-sm border border-warm-300/40 px-3 py-2"
        >
          <option value="active">Active (on site)</option>
          <option value="inactive">Hidden</option>
          <option value="all">All</option>
        </select>
      </div>
      <div>
        <label className="text-[10px] uppercase tracking-wider text-warm-muted block mb-1">
          Featured
        </label>
        <select
          name="featured"
          defaultValue={featured}
          className="text-sm rounded-sm border border-warm-300/40 px-3 py-2"
        >
          <option value="all">All</option>
          <option value="yes">Featured only</option>
          <option value="no">Not featured</option>
        </select>
      </div>
      <button
        type="submit"
        className="text-xs font-semibold uppercase tracking-wider px-4 py-2 min-h-11 rounded-sm border border-gold/50 text-warm-900 hover:bg-gold/10"
      >
        Filter
      </button>
      {(q || category !== "all" || featured !== "all" || status !== "active") && (
        <Link href="/admin/gallery" className="text-xs text-warm-muted hover:text-gold-text py-2">
          Clear
        </Link>
      )}
    </form>
  );
}

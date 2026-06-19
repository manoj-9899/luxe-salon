import Link from "next/link";
import { SERVICE_CATEGORY_LABELS } from "@/lib/content/mappers";
import type { ServiceCategory } from "@/lib/supabase/types";

export function ServicesFilters({
  searchParams,
}: {
  searchParams: Record<string, string | undefined>;
}) {
  const q = searchParams.q ?? "";
  const category = searchParams.category ?? "all";
  const status = searchParams.status ?? "all";

  return (
    <form method="get" className="flex flex-wrap gap-3 mb-6 items-end">
      <div className="flex-1 min-w-[160px]">
        <label className="text-[10px] uppercase tracking-wider text-warm-muted block mb-1">
          Search
        </label>
        <input
          name="q"
          defaultValue={q}
          placeholder="Name or slug…"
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
          {(Object.keys(SERVICE_CATEGORY_LABELS) as ServiceCategory[]).map((c) => (
            <option key={c} value={c}>
              {SERVICE_CATEGORY_LABELS[c]}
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
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>
      <button
        type="submit"
        className="text-xs font-semibold uppercase tracking-wider px-4 py-2 min-h-11 rounded-sm border border-gold/50 text-warm-900 hover:bg-gold/10"
      >
        Filter
      </button>
      {(q || category !== "all" || status !== "all") && (
        <Link href="/admin/services" className="text-xs text-warm-muted hover:text-gold-text py-2">
          Clear
        </Link>
      )}
    </form>
  );
}

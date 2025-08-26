import { useEffect, useMemo, useState } from "react";
import type { DataShape, Movie } from "../types";

/**
 * useTvData
 *
 * Fetches TV/movie JSON payload and derives UI-friendly state:
 * - `data`: the raw server response (Featured + Tending/Trending lists)
 * - `featured`: the item shown in the hero (starts as Featured + first video's url)
 * - `list`: sorted trending items (most recent first), with "last seen" bubbled to top
 * - `loading` / `error`: network state
 *
 * Implementation details:
 * - Uses an abort/guard flag (`cancelled`) to avoid setting state after unmount.
 * - Allows overriding `url` for tests or alternative endpoints.
 *
 * @param url the JSON endpoint to fetch (default: "/data/data.json")
 * @returns {object} { data, list, featured, setFeatured, loading, error }
 */
export function useTvData(url: string = "/data/data.json") {
  const [data, setData] = useState<DataShape | null>(null);
  const [featured, setFeatured] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    // Kick off fetch
    fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((json: DataShape) => {
        if (cancelled) return;

        setData(json);

        const first = (json.TendingNow ?? json.TrendingNow ?? [])[0];

        setFeatured({ ...json.Featured, VideoUrl: first?.VideoUrl });
      })
      .catch((e) => {
        if (!cancelled) setError(e);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [url]);

  /**
   * Derived "list" for the carousel:
   * - Prefer TendingNow, else TrendingNow
   * - Sort by Date (descending)
   * - If a "last_seen_id" exists in sessionStorage, bubble it to the front
   * - Limit to 50 items for UI performance
   */
  const list = useMemo(() => {
    if (!data) return [];

    const raw = data.TendingNow ?? data.TrendingNow ?? [];

    const sorted = [...raw].sort(
      (a, b) =>
        new Date(b.Date ?? "").valueOf() - new Date(a.Date ?? "").valueOf()
    );

    const lastSeen = sessionStorage.getItem("last_seen_id");
    if (lastSeen) {
      const idx = sorted.findIndex((x) => String(x.Id) === String(lastSeen));
      if (idx > -1) {
        const [item] = sorted.splice(idx, 1);
        sorted.unshift(item);
      }
    }

    return sorted.slice(0, 50);
  }, [data]);

  return { data, list, featured, setFeatured, loading, error };
}

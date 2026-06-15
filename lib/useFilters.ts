"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FilterState, parseFilters } from "./filters";

/**
 * Reads filter state from the URL search params and returns helpers that write
 * changes back to the URL (so filters are shareable / bookmarkable). All filter
 * state lives in the URL — there is no separate React state to keep in sync.
 */
export function useFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const filters: FilterState = useMemo(
    () => parseFilters(new URLSearchParams(searchParams.toString())),
    [searchParams]
  );

  const commit = useCallback(
    (params: URLSearchParams) => {
      const qs = params.toString();
      router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [router, pathname]
  );

  const setParam = useCallback(
    (key: string, value: string | null) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value === null || value === "") params.delete(key);
      else params.set(key, value);
      commit(params);
    },
    [searchParams, commit]
  );

  const toggleInList = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      const current = (params.get(key)?.split(",").filter(Boolean) ?? []) as string[];
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      if (next.length) params.set(key, next.join(","));
      else params.delete(key);
      commit(params);
    },
    [searchParams, commit]
  );

  const clearAll = useCallback(() => {
    commit(new URLSearchParams());
  }, [commit]);

  return { filters, setParam, toggleInList, clearAll };
}

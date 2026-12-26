import {
  getPeriodBounds,
  isDashboardRange,
  isYmd,
  parseDashboardRange,
  type DashboardRange,
  type PeriodBounds,
} from "@/app/dashboard/_data/date-range"

export type StatsRangeParse =
  | { ok: true; range: DashboardRange; from?: string; to?: string; bounds: PeriodBounds }
  | { ok: false; error: string }

export function parseDashboardStatsParams(searchParams: URLSearchParams): StatsRangeParse {
  const rangeParam = searchParams.get("range")
  const fromParam = searchParams.get("from") ?? undefined
  const toParam = searchParams.get("to") ?? undefined

  if (rangeParam && !isDashboardRange(rangeParam)) {
    return { ok: false, error: "Invalid range" }
  }
  if (fromParam && !isYmd(fromParam)) {
    return { ok: false, error: "Invalid from date" }
  }
  if (toParam && !isYmd(toParam)) {
    return { ok: false, error: "Invalid to date" }
  }

  const range = parseDashboardRange(rangeParam)
  const bounds = getPeriodBounds(range, fromParam, toParam)
  return { ok: true, range, from: fromParam, to: toParam, bounds }
}

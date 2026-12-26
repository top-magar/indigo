"use client"

import { useTransition } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { Calendar } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { DateRangePicker } from "@/components/ui/date-range-picker"
import { formatLocalYmd, parseLocalYmd, type DashboardRange } from "../_data/date-range"

const RANGE_OPTIONS: Array<{ value: DashboardRange; label: string }> = [
  { value: "today", label: "Today" },
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last 90 days" },
  { value: "month", label: "This month" },
  { value: "custom", label: "Custom" },
]

interface DashboardDateRangeFilterProps {
  range: DashboardRange
  from?: string
  to?: string
}

export function DashboardDateRangeFilter({ range, from, to }: DashboardDateRangeFilterProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()

  const updateParams = (next: Record<string, string | undefined>) => {
    const params = new URLSearchParams(searchParams.toString())
    for (const [key, value] of Object.entries(next)) {
      if (!value) params.delete(key)
      else params.set(key, value)
    }
    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`)
    })
  }

  return (
    <div className={`flex flex-wrap items-center gap-2 ${isPending ? "opacity-70" : ""}`}>
      <Select
        value={range}
        onValueChange={(value) => {
          if (value === "custom") {
            updateParams({ range: "custom", from, to })
            return
          }
          updateParams({ range: value, from: undefined, to: undefined })
        }}
      >
        <SelectTrigger className="h-8 w-[160px] rounded-lg bg-card" aria-label="Date range">
          <Calendar className="size-3.5" />
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {RANGE_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {range === "custom" && (
        <DateRangePicker
          size="sm"
          align="end"
          disableFutureDates
          showClear={false}
          presets={["today", "7d", "30d", "90d"]}
          className="rounded-lg"
          value={{
            from: from ? parseLocalYmd(from) : undefined,
            to: to ? parseLocalYmd(to) : undefined,
            preset: "custom",
          }}
          onChange={(value) => {
            if (!value.from || !value.to) return
            updateParams({
              range: "custom",
              from: formatLocalYmd(value.from),
              to: formatLocalYmd(value.to),
            })
          }}
        />
      )}
    </div>
  )
}

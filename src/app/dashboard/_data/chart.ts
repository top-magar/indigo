import { eachZonedDay, formatChartLabel } from "./date-range"

export interface ChartPoint {
  date: string
  current: number
  previous: number
  currentOrders: number
  previousOrders: number
}

export function alignChartSeries(
  from: Date,
  to: Date,
  previousFrom: Date,
  previousTo: Date,
  currentSeries: Array<{ day: string; revenue: number; orders: number }>,
  previousSeries: Array<{ day: string; revenue: number; orders: number }>,
): ChartPoint[] {
  const currentDays = eachZonedDay(from, to)
  const previousDays = eachZonedDay(previousFrom, previousTo)
  const currentMap = new Map(currentSeries.map((row) => [row.day, row]))
  const previousMap = new Map(previousSeries.map((row) => [row.day, row]))

  return currentDays.map((day, index) => {
    const previousDay = previousDays[index]
    const current = currentMap.get(day)
    const previous = previousDay ? previousMap.get(previousDay) : undefined
    return {
      date: formatChartLabel(day),
      current: Number(current?.revenue ?? 0),
      previous: Number(previous?.revenue ?? 0),
      currentOrders: Number(current?.orders ?? 0),
      previousOrders: Number(previous?.orders ?? 0),
    }
  })
}

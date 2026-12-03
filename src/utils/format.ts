const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

/** "08/23/1996" or "1996-08-23" -> "August 23, 1996" (the API returns both). */
export function formatDateOfBirth(value: string): string {
  const us = value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/)
  const iso = value.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/)
  const [month, day, year] = us
    ? [us[1], us[2], us[3]].map(Number)
    : iso
      ? [iso[2], iso[3], iso[1]].map(Number)
      : []
  if (!month || !day || !year || month > 12) return value
  return `${MONTHS[month - 1]} ${day}, ${year}`
}

/** "October", 2023 -> "Oct, 2023" */
export function formatChartMonth(month: string, year: number): string {
  return `${month.slice(0, 3)}, ${year}`
}

/** Index of a month name, for sorting diagnosis history chronologically. */
export function monthIndex(month: string): number {
  return MONTHS.indexOf(month)
}

export type Trend = 'up' | 'down' | 'normal'

export function levelTrend(level: string): Trend {
  const l = level.toLowerCase()
  if (l.includes('higher')) return 'up'
  if (l.includes('lower')) return 'down'
  return 'normal'
}

import * as XLSX from 'xlsx'

type DateInput = string | number | Date | null | undefined

function pad(value: number) {
  return String(value).padStart(2, '0')
}

function toIsoDate(year: number, month: number, day: number) {
  return `${year}-${pad(month)}-${pad(day)}`
}

function parseDateString(value: string): string | undefined {
  const trimmed = value.trim()
  if (!trimmed) {
    return undefined
  }

  const isoMatch = trimmed.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/)
  if (isoMatch) {
    return toIsoDate(Number(isoMatch[1]), Number(isoMatch[2]), Number(isoMatch[3]))
  }

  const esMatch = trimmed.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/)
  if (esMatch) {
    return toIsoDate(Number(esMatch[3]), Number(esMatch[2]), Number(esMatch[1]))
  }

  const parsed = new Date(trimmed)
  if (!Number.isNaN(parsed.getTime())) {
    return toIsoDate(parsed.getFullYear(), parsed.getMonth() + 1, parsed.getDate())
  }

  return trimmed
}

export function normalizeDateValue(value: DateInput): string | undefined {
  if (value === null || value === undefined || value === '') {
    return undefined
  }

  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) {
      return undefined
    }

    return toIsoDate(value.getFullYear(), value.getMonth() + 1, value.getDate())
  }

  if (typeof value === 'number') {
    const parsed = XLSX.SSF.parse_date_code(value)
    return parsed ? toIsoDate(parsed.y, parsed.m, parsed.d) : String(value)
  }

  return parseDateString(String(value))
}

export function formatDisplayDate(value: DateInput): string {
  const normalized = normalizeDateValue(value)
  if (!normalized) {
    return '-'
  }

  const match = normalized.match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (!match) {
    return normalized
  }

  return `${match[3]}/${match[2]}/${match[1]}`
}

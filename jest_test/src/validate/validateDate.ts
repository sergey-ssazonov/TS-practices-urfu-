export type ValidationResult = string | null

export const validateDate = (value: string, now: Date = new Date()): ValidationResult => {
  const trimmed = value.trim()
  if (trimmed.length === 0) return null

  const match = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(trimmed)
  if (!match) return 'Введите дату в формате ДД.ММ.ГГГГ'

  const day = Number(match[1])
  const month = Number(match[2])
  const year = Number(match[3])

  const candidate = new Date(year, month - 1, day)
  if (
    Number.isNaN(candidate.getTime()) ||
    candidate.getFullYear() !== year ||
    candidate.getMonth() !== month - 1 ||
    candidate.getDate() !== day
  ) {
    return 'Введите корректную дату'
  }

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const candidateAtMidnight = new Date(year, month - 1, day)

  if (candidateAtMidnight < today) return 'Дата не может быть раньше текущей'

  return null
}

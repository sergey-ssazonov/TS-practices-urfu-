export type ValidationResult = string | null;

export const validateCity = (value: string): ValidationResult => {
  const trimmed = value.trim();
  if (trimmed.length === 0) return 'Введите город или страну';

  if (trimmed.includes('\\')) return 'Недопустимые символы в названии';

  const allowed = /^[\p{L}\p{M} .\-!'’]+$/u;
  if (!allowed.test(trimmed)) return 'Недопустимые символы в названии';

  return null;
};

import { validateCity } from './validateCity';

describe('validateCity', () => {
  test('выдаёт предупреждение, если есть экранирование', () => {
    expect(validateCity('New\\York')).toBe('Недопустимые символы в названии');
  });

  test('пропускает название с восклицательным знаком или дефисами (Saint-Louis-du-Ha! Ha!)', () => {
    expect(validateCity('Saint-Louis-du-Ha! Ha!')).toBeNull();
  });

  test('пропускает название со спецсимволами (Ağrı)', () => {
    expect(validateCity('Ağrı')).toBeNull();
  });

  test('пропускает название из одной буквы', () => {
    expect(validateCity('A')).toBeNull();
  });
});

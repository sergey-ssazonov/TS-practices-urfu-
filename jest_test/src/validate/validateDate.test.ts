import { validateDate } from './validateDate';

describe('validateDate', () => {
  test('пропускает дату в виде ДД.ММ.ГГГГ', () => {
    const now = new Date(2025, 0, 10);
    expect(validateDate('11.01.2025', now)).toBeNull();
  });

  test('не пропускает спецсимволы', () => {
    const now = new Date(2025, 0, 10);
    expect(validateDate('!!.$$....', now)).not.toBeNull();
  });

  test('не пропускает буквенные значения', () => {
    const now = new Date(2025, 0, 10);
    expect(validateDate('aa.bb.cccc', now)).not.toBeNull();
  });

  test('выдаёт предупреждение, если дата раньше текущей', () => {
    const now = new Date(2025, 0, 10);
    expect(validateDate('09.01.2025', now)).toBe(
      'Дата не может быть раньше текущей'
    );
  });
});

import { useMemo, useState } from 'react';
import { validateCity } from './validate/validateCity';
import { validateDate } from './validate/validateDate';

type SearchFormState = {
  city: string;
  checkIn: string;
  checkOut: string;
};

type SearchFormTouched = {
  city: boolean;
  checkIn: boolean;
  checkOut: boolean;
};

type Accommodation = {
  id: string;
  city: string;
  title: string;
};

const ACCOMMODATIONS: Accommodation[] = [
  { id: '1', city: 'Paris', title: 'Cozy studio near center' },
  { id: '2', city: 'Paris', title: 'Modern apartment with balcony' },
  { id: '3', city: 'Berlin', title: 'Quiet room close to метро' },
  { id: '4', city: 'Ağrı', title: 'City view apartment' },
  {
    id: '5',
    city: 'Saint-Louis-du-Ha! Ha!',
    title: 'Small house by the river',
  },
];

const maskDateInput = (raw: string): string => {
  const digits = raw.replace(/\D/g, '').slice(0, 8);
  const dd = digits.slice(0, 2);
  const mm = digits.slice(2, 4);
  const yyyy = digits.slice(4, 8);

  if (digits.length <= 2) return dd;
  if (digits.length <= 4) return `${dd}.${mm}`;
  return `${dd}.${mm}.${yyyy}`;
};

function App() {
  const [form, setForm] = useState<SearchFormState>({
    city: '',
    checkIn: '',
    checkOut: '',
  });
  const [touched, setTouched] = useState<SearchFormTouched>({
    city: false,
    checkIn: false,
    checkOut: false,
  });
  const [submitted, setSubmitted] = useState<SearchFormState | null>(null);

  const errors = useMemo(() => {
    return {
      city: validateCity(form.city),
      checkIn: validateDate(form.checkIn),
      checkOut: validateDate(form.checkOut),
    };
  }, [form.city, form.checkIn, form.checkOut]);

  const canSubmit = errors.city === null;

  const results = useMemo(() => {
    if (!submitted) return [];

    const q = submitted.city.trim().toLocaleLowerCase();
    return ACCOMMODATIONS.filter((a) => a.city.toLocaleLowerCase().includes(q));
  }, [submitted]);

  return (
    <div style={{ width: 'min(900px, 100%)', padding: 24 }}>
      <h1 style={{ marginTop: 0 }}>Бронирование жилья</h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setTouched({ city: true, checkIn: true, checkOut: true });

          if (!canSubmit) return;
          if (errors.checkIn !== null) return;
          if (errors.checkOut !== null) return;

          setSubmitted(form);
        }}
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr auto',
          gap: 12,
          alignItems: 'start',
        }}
      >
        <div style={{ display: 'grid', gap: 6 }}>
          <label>
            Место (город или страна)
            <input
              value={form.city}
              onChange={(e) => setForm((s) => ({ ...s, city: e.target.value }))}
              onBlur={() => setTouched((t) => ({ ...t, city: true }))}
              placeholder="Например, Paris"
              style={{ display: 'block', width: '100%', padding: '10px 12px' }}
            />
          </label>
          {touched.city && errors.city && (
            <div style={{ color: '#d32f2f', fontSize: 12 }}>{errors.city}</div>
          )}
        </div>

        <div style={{ display: 'grid', gap: 6 }}>
          <label>
            Дата заезда
            <input
              value={form.checkIn}
              onChange={(e) =>
                setForm((s) => ({
                  ...s,
                  checkIn: maskDateInput(e.target.value),
                }))
              }
              onBlur={() => setTouched((t) => ({ ...t, checkIn: true }))}
              inputMode="numeric"
              placeholder="ДД.ММ.ГГГГ"
              style={{ display: 'block', width: '100%', padding: '10px 12px' }}
            />
          </label>
          {touched.checkIn && errors.checkIn && (
            <div style={{ color: '#d32f2f', fontSize: 12 }}>
              {errors.checkIn}
            </div>
          )}
        </div>

        <div style={{ display: 'grid', gap: 6 }}>
          <label>
            Дата выезда
            <input
              value={form.checkOut}
              onChange={(e) =>
                setForm((s) => ({
                  ...s,
                  checkOut: maskDateInput(e.target.value),
                }))
              }
              onBlur={() => setTouched((t) => ({ ...t, checkOut: true }))}
              inputMode="numeric"
              placeholder="ДД.ММ.ГГГГ"
              style={{ display: 'block', width: '100%', padding: '10px 12px' }}
            />
          </label>
          {touched.checkOut && errors.checkOut && (
            <div style={{ color: '#d32f2f', fontSize: 12 }}>
              {errors.checkOut}
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={!canSubmit}
          style={{ height: 42, marginTop: 22 }}
        >
          Найти
        </button>
      </form>

      <div style={{ marginTop: 24 }}>
        <h2 style={{ margin: '0 0 12px' }}>Результаты</h2>

        {!submitted && <div>Введите локацию и нажмите «Найти».</div>}

        {submitted && results.length === 0 && (
          <div>Ничего не найдено для «{submitted.city}».</div>
        )}

        {results.length > 0 && (
          <ul style={{ margin: 0, paddingLeft: 18 }}>
            {results.map((r) => (
              <li key={r.id}>
                <div style={{ fontWeight: 600 }}>{r.title}</div>
                <div style={{ opacity: 0.8, fontSize: 13 }}>{r.city}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;

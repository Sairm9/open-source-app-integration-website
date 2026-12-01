import { useState } from 'react';
import { Ruler, ArrowRightLeft } from 'lucide-react';

type Category = 'length' | 'weight' | 'temperature';

const units: Record<Category, { value: string; label: string }[]> = {
  length: [
    { value: 'm', label: 'Meters' },
    { value: 'km', label: 'Kilometers' },
    { value: 'cm', label: 'Centimeters' },
    { value: 'mi', label: 'Miles' },
    { value: 'ft', label: 'Feet' },
  ],
  weight: [
    { value: 'kg', label: 'Kilograms' },
    { value: 'g', label: 'Grams' },
    { value: 'lb', label: 'Pounds' },
    { value: 'oz', label: 'Ounces' },
  ],
  temperature: [
    { value: 'c', label: 'Celsius' },
    { value: 'f', label: 'Fahrenheit' },
    { value: 'k', label: 'Kelvin' },
  ],
};

const toBase: Record<Category, Record<string, number>> = {
  length: { m: 1, km: 1000, cm: 0.01, mi: 1609.344, ft: 0.3048 },
  weight: { kg: 1, g: 0.001, lb: 0.45359237, oz: 0.028349523 },
  temperature: { c: 1, f: 1, k: 1 },
};

function convert(cat: Category, from: string, to: string, amount: number): number {
  if (cat === 'temperature') {
    let celsius: number;
    if (from === 'c') celsius = amount;
    else if (from === 'f') celsius = (amount - 32) * (5 / 9);
    else celsius = amount - 273.15;
    if (to === 'c') return celsius;
    if (to === 'f') return celsius * (9 / 5) + 32;
    return celsius + 273.15;
  }
  return (amount * toBase[cat][from]) / toBase[cat][to];
}

export default function Converter() {
  const [cat, setCat] = useState<Category>('length');
  const [from, setFrom] = useState('m');
  const [to, setTo] = useState('ft');
  const [amount, setAmount] = useState('1');

  const num = parseFloat(amount);
  const result = !isNaN(num) ? convert(cat, from, to, num) : null;

  const switchCat = (c: Category) => {
    setCat(c);
    setFrom(units[c][0].value);
    setTo(units[c][1].value);
  };

  const fmt = (n: number) =>
    Math.abs(n) >= 1e6 || (Math.abs(n) < 1e-4 && n !== 0)
      ? n.toExponential(4)
      : parseFloat(n.toFixed(6)).toLocaleString(undefined, { maximumFractionDigits: 6 });

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-400/15 text-emerald-400 ring-1 ring-emerald-400/40">
          <Ruler size={18} />
        </span>
        <div>
          <h1 className="text-3xl sm:text-4xl">Unit Converter</h1>
          <p className="text-sm text-slate-400">Length, weight and temperature — instant results.</p>
        </div>
      </div>

      <div className="glass mx-auto mt-10 max-w-2xl rounded-xl p-6">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(units) as Category[]).map((c) => (
            <button
              key={c}
              onClick={() => switchCat(c)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium capitalize transition-colors ${
                cat === c
                  ? 'bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-400/40'
                  : 'bg-white/5 text-slate-400 ring-1 ring-white/10 hover:text-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-end gap-3">
          <div>
            <label className="text-xs font-medium text-slate-400">Amount</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white focus:border-emerald-400/50 focus:outline-none"
            />
            <select
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="mt-2 w-full rounded-lg border border-white/10 bg-[#11161d] px-3 py-2.5 text-sm text-white focus:border-emerald-400/50 focus:outline-none"
            >
              {units[cat].map((u) => (
                <option key={u.value} value={u.value}>{u.label}</option>
              ))}
            </select>
          </div>
          <div className="pb-11 text-slate-500 sm:pb-12">
            <ArrowRightLeft size={18} />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-400">Result</label>
            <div className="mt-1.5 w-full truncate rounded-lg border border-emerald-400/20 bg-emerald-400/5 px-3 py-2.5 font-mono text-sm text-emerald-300">
              {result === null ? '—' : fmt(result)}
            </div>
            <select
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="mt-2 w-full rounded-lg border border-white/10 bg-[#11161d] px-3 py-2.5 text-sm text-white focus:border-emerald-400/50 focus:outline-none"
            >
              {units[cat].map((u) => (
                <option key={u.value} value={u.value}>{u.label}</option>
              ))}
            </select>
          </div>
        </div>

        {result !== null && !isNaN(num) && (
          <p className="mt-6 text-center text-sm text-slate-400">
            {fmt(num)} {units[cat].find((u) => u.value === from)?.label.toLowerCase()} ={' '}
            <span className="font-medium text-white">{fmt(result)} {units[cat].find((u) => u.value === to)?.label.toLowerCase()}</span>
          </p>
        )}
      </div>
    </div>
  );
}

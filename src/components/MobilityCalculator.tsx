import React, { useEffect, useMemo, useState } from 'react';
import { Leaf, Fuel, Car, CalendarClock, SlidersHorizontal, Info } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { Reveal } from './Reveal';

const AnimatedNumber: React.FC<{ value: number; decimals?: number; prefix?: string; suffix?: string }> = ({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
}) => {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    const start = display;
    const diff = value - start;
    if (Math.abs(diff) < 0.01) {
      setDisplay(value);
      return;
    }

    const duration = 380;
    const startTime = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setDisplay(start + diff * eased);
      if (elapsed < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const formatted = display.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

type CurrencyKey = 'INR' | 'USD' | 'EUR';

const CURRENCY_CONFIG: Record<CurrencyKey, { symbol: string; defaultFuelCostPerKm: number; label: string }> = {
  INR: { symbol: '₹', defaultFuelCostPerKm: 8.5, label: 'INR (₹/km)' },
  USD: { symbol: '$', defaultFuelCostPerKm: 0.14, label: 'USD ($/km)' },
  EUR: { symbol: '€', defaultFuelCostPerKm: 0.15, label: 'EUR (€/km)' },
};

export const MobilityCalculator: React.FC = () => {
  const [distanceKm, setDistanceKm] = useState(6);
  const [journeysPerWeek, setJourneysPerWeek] = useState(10);
  const [durationWeeks, setDurationWeeks] = useState(52);
  const [carEmissionGPerKm, setCarEmissionGPerKm] = useState(170);
  const [currency, setCurrency] = useState<CurrencyKey>('INR');
  const [fuelCostPerKm, setFuelCostPerKm] = useState(CURRENCY_CONFIG.INR.defaultFuelCostPerKm);
  const [showAssumptions, setShowAssumptions] = useState(false);

  const handleCurrencyChange = (next: CurrencyKey) => {
    setCurrency(next);
    setFuelCostPerKm(CURRENCY_CONFIG[next].defaultFuelCostPerKm);
  };

  const results = useMemo(() => {
    const periodJourneys = journeysPerWeek * durationWeeks;
    const periodDistanceKm = distanceKm * periodJourneys;
    const carCo2Kg = (periodDistanceKm * carEmissionGPerKm) / 1000;
    const cycleDirectCo2Kg = 0; // Tailpipe emissions during ride
    const avoidedCo2Kg = carCo2Kg - cycleDirectCo2Kg;
    const avoidedFuelCost = periodDistanceKm * fuelCostPerKm;

    const annualJourneys = journeysPerWeek * 52;
    const annualDistanceKm = distanceKm * annualJourneys;
    const annualCo2AvoidedKg = (annualDistanceKm * carEmissionGPerKm) / 1000;
    const annualFuelCostAvoided = annualDistanceKm * fuelCostPerKm;

    return {
      periodJourneys,
      periodDistanceKm,
      carCo2Kg,
      cycleDirectCo2Kg,
      avoidedCo2Kg,
      avoidedFuelCost,
      annualJourneys,
      annualDistanceKm,
      annualCo2AvoidedKg,
      annualFuelCostAvoided,
    };
  }, [distanceKm, journeysPerWeek, durationWeeks, carEmissionGPerKm, fuelCostPerKm]);

  const chartData = [
    {
      mode: 'Conventional Private Car',
      'Tailpipe CO2 (kg)': Number(results.carCo2Kg.toFixed(1)),
    },
    {
      mode: 'Bicycle (Direct Ride)',
      'Tailpipe CO2 (kg)': 0,
    },
  ];

  const currSym = CURRENCY_CONFIG[currency].symbol;

  return (
    <section
      id="sustainability"
      className="bg-[#123C32] py-16 sm:py-24 text-[#F5F6EF]"
      aria-labelledby="sustainability-heading"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-3xl">
              <span className="inline-block rounded-full bg-[#C5F36A] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#123C32]">
                Sustainable Mobility Calculator
              </span>
              <h2
                id="sustainability-heading"
                className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F5F6EF]"
              >
                What Difference Can Cycling Make?
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#DDE8DC] leading-relaxed">
                Explore illustrative tailpipe CO₂ and fuel-cost differences when everyday short car
                trips shift onto safe bicycle corridors. Adjust emission factors and fuel rates to
                match local vehicle conditions.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAssumptions((prev) => !prev)}
              aria-expanded={showAssumptions}
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#C5F36A]/40 bg-[#172321] px-4 py-2.5 text-xs font-bold text-[#C5F36A] hover:bg-[#1e2d2a] transition-colors"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              {showAssumptions ? 'Hide Configurable Factors' : 'Configure Emission & Fuel Factors'}
            </button>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls */}
          <div className="lg:col-span-5 rounded-3xl border border-white/15 bg-[#172321] p-6 sm:p-7 space-y-6">
            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="calc-distance"
                  className="font-display text-sm font-bold text-[#F5F6EF]"
                >
                  Single Journey Distance (km)
                </label>
                <span className="rounded-lg bg-[#123C32] px-2.5 py-1 text-sm font-extrabold text-[#C5F36A]">
                  {distanceKm} km
                </span>
              </div>
              <input
                id="calc-distance"
                type="range"
                min={0.5}
                max={25}
                step={0.5}
                value={distanceKm}
                onChange={(e) => setDistanceKm(Number(e.target.value))}
                className="cycle-slider mt-3 w-full"
              />
              <div className="mt-1 flex justify-between text-[11px] text-[#DDE8DC]">
                <span>0.5 km</span>
                <span>12.5 km</span>
                <span>25 km</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="calc-journeys"
                  className="font-display text-sm font-bold text-[#F5F6EF]"
                >
                  Journeys Per Week
                </label>
                <span className="rounded-lg bg-[#123C32] px-2.5 py-1 text-sm font-extrabold text-[#C5F36A]">
                  {journeysPerWeek} trips/wk
                </span>
              </div>
              <input
                id="calc-journeys"
                type="range"
                min={1}
                max={28}
                step={1}
                value={journeysPerWeek}
                onChange={(e) => setJourneysPerWeek(Number(e.target.value))}
                className="cycle-slider mt-3 w-full"
              />
              <div className="mt-1 flex justify-between text-[11px] text-[#DDE8DC]">
                <span>1 trip</span>
                <span>10 (5 round trips)</span>
                <span>28 trips</span>
              </div>
            </div>

            <div>
              <span className="block font-display text-sm font-bold text-[#F5F6EF]">
                Comparison Period
              </span>
              <div className="mt-2.5 grid grid-cols-4 gap-2">
                {[
                  { label: '1 Month', weeks: 4 },
                  { label: '6 Months', weeks: 26 },
                  { label: '1 Year', weeks: 52 },
                  { label: '3 Years', weeks: 156 },
                ].map((preset) => (
                  <button
                    key={preset.weeks}
                    type="button"
                    onClick={() => setDurationWeeks(preset.weeks)}
                    className={`rounded-xl py-2 text-xs font-bold transition-colors ${
                      durationWeeks === preset.weeks
                        ? 'bg-[#C5F36A] text-[#123C32]'
                        : 'bg-white/10 text-[#F5F6EF] hover:bg-white/20'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between gap-3">
                <label htmlFor="calc-weeks" className="text-xs text-[#DDE8DC]">
                  Custom weeks:
                </label>
                <input
                  id="calc-weeks"
                  type="number"
                  min={1}
                  max={520}
                  value={durationWeeks}
                  onChange={(e) =>
                    setDurationWeeks(Math.max(1, Math.min(520, Number(e.target.value) || 1)))
                  }
                  className="w-24 rounded-lg border border-white/20 bg-[#123C32] px-3 py-1.5 text-sm font-bold text-[#F5F6EF]"
                />
              </div>
            </div>

            {showAssumptions && (
              <div className="rounded-2xl border border-[#C5F36A]/30 bg-[#123C32]/85 p-4 space-y-4">
                <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#C5F36A]">
                  Configurable Assumptions
                </h3>
                <div>
                  <label htmlFor="calc-ef" className="block text-xs font-semibold text-[#F5F6EF]">
                    Baseline Car Emission Factor (g CO₂ / passenger-km)
                  </label>
                  <div className="mt-1.5 flex items-center gap-2">
                    <input
                      id="calc-ef"
                      type="number"
                      min={50}
                      max={400}
                      step={5}
                      value={carEmissionGPerKm}
                      onChange={(e) =>
                        setCarEmissionGPerKm(Math.max(50, Math.min(400, Number(e.target.value) || 50)))
                      }
                      className="w-28 rounded-lg border border-white/20 bg-[#172321] px-3 py-1.5 text-sm font-bold text-[#C5F36A]"
                    />
                    <div className="flex flex-wrap gap-1">
                      {[
                        { label: 'Compact (135)', val: 135 },
                        { label: 'Midsize (170)', val: 170 },
                        { label: 'SUV (230)', val: 230 },
                      ].map((p) => (
                        <button
                          key={p.val}
                          type="button"
                          onClick={() => setCarEmissionGPerKm(p.val)}
                          className="rounded-md bg-white/10 px-2 py-1 text-[11px] font-semibold text-[#DDE8DC] hover:bg-white/20"
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="calc-fuel" className="text-xs font-semibold text-[#F5F6EF]">
                      Fuel Cost ({CURRENCY_CONFIG[currency].label})
                    </label>
                    <div className="flex gap-1">
                      {(['INR', 'USD', 'EUR'] as CurrencyKey[]).map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => handleCurrencyChange(c)}
                          className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                            currency === c
                              ? 'bg-[#C5F36A] text-[#123C32]'
                              : 'bg-white/10 text-[#DDE8DC]'
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                  <input
                    id="calc-fuel"
                    type="number"
                    min={0}
                    max={100}
                    step={0.05}
                    value={fuelCostPerKm}
                    onChange={(e) => setFuelCostPerKm(Math.max(0, Number(e.target.value) || 0))}
                    className="mt-1.5 w-32 rounded-lg border border-white/20 bg-[#172321] px-3 py-1.5 text-sm font-bold text-[#C5F36A]"
                  />
                </div>
              </div>
            )}

            {/* Assumptions disclaimer */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-[#DDE8DC] leading-relaxed">
              <div className="flex items-start gap-2">
                <Info className="h-4 w-4 shrink-0 text-[#C5F36A] mt-0.5" aria-hidden="true" />
                <div>
                  <strong className="text-[#F5F6EF]">Illustrative Model Notice:</strong> Estimates
                  assume 100% single-occupant private car trip substitution at{' '}
                  <strong className="text-[#C5F36A]">{carEmissionGPerKm} g CO₂/km</strong> and{' '}
                  <strong className="text-[#C5F36A]">
                    {currSym}
                    {fuelCostPerKm}/km
                  </strong>{' '}
                  fuel expenditure, comparing tailpipe CO₂ only (excluding bicycle manufacturing).
                  Real savings vary with vehicle efficiency, fuel type, and occupancy.
                </div>
              </div>
            </div>
          </div>

          {/* Results & Chart */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#F5F6EF] p-5 text-[#172321] shadow-md">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#4E5955]">
                    Potential Tailpipe CO₂ Avoided
                  </span>
                  <Leaf className="h-5 w-5 text-[#123C32]" aria-hidden="true" />
                </div>
                <div className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#123C32]">
                  <AnimatedNumber value={results.avoidedCo2Kg} decimals={1} suffix=" kg" />
                </div>
                <p className="mt-1 text-xs text-[#4E5955]">
                  Over {durationWeeks} weeks ({results.periodDistanceKm.toLocaleString()} km cycled)
                </p>
              </div>

              <div className="rounded-2xl bg-[#C5F36A] p-5 text-[#123C32] shadow-md">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#123C32]/80">
                    Approx. Fuel Cost Avoided
                  </span>
                  <Fuel className="h-5 w-5 text-[#123C32]" aria-hidden="true" />
                </div>
                <div className="mt-2 font-display text-3xl sm:text-4xl font-extrabold">
                  <AnimatedNumber
                    value={results.avoidedFuelCost}
                    decimals={currency === 'INR' ? 0 : 2}
                    prefix={currSym}
                  />
                </div>
                <p className="mt-1 text-xs text-[#123C32]/85">
                  Direct fuel expense saved vs. solo driving
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-[#172321] p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#DDE8DC]">
                    Annualised Impact (52 Weeks)
                  </span>
                  <CalendarClock className="h-5 w-5 text-[#C5F36A]" aria-hidden="true" />
                </div>
                <div className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#F5F6EF]">
                  <AnimatedNumber value={results.annualCo2AvoidedKg} decimals={0} suffix=" kg CO₂/yr" />
                </div>
                <p className="mt-1 text-xs text-[#DDE8DC]">
                  ~{currSym}
                  {results.annualFuelCostAvoided.toLocaleString(undefined, {
                    maximumFractionDigits: currency === 'INR' ? 0 : 2,
                  })}{' '}
                  fuel avoided per year
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-[#172321] p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#DDE8DC]">
                    Car Journeys Replaced
                  </span>
                  <Car className="h-5 w-5 text-[#C5F36A]" aria-hidden="true" />
                </div>
                <div className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#F5F6EF]">
                  <AnimatedNumber value={results.periodJourneys} suffix=" trips" />
                </div>
                <p className="mt-1 text-xs text-[#DDE8DC]">
                  {results.annualJourneys.toLocaleString()} solo car trips replaced annually
                </p>
              </div>
            </div>

            {/* Visual comparison chart */}
            <div className="rounded-3xl border border-white/15 bg-[#F5F6EF] p-6 text-[#172321] shadow-md">
              <h3 className="font-display text-lg font-bold text-[#172321]">
                Period Comparison: Conventional Private Car vs. Cycling
              </h3>
              <p className="mt-1 text-xs text-[#4E5955]">
                Illustrative operational tailpipe CO₂ emissions across{' '}
                {results.periodDistanceKm.toLocaleString()} km in {durationWeeks} weeks.
              </p>

              <div className="mt-4 h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={chartData}
                    layout="vertical"
                    margin={{ top: 8, right: 24, left: 20, bottom: 8 }}
                  >
                    <XAxis type="number" tick={{ fontSize: 12, fill: '#172321' }} unit=" kg" />
                    <YAxis
                      type="category"
                      dataKey="mode"
                      width={150}
                      tick={{ fontSize: 12, fontWeight: 600, fill: '#172321' }}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: '12px',
                        border: '1px solid #DDE8DC',
                        fontSize: '12px',
                      }}
                    />
                    <Legend />
                    <Bar dataKey="Tailpipe CO2 (kg)" fill="#123C32" radius={[0, 8, 8, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

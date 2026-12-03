import React, { useMemo, useState } from 'react';
import { Shield, Accessibility, CheckCircle2, AlertCircle, Compass, Sliders } from 'lucide-react';
import { Reveal } from './Reveal';

type DesignPresetId = 'conventional' | 'painted' | 'protected';

interface DesignPresetMeta {
  id: DesignPresetId;
  label: string;
  tagline: string;
  footpathTotal: number; // Combined left + right footpaths (m)
  cycleTotal: number; // Combined left + right cycle lanes (m)
  bufferTotal: number; // Combined left + right curbs/trees (m)
  safetyConsiderations: string;
  accessibilityImplications: string;
  advantages: string[];
  limitations: string[];
  recommendation: string;
}

const TOTAL_ROAD_WIDTH = 18.0; // Total street right-of-way (metres), constant

const PRESETS: Record<DesignPresetId, DesignPresetMeta> = {
  conventional: {
    id: 'conventional',
    label: '1. Conventional Road',
    tagline: 'Car-dominated cross-section with zero cycling allocation',
    footpathTotal: 3.0,
    cycleTotal: 0.0,
    bufferTotal: 0.0,
    safetyConsiderations:
      'Cyclists are forced to share fast motor lanes with buses, trucks, and opening doors—leading to severe speed differentials and high-stress riding.',
    accessibilityImplications:
      'Narrow 1.5 m footpaths leave barely enough room for two wheelchairs or strollers to pass, and utilities frequently block pedestrian clearance.',
    advantages: [
      'Maximises private motor vehicle lane widths and kerbside car storage.',
      'Requires no carriageway markings or barrier maintenance for cycling.',
    ],
    limitations: [
      'Excludes children, older adults, and risk-averse commuters from cycling entirely.',
      'Encourages higher motor vehicle speeds and increases severe crash risk.',
    ],
    recommendation:
      'Ethically unsuitable for urban streets. Reallocate excess carriageway width immediately to establish accessible sidewalks and protected cycle lanes.',
  },
  painted: {
    id: 'painted',
    label: '2. Painted Bicycle Lanes',
    tagline: 'Surface paint stripes without vertical physical barriers',
    footpathTotal: 3.2,
    cycleTotal: 3.0,
    bufferTotal: 0.0,
    safetyConsiderations:
      'Paint offers zero physical deflection against distracted drivers or encroaching delivery vans; cyclists remain vulnerable to side-swipes and dooring.',
    accessibilityImplications:
      'Pedestrians remain separated from bikes if sidewalks stay clear, yet blocked painted lanes often tempt cyclists onto sidewalks—creating pedestrian anxiety.',
    advantages: [
      'Low upfront cost and fast thermoplastic striping installation.',
      'Visually reminds motorists that cyclists may be present on slower streets.',
    ],
    limitations: [
      'Frequently occupied by illegally parked vehicles without physical barriers.',
      'Fails to attract mainstream riders where posted traffic speeds exceed 30 km/h.',
    ],
    recommendation:
      'Use paint-only markings strictly as temporary pilots alongside speed calming (< 30 km/h), then upgrade to raised curbs or bollards.',
  },
  protected: {
    id: 'protected',
    label: '3. Physically Protected Lanes',
    tagline: 'Curb & bioswale barriers + generous footpaths + calmed motor lanes',
    footpathTotal: 4.4,
    cycleTotal: 4.4,
    bufferTotal: 2.2,
    safetyConsiderations:
      'Raised curbs and planted bioswale buffers physically stop vehicle intrusion, naturally calm motor lane speeds to safer levels, and shield riders.',
    accessibilityImplications:
      'Wide 2.2 m footpaths per side guarantee unobstructed wheelchair passing, tactile paving strips, and safe separation from moving bicycles.',
    advantages: [
      'Enables inclusive all-ages-and-abilities cycling (ages 8 to 80).',
      'Tree buffers cool urban heat islands and manage monsoon stormwater.',
      'Right-sized 3.5 m motor lanes calm traffic naturally without constant policing.',
    ],
    limitations: [
      'Higher initial civil works budget and requires dedicated small-sweeper cleaning.',
      'Must be paired with protected intersection corners to prevent turning conflicts.',
    ],
    recommendation:
      'Recommended Safe System standard for all urban arterials and collector streets.',
  },
};

export const RoadSimulator: React.FC = () => {
  const [activeDesign, setActiveDesign] = useState<DesignPresetId>('protected');
  const [footpathTotal, setFootpathTotal] = useState<number>(PRESETS.protected.footpathTotal);
  const [cycleTotal, setCycleTotal] = useState<number>(PRESETS.protected.cycleTotal);
  const [bufferTotal, setBufferTotal] = useState<number>(PRESETS.protected.bufferTotal);
  const [isCustomSliders, setIsCustomSliders] = useState(false);

  const motorTotal = useMemo(() => {
    return Number((TOTAL_ROAD_WIDTH - footpathTotal - cycleTotal - bufferTotal).toFixed(1));
  }, [footpathTotal, cycleTotal, bufferTotal]);

  const selectPreset = (id: DesignPresetId) => {
    const p = PRESETS[id];
    setActiveDesign(id);
    setFootpathTotal(p.footpathTotal);
    setCycleTotal(p.cycleTotal);
    setBufferTotal(p.bufferTotal);
    setIsCustomSliders(false);
  };

  // Clamp slider changes so Motor Carriageway always keeps at least 5.6 m (two 2.8 m lanes)
  const MIN_MOTOR = 5.6;

  const handleFootpathChange = (val: number) => {
    const maxAllowed = Number((TOTAL_ROAD_WIDTH - MIN_MOTOR - cycleTotal - bufferTotal).toFixed(1));
    const clamped = Math.min(val, maxAllowed);
    setFootpathTotal(clamped);
    setIsCustomSliders(true);
  };

  const handleCycleChange = (val: number) => {
    const maxAllowed = Number((TOTAL_ROAD_WIDTH - MIN_MOTOR - footpathTotal - bufferTotal).toFixed(1));
    const clamped = Math.min(val, maxAllowed);
    setCycleTotal(clamped);
    if (clamped === 0) setBufferTotal(0);
    setIsCustomSliders(true);
  };

  const handleBufferChange = (val: number) => {
    if (cycleTotal === 0) return;
    const maxAllowed = Number((TOTAL_ROAD_WIDTH - MIN_MOTOR - footpathTotal - cycleTotal).toFixed(1));
    const clamped = Math.min(val, maxAllowed);
    setBufferTotal(clamped);
    setIsCustomSliders(true);
  };

  const meta = PRESETS[activeDesign];
  const perSideFootpath = (footpathTotal / 2).toFixed(1);
  const perSideCycle = (cycleTotal / 2).toFixed(1);
  const perSideBuffer = (bufferTotal / 2).toFixed(1);
  const perDirMotor = (motorTotal / 2).toFixed(1);

  // Proportional SVG widths out of 800px viewBox
  const scale = 800 / TOTAL_ROAD_WIDTH;
  const wFoot = (footpathTotal / 2) * scale;
  const wCycle = (cycleTotal / 2) * scale;
  const wBuf = (bufferTotal / 2) * scale;
  const wMotor = motorTotal * scale;

  const hasPhysicalBuffer = bufferTotal >= 0.8 && cycleTotal > 0;
  const hasCycleLane = cycleTotal > 0;
  const footpathWarning = footpathTotal / 2 < 1.8;

  return (
    <section
      id="road-simulator"
      className="bg-[#F5F6EF] py-16 sm:py-24"
      aria-labelledby="simulator-heading"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-[#DDE8DC] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#123C32]">
              Interactive Road Design Simulator
            </span>
            <h2
              id="simulator-heading"
              className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#172321]"
            >
              Design a Safer Street
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#4E5955] leading-relaxed">
              Street right-of-way is finite (shown here at a fixed{' '}
              <strong className="text-[#123C32]">18.0 m total width</strong>). Switch between three
              standard street designs or adjust space allocation sliders to see how width choices
              transform safety and accessibility.
            </p>
          </div>
        </Reveal>

        {/* Preset Selector Tabs */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-3" role="tablist" aria-label="Road Design Presets">
          {(['conventional', 'painted', 'protected'] as DesignPresetId[]).map((id) => {
            const p = PRESETS[id];
            const active = activeDesign === id && !isCustomSliders;
            const selectedBase = activeDesign === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={selectedBase}
                onClick={() => selectPreset(id)}
                className={`rounded-2xl border p-4 text-left transition-all ${
                  active
                    ? 'border-[#123C32] bg-[#123C32] text-[#F5F6EF] shadow-lg'
                    : selectedBase
                    ? 'border-[#123C32] bg-[#123C32]/90 text-[#F5F6EF]'
                    : 'border-[#DDE8DC] bg-white text-[#172321] hover:border-[#123C32]/50'
                }`}
              >
                <span
                  className={`block font-display text-sm font-extrabold ${
                    selectedBase ? 'text-[#C5F36A]' : 'text-[#123C32]'
                  }`}
                >
                  {p.label}
                </span>
                <span
                  className={`mt-1 block text-xs ${
                    selectedBase ? 'text-[#DDE8DC]' : 'text-[#4E5955]'
                  }`}
                >
                  {p.tagline}
                </span>
              </button>
            );
          })}
        </div>

        {/* Live Cross-Section Visualisation */}
        <div className="mt-6 rounded-3xl border border-[#DDE8DC] bg-white p-5 sm:p-8 shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="font-display text-lg font-bold text-[#172321]">
                Symmetric 18.0 m Street Cross-Section
              </h3>
              <p className="text-xs text-[#4E5955]">
                {isCustomSliders
                  ? 'Custom Space Allocation — Total width strictly locked at 18.0 m'
                  : meta.tagline}
              </p>
            </div>
            <span className="rounded-full bg-[#123C32] px-3.5 py-1 text-xs font-bold text-[#C5F36A]">
              Total Width: {(footpathTotal + cycleTotal + bufferTotal + motorTotal).toFixed(1)} m
            </span>
          </div>

          {/* Dynamic Architectural SVG */}
          <div className="overflow-hidden rounded-2xl border border-[#DDE8DC] bg-[#EDF3EC]">
            <svg
              viewBox="0 0 800 250"
              className="w-full h-auto"
              role="img"
              aria-label={`Interactive road cross-section: footpaths ${perSideFootpath} m each side, cycle lanes ${perSideCycle} m each side, buffer ${perSideBuffer} m each side, motor carriageway ${motorTotal.toFixed(1)} m total`}
            >
              {/* Sky */}
              <rect width="800" height="250" fill="#EDF3EC" />

              {/* Subtle distant city blocks */}
              <rect x="0" y="38" width="90" height="122" fill="#DDE8DC" />
              <rect x="710" y="32" width="90" height="128" fill="#DDE8DC" />

              {/* Left Footpath */}
              <rect x="0" y="152" width={wFoot} height="48" fill="#D4DFD2" />
              {/* Tactile strip */}
              <rect x={Math.max(0, wFoot - 8)} y="152" width="6" height="48" fill="#C5F36A" />

              {/* Left Cycle Lane */}
              {hasCycleLane && (
                <rect
                  x={wFoot}
                  y={hasPhysicalBuffer ? 156 : 164}
                  width={wCycle}
                  height={hasPhysicalBuffer ? 44 : 36}
                  fill={hasPhysicalBuffer ? '#123C32' : '#3C4A46'}
                />
              )}

              {/* Left Physical Buffer + Tree */}
              {bufferTotal > 0 && hasCycleLane && (
                <g>
                  <rect x={wFoot + wCycle} y="148" width={wBuf} height="52" fill="#697570" />
                  <rect
                    x={wFoot + wCycle + 4}
                    y="152"
                    width={Math.max(2, wBuf - 8)}
                    height="24"
                    fill="#2A6B52"
                  />
                  {wBuf >= 24 && (
                    <g>
                      <rect
                        x={wFoot + wCycle + wBuf / 2 - 3}
                        y="94"
                        width="6"
                        height="56"
                        fill="#4E5955"
                      />
                      <circle cx={wFoot + wCycle + wBuf / 2} cy="80" r="24" fill="#123C32" />
                      <circle cx={wFoot + wCycle + wBuf / 2 + 10} cy="72" r="14" fill="#25614E" />
                    </g>
                  )}
                </g>
              )}

              {/* Paint stripe if painted lane with zero buffer */}
              {hasCycleLane && !hasPhysicalBuffer && (
                <line
                  x1={wFoot + wCycle}
                  y1="164"
                  x2={wFoot + wCycle}
                  y2="200"
                  stroke="#FFFFFF"
                  strokeWidth="3"
                />
              )}

              {/* Motor Carriageway */}
              <rect
                x={wFoot + wCycle + wBuf}
                y="164"
                width={wMotor}
                height="36"
                fill="#172321"
              />
              {/* Centerline */}
              <line
                x1={wFoot + wCycle + wBuf + wMotor / 2}
                y1="164"
                x2={wFoot + wCycle + wBuf + wMotor / 2}
                y2="200"
                stroke="#F5F6EF"
                strokeDasharray="6 6"
                strokeWidth="2"
              />

              {/* Right Physical Buffer + Tree */}
              {bufferTotal > 0 && hasCycleLane && (
                <g>
                  <rect
                    x={wFoot + wCycle + wBuf + wMotor}
                    y="148"
                    width={wBuf}
                    height="52"
                    fill="#697570"
                  />
                  <rect
                    x={wFoot + wCycle + wBuf + wMotor + 4}
                    y="152"
                    width={Math.max(2, wBuf - 8)}
                    height="24"
                    fill="#2A6B52"
                  />
                  {wBuf >= 24 && (
                    <g>
                      <rect
                        x={wFoot + wCycle + wBuf + wMotor + wBuf / 2 - 3}
                        y="94"
                        width="6"
                        height="56"
                        fill="#4E5955"
                      />
                      <circle
                        cx={wFoot + wCycle + wBuf + wMotor + wBuf / 2}
                        cy="80"
                        r="24"
                        fill="#123C32"
                      />
                      <circle
                        cx={wFoot + wCycle + wBuf + wMotor + wBuf / 2 - 10}
                        cy="72"
                        r="14"
                        fill="#25614E"
                      />
                    </g>
                  )}
                </g>
              )}

              {/* Paint stripe right */}
              {hasCycleLane && !hasPhysicalBuffer && (
                <line
                  x1={wFoot + wCycle + wBuf + wMotor}
                  y1="164"
                  x2={wFoot + wCycle + wBuf + wMotor}
                  y2="200"
                  stroke="#FFFFFF"
                  strokeWidth="3"
                />
              )}

              {/* Right Cycle Lane */}
              {hasCycleLane && (
                <rect
                  x={wFoot + wCycle + wBuf + wMotor + wBuf}
                  y={hasPhysicalBuffer ? 156 : 164}
                  width={wCycle}
                  height={hasPhysicalBuffer ? 44 : 36}
                  fill={hasPhysicalBuffer ? '#123C32' : '#3C4A46'}
                />
              )}

              {/* Right Footpath */}
              <rect
                x={800 - wFoot}
                y="152"
                width={wFoot}
                height="48"
                fill="#D4DFD2"
              />
              <rect x={800 - wFoot + 2} y="152" width="6" height="48" fill="#C5F36A" />

              {/* Left Pedestrian figure */}
              <g transform={`translate(${Math.max(18, wFoot / 2)}, 122)`}>
                <circle cx="0" cy="0" r="5" fill="#172321" />
                <path d="M0 6 L0 20 M0 10 L-6 16 M0 10 L6 16 M0 20 L-4 30 M0 20 L4 30" stroke="#172321" strokeWidth="2.2" strokeLinecap="round" />
              </g>

              {/* Right Pedestrian figure */}
              <g transform={`translate(${800 - Math.max(18, wFoot / 2)}, 122)`}>
                <circle cx="0" cy="0" r="5" fill="#172321" />
                <path d="M0 6 L0 20 M0 10 L-6 16 M0 10 L6 16 M0 20 L-4 30 M0 20 L4 30" stroke="#172321" strokeWidth="2.2" strokeLinecap="round" />
              </g>

              {/* Left Cyclist */}
              {hasCycleLane && wCycle >= 28 && (
                <g
                  transform={`translate(${wFoot + wCycle / 2 - 11}, ${
                    hasPhysicalBuffer ? 136 : 144
                  })`}
                >
                  <circle cx="0" cy="12" r="7" fill="none" stroke={hasPhysicalBuffer ? '#C5F36A' : '#123C32'} strokeWidth="2.2" />
                  <circle cx="22" cy="12" r="7" fill="none" stroke={hasPhysicalBuffer ? '#C5F36A' : '#123C32'} strokeWidth="2.2" />
                  <path d="M0 12 L9 0 L19 0 L22 12 M9 0 L13 12" fill="none" stroke={hasPhysicalBuffer ? '#C5F36A' : '#123C32'} strokeWidth="2" />
                  <circle cx="11" cy="-9" r="4" fill="#172321" />
                </g>
              )}

              {/* Right Cyclist */}
              {hasCycleLane && wCycle >= 28 && (
                <g
                  transform={`translate(${800 - wFoot - wCycle / 2 - 11}, ${
                    hasPhysicalBuffer ? 136 : 144
                  })`}
                >
                  <circle cx="0" cy="12" r="7" fill="none" stroke={hasPhysicalBuffer ? '#C5F36A' : '#123C32'} strokeWidth="2.2" />
                  <circle cx="22" cy="12" r="7" fill="none" stroke={hasPhysicalBuffer ? '#C5F36A' : '#123C32'} strokeWidth="2.2" />
                  <path d="M0 12 L9 0 L19 0 L22 12 M9 0 L13 12" fill="none" stroke={hasPhysicalBuffer ? '#C5F36A' : '#123C32'} strokeWidth="2" />
                  <circle cx="11" cy="-9" r="4" fill="#172321" />
                </g>
              )}

              {/* Cars in Motor Carriageway */}
              <g transform={`translate(${wFoot + wCycle + wBuf + wMotor * 0.25 - 32}, 138)`}>
                <rect x="0" y="8" width="64" height="18" rx="4" fill="#4E5955" />
                <rect x="10" y="0" width="40" height="11" rx="3" fill="#697570" />
                <circle cx="14" cy="26" r="5" fill="#172321" />
                <circle cx="50" cy="26" r="5" fill="#172321" />
              </g>
              <g transform={`translate(${wFoot + wCycle + wBuf + wMotor * 0.75 - 32}, 138)`}>
                <rect x="0" y="8" width="64" height="18" rx="4" fill="#4E5955" />
                <rect x="10" y="0" width="40" height="11" rx="3" fill="#697570" />
                <circle cx="14" cy="26" r="5" fill="#172321" />
                <circle cx="50" cy="26" r="5" fill="#172321" />
              </g>

              {/* Dimension labels bar at bottom */}
              <rect x="0" y="200" width="800" height="50" fill="#F5F6EF" />
              <text x={wFoot / 2} y="220" textAnchor="middle" fontSize="11" fontWeight="700" fill="#172321">
                Walk {perSideFootpath}m
              </text>
              {hasCycleLane && (
                <text x={wFoot + wCycle / 2} y="220" textAnchor="middle" fontSize="11" fontWeight="700" fill="#123C32">
                  Cycle {perSideCycle}m
                </text>
              )}
              {bufferTotal > 0 && hasCycleLane && wBuf >= 32 && (
                <text x={wFoot + wCycle + wBuf / 2} y="220" textAnchor="middle" fontSize="10" fontWeight="700" fill="#4E5955">
                  Curb {perSideBuffer}m
                </text>
              )}
              <text
                x={wFoot + wCycle + wBuf + wMotor / 2}
                y="220"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#172321"
              >
                Motor Lanes: {motorTotal.toFixed(1)}m ({perDirMotor}m / dir)
              </text>
              {hasCycleLane && (
                <text
                  x={800 - wFoot - wCycle / 2}
                  y="220"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#123C32"
                >
                  Cycle {perSideCycle}m
                </text>
              )}
              <text x={800 - wFoot / 2} y="220" textAnchor="middle" fontSize="11" fontWeight="700" fill="#172321">
                Walk {perSideFootpath}m
              </text>
              <text x="400" y="241" textAnchor="middle" fontSize="10" fill="#4E5955">
                Total Right-of-Way = 18.0 m (Footpaths {footpathTotal.toFixed(1)}m + Cycle {cycleTotal.toFixed(1)}m + Buffers {bufferTotal.toFixed(1)}m + Motor {motorTotal.toFixed(1)}m)
              </text>
            </svg>
          </div>

          {/* Interactive Space Allocation Sliders */}
          <div className="mt-6 rounded-2xl border border-[#DDE8DC] bg-[#F5F6EF] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <Sliders className="h-4 w-4 text-[#123C32]" aria-hidden="true" />
                <h4 className="font-display text-sm font-bold text-[#172321]">
                  Adjust Street Space Allocation (Locked 18.0 m Total)
                </h4>
              </div>
              {footpathWarning && (
                <span className="rounded-full bg-[#FDECEA] px-3 py-1 text-xs font-bold text-[#8A2B26]">
                  Accessibility Warning: Footpath &lt; 1.8 m/side restricts wheelchair passing
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <div className="flex justify-between text-xs font-bold text-[#172321]">
                  <label htmlFor="slider-footpath">Footpaths (Both Sides)</label>
                  <span className="text-[#123C32]">
                    {footpathTotal.toFixed(1)} m ({perSideFootpath} m each)
                  </span>
                </div>
                <input
                  id="slider-footpath"
                  type="range"
                  min={2.0}
                  max={6.4}
                  step={0.2}
                  value={footpathTotal}
                  onChange={(e) => handleFootpathChange(Number(e.target.value))}
                  className="cycle-slider mt-2 w-full"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-[#172321]">
                  <label htmlFor="slider-cycle">Cycle Lanes (Both Sides)</label>
                  <span className="text-[#123C32]">
                    {cycleTotal.toFixed(1)} m ({perSideCycle} m each)
                  </span>
                </div>
                <input
                  id="slider-cycle"
                  type="range"
                  min={0}
                  max={5.6}
                  step={0.2}
                  value={cycleTotal}
                  onChange={(e) => handleCycleChange(Number(e.target.value))}
                  className="cycle-slider mt-2 w-full"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-[#172321]">
                  <label htmlFor="slider-buffer">Physical Curb / Tree Buffer</label>
                  <span className="text-[#123C32]">
                    {bufferTotal.toFixed(1)} m ({perSideBuffer} m each)
                  </span>
                </div>
                <input
                  id="slider-buffer"
                  type="range"
                  min={0}
                  max={3.0}
                  step={0.2}
                  disabled={cycleTotal === 0}
                  value={bufferTotal}
                  onChange={(e) => handleBufferChange(Number(e.target.value))}
                  className="cycle-slider mt-2 w-full disabled:opacity-40"
                />
              </div>
            </div>
          </div>

          {/* Engineering Analysis for Selected Design */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="rounded-2xl border border-[#DDE8DC] bg-[#F5F6EF]/70 p-4">
                <h4 className="flex items-center gap-2 font-display text-sm font-bold text-[#123C32]">
                  <Shield className="h-4 w-4" aria-hidden="true" />
                  Safety Considerations
                </h4>
                <p className="mt-1.5 text-xs sm:text-sm text-[#4E5955] leading-relaxed">
                  {isCustomSliders
                    ? hasCycleLane
                      ? hasPhysicalBuffer
                        ? `Your custom street includes ${perSideCycle} m cycle tracks shielded by ${perSideBuffer} m physical buffers and ${motorTotal.toFixed(1)} m motor carriageway.`
                        : `Your custom street allocates ${perSideCycle} m cycle lanes, but with less than 0.4 m physical buffer per side—leaving riders exposed to motor encroachment.`
                      : 'With 0 m allocated to cycling, riders must mix directly into motor lanes.'
                    : meta.safetyConsiderations}
                </p>
              </div>

              <div className="rounded-2xl border border-[#DDE8DC] bg-[#F5F6EF]/70 p-4">
                <h4 className="flex items-center gap-2 font-display text-sm font-bold text-[#123C32]">
                  <Accessibility className="h-4 w-4" aria-hidden="true" />
                  Accessibility Implications
                </h4>
                <p className="mt-1.5 text-xs sm:text-sm text-[#4E5955] leading-relaxed">
                  {isCustomSliders
                    ? footpathWarning
                      ? `Footpaths of ${perSideFootpath} m per side fall below recommended minimum accessible widths (1.8–2.0 m), crowding wheelchair users and pedestrians.`
                      : `Footpaths of ${perSideFootpath} m per side support unobstructed wheelchair passing, tactile guidance strips, and pedestrian comfort.`
                    : meta.accessibilityImplications}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-[#DDE8DC] bg-white p-4">
                  <h4 className="flex items-center gap-1.5 font-display text-xs font-extrabold uppercase tracking-wider text-[#123C32]">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Advantages
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-xs text-[#4E5955] list-disc pl-4">
                    {meta.advantages.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#DDE8DC] bg-white p-4">
                  <h4 className="flex items-center gap-1.5 font-display text-xs font-extrabold uppercase tracking-wider text-[#8A2B26]">
                    <AlertCircle className="h-4 w-4" aria-hidden="true" />
                    Limitations
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-xs text-[#4E5955] list-disc pl-4">
                    {meta.limitations.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-2xl bg-[#123C32] p-4 text-[#F5F6EF]">
                <h4 className="flex items-center gap-1.5 font-display text-xs font-extrabold uppercase tracking-wider text-[#C5F36A]">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  Engineering Recommendation
                </h4>
                <p className="mt-1.5 text-xs sm:text-sm text-[#DDE8DC] leading-relaxed">
                  {meta.recommendation}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

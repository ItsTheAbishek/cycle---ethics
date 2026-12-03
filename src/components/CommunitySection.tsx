import React, { useEffect, useState } from 'react';
import {
  MessageSquare,
  AlertCircle,
  CheckCircle2,
  ShieldAlert,
  Trash2,
  ClipboardList,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Reveal } from './Reveal';

interface LocalConcernEntry {
  id: string;
  corridorArea: string;
  concernType: string;
  description: string;
  improvementIdea: string;
  createdAt: string;
}

interface SurveySubmission {
  feelSafe: string;
  biggestObstacle: string;
  protectedLanesEncourage: string;
  suggestedImprovement: string;
}

const STORAGE_CONCERNS_KEY = 'cycle_ethics_local_concerns_v1';
const STORAGE_SURVEY_KEY = 'cycle_ethics_local_survey_v1';

// Detects personal contact info (email or phone-like numbers) so users do not expose private PII
function containsPersonalContactInfo(text: string): boolean {
  const emailRegex = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
  const phoneRegex = /(?:\+?\d[\d\s\-().]{7,}\d)/;
  return emailRegex.test(text) || phoneRegex.test(text);
}

export const CommunitySection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'survey' | 'concern'>('survey');

  // Survey state
  const [feelSafe, setFeelSafe] = useState('');
  const [biggestObstacle, setBiggestObstacle] = useState('');
  const [protectedLanesEncourage, setProtectedLanesEncourage] = useState('');
  const [suggestedImprovement, setSuggestedImprovement] = useState('');
  const [surveyErrors, setSurveyErrors] = useState<Record<string, string>>({});
  const [surveySavedList, setSurveySavedList] = useState<SurveySubmission[]>([]);
  const [surveySuccessBanner, setSurveySuccessBanner] = useState(false);

  // Street safety concern & feedback form state
  const [corridorArea, setCorridorArea] = useState('');
  const [concernType, setConcernType] = useState('');
  const [description, setDescription] = useState('');
  const [improvementIdea, setImprovementIdea] = useState('');
  const [privacyConfirmed, setPrivacyConfirmed] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [localConcerns, setLocalConcerns] = useState<LocalConcernEntry[]>([]);
  const [concernSavedBanner, setConcernSavedBanner] = useState(false);

  useEffect(() => {
    try {
      const savedConcerns = localStorage.getItem(STORAGE_CONCERNS_KEY);
      if (savedConcerns) {
        setLocalConcerns(JSON.parse(savedConcerns));
      }
      const savedSurveys = localStorage.getItem(STORAGE_SURVEY_KEY);
      if (savedSurveys) {
        setSurveySavedList(JSON.parse(savedSurveys));
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const handleSurveySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};

    if (!feelSafe) errs.feelSafe = 'Please indicate whether you feel safe cycling in your neighbourhood.';
    if (!biggestObstacle) errs.biggestObstacle = 'Please select the primary obstacle to cycling.';
    if (!protectedLanesEncourage) {
      errs.protectedLanesEncourage = 'Please indicate whether protected bicycle lanes would encourage you to cycle.';
    }
    if (suggestedImprovement.trim().length < 10) {
      errs.suggestedImprovement = 'Please share a brief improvement suggestion (at least 10 characters).';
    } else if (containsPersonalContactInfo(suggestedImprovement)) {
      errs.suggestedImprovement =
        'Privacy protection: please remove email addresses or phone numbers before saving locally.';
    }

    setSurveyErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const entry: SurveySubmission = {
      feelSafe,
      biggestObstacle,
      protectedLanesEncourage,
      suggestedImprovement: suggestedImprovement.trim(),
    };

    const next = [entry, ...surveySavedList];
    setSurveySavedList(next);
    try {
      localStorage.setItem(STORAGE_SURVEY_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage limits
    }

    setFeelSafe('');
    setBiggestObstacle('');
    setProtectedLanesEncourage('');
    setSuggestedImprovement('');
    setSurveySuccessBanner(true);
  };

  const handleConcernSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};

    if (corridorArea.trim().length < 3) {
      errs.corridorArea = 'Please enter a general neighbourhood or corridor name (e.g., "Station Road West").';
    } else if (containsPersonalContactInfo(corridorArea)) {
      errs.corridorArea = 'Do not include personal phone numbers or email addresses.';
    }

    if (!concernType) {
      errs.concernType = 'Please choose a street safety concern category.';
    }

    if (description.trim().length < 15) {
      errs.description = 'Please describe the safety issue or observation (at least 15 characters).';
    } else if (containsPersonalContactInfo(description)) {
      errs.description =
        'Privacy safeguard: personal phone numbers or emails were detected. Please remove private contact details.';
    }

    if (improvementIdea.trim().length < 10) {
      errs.improvementIdea = 'Please suggest a practical engineering improvement (at least 10 characters).';
    } else if (containsPersonalContactInfo(improvementIdea)) {
      errs.improvementIdea = 'Please remove personal phone numbers or email addresses.';
    }

    if (!privacyConfirmed) {
      errs.privacyConfirmed =
        'Please confirm that this entry contains no private home address or personal contact details.';
    }

    setFormErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const nextEntry: LocalConcernEntry = {
      id: `${Date.now()}`,
      corridorArea: corridorArea.trim(),
      concernType,
      description: description.trim(),
      improvementIdea: improvementIdea.trim(),
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const updated = [nextEntry, ...localConcerns];
    setLocalConcerns(updated);
    try {
      localStorage.setItem(STORAGE_CONCERNS_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage limits
    }

    setCorridorArea('');
    setConcernType('');
    setDescription('');
    setImprovementIdea('');
    setPrivacyConfirmed(false);
    setConcernSavedBanner(true);
  };

  const clearLocalData = () => {
    setLocalConcerns([]);
    setSurveySavedList([]);
    setConcernSavedBanner(false);
    setSurveySuccessBanner(false);
    try {
      localStorage.removeItem(STORAGE_CONCERNS_KEY);
      localStorage.removeItem(STORAGE_SURVEY_KEY);
    } catch {
      // Ignore
    }
  };

  const obstacleChartData = [
    'High-speed traffic',
    'Missing / broken lanes',
    'Unsafe intersections',
    'Poor night lighting',
    'Blocked footpaths / parking',
  ].map((label) => ({
    obstacle: label,
    responses: surveySavedList.filter((s) => s.biggestObstacle === label).length,
  }));

  return (
    <section
      id="community"
      className="bg-[#F5F6EF] py-16 sm:py-24"
      aria-labelledby="community-heading"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-3xl">
              <span className="inline-block rounded-full bg-[#DDE8DC] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#123C32]">
                Community Participation
              </span>
              <h2
                id="community-heading"
                className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#172321]"
              >
                Your Streets. Your Voice.
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#4E5955] leading-relaxed">
                Inclusive street engineering starts by listening to people who walk and cycle every
                day. Test our civic survey and street safety concern log below.
              </p>
            </div>

            <div className="rounded-2xl border border-[#123C32]/25 bg-white p-4 text-xs text-[#4E5955] max-w-md shadow-xs">
              <div className="flex items-start gap-2.5">
                <ShieldAlert className="h-4 w-4 shrink-0 text-[#123C32] mt-0.5" aria-hidden="true" />
                <div>
                  <strong className="text-[#172321]">Local Demonstration Mode &amp; Privacy:</strong>{' '}
                  No backend server is connected, so entries are stored{' '}
                  <strong className="text-[#123C32]">only in your browser&apos;s local storage</strong>{' '}
                  and are <strong>not transmitted to any public authority</strong>. Never enter
                  personal contact details or exact home addresses.
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Mode Switcher */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Community interaction modes">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'survey'}
              onClick={() => setActiveTab('survey')}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${
                activeTab === 'survey'
                  ? 'bg-[#123C32] text-[#C5F36A]'
                  : 'bg-white text-[#172321] border border-[#DDE8DC] hover:bg-[#DDE8DC]/60'
              }`}
            >
              <ClipboardList className="h-4 w-4" aria-hidden="true" />
              Public Opinion Survey
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'concern'}
              onClick={() => setActiveTab('concern')}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${
                activeTab === 'concern'
                  ? 'bg-[#123C32] text-[#C5F36A]'
                  : 'bg-white text-[#172321] border border-[#DDE8DC] hover:bg-[#DDE8DC]/60'
              }`}
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              Street Safety Concern &amp; Improvement Log
            </button>
          </div>

          {(localConcerns.length > 0 || surveySavedList.length > 0) && (
            <button
              type="button"
              onClick={clearLocalData}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#8A2B26]/30 bg-white px-4 py-2 text-xs font-bold text-[#8A2B26] hover:bg-[#FDECEA] transition-colors"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Clear My Local Demo Entries
            </button>
          )}
        </div>

        {/* Panel 1: Public Opinion Survey */}
        {activeTab === 'survey' && (
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleSurveySubmit}
              noValidate
              className="lg:col-span-7 rounded-3xl border border-[#DDE8DC] bg-white p-6 sm:p-8 shadow-sm space-y-6"
            >
              <div>
                <h3 className="font-display text-xl font-bold text-[#172321]">
                  Neighbourhood Cycling Safety Survey
                </h3>
                <p className="mt-1 text-xs text-[#4E5955]">
                  All fields are required. Saved locally in your browser for interactive demonstration.
                </p>
              </div>

              {surveySuccessBanner && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-2xl border border-[#123C32]/30 bg-[#DDE8DC] p-4 text-xs sm:text-sm text-[#123C32]"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong>Saved Locally (Demo Mode):</strong> Your response was recorded in your
                    browser&apos;s local storage to update the local summary chart. It has not been
                    sent to a municipal server.
                  </div>
                </div>
              )}

              {/* Q1 */}
              <fieldset>
                <legend className="font-display text-sm font-bold text-[#172321]">
                  1. Do you feel safe cycling in your neighbourhood?
                </legend>
                <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {['Yes, mostly safe', 'Sometimes / on side streets', 'No, feels unsafe'].map(
                    (opt) => (
                      <label
                        key={opt}
                        className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                          feelSafe === opt
                            ? 'border-[#123C32] bg-[#123C32] text-[#C5F36A]'
                            : 'border-[#DDE8DC] bg-[#F5F6EF] text-[#172321]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="feelSafe"
                          value={opt}
                          checked={feelSafe === opt}
                          onChange={(e) => setFeelSafe(e.target.value)}
                          className="sr-only"
                        />
                        <span>{opt}</span>
                      </label>
                    )
                  )}
                </div>
                {surveyErrors.feelSafe && (
                  <p role="alert" className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-[#8A2B26]">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {surveyErrors.feelSafe}
                  </p>
                )}
              </fieldset>

              {/* Q2 */}
              <div>
                <label
                  htmlFor="survey-obstacle"
                  className="block font-display text-sm font-bold text-[#172321]"
                >
                  2. What is the biggest obstacle to cycling?
                </label>
                <select
                  id="survey-obstacle"
                  value={biggestObstacle}
                  onChange={(e) => setBiggestObstacle(e.target.value)}
                  aria-invalid={!!surveyErrors.biggestObstacle}
                  aria-describedby={surveyErrors.biggestObstacle ? 'err-obstacle' : undefined}
                  className="mt-2 w-full rounded-xl border border-[#DDE8DC] bg-[#F5F6EF] px-4 py-2.5 text-sm text-[#172321]"
                >
                  <option value="">Select primary obstacle...</option>
                  <option value="High-speed traffic">High-speed motor traffic &amp; close passes</option>
                  <option value="Missing / broken lanes">Missing or discontinuous cycle lanes</option>
                  <option value="Unsafe intersections">Unsafe intersections &amp; crossings</option>
                  <option value="Poor night lighting">Poor street lighting &amp; personal security</option>
                  <option value="Blocked footpaths / parking">
                    Blocked footpaths &amp; parked cars in lanes
                  </option>
                </select>
                {surveyErrors.biggestObstacle && (
                  <p id="err-obstacle" role="alert" className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-[#8A2B26]">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {surveyErrors.biggestObstacle}
                  </p>
                )}
              </div>

              {/* Q3 */}
              <fieldset>
                <legend className="font-display text-sm font-bold text-[#172321]">
                  3. Would physically protected bicycle lanes encourage you to cycle?
                </legend>
                <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {['Yes, definitely', 'Yes, for short trips', 'Unsure / need transit links'].map(
                    (opt) => (
                      <label
                        key={opt}
                        className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                          protectedLanesEncourage === opt
                            ? 'border-[#123C32] bg-[#123C32] text-[#C5F36A]'
                            : 'border-[#DDE8DC] bg-[#F5F6EF] text-[#172321]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="protectedEncourage"
                          value={opt}
                          checked={protectedLanesEncourage === opt}
                          onChange={(e) => setProtectedLanesEncourage(e.target.value)}
                          className="sr-only"
                        />
                        <span>{opt}</span>
                      </label>
                    )
                  )}
                </div>
                {surveyErrors.protectedLanesEncourage && (
                  <p role="alert" className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-[#8A2B26]">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {surveyErrors.protectedLanesEncourage}
                  </p>
                )}
              </fieldset>

              {/* Q4 */}
              <div>
                <label
                  htmlFor="survey-suggestion"
                  className="block font-display text-sm font-bold text-[#172321]"
                >
                  4. What improvements would you suggest?
                </label>
                <textarea
                  id="survey-suggestion"
                  rows={3}
                  value={suggestedImprovement}
                  onChange={(e) => setSuggestedImprovement(e.target.value)}
                  placeholder="Example: Add raised crosswalks outside the school gate and warm LED lighting along the canal track (do not enter personal contact info)."
                  aria-invalid={!!surveyErrors.suggestedImprovement}
                  aria-describedby={surveyErrors.suggestedImprovement ? 'err-suggestion' : undefined}
                  className="mt-2 w-full rounded-xl border border-[#DDE8DC] bg-[#F5F6EF] px-4 py-2.5 text-sm text-[#172321]"
                />
                {surveyErrors.suggestedImprovement && (
                  <p id="err-suggestion" role="alert" className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-[#8A2B26]">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {surveyErrors.suggestedImprovement}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-[#123C32] px-7 py-3 text-sm font-bold text-[#C5F36A] hover:bg-[#194f42] transition-colors"
              >
                Save Survey Response Locally (Demo)
              </button>
            </form>

            {/* Survey Local Summary */}
            <div className="lg:col-span-5 rounded-3xl border border-[#DDE8DC] bg-white p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="font-display text-lg font-bold text-[#172321]">
                  Your Local Session Summary
                </h3>
                <p className="mt-1 text-xs text-[#4E5955]">
                  Showing only responses recorded in this browser ({surveySavedList.length} saved).
                </p>

                {surveySavedList.length === 0 ? (
                  <div className="mt-6 rounded-2xl border border-dashed border-[#DDE8DC] bg-[#F5F6EF] p-6 text-center text-xs text-[#4E5955]">
                    Complete the survey form on the left to test validation and view your local
                    session breakdown chart.
                  </div>
                ) : (
                  <div className="mt-4 space-y-4">
                    <div className="h-52 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={obstacleChartData}
                          layout="vertical"
                          margin={{ top: 4, right: 16, left: 8, bottom: 4 }}
                        >
                          <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11 }} />
                          <YAxis
                            type="category"
                            dataKey="obstacle"
                            width={130}
                            tick={{ fontSize: 10, fill: '#172321' }}
                          />
                          <Tooltip />
                          <Bar dataKey="responses" fill="#123C32" radius={[0, 6, 6, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
                      {surveySavedList.slice(0, 4).map((item, i) => (
                        <div
                          key={`${item.biggestObstacle}-${i}`}
                          className="rounded-xl bg-[#F5F6EF] p-3 text-xs"
                        >
                          <div className="font-bold text-[#123C32]">
                            {item.feelSafe} · {item.biggestObstacle}
                          </div>
                          <p className="mt-1 text-[#4E5955]">“{item.suggestedImprovement}”</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 rounded-xl bg-[#123C32] p-4 text-xs text-[#DDE8DC]">
                <strong className="text-[#C5F36A]">Ethical Civic Consultation:</strong> Real city
                planning teams pair digital surveys with in-person street audits in markets,
                schools, and transit stops so offline residents are equally heard.
              </div>
            </div>
          </div>
        )}

        {/* Panel 2: Street Safety Concern Form */}
        {activeTab === 'concern' && (
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleConcernSubmit}
              noValidate
              className="lg:col-span-7 rounded-3xl border border-[#DDE8DC] bg-white p-6 sm:p-8 shadow-sm space-y-5"
            >
              <div>
                <h3 className="font-display text-xl font-bold text-[#172321]">
                  Report a Street Safety Concern (Local Demonstration)
                </h3>
                <p className="mt-1 text-xs text-[#4E5955]">
                  Practice documenting infrastructure hazards ethically without exposing personal
                  identity or private home locations.
                </p>
              </div>

              {concernSavedBanner && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-2xl border border-[#123C32]/30 bg-[#DDE8DC] p-4 text-xs sm:text-sm text-[#123C32]"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong>Saved Locally (Not Sent to City Authorities):</strong> Your draft street
                    concern note has been stored in your browser&apos;s local storage for review.
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="concern-corridor"
                  className="block font-display text-sm font-bold text-[#172321]"
                >
                  General Corridor / Intersection Area (No Private Addresses)
                </label>
                <input
                  id="concern-corridor"
                  type="text"
                  value={corridorArea}
                  onChange={(e) => setCorridorArea(e.target.value)}
                  placeholder="e.g., North College Road near Civic Bus Hub"
                  aria-invalid={!!formErrors.corridorArea}
                  aria-describedby={formErrors.corridorArea ? 'err-corridor' : undefined}
                  className="mt-2 w-full rounded-xl border border-[#DDE8DC] bg-[#F5F6EF] px-4 py-2.5 text-sm text-[#172321]"
                />
                {formErrors.corridorArea && (
                  <p id="err-corridor" role="alert" className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-[#8A2B26]">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {formErrors.corridorArea}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="concern-type"
                  className="block font-display text-sm font-bold text-[#172321]"
                >
                  Infrastructure Concern Category
                </label>
                <select
                  id="concern-type"
                  value={concernType}
                  onChange={(e) => setConcernType(e.target.value)}
                  aria-invalid={!!formErrors.concernType}
                  aria-describedby={formErrors.concernType ? 'err-concern-type' : undefined}
                  className="mt-2 w-full rounded-xl border border-[#DDE8DC] bg-[#F5F6EF] px-4 py-2.5 text-sm text-[#172321]"
                >
                  <option value="">Choose concern category...</option>
                  <option value="Missing physical barrier">Missing physical separation / speeding traffic</option>
                  <option value="Blocked lane or footpath">Parked vehicles blocking bike lane or footpath</option>
                  <option value="Hazardous junction">Hazardous junction or turning blind spot</option>
                  <option value="Lighting or drainage gap">Poor night lighting or monsoon flooding</option>
                  <option value="Accessibility barrier">Blocked wheelchair ramp or missing tactile paving</option>
                </select>
                {formErrors.concernType && (
                  <p id="err-concern-type" role="alert" className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-[#8A2B26]">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {formErrors.concernType}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="concern-desc"
                  className="block font-display text-sm font-bold text-[#172321]"
                >
                  Observed Safety Issue
                </label>
                <textarea
                  id="concern-desc"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the physical street condition clearly without personal contact details."
                  aria-invalid={!!formErrors.description}
                  aria-describedby={formErrors.description ? 'err-desc' : undefined}
                  className="mt-2 w-full rounded-xl border border-[#DDE8DC] bg-[#F5F6EF] px-4 py-2.5 text-sm text-[#172321]"
                />
                {formErrors.description && (
                  <p id="err-desc" role="alert" className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-[#8A2B26]">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {formErrors.description}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="concern-idea"
                  className="block font-display text-sm font-bold text-[#172321]"
                >
                  Suggested Engineering Improvement
                </label>
                <textarea
                  id="concern-idea"
                  rows={2}
                  value={improvementIdea}
                  onChange={(e) => setImprovementIdea(e.target.value)}
                  placeholder="e.g., Install precast concrete curbs, relocate bus stop ahead of cycle track, and repair storm drain grating."
                  aria-invalid={!!formErrors.improvementIdea}
                  aria-describedby={formErrors.improvementIdea ? 'err-idea' : undefined}
                  className="mt-2 w-full rounded-xl border border-[#DDE8DC] bg-[#F5F6EF] px-4 py-2.5 text-sm text-[#172321]"
                />
                {formErrors.improvementIdea && (
                  <p id="err-idea" role="alert" className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-[#8A2B26]">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {formErrors.improvementIdea}
                  </p>
                )}
              </div>

              <div>
                <label className="flex items-start gap-2.5 text-xs text-[#4E5955] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={privacyConfirmed}
                    onChange={(e) => setPrivacyConfirmed(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#123C32]"
                  />
                  <span>
                    I confirm this note contains no personal contact info or private residence
                    details and understand it is saved locally in my browser only.
                  </span>
                </label>
                {formErrors.privacyConfirmed && (
                  <p role="alert" className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-[#8A2B26]">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {formErrors.privacyConfirmed}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-[#123C32] px-7 py-3 text-sm font-bold text-[#C5F36A] hover:bg-[#194f42] transition-colors"
              >
                Save Concern Note Locally (Demo)
              </button>
            </form>

            {/* Local Concern Notes Log */}
            <div className="lg:col-span-5 rounded-3xl border border-[#DDE8DC] bg-white p-6 shadow-sm">
              <h3 className="font-display text-lg font-bold text-[#172321]">
                Your Local Concern Notes ({localConcerns.length})
              </h3>
              <p className="mt-1 text-xs text-[#4E5955]">
                Stored privately on your device only. Nothing is published publicly.
              </p>

              {localConcerns.length === 0 ? (
                <div className="mt-6 rounded-2xl border border-dashed border-[#DDE8DC] bg-[#F5F6EF] p-6 text-center text-xs text-[#4E5955]">
                  No local notes recorded yet. Use the form to practice writing an actionable,
                  privacy-safe street improvement note.
                </div>
              ) : (
                <ul className="mt-4 space-y-3 max-h-[420px] overflow-y-auto pr-1">
                  {localConcerns.map((entry) => (
                    <li
                      key={entry.id}
                      className="rounded-2xl border border-[#DDE8DC] bg-[#F5F6EF] p-4 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display font-bold text-[#123C32]">
                          {entry.corridorArea}
                        </span>
                        <span className="text-[11px] text-[#4E5955]">{entry.createdAt}</span>
                      </div>
                      <span className="mt-1 inline-block rounded-full bg-[#DDE8DC] px-2.5 py-0.5 text-[10px] font-bold text-[#123C32]">
                        {entry.concernType}
                      </span>
                      <p className="mt-2 text-[#172321] leading-relaxed">{entry.description}</p>
                      <p className="mt-1.5 text-[#4E5955] leading-relaxed">
                        <strong className="text-[#123C32]">Proposed Fix:</strong>{' '}
                        {entry.improvementIdea}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

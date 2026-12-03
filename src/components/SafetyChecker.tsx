import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  RotateCcw,
  Copy,
  Download,
  Info,
  AlertTriangle,
  Check,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { SAFETY_CHECKER_QUESTIONS, CheckerAnswer } from '../data/safetyCheckerData';
import { Reveal } from './Reveal';

export const SafetyChecker: React.FC = () => {
  const [answers, setAnswers] = useState<Record<string, CheckerAnswer>>({});
  const [copied, setCopied] = useState(false);

  const totalQuestions = SAFETY_CHECKER_QUESTIONS.length;

  const stats = useMemo(() => {
    let yes = 0;
    let no = 0;
    let unsure = 0;

    SAFETY_CHECKER_QUESTIONS.forEach((q) => {
      const a = answers[q.id];
      if (a === 'yes') yes += 1;
      else if (a === 'no') no += 1;
      else if (a === 'unsure') unsure += 1;
    });

    const completed = yes + no + unsure;
    const yesPercentOfTotal = Math.round((yes / totalQuestions) * 100);
    const yesPercentOfAnswered = completed > 0 ? Math.round((yes / completed) * 100) : 0;

    return {
      yes,
      no,
      unsure,
      completed,
      yesPercentOfTotal,
      yesPercentOfAnswered,
      progressPct: Math.round((completed / totalQuestions) * 100),
    };
  }, [answers, totalQuestions]);

  const gapItems = useMemo(() => {
    return SAFETY_CHECKER_QUESTIONS.filter(
      (q) => answers[q.id] === 'no' || answers[q.id] === 'unsure'
    );
  }, [answers]);

  const preliminaryStanding = useMemo(() => {
    if (stats.completed === 0) {
      return {
        label: 'Awaiting Responses',
        badgeClass: 'bg-[#DDE8DC] text-[#123C32]',
        summary:
          'Answer all eight street-level screening questions to review preliminary safety indicators and prioritised engineering improvements.',
      };
    }
    if (stats.completed < totalQuestions) {
      return {
        label: 'Assessment In Progress',
        badgeClass: 'bg-[#FFF3CD] text-[#7A4700]',
        summary: `Completed ${stats.completed} of ${totalQuestions} questions. Complete all items for a full preliminary gap screening.`,
      };
    }
    if (stats.yes === totalQuestions) {
      return {
        label: 'Favourable Preliminary Indicators (Verify via Audit)',
        badgeClass: 'bg-[#C5F36A] text-[#123C32]',
        summary:
          'All 8 preliminary screening indicators were marked Yes. Because observational checklists cannot capture speed telemetry, sightline triangles, or structural pavement defects, confirm street safety through a certified Road Safety Audit.',
      };
    }
    if (stats.yes >= 5) {
      return {
        label: 'Moderate Preliminary Indicators — Targeted Gaps Identified',
        badgeClass: 'bg-[#FFF3CD] text-[#7A4700]',
        summary:
          'Several protective features are present, but unresolved No or Unsure items expose riders to avoidable risk. Address the specific gaps listed below.',
      };
    }
    return {
      label: 'Substantial Preliminary Risk Indicators',
      badgeClass: 'bg-[#FDECEA] text-[#8A2B26]',
      summary:
        'Multiple foundational safety and accessibility criteria are missing or uncertain. Priority intervention is recommended before promoting this corridor for everyday cycling.',
    };
  }, [stats, totalQuestions]);

  const chartData = [
    { name: 'Yes', count: stats.yes, color: '#123C32' },
    { name: 'No', count: stats.no, color: '#B43E37' },
    { name: 'Unsure', count: stats.unsure, color: '#B07219' },
  ];

  const handleAnswer = (questionId: string, answer: CheckerAnswer) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  const handleReset = () => {
    setAnswers({});
    setCopied(false);
  };

  const buildReportText = () => {
    const lines = [
      'CYCLE ETHICS — Preliminary Street Safety Screening Report',
      'Disclaimer: Educational preliminary assessment only. Not a certified professional Road Safety Audit.',
      `Generated: ${new Date().toLocaleString()}`,
      `Completed: ${stats.completed}/${totalQuestions} questions`,
      `Yes responses: ${stats.yes} (${stats.yesPercentOfTotal}% of all 8 criteria)`,
      `No responses: ${stats.no} | Unsure responses: ${stats.unsure}`,
      `Preliminary Standing: ${preliminaryStanding.label}`,
      '',
      '--- Question Breakdown ---',
      ...SAFETY_CHECKER_QUESTIONS.map((q) => {
        const ans = answers[q.id] ? answers[q.id].toUpperCase() : 'UNANSWERED';
        return `${q.number}. ${q.question} -> ${ans}`;
      }),
      '',
      '--- Recommended Improvements for No / Unsure Items ---',
      ...(gapItems.length > 0
        ? gapItems.map(
            (q) =>
              `- [${(answers[q.id] || '').toUpperCase()}] ${q.question}\n  Recommendation: ${q.recommendationIfGap}`
          )
        : ['No No/Unsure gaps flagged. Confirm conditions via a certified Road Safety Audit.']),
    ];
    return lines.join('\n');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildReportText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([buildReportText()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cycle-ethics-street-safety-screening.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="safety-checker"
      className="bg-[#DDE8DC]/45 py-16 sm:py-24 border-y border-[#DDE8DC]"
      aria-labelledby="safety-checker-heading"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-3xl">
              <span className="inline-block rounded-full bg-[#123C32] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C5F36A]">
                Interactive Assessment Tool
              </span>
              <h2
                id="safety-checker-heading"
                className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#172321]"
              >
                How Safe Is Your Street?
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#4E5955] leading-relaxed">
                Evaluate a street corridor across eight core Safe System and inclusivity indicators.
                Identify design gaps and generate targeted engineering improvements in real time.
              </p>
            </div>
            <div className="rounded-2xl border border-[#123C32]/20 bg-white px-4 py-3 text-xs text-[#4E5955] max-w-md shadow-xs">
              <div className="flex items-start gap-2">
                <Info className="h-4 w-4 shrink-0 text-[#123C32] mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-[#172321]">Educational Preliminary Assessment:</strong>{' '}
                  This screening tool helps students and citizens spot infrastructure gaps. It is
                  not a certified professional Road Safety Audit and cannot classify any street as
                  officially safe.
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 8 Checklist Questions */}
          <div className="lg:col-span-7 space-y-4">
            {/* Progress header */}
            <div className="rounded-2xl border border-[#DDE8DC] bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between text-sm font-bold text-[#172321]">
                <span>Checklist Progress</span>
                <span className="text-[#123C32]">
                  {stats.completed} of {totalQuestions} completed ({stats.progressPct}%)
                </span>
              </div>
              <div
                className="mt-3 h-3 w-full overflow-hidden rounded-full bg-[#DDE8DC]"
                role="progressbar"
                aria-valuenow={stats.completed}
                aria-valuemin={0}
                aria-valuemax={totalQuestions}
                aria-label="Safety checklist completion progress"
              >
                <div
                  className="h-full rounded-full bg-[#123C32] transition-all duration-300"
                  style={{ width: `${stats.progressPct}%` }}
                />
              </div>
            </div>

            {SAFETY_CHECKER_QUESTIONS.map((q) => {
              const current = answers[q.id];
              return (
                <article
                  key={q.id}
                  className={`rounded-2xl border bg-white p-5 shadow-xs transition-colors ${
                    current ? 'border-[#123C32]/35' : 'border-[#DDE8DC]'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#123C32] text-xs font-bold text-[#C5F36A]">
                          {q.number}
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#4E5955]">
                          {q.ethicalFocus}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-base sm:text-lg font-bold text-[#172321]">
                        {q.question}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#4E5955] leading-relaxed">
                        {q.explanation}
                      </p>
                    </div>

                    <div
                      className="flex shrink-0 items-center gap-2"
                      role="group"
                      aria-label={`Answer for question ${q.number}: ${q.question}`}
                    >
                      {(
                        [
                          { val: 'yes', label: 'Yes', icon: CheckCircle2 },
                          { val: 'no', label: 'No', icon: XCircle },
                          { val: 'unsure', label: 'Unsure', icon: HelpCircle },
                        ] as const
                      ).map(({ val, label, icon: Icon }) => {
                        const selected = current === val;
                        let activeClasses = '';
                        if (selected && val === 'yes') {
                          activeClasses = 'bg-[#123C32] text-[#C5F36A] border-[#123C32]';
                        } else if (selected && val === 'no') {
                          activeClasses = 'bg-[#8A2B26] text-white border-[#8A2B26]';
                        } else if (selected && val === 'unsure') {
                          activeClasses = 'bg-[#9A5B00] text-white border-[#9A5B00]';
                        } else {
                          activeClasses =
                            'bg-[#F5F6EF] text-[#172321] border-[#DDE8DC] hover:bg-[#DDE8DC]';
                        }

                        return (
                          <button
                            key={val}
                            type="button"
                            onClick={() => handleAnswer(q.id, val)}
                            aria-pressed={selected}
                            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors ${activeClasses}`}
                          >
                            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right: Live Results Dashboard */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <div
              className="rounded-3xl border border-[#123C32]/20 bg-white p-6 shadow-md"
              aria-live="polite"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-xl font-extrabold text-[#172321]">
                  Preliminary Results Dashboard
                </h3>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#DDE8DC] px-2.5 py-1.5 text-xs font-bold text-[#4E5955] hover:bg-[#F5F6EF] transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset
                </button>
              </div>

              {/* Score cards */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#123C32] p-4 text-[#F5F6EF]">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#C5F36A]">
                    Yes Criteria Share
                  </span>
                  <div className="mt-1 font-display text-3xl font-extrabold">
                    {stats.yesPercentOfTotal}%
                  </div>
                  <div className="mt-1 text-xs text-[#DDE8DC]">
                    {stats.yes} of {totalQuestions} criteria met
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F5F6EF] border border-[#DDE8DC] p-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#4E5955]">
                    Gaps / Uncertainties
                  </span>
                  <div className="mt-1 font-display text-3xl font-extrabold text-[#172321]">
                    {stats.no + stats.unsure}
                  </div>
                  <div className="mt-1 text-xs text-[#4E5955]">
                    {stats.no} No · {stats.unsure} Unsure
                  </div>
                </div>
              </div>

              {/* Standing badge */}
              <div className="mt-5 rounded-2xl border border-[#DDE8DC] bg-[#F5F6EF]/80 p-4">
                <span
                  className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${preliminaryStanding.badgeClass}`}
                >
                  {preliminaryStanding.label}
                </span>
                <p className="mt-2 text-xs sm:text-sm text-[#4E5955] leading-relaxed">
                  {preliminaryStanding.summary}
                </p>
              </div>

              {/* Recharts Bar Breakdown */}
              <div className="mt-5">
                <h4 className="font-display text-xs font-bold uppercase tracking-wider text-[#4E5955] mb-2">
                  Response Distribution
                </h4>
                <div className="h-40 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 8, right: 12, left: -20, bottom: 0 }}>
                      <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#172321' }} />
                      <YAxis
                        allowDecimals={false}
                        domain={[0, 8]}
                        tick={{ fontSize: 11, fill: '#4E5955' }}
                      />
                      <Tooltip
                        contentStyle={{
                          borderRadius: '12px',
                          border: '1px solid #DDE8DC',
                          fontSize: '12px',
                        }}
                      />
                      <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                        {chartData.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Flagged Questions & Improvements */}
              <div className="mt-5 border-t border-[#DDE8DC] pt-5">
                <h4 className="flex items-center gap-1.5 font-display text-sm font-bold text-[#172321]">
                  <AlertTriangle className="h-4 w-4 text-[#9A5B00]" aria-hidden="true" />
                  Identified Gaps &amp; Recommended Improvements
                </h4>

                {gapItems.length === 0 ? (
                  <p className="mt-2 text-xs text-[#4E5955] leading-relaxed">
                    {stats.completed === 0
                      ? 'Mark questions as No or Unsure to generate targeted street design fixes here.'
                      : 'No questions are currently marked No or Unsure. Remember to verify real-world speeds and visibility via a certified Road Safety Audit.'}
                  </p>
                ) : (
                  <ul className="mt-3 space-y-2.5 max-h-64 overflow-y-auto pr-1">
                    {gapItems.map((item) => {
                      const ans = answers[item.id];
                      return (
                        <li
                          key={item.id}
                          className="rounded-xl border border-[#DDE8DC] bg-[#F5F6EF] p-3 text-xs"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-[#172321]">
                              Q{item.number}: {item.question}
                            </span>
                            <span
                              className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                                ans === 'no'
                                  ? 'bg-[#FDECEA] text-[#8A2B26]'
                                  : 'bg-[#FFF3CD] text-[#7A4700]'
                              }`}
                            >
                              {ans}
                            </span>
                          </div>
                          <p className="mt-1.5 text-[#4E5955] leading-relaxed">
                            <strong className="text-[#123C32]">Fix:</strong>{' '}
                            {item.recommendationIfGap}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {/* Export actions */}
              <div className="mt-5 flex flex-wrap gap-2.5 border-t border-[#DDE8DC] pt-4">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#123C32] px-4 py-2.5 text-xs font-bold text-[#C5F36A] hover:bg-[#194f42] transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Copied Results
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy Summary
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#123C32]/30 bg-white px-4 py-2.5 text-xs font-bold text-[#123C32] hover:bg-[#F5F6EF] transition-colors"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download Report (.txt)
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

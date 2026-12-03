export type CheckerAnswer = 'yes' | 'no' | 'unsure';

export interface SafetyQuestion {
  id: string;
  number: number;
  question: string;
  ethicalFocus: string;
  explanation: string;
  recommendationIfGap: string;
}

export const SAFETY_CHECKER_QUESTIONS: SafetyQuestion[] = [
  {
    id: 'continuous-path',
    number: 1,
    question: 'Is there a continuous cycling path?',
    ethicalFocus: 'Network Continuity & Predictability',
    explanation:
      'Sudden lane endings force cyclists unexpectedly into fast motor traffic, creating high-stress merge points.',
    recommendationIfGap:
      'Eliminate mid-corridor gaps and maintain continuous alignment right through junctions, bridges, and bus stops.',
  },
  {
    id: 'motor-separation',
    number: 2,
    question: 'Is there adequate separation from motor traffic?',
    ethicalFocus: 'Physical Protection (Safe System)',
    explanation:
      'Painted stripes do not deflect speeding or encroaching vehicles; physical curbs, bioswales, or sturdy bollards are needed where speeds exceed 30 km/h.',
    recommendationIfGap:
      'Upgrade painted lines to curb-protected tracks or modular concrete barriers, or reduce motor vehicle speeds below 30 km/h.',
  },
  {
    id: 'safe-intersections',
    number: 3,
    question: 'Are intersections safe for cyclists?',
    ethicalFocus: 'Junction Conflict Resolution',
    explanation:
      'Most severe urban cycling collisions happen at intersections where turning drivers fail to see through-moving riders.',
    recommendationIfGap:
      'Introduce protected corner refuge islands, setback crossings, tighter turning radii, and leading bicycle signal phases.',
  },
  {
    id: 'road-surface',
    number: 4,
    question: 'Is the road surface in good condition?',
    ethicalFocus: 'Preventing Single-Rider Falls',
    explanation:
      'Potholes, longitudinal utility trenches, loose gravel, and sharp curb lips can throw cyclists off balance into nearby traffic.',
    recommendationIfGap:
      'Resurface broken asphalt, orient drainage grates perpendicular to travel, and eliminate vertical edge drops.',
  },
  {
    id: 'illumination',
    number: 5,
    question: 'Is the cycling route adequately illuminated?',
    ethicalFocus: 'Personal Security & Night Visibility',
    explanation:
      'Dark corridors expose night-shift workers, women, and students to both collision hazards and personal security risks.',
    recommendationIfGap:
      'Install pedestrian- and cycle-scale warm LED lighting beneath tree canopies and eliminate blind, unlit underpasses.',
  },
  {
    id: 'pedestrian-accessible',
    number: 6,
    question: 'Are pedestrian pathways accessible?',
    ethicalFocus: 'Universal Accessibility & Zero Harm',
    explanation:
      'Cycle facilities must never narrow sidewalks, obstruct tactile guidance tiles, or block wheelchair curb ramps.',
    recommendationIfGap:
      'Ensure unobstructed minimum 2.0 m footpaths with tactile paving and flush curb ramps separate from the cycle track.',
  },
  {
    id: 'diverse-users',
    number: 7,
    question: 'Does the infrastructure accommodate different users?',
    ethicalFocus: 'Inclusive Design (Ages 8 to 80)',
    explanation:
      'Narrow lanes or tight chicane bollards exclude cargo bikes, child trailers, tricycles, older riders, and handcycles.',
    recommendationIfGap:
      'Provide at least 2.0–2.5 m unidirectional riding width, gentle turn radii, and accessible spacing between bollards.',
  },
  {
    id: 'maintenance-drainage',
    number: 8,
    question: 'Is maintenance and drainage adequate?',
    ethicalFocus: 'Climate Resilience & Long-Term Duty',
    explanation:
      'Flooded, silt-covered, or glass-strewn lanes push riders back onto dry motor lanes during rain and monsoon seasons.',
    recommendationIfGap:
      'Re-grade cross-falls to prevent puddling, clear storm inlets regularly, and schedule dedicated small-sweeper cleaning.',
  },
];

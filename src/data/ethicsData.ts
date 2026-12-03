export interface EthicalPillar {
  id: string;
  title: string;
  principle: string;
  summary: string;
  engineeringPractice: string;
  iconName: 'shield' | 'scale' | 'accessibility' | 'eye' | 'award' | 'leaf';
}

export const ETHICAL_PILLARS: EthicalPillar[] = [
  {
    id: 'public-safety',
    title: 'Public Safety & Safe Systems',
    principle: 'Paramount Duty to Human Life',
    summary:
      'Professional engineering codes hold that engineers must place public safety, health, and welfare above commercial expediency or vehicle throughput.',
    engineeringPractice:
      'Design streets assuming human error will happen—using physical separation and lower speeds so a mistake never becomes fatal.',
    iconName: 'shield',
  },
  {
    id: 'social-equality',
    title: 'Social Equality & Spatial Justice',
    principle: 'Fair Allocation of Public Right-of-Way',
    summary:
      'Public streets belong to everyone, not solely private car owners. Over-investing only in affluent districts deepens mobility inequality.',
    engineeringPractice:
      'Prioritise safe cycling corridors in underserved, transit-dependent, and lower-income neighbourhoods first.',
    iconName: 'scale',
  },
  {
    id: 'accessibility',
    title: 'Universal Accessibility',
    principle: 'Zero Harm to Pedestrian Rights',
    summary:
      'Sustainable transport fails ethically if it improves cycling at the expense of blind pedestrians, wheelchair users, or older adults.',
    engineeringPractice:
      'Maintain continuous, unobstructed sidewalks with tactile paving, flush curb ramps, and level separation between foot and cycle paths.',
    iconName: 'accessibility',
  },
  {
    id: 'transparency',
    title: 'Transparency & Honest Reporting',
    principle: 'Truthful Risk Communication',
    summary:
      'Labelling an unsafe painted gutter or broken footpath as "world-class cycling infrastructure" erodes public trust and obscures real hazards.',
    engineeringPractice:
      'Publish design standards, safety trade-offs, and post-implementation audit metrics openly before and after construction.',
    iconName: 'eye',
  },
  {
    id: 'accountability',
    title: 'Professional Accountability',
    principle: 'Resisting Unsafe Value-Engineering',
    summary:
      'When budgets tighten or political pressure pushes for "paint-only" shortcuts on high-speed roads, engineers have a duty to document the risk.',
    engineeringPractice:
      'Sign off only on designs meeting minimum Safe System thresholds, or insist on interim speed reductions before opening.',
    iconName: 'award',
  },
  {
    id: 'environmental',
    title: 'Environmental Responsibility',
    principle: 'Low-Carbon & Climate-Resilient Design',
    summary:
      'Transport infrastructure locks in decades of emissions, stormwater runoff, and urban heat unless engineered for mode shift and ecology.',
    engineeringPractice:
      'Pair cycle corridors with native shade canopies, permeable surfaces, and bioswales that cool cities and enable car-free trips.',
    iconName: 'leaf',
  },
];

export interface DilemmaOption {
  id: string;
  label: string;
  stance: 'ethical-recommended' | 'compromised' | 'harmful';
  consequence: string;
  principlesInvolved: string[];
  recommendedApproach: string;
  publicWelfareNote: string;
}

export interface EngineeringScenario {
  id: string;
  number: string;
  title: string;
  context: string;
  prompt: string;
  options: DilemmaOption[];
}

export const DILEMMA_SCENARIOS: EngineeringScenario[] = [
  {
    id: 'road-space',
    number: '01',
    title: 'Contested Right-of-Way',
    context:
      'A 18-metre urban arterial carries heavy morning congestion, two wide motor lanes each way, and zero cycling provision. Nearby schools and markets see cyclists riding squeezed along fast buses.',
    prompt:
      'A city has limited road space. Should engineers prioritise private vehicle capacity or reallocate space to create protected bicycle lanes?',
    options: [
      {
        id: 'keep-cars',
        label: 'Preserve all four motor vehicle lanes to avoid driver delays.',
        stance: 'harmful',
        consequence:
          'Motorists retain slightly wider lanes, but cyclists remain exposed to high-speed buses and induced traffic keeps congestion returning. Vulnerable road users bear 100% of the physical risk.',
        principlesInvolved: ['Duty of Care vs. Convenience', 'Spatial Justice', 'Safe System Accountability'],
        recommendedApproach:
          'Conduct a people-throughput capacity analysis (not just vehicles/hour) and reallocate one kerbside lane or excess lane width to build a 2.2 m physically protected cycle track on each side.',
        publicWelfareNote:
          'Engineering ethics places human life above travel-time savings for private vehicles. A street cannot be deemed "efficient" if its geometry imposes lethal risk on riders.',
      },
      {
        id: 'narrow-sidewalk',
        label: 'Carve the bicycle lane out of the existing pedestrian footpath.',
        stance: 'compromised',
        consequence:
          'Motor traffic flows untouched while pedestrians, wheelchair users, and street vendors are squeezed onto an unusable narrow strip, creating pedestrian-cyclist conflicts.',
        principlesInvolved: ['Universal Accessibility', 'Pedestrian Priority', 'Non-Maleficence'],
        recommendedApproach:
          'Reallocate space from motor carriageway width or kerbside private car storage—never from pedestrian footpaths. Keep minimum 2.0 m clear walking zone alongside any cycle track.',
        publicWelfareNote:
          'Shifting vulnerability from cyclists onto pedestrians violates ethical accessibility. Protected bike lanes must reclaim space from motor dominance, not from people walking.',
      },
      {
        id: 'reallocate-protected',
        label: 'Right-size motor lanes to 3.0 m and build curb-protected cycle tracks plus wide footpaths.',
        stance: 'ethical-recommended',
        consequence:
          'Narrower motor lanes naturally calm vehicle speeds, physically protected tracks shield cyclists, and sidewalks remain spacious and unobstructed—increasing total street capacity safely.',
        principlesInvolved: ['Public Safety Paramountcy', 'Safe System Design', 'Sustainable Mobility'],
        recommendedApproach:
          'Combine right-sized 3.0 m traffic lanes with 2.2 m curb-protected cycleways, bus-boarding islands, and continuous level pedestrian walkways.',
        publicWelfareNote:
          'Prioritising public welfare means protecting the most exposed users first through forgiving physical geometry rather than expecting cyclists to navigate fast traffic.',
      },
    ],
  },
  {
    id: 'cheaper-paint',
    number: '02',
    title: 'Budget Cuts & Paint-Only Shortcuts',
    context:
      'Municipal officials want to announce "20 km of new bike lanes" before an election, but funding is cut mid-design. A contractor proposes skipping concrete curbs and installing paint-only lanes along a 50 km/h corridor.',
    prompt:
      'A cheaper bicycle lane design is available, but it provides less protection. Should engineers recommend it?',
    options: [
      {
        id: 'approve-paint',
        label: 'Approve the paint-only lanes immediately so the project hits its kilometre target.',
        stance: 'harmful',
        consequence:
          'Vehicles park in the painted zone, drivers pass at 50+ km/h inches from cyclists, and few everyday citizens feel safe riding. If someone is injured, the painted lane creates false legitimacy.',
        principlesInvolved: ['Professional Integrity', 'Truthful Representation', 'Public Safety'],
        recommendedApproach:
          'Refuse to certify paint-only lanes on 50 km/h roads as safe cycling infrastructure. Deliver a shorter phase of genuinely protected tracks or pair interim barriers with mandatory 30 km/h speed calming.',
        publicWelfareNote:
          'Engineers cannot ethically substitute cosmetic compliance for physical safety. When human injury is foreseeable, cheaper is not responsible.',
      },
      {
        id: 'phase-with-barriers',
        label: 'Decline paint-only on high-speed roads; propose modular concrete/bollard barriers in phased priority corridors.',
        stance: 'ethical-recommended',
        consequence:
          'Initial network length may be 8 km instead of 20 km, or use low-cost precast curbs instead of granite, but every opened kilometre genuinely shields riders and proves demand.',
        principlesInvolved: ['Paramount Public Welfare', 'Transparent Risk Communication', 'Fiduciary Stewardship'],
        recommendedApproach:
          'Use "quick-build" physical protection (precast concrete wheel stops, pinned curbs, planter boxes) on priority corridors while formally documenting why unprotected paint is unsafe.',
        publicWelfareNote:
          'Cost-effective engineering means using smart modular physical materials—not removing protection altogether. Honest risk documentation protects both citizens and professional integrity.',
      },
      {
        id: 'paint-plus-signs',
        label: 'Install paint with "Share the Road" warning signs and tell cyclists to wear helmets.',
        stance: 'compromised',
        consequence:
          'Responsibility is shifted onto individual behaviour while systemic road hazards remain unchanged. Helmet and signage campaigns do not prevent high-speed lateral impacts.',
        principlesInvolved: ['Hierarchy of Hazard Controls', 'Accountability'],
        recommendedApproach:
          'Apply the engineering hierarchy of controls: eliminate or isolate the hazard physically (barriers and speed reduction) before relying on warnings or personal protective gear.',
        publicWelfareNote:
          'Ethical engineering addresses root physical hazards in the built environment rather than transferring systemic failure onto vulnerable road users.',
      },
    ],
  },
  {
    id: 'access-ramp',
    number: '03',
    title: 'Competing Accessibility Needs',
    context:
      'During detailed design of a busy commercial junction, a proposed raised cycle lane alignment runs directly across an existing tactile curb ramp used by wheelchair users and blind pedestrians.',
    prompt:
      'A proposed cycle lane improves cyclist safety but blocks a pedestrian access ramp. How should engineers resolve this?',
    options: [
      {
        id: 'keep-ramp-blocked',
        label: 'Keep the cycle track continuous and relocate the pedestrian ramp 40 metres down the block.',
        stance: 'harmful',
        consequence:
          'Disabled pedestrians and older adults face severe detours, steep slopes, or dangerous mid-block crossings, effectively excluding them from the intersection.',
        principlesInvolved: ['Universal Design', 'Disability Rights & Equity', 'Non-Discrimination'],
        recommendedApproach:
          'Never force pedestrians—especially wheelchair or cane users—to detour away from desire lines. Redesign the junction geometry so both cyclists and pedestrians stay on direct, safe alignments.',
        publicWelfareNote:
          'Public welfare encompasses every resident. Infrastructure that excludes disabled pedestrians fails its ethical mandate regardless of how fast cyclists pass through.',
      },
      {
        id: 'flush-shared-ramp',
        label: 'Merge pedestrians and cyclists onto a single unmarked ramp without tactile warnings.',
        stance: 'compromised',
        consequence:
          'Visually impaired pedestrians cannot distinguish where the safe footpath ends and moving bicycles begin, causing anxiety and collision risk.',
        principlesInvolved: ['Tactile Legibility', 'Pedestrian Safety', 'Universal Accessibility'],
        recommendedApproach:
          'Create distinct, level-differentiated or tactile-delineated pedestrian waiting zones, recessed cycle-track crossings with speed humps, and audible/tactile beacons.',
        publicWelfareNote:
          'Accessible design relies on predictable spatial cues. Unmarked shared ramps leave blind and low-vision users vulnerable.',
      },
      {
        id: 'redesign-junction',
        label: 'Re-profile the kerb corner: retain the direct tactile ramp, add a raised pedestrian island, and ramp the cycle track onto a yield crossing.',
        stance: 'ethical-recommended',
        consequence:
          'Wheelchair users have an unobstructed, gentle gradient along the direct crossing line, tactile paving guides blind pedestrians safely, and cyclists slow politely at a clearly marked pedestrian priority crossing.',
        principlesInvolved: ['Universal Accessibility', 'Pedestrian-First Hierarchy', 'Collaborative Engineering'],
        recommendedApproach:
          'Audit every junction with disability advocates before construction, ensuring direct curb ramps, 1:12 or gentler gradients, tactile directional tiles, and clear pedestrian priority over cycles.',
        publicWelfareNote:
          'Ethical urban engineering follows the sustainable transport pyramid: pedestrians and disabled users sit at the very top, followed by cyclists, transit, and lastly private cars.',
      },
    ],
  },
  {
    id: 'wealthy-neighbourhoods',
    number: '04',
    title: 'Equitable Network Distribution',
    context:
      'A city secures a green mobility grant and plans its entire first-phase protected cycling network exclusively in high-income central neighbourhoods, citing "higher recreational cycling demand", while industrial and lower-income outer wards with high daily cycle commuting get nothing.',
    prompt:
      'A city plans cycling infrastructure only in wealthy neighbourhoods. Is this ethically justified?',
    options: [
      {
        id: 'justify-recreation',
        label: 'Yes—visible showcase routes in affluent districts build media prestige first.',
        stance: 'harmful',
        consequence:
          'Working-class riders who cycle out of economic necessity remain on dangerous arterial roads without lighting or crossings, while public funds subsidise amenities for residents who already own cars.',
        principlesInvolved: ['Distributive Justice', 'Social Equity', 'Public Accountability'],
        recommendedApproach:
          'Base investment scoring on collision exposure, zero-car household density, transit access gaps, and essential-worker commuting flows—not neighbourhood wealth.',
        publicWelfareNote:
          'Public welfare requires serving those with the greatest safety need and fewest mobility alternatives, not reinforcing existing spatial privilege.',
      },
      {
        id: 'split-unprotected',
        label: 'Build protected lanes in wealthy wards and put low-cost paint lines in lower-income wards.',
        stance: 'compromised',
        consequence:
          'Creates a two-tier safety system where high-income leisure riders receive concrete barriers while low-income daily workers on faster truck routes receive ineffective paint.',
        principlesInvolved: ['Equal Protection', 'Environmental & Mobility Justice'],
        recommendedApproach:
          'Apply uniform Safe System protection standards citywide. If funding is constrained, build full-protection corridors first where collision risk and captive cycling demand are highest.',
        publicWelfareNote:
          'Safety cannot be rationed by postcode. Every human life has equal engineering value.',
      },
      {
        id: 'equity-first-network',
        label: 'No—reprioritise funding using an Equity & Risk Index to connect lower-income neighbourhoods, transit hubs, schools, and workplaces citywide.',
        stance: 'ethical-recommended',
        consequence:
          'Daily workers, students, and women gain safe, illuminated, affordable access to jobs and transit, delivering maximum crash reduction and carbon mode-shift per rupee or dollar spent.',
        principlesInvolved: ['Spatial & Social Equity', 'Public Health Stewardship', 'Evidence-Based Planning'],
        recommendedApproach:
          'Map existing cyclist volumes, crash hotspots, street lighting gaps, and low-income transit deserts with community participation to sequence protected lanes equitably across the city.',
        publicWelfareNote:
          'Inclusive sustainable mobility treats safe cycling as essential public infrastructure—not an affluent lifestyle perk.',
      },
    ],
  },
];

export interface InclusiveGroup {
  id: string;
  group: string;
  headline: string;
  coreNeeds: string[];
  designResponse: string;
  whyItMatters: string;
  tag: string;
}

export const INCLUSIVE_GROUPS: InclusiveGroup[] = [
  {
    id: 'women',
    group: 'Women Cyclists',
    headline: 'Personal security, well-lit corridors, and trip-chaining comfort',
    coreNeeds: [
      'Continuous warm LED street lighting and active eyes on the street along evening routes',
      'Physical protection from close passes, harassment, and erratic motor traffic',
      'Width and stable surfacing suitable for riding with children, groceries, or modest attire',
    ],
    designResponse:
      'Build continuous, illuminated, curb-separated tracks with clear sightlines, eliminating dark underpasses and narrow pinch points.',
    whyItMatters:
      'In cities with low cycling protection, women are disproportionately deterred by traffic danger and personal-security gaps. When safe tracks exist, gender parity in cycling rises dramatically.',
    tag: 'Personal Security & Lighting',
  },
  {
    id: 'children',
    group: 'Children & School Routes',
    headline: 'Forgiving geometry around schools, parks, and residential streets',
    coreNeeds: [
      'Zero exposure to fast motor traffic along Safe Routes to School',
      'Short, signal-protected road crossings with clear visibility over parked cars',
      'Wide lanes (2.2 m+) so parents can ride alongside children safely',
    ],
    designResponse:
      'Deploy car-free school streets at drop-off/pick-up times, daylight corners to remove visual blind spots, and connect residential blocks to parks with physical barriers.',
    whyItMatters:
      'Children have narrower peripheral vision and are still developing speed judgment; ethical streets protect them unconditionally rather than demanding adult vigilance.',
    tag: 'Safe Routes to School',
  },
  {
    id: 'elderly',
    group: 'Older Adults',
    headline: 'Smooth surfaces, forgiving curbs, and generous crossing times',
    coreNeeds: [
      'Even, crack-free asphalt without sudden vertical lips or slippery utility covers',
      'Generous pedestrian and cyclist crossing signal phases and shaded resting benches',
      'Low-stress, unhurried lanes wide enough for upright bikes and adult tricycles',
    ],
    designResponse:
      'Eliminate abrupt kerb drops, use flush drainage grates oriented perpendicular to wheels, and provide shaded seating nodes along longer greenways.',
    whyItMatters:
      'Cycling extends independent mobility and healthy ageing when street surfaces and crossing timings respect slower reaction and riding speeds.',
    tag: 'Surface Quality & Pacing',
  },
  {
    id: 'disabilities',
    group: 'People with Disabilities',
    headline: 'Adaptive cycle compatibility and inviolable pedestrian footpaths',
    coreNeeds: [
      'Wide, gentle-radius tracks (minimum 2.5 m) accommodating handcycles, recumbents, and cargo tricycles',
      'Uncompromised, barrier-free pedestrian sidewalks with continuous tactile paving and 1:12 curb ramps',
      'Zero cycle-lane routing through bus-boarding zones or pedestrian refuge islands without clear tactile separation',
    ],
    designResponse:
      'Always keep cycle infrastructure distinct from sidewalks using level separation or tactile rumble strips, and never place bollards so tight that adaptive cycles cannot pass.',
    whyItMatters:
      'For many disabled riders, an adaptive cycle is a vital mobility aid—while disabled pedestrians rely on predictable, unobstructed footpaths.',
    tag: 'Universal Design',
  },
  {
    id: 'low-income',
    group: 'Low-Income Communities',
    headline: 'Affordable, dignified infrastructure where people actually ride',
    coreNeeds: [
      'Safe, flood-free, well-lit corridors connecting informal/working-class wards to industrial estates, markets, and transit',
      'Free, weather-protected, theft-resistant public bicycle parking near workplaces and bus/rail hubs',
      'Subsidised or low-barrier public bike-share pricing without smartphone-only or credit-card exclusion',
    ],
    designResponse:
      'Prioritise capital budgets in captive-rider corridors using an equity lens, ensuring every resident benefits from Safe System protection regardless of neighbourhood income.',
    whyItMatters:
      'Across Indian and Global South cities, millions already cycle out of necessity on perilous arterials. Neglecting their corridors is an ethical failure of spatial justice.',
    tag: 'Equitable Distribution',
  },
  {
    id: 'commuters',
    group: 'Daily Commuters',
    headline: 'Direct, uninterrupted networks with reliable maintenance',
    coreNeeds: [
      'Direct routes that do not force frequent dismounts or confusing mid-block detours',
      'Effective stormwater drainage, regular sweeping, and proactive pothole repair',
      'End-of-trip lockers, changing amenities, and seamless metro/BRT station connections',
    ],
    designResponse:
      'Build grid-connected corridors rather than isolated recreational loops, backed by published maintenance SLAs and monsoon-ready drainage slopes.',
    whyItMatters:
      'Daily commuters only shift away from motorbikes and private cars when cycling is reliably fast, predictable, and dry.',
    tag: 'Network Continuity',
  },
];

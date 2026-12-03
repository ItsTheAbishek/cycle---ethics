export interface CaseStudy {
  id: string;
  city: string;
  country: string;
  regionTag: string;
  isIndianFocus?: boolean;
  image: string;
  imageAlt: string;
  imageCredit: string;
  overview: string;
  designDecisions: string[];
  safetyAndInclusivity: string[];
  engineeringChallenges: string[];
  lessonsForOtherCities: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'pune',
    city: 'Pune',
    country: 'India',
    regionTag: 'Indian Urban Focus',
    isIndianFocus: true,
    image: '/images/city-pune.jpg',
    imageAlt: 'Tree-lined urban street corridor in Aundh, Pune, India',
    imageCredit: 'Wikimedia Commons · Udaykumar PR (CC BY 3.0)',
    overview:
      'Once nicknamed India’s "Cycle City", Pune adopted a dedicated Pune Cycle Plan (2016–2017) alongside Urban Street Design Guidelines to build continuous cycle tracks and pedestrianised streetscapes such as Jangli Maharaj Road and Aundh.',
    designDecisions: [
      'Adoption of city-level Urban Street Design Guidelines prioritising dedicated pedestrian paths and separated cycle tracks over carriageway widening.',
      'Integration of cycle tracks along major arterial corridors and Bus Rapid Transit (BRT) stretches with shaded tree cover and kerb delineation.',
      'Reorganisation of chaotic on-street parking pockets to reclaim street space on commercial corridors like JM Road.',
    ],
    safetyAndInclusivity: [
      'Aimed to serve Pune’s large student population, daily workers, and neighbourhood short-trip riders through continuous urban corridors.',
      'Paired wider footpaths with cycling tracks in redesigned street sections so pedestrians were not displaced.',
    ],
    engineeringChallenges: [
      'Many early and mid-decade cycle tracks suffered from discontinuous junctions, encroachment by parked two-wheelers and cars, utility pole obstructions, and uneven maintenance.',
      'During heavy monsoon periods, localized drainage gaps and unmaintained paver blocks reduced rider comfort and pushed cyclists back into motorised traffic.',
    ],
    lessonsForOtherCities: [
      'A written master plan is only the first step: ethical implementation demands enforceable physical barriers, clear junction continuity, and dedicated annual maintenance budgets.',
      'Never let street vendors, utilities, or parking spill into either the footpath or the cycle track—assign explicit zones for every street function.',
    ],
  },
  {
    id: 'chennai',
    city: 'Chennai',
    country: 'India',
    regionTag: 'Indian Urban Focus',
    isIndianFocus: true,
    image: '/images/city-chennai.jpg',
    imageAlt: 'Public bicycle hire station outside a Chennai Metro rail transit station in India',
    imageCredit: 'Wikimedia Commons · Demonshreder (CC BY-SA 4.0)',
    overview:
      'Chennai became one of India’s earliest metropolitan cities to adopt an official Non-Motorised Transport (NMT) Policy in 2014, investing in complete streets, Chennai Metro first-and-last-mile bicycle docks, and major pedestrianisation projects such as the Pondy Bazaar Pedestrian Plaza.',
    designDecisions: [
      'Formal municipal NMT Policy requiring substantial transport budget allocation toward footpaths and cycle infrastructure.',
      'Redesign of T. Nagar / Pondy Bazaar into an accessible, shaded pedestrian plaza with tactile paving, bollards, seating, and stormwater upgrades.',
      'Deployment of public bicycle-sharing docks integrated outside Chennai Metro stations to extend station catchment areas.',
    ],
    safetyAndInclusivity: [
      'Strong focus on universal pedestrian accessibility, tactile strips, shaded seating for older adults, and safer crossing geometry in dense retail hubs.',
      'Public bike-share integration at metro stations lowered last-mile travel costs for daily transit commuters and students.',
    ],
    engineeringChallenges: [
      'Outside flagship Complete Streets corridors, cycling tracks remain fragmented across the broader metropolitan arterial network.',
      'Extreme coastal heat, intense northeast monsoon flooding, and high two-wheeler speeds on major arterials demand continuous shade, elevated flood-resilient grades, and robust physical barriers.',
    ],
    lessonsForOtherCities: [
      'Institutionalising a formal NMT policy creates an ethical budget mandate—shifting city engineering away from flyovers toward people-first streets.',
      'In tropical Indian cities, thermal comfort (continuous shade trees) and stormwater resilience are non-negotiable engineering requirements for inclusive cycling.',
    ],
  },
  {
    id: 'amsterdam',
    city: 'Amsterdam',
    country: 'Netherlands',
    regionTag: 'Global Benchmark',
    image: '/images/city-amsterdam.jpg',
    imageAlt: 'Cyclists riding along a separated red-asphalt cycle path beside a canal in Amsterdam',
    imageCredit: 'Wikimedia Commons · Ed Webster (CC BY 2.0)',
    overview:
      'Amsterdam’s modern cycling safety did not happen by historical accident—following rising traffic fatalities in the early 1970s (including the Stop de Kindermoord citizen movement), Dutch engineers systematically redesigned streets around Sustainable Safety principles.',
    designDecisions: [
      'Distinct red-tinted, smooth separated cycle tracks (fietspaden) physically elevated or curbed away from motor traffic on busy roads.',
      'Protected intersections with corner refuge islands and setback cycle crossings that keep cyclists visible ahead of turning drivers.',
      'Low-speed 30 km/h neighbourhood streets and modal filters that eliminate through-car shortcuts.',
    ],
    safetyAndInclusivity: [
      'Children, older adults, and everyday riders cycle comfortably in ordinary clothing without needing specialised athletic gear.',
      'High-capacity bicycle parking garages at central rail hubs support seamless multimodal commuting across the metropolitan region.',
    ],
    engineeringChallenges: [
      'High bicycle congestion in historic central districts requires widening older tracks and managing speed differentials between conventional bicycles, cargo bikes, and electric bikes.',
      'Balancing scarce kerbside space between cycle parking, wheelchair-accessible sidewalks, and canal-side trees requires continuous refinement.',
    ],
    lessonsForOtherCities: [
      'Political and engineering commitment can transform a car-choked city within one to two generations when safety for children becomes the design standard.',
      'Consistent colour, geometry, and intersection rules across every district build intuitive trust for every user.',
    ],
  },
  {
    id: 'copenhagen',
    city: 'Copenhagen',
    country: 'Denmark',
    regionTag: 'Global Benchmark',
    image: '/images/city-copenhagen.jpg',
    imageAlt: 'Curb-separated raised cycle track along an urban corridor in Copenhagen, Denmark',
    imageCredit: 'Wikimedia Commons · heb@Wikimedia Commons (CC BY-SA 3.0)',
    overview:
      'Copenhagen pioneered the iconic three-tier street profile—roadway at lowest grade, cycle track stepped up by a curb, and pedestrian footpath stepped up again—creating unmistakable physical separation across dense arterial corridors.',
    designDecisions: [
      'Standardised raised curb-separated cycle tracks (cykelstier) placed between the roadway and the sidewalk, never shared with pedestrians.',
      'Dedicated bicycle bridges and "Green Wave" signal coordination calibrated to typical cycling speeds along major commuter arteries.',
      'Priority snow clearance and sweeping schedules that clear cycle tracks early in winter mornings.',
    ],
    safetyAndInclusivity: [
      'Wide tracks allow families with cargo bikes and slower older cyclists to ride on the right while faster commuters pass safely on the left.',
      'Clear grade separation keeps sidewalks predictable and safe for pedestrians with visual or mobility impairments.',
    ],
    engineeringChallenges: [
      'Turning conflicts at older intersections and bus-stop boarding zones require ongoing retrofits such as floating bus islands and recessed cycle crossings.',
      'Growing commuter volumes on key bridges create peak-hour capacity bottlenecks.',
    ],
    lessonsForOtherCities: [
      'Three-level vertical separation (roadway / cycle track / sidewalk) provides intuitive legibility for motorists, cyclists, and blind pedestrians alike.',
      'Operational maintenance (sweeping, lighting, winter/monsoon clearing) is just as vital as initial construction.',
    ],
  },
  {
    id: 'bogota',
    city: 'Bogotá',
    country: 'Colombia',
    regionTag: 'Global South Pioneer',
    image: '/images/city-bogota.jpg',
    imageAlt: 'Separated Ciclorruta cycle corridor alongside rapid transit station in Bogotá, Colombia',
    imageCredit: 'Wikimedia Commons · Felipe Restrepo Acosta (CC BY-SA 4.0)',
    overview:
      'Bogotá transformed urban mobility across Latin America by pairing an extensive permanent network of separated cycleways (Ciclorrutas) with TransMilenio rapid transit and the weekly Ciclovía, which opens over 120 km of city streets to people every Sunday.',
    designDecisions: [
      'Rapid expansion of grade-separated Ciclorrutas linking peripheral, lower-income residential districts directly to employment hubs and TransMilenio stations.',
      'Creation of secure bicycle parking hubs (CicloParqueaderos) inside major BRT transit terminals at zero extra fare.',
      'Weekly Ciclovía car-free street network activating equitable public space across diverse socioeconomic zones.',
    ],
    safetyAndInclusivity: [
      'Explicit policy framing of bicycle lanes and parks as instruments of social equality in a city where most residents do not own private cars.',
      'Strong uptake among essential workers and lower-income commuters traveling across the city.',
    ],
    engineeringChallenges: [
      'Early Ciclorruta segments built onto sidewalks created pedestrian friction; newer designs increasingly reallocate roadway lanes instead.',
      'Personal security after dark, theft prevention, and uneven pavement quality in outer districts remain active engineering and governance priorities.',
    ],
    lessonsForOtherCities: [
      'Protected cycling networks in rapidly growing Global South cities deliver immediate equity gains when linked to Bus Rapid Transit and working-class neighbourhoods.',
      'Early design compromises (such as placing tracks on footpaths) must be corrected by reclaiming motor carriageway space.',
    ],
  },
];

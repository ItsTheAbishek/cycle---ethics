export interface InfrastructureType {
  id: string;
  name: string;
  category: string;
  protectionLevel: 'High' | 'Moderate' | 'Low' | 'Supportive';
  shortDescription: string;
  advantages: string[];
  limitations: string[];
  safetyConsiderations: string[];
  engineeringRecommendation: string;
  diagramKey:
    | 'protected-lane'
    | 'painted-lane'
    | 'shared-street'
    | 'intersection'
    | 'parking'
    | 'transit-integration';
}

export const INFRASTRUCTURE_TYPES: InfrastructureType[] = [
  {
    id: 'protected-cycle-lanes',
    name: 'Protected Cycle Lanes',
    category: 'Dedicated Physical Separation',
    protectionLevel: 'High',
    shortDescription:
      'One-way or two-way cycle tracks physically separated from motor vehicle traffic by raised curbs, landscaped bioswales, parked-car buffers, or sturdy bollards, and separated from pedestrian footpaths by level change or tactile strips.',
    advantages: [
      'Prevents motor vehicle encroachment, double-parking, and high-speed side-swipes.',
      'Makes cycling viable for children, older adults, and risk-averse riders rather than only confident commuters.',
      'Bioswale or tree buffers provide shade, heat-island reduction, and stormwater infiltration.',
    ],
    limitations: [
      'Requires higher upfront capital and careful reallocation of carriageway or kerbside parking space.',
      'Narrow tracks without sweeping access can accumulate debris, standing water, or broken glass.',
      'Poorly designed driveway crossings or bus stops can reintroduce turning conflicts.',
    ],
    safetyConsiderations: [
      'Maintain a clear riding width of at least 2.0 m for unidirectional tracks (2.5–3.0 m where volumes are high) to allow safe overtaking.',
      'Preserve separate pedestrian sidewalk width and clear sightlines at every driveway and alley.',
      'Use continuous raised crossings or deflection geometry where turning vehicles cross the track.',
    ],
    engineeringRecommendation:
      'Adopt physically protected cycle tracks as the baseline standard on all arterial and collector streets where posted speeds exceed 30 km/h or motor volumes are moderate to high.',
    diagramKey: 'protected-lane',
  },
  {
    id: 'painted-bicycle-lanes',
    name: 'Painted Bicycle Lanes',
    category: 'Striped Surface Marking',
    protectionLevel: 'Low',
    shortDescription:
      'On-carriageway lanes demarcated solely by thermoplastic paint, colour surfacing, and bicycle stencils without any vertical physical barrier separating cyclists from moving or parked motor vehicles.',
    advantages: [
      'Low material cost and rapid installation during routine resurfacing.',
      'Visually signals cyclist presence on low-speed, low-volume local streets.',
      'Can serve as a temporary interim pilot when paired with traffic calming and strict enforcement.',
    ],
    limitations: [
      'Paint offers zero physical deflection against distracted, speeding, or encroaching drivers.',
      'Frequently blocked by delivery vans, rideshare pick-ups, and parked cars, forcing cyclists suddenly into live traffic.',
      'When placed beside parallel parking without a buffer, cyclists face severe "dooring" hazards.',
    ],
    safetyConsiderations: [
      'Never deploy paint-only lanes adjacent to high-speed lanes (> 40 km/h) or heavy bus/truck corridors.',
      'Include a minimum 0.8 m hatched door-zone buffer wherever parallel on-street parking remains.',
      'Thermoplastic paint fades quickly under monsoon rain and heavy wear, requiring frequent maintenance.',
    ],
    engineeringRecommendation:
      'Avoid treating painted lines as a substitute for safe infrastructure on busy roads. Upgrade high-stress painted corridors with precast curbs or planter barriers as an ethical safety baseline.',
    diagramKey: 'painted-lane',
  },
  {
    id: 'shared-streets',
    name: 'Shared Streets (Woonerf / Slow Zones)',
    category: 'Traffic-Calmed Mixed Space',
    protectionLevel: 'Moderate',
    shortDescription:
      'Low-speed neighbourhood streets designed so pedestrians, cyclists, and essential local vehicles share the roadway at walking-to-jogging speeds, enforced by street geometry rather than signs alone.',
    advantages: [
      'Eliminates the need for separate cycle tracks where total right-of-way is severely constrained (e.g., historic cores).',
      'Supports social street life, neighbourhood play, and door-to-door accessibility.',
      'Reduces cut-through motor traffic when combined with modal filters.',
    ],
    limitations: [
      'Fails completely if motor vehicle speeds or through-traffic volumes remain high.',
      'Curb-free flush surfaces can confuse visually impaired pedestrians unless clear tactile guidance corridors are built.',
    ],
    safetyConsiderations: [
      'Target 15–20 km/h operating speeds using chicanes, raised tables, narrow pinch points, and textured paving.',
      'Provide a dedicated tactile-edged "pedestrian comfort zone" free of bicycles and parked vehicles.',
      'Restrict through-car movements with bollards or bus/cycle-only modal filters.',
    ],
    engineeringRecommendation:
      'Use shared-street geometry strictly on low-volume local access roads (< 1,000 vehicles/day) and always include continuous tactile edge delineation for blind and low-vision pedestrians.',
    diagramKey: 'shared-street',
  },
  {
    id: 'bicycle-intersections',
    name: 'Protected Bicycle Intersections',
    category: 'Junction Conflict Management',
    protectionLevel: 'High',
    shortDescription:
      'Junction designs—such as Dutch-style protected intersections with corner refuge islands, setback cycle crossings, and leading bicycle signal phases—that eliminate right/left-hook blind-spot crashes.',
    advantages: [
      'Creates a sharp 90-degree sightline angle between turning motorists and through-cyclists.',
      'Corner islands physically slow turning vehicles and give cyclists a protected waiting pocket ahead of cars.',
      'Separates cyclist turning movements cleanly from pedestrian crosswalks.',
    ],
    limitations: [
      'Requires disciplined kerb-radii reduction and reallocation of slip-lane space.',
      'Signal timing must be carefully calibrated so cyclists and pedestrians do not experience long waits.',
    ],
    safetyConsiderations: [
      'Never drop a protected cycle lane suddenly 30 m before a busy junction ("merging into chaos").',
      'Set back the cycle crossing by 4–6 m from the parallel roadway so turning drivers yield head-on rather than over their shoulder.',
      'Pair with Leading Pedestrian & Cyclist Intervals (LPI/LBI) and ban free left/right turns on red where conflict volumes exist.',
    ],
    engineeringRecommendation:
      'Prioritise junction safety first: a cycle network is only as safe as its worst intersection. Replace wide, high-speed slip lanes with tight corner radii and protected refuge islands.',
    diagramKey: 'intersection',
  },
  {
    id: 'bicycle-parking',
    name: 'Bicycle Parking Facilities',
    category: 'End-of-Trip Infrastructure',
    protectionLevel: 'Supportive',
    shortDescription:
      'Secure, weather-protected, well-lit bicycle racks, lockers, and hubs positioned close to building entrances, markets, schools, and transit stations without obstructing pedestrian walkways.',
    advantages: [
      'Reduces theft anxiety—a leading barrier preventing commuters and lower-income riders from investing in dependable bikes or e-bikes.',
      'Keeps footpaths clear by replacing ad-hoc locking to trees, railings, and ramps.',
      'Accommodates cargo bikes, tricycles, and adaptive cycles when thoughtfully spaced.',
    ],
    limitations: [
      'Wheel-bender ("toast rack") stands bend rims and fail to secure the bicycle frame.',
      'Unlit or remote basement racks discourage use, particularly for women and night-shift workers.',
    ],
    safetyConsiderations: [
      'Use sturdy inverted-U ("Sheffield") racks anchored into concrete that support the frame at two points.',
      'Place racks in natural surveillance zones with bright LED lighting and overhead weather shelter.',
      'Allocate at least 5–10% of bays with wider spacing (1.2 m+) for cargo bikes and adaptive handcycles.',
    ],
    engineeringRecommendation:
      'Design parking in the kerbside carriageway zone ("bike corrals") rather than narrowing pedestrian sidewalks, preserving unobstructed accessible paths.',
    diagramKey: 'parking',
  },
  {
    id: 'transit-integration',
    name: 'Cycling & Public Transport Integration',
    category: 'Multimodal First & Last Mile',
    protectionLevel: 'Supportive',
    shortDescription:
      'Seamless physical and operational connections linking safe cycleways to metro stations, Bus Rapid Transit (BRT) corridors, suburban rail, and public bike-share docks.',
    advantages: [
      'Expands the realistic catchment radius of rapid transit stations from a 500 m walk to a 3–5 km cycle ride.',
      'Eliminates forced car dependency in suburban and peri-urban neighbourhoods.',
      'Supports affordable multimodal trips for students and essential workers.',
    ],
    limitations: [
      'Breaks down if feeder roads within 2 km of stations remain hostile or unlit.',
      'Lack of step-free ramps, wheel channels on stairs, or secure station hubs creates major friction.',
    ],
    safetyConsiderations: [
      'Ensure protected cycle tracks connect directly to station plazas without forcing cyclists across bus bays.',
      'Install stair wheeling ramps and wide fare gates where bicycles are permitted aboard rail cars.',
      'Locate bike-share stations near well-lit main entrances with real-time availability and equitable fare structures.',
    ],
    engineeringRecommendation:
      'Plan every metro or BRT station with a 3 km safe-cycling catchment audit, pairing sheltered high-capacity cycle hubs with barrier-protected feeder streets.',
    diagramKey: 'transit-integration',
  },
];

export interface LaneComparisonRow {
  criterion: string;
  paintedLane: string;
  protectedLane: string;
}

export const PAINTED_VS_PROTECTED: LaneComparisonRow[] = [
  {
    criterion: 'Physical Separation',
    paintedLane: 'Paint stripe only — cars can cross at any moment',
    protectedLane: 'Raised curb, bioswale, or bollard buffer blocks motor entry',
  },
  {
    criterion: 'Encroachment & Double Parking',
    paintedLane: 'Frequently blocked by parked cars, taxis, and deliveries',
    protectedLane: 'Physically prevents casual kerbside stopping in the cycleway',
  },
  {
    criterion: 'User Inclusivity',
    paintedLane: 'Used mostly by fearless adult riders comfortable in traffic',
    protectedLane: 'Invites children, older riders, women, and casual commuters',
  },
  {
    criterion: 'Door-Zone Risk',
    paintedLane: 'High exposure when placed next to parallel parking',
    protectedLane: 'Parking is placed outside the curb buffer or separated safely',
  },
  {
    criterion: 'Ethical Alignment',
    paintedLane: 'Transfers engineering risk onto individual cyclists',
    protectedLane: 'Embodies Safe System engineering: designs for human error',
  },
];

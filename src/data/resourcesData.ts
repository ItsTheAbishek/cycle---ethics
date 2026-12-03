export interface ResourceItem {
  id: string;
  category:
    | 'Engineering Ethics'
    | 'Bicycle Design Guidelines'
    | 'Road Safety'
    | 'Sustainable Mobility'
    | 'Accessibility'
    | 'Indian Policies'
    | 'UN SDGs';
  title: string;
  organisation: string;
  url: string;
  description: string;
}

export const RESOURCES: ResourceItem[] = [
  {
    id: 'nspe-ethics',
    category: 'Engineering Ethics',
    title: 'NSPE Code of Ethics for Engineers',
    organisation: 'National Society of Professional Engineers',
    url: 'https://www.nspe.org/resources/ethics/code-ethics',
    description:
      'Establishes the fundamental canon that engineers must "hold paramount the safety, health, and welfare of the public" in every design decision.',
  },
  {
    id: 'who-cyclist-safety',
    category: 'Road Safety',
    title: 'Cyclist Safety: An Information Resource for Decision-Makers and Practitioners',
    organisation: 'World Health Organization (WHO)',
    url: 'https://www.who.int/publications/i/item/cyclist-safety-an-information-resource-for-decision-makers-and-practitioners',
    description:
      'Evidence-based global guidance on Safe System speed management, physical separation, intersection safety, and vulnerable road user protection.',
  },
  {
    id: 'who-walking-cycling',
    category: 'Road Safety',
    title: 'Walking and Cycling: Latest Evidence to Support Policy-Making and Practice',
    organisation: 'World Health Organization (WHO Europe)',
    url: 'https://www.who.int/europe/publications/i/item/9789289057882',
    description:
      'Synthesises public health, air quality, and injury-prevention evidence explaining why safe infrastructure unlocks active mobility.',
  },
  {
    id: 'itdp-better-streets',
    category: 'Bicycle Design Guidelines',
    title: 'Better Streets, Better Cities: A Guide to Street Design in Urban India',
    organisation: 'Institute for Transportation and Development Policy (ITDP India)',
    url: 'https://www.itdp.org/publication/better-streets-better-cities-a-guide-to-street-design-in-urban-india/',
    description:
      'Practical Indian cross-section standards for footpaths, cycle tracks, bioswales, and accessible intersections adapted to Indian street widths.',
  },
  {
    id: 'itdp-cycling',
    category: 'Sustainable Mobility',
    title: 'Making the Economic Case for Cycling & Protected Networks',
    organisation: 'Institute for Transportation and Development Policy (ITDP)',
    url: 'https://www.itdp.org/what-we-do/cycling-and-walking/',
    description:
      'Research and technical toolkits covering protected bikeways, multimodal transit integration, and equitable cycling citywide.',
  },
  {
    id: 'w3c-wcag',
    category: 'Accessibility',
    title: 'Web Content Accessibility Guidelines (WCAG) 2.2',
    organisation: 'W3C Web Accessibility Initiative (WAI)',
    url: 'https://www.w3.org/WAI/standards-guidelines/wcag/',
    description:
      'International standard for digital accessibility—mirrored by physical universal design principles so civic tools exclude no user.',
  },
  {
    id: 'irc-cycle-tracks',
    category: 'Indian Policies',
    title: 'National Urban Transport Policy (NUTP) & MoHUA Urban Transport Initiatives',
    organisation: 'Ministry of Housing and Urban Affairs, Government of India',
    url: 'https://mohua.gov.in/cms/urban-transport.php',
    description:
      'National policy framework promoting "moving people, not vehicles" and prioritising non-motorised transport and public transit across Indian cities.',
  },
  {
    id: 'india-cycles4change',
    category: 'Indian Policies',
    title: 'Cycles4Change & Streets4People Challenge Documentation',
    organisation: 'Smart Cities Mission, MoHUA & ITDP India',
    url: 'https://smartcities.gov.in/',
    description:
      'National Smart Cities initiative guiding Indian municipalities to test and scale quick-build cycle corridors and pedestrian plazas with citizen feedback.',
  },
  {
    id: 'un-sdg-11',
    category: 'UN SDGs',
    title: 'SDG 11: Sustainable Cities and Communities (Target 11.2)',
    organisation: 'United Nations Department of Economic and Social Affairs',
    url: 'https://sdgs.un.org/goals/goal11',
    description:
      'Calls for safe, affordable, accessible, and sustainable transport systems for all—with special attention to women, children, older persons, and persons with disabilities.',
  },
  {
    id: 'un-sdg-3-13',
    category: 'UN SDGs',
    title: 'SDG 3 (Road Traffic Safety) & SDG 13 (Climate Action)',
    organisation: 'United Nations Sustainable Development Goals',
    url: 'https://sdgs.un.org/goals/goal13',
    description:
      'Links low-carbon urban transport shifts directly to reducing premature road traffic fatalities (Target 3.6) and transport sector greenhouse emissions.',
  },
];

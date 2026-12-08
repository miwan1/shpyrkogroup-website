export type ArtVariant = 'speckle' | 'bragg' | 'domains' | 'labyrinth' | 'film';

export type ResearchDirection = {
  title: string;
  /** URL-safe anchor used on the research page and for deep links from the home page. */
  slug: string;
  summary: string;
  tags: string[];
  /** Generated illustration used on cards (see ScienceArt.astro). */
  art: ArtVariant;
};

export const researchDirections: ResearchDirection[] = [
  {
    title: 'Orbital Domain Dynamics',
    slug: 'orbital-domain-dynamics',
    art: 'speckle',
    summary:
      'X-ray photon correlation spectroscopy follows orbitally ordered domains through a metal–insulator transition, showing how mesoscale heterogeneities and phase separation set the dynamics.',
    tags: ['XPCS', 'Correlated electrons', 'Metal–insulator transition'],
  },
  {
    title: 'Operando Battery Imaging',
    slug: 'operando-battery-imaging',
    art: 'bragg',
    summary:
      'Operando Bragg coherent diffractive imaging can be used to track how dislocation networks nucleate and move inside a battery particles such as cathodes and electrolytes as they charge. This defect motion can be linked to battery performance, and will help the development of next-generation energy storage.',
    tags: ['BCDI', 'Energy storage', 'Defects'],
  },
  {
    title: 'Antiferromagnetic Domain Fluctuations',
    slug: 'antiferromagnetic-domain-fluctuations',
    art: 'domains',
    summary:
      'X-ray photon correlation spectroscopy measures these fluctuations directly. The speckle pattern is a fingerprint of the antiferromagnetic domain arrangement, and the rate at which that pattern changes gives the timescale of domain-wall motion, from thermal activation down to quantum-fluctuation-limited dynamics.',
    tags: ['Magnetism', 'XPCS', 'Quantum fluctuations'],
  },
  {
    title: 'Magnetic Nanoscale Domains',
    slug: 'magnetic-nanoscale-domains',
    art: 'labyrinth',
    summary:
      'Lens-less dichroic coherent diffractive imaging maps labyrinthine magnetic domains and follows how they rearrange through a magnetization cycle, without reference waves or precision optics. The diffraction pattern alone is enough to reconstruct a real-space map of the domains.',
    tags: ['CDI', 'Magnetism', 'Imaging'],
  },
];

export type Technique = { abbr: string; name: string; blurb: string };

/** Plain-language glossary of the group's core methods. */
export const techniques: Technique[] = [
  {
    abbr: 'XPCS',
    name: 'X-ray Photon Correlation Spectroscopy',
    blurb: 'Tracks how coherent X-ray speckle patterns change over time to measure nanoscale dynamics.',
  },
  {
    abbr: 'CDI',
    name: 'Coherent Diffractive Imaging',
    blurb: 'Lens-less imaging that recovers real-space structure directly from coherent diffraction patterns.',
  },
  {
    abbr: 'HXN',
    name: 'Nanoprobe',
    blurb: 'A nanofocused X-ray beam that maps structure and strain across a sample, point by point.',
  },
];

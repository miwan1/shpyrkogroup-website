export const site = {
  name: 'Shpyrko Research Group',
  shortName: 'Shpyrko Research Group',
  affiliation: 'Department of Physics, University of California, San Diego',
  tagline: 'Nanoscale structural dynamics in hard and soft condensed matter',
  description:
    'We are an experimental condensed matter physics group studying nanoscale structural dynamics—splitting our interest between hard and soft condensed matter systems. We develop novel coherent X-ray scattering techniques to probe dynamics across electronic, magnetic, and soft-matter systems.',
  email: 'oshpyrko@ucsd.edu',
  location: 'Department of Physics, UC San Diego, La Jolla, CA',
  existingSite: 'https://oleg.ucsd.edu/',
  profilesUrl: 'https://profiles.ucsd.edu/oleg.shpyrko',
  /** National user facilities — images from oleg.ucsd.edu/facilities.htm (USA → Europe → rest of world) */
  facilities: [
    {
      name: 'Advanced Photon Source',
      detail: 'APS · Argonne National Lab, Argonne, IL',
      href: 'https://www.aps.anl.gov/',
      image: '/images/facilities/aps.jpg',
    },
    {
      name: 'Linac Coherent Light Source',
      detail: 'LCLS · SLAC, Stanford, CA',
      href: 'https://lcls.slac.stanford.edu/',
      image: '/images/facilities/lcls.jpg',
    },
    {
      name: 'Advanced Light Source',
      detail: 'ALS · Lawrence Berkeley National Lab, Berkeley, CA',
      href: 'https://www-als.lbl.gov/',
      image: '/images/facilities/als.jpg',
    },
    {
      name: 'National Synchrotron Light Source II',
      detail: 'NSLS-II · Brookhaven National Lab, Brookhaven, NY',
      href: 'https://www.bnl.gov/ps/',
      image: '/images/facilities/nsls-ii.jpg',
    },
    {
      name: 'Spallation Neutron Source',
      detail: 'SNS · Oak Ridge National Laboratory, Oak Ridge, TN',
      href: 'https://neutrons.ornl.gov/sns',
      image: '/images/facilities/sns.jpg',
    },
    {
      name: 'Center for Nanoscale Materials',
      detail: 'CNM · Argonne National Laboratory',
      href: 'https://www.anl.gov/cnm',
      image: '/images/facilities/cnm.jpg',
    },
    {
      name: 'Stanford Synchrotron Radiation Lightsource',
      detail: 'SSRL · Stanford University, Palo Alto, CA',
      href: 'https://www-ssrl.slac.stanford.edu/',
      image: '/images/facilities/ssrl.jpg',
    },
    {
      name: 'PETRA III',
      detail: 'DESY, Hamburg, Germany',
      href: 'https://photon-science.desy.de/facilities/petra_iii/index_eng.html',
      image: '/images/facilities/petra-iii.jpg',
    },
    {
      name: 'European Synchrotron Radiation Facility',
      detail: 'ESRF · Grenoble, France',
      href: 'https://www.esrf.fr/',
      image: '/images/facilities/esrf.jpg',
    },
    {
      name: 'Paul Scherrer Institute',
      detail: 'PSI / Swiss Light Source · Villigen, Switzerland',
      href: 'https://www.psi.ch/',
      image: '/images/facilities/psi.jpg',
    },
    {
      name: 'SACLA & SPring-8',
      detail: 'Hyogo Prefecture, Japan',
      href: 'http://xfel.riken.jp/eng/',
      image: '/images/facilities/sacla.jpg',
    },
  ],
  inHouse: [
    'Dynamic light scattering & light microscopy laboratory',
    'Atomic Force & Electrostatic Force (EFM) Microscopes',
    'Microfocus X-ray Rotating Anode system',
    'Rigaku SmartLab Automated Multipurpose X-ray Diffractometer',
    'Sputtering Deposition System (co-owned with Prof. Eric Fullerton)',
  ],
  funding: [
    'Department of Energy (Basic Energy Sciences)',
    'National Science Foundation (CAREER)',
    'Air Force Office of Scientific Research',
  ],
} as const;

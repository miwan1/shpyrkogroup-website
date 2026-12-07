export type Publication = {
  title: string;
  authors: string;
  venue: string;
  year: number;
  highlight?: boolean;
  pmid?: string;
  /** OpenAlex citation count, used for sorting. */
  citations?: number;
};

/** Recent highlights — mostly last-author papers, plus selected coauthored work. */
export const publications: Publication[] = [
  {
    title: 'Jamming-controlled stochasticity in metal-insulator switching',
    authors:
      "N. D'Anna, N. Ghazikhanian, K. Matthews, D. Ham, S. Y. Lee, A. Frano, I. K. Schuller, and O. G. Shpyrko",
    venue: 'Nature Communications 17(1)',
    year: 2026,
    highlight: true,
    pmid: '42928075',
    citations: 2,
  },
  {
    title:
      'Dynamic Nanoscale Spatial Heterogeneity in a Perovskite-to-Brownmillerite Topotactic Phase Transformation',
    authors:
      "N. D'Anna, E. S. Lamb, R. Glefke, D. Ham, I. Nihal, S. Y. Lee, Y. Takamura, and O. G. Shpyrko",
    venue: 'ACS Applied Materials & Interfaces 18(23), 32795–32803',
    year: 2026,
    highlight: true,
    pmid: '42247683',
    citations: 4,
  },
  {
    title:
      'Self-Strain Suppression of the Metal-to-Insulator Transition in Phase-Change Oxide Devices',
    authors:
      "N. D'Anna, N. Ghazikhanian, E. S. Lamb, E. Zatterin, M. Wan, A. Thorshov, I. K. Schuller, and O. Shpyrko",
    venue: 'Small 22(5), e09287',
    year: 2026,
    highlight: true,
    pmid: '41340420',
    citations: 6,
  },
  {
    title: 'Real-Time 3D Coherent X-Ray Diffraction Imaging',
    authors: 'F. Ai, O. Shpyrko, and V. Lomakin',
    venue: 'Physical Review Letters 134(23), 236202',
    year: 2025,
    highlight: true,
    pmid: '40577751',
    citations: 3,
  },
  {
    title:
      'Operando real-space imaging of a structural phase transformation in the high-voltage electrode LiₓNi₀.₅Mn₁.₅O₄',
    authors:
      'Y. Sun, S. Hy, N. Hua, J. Wingert, R. Harder, Y. S. Meng, O. Shpyrko, and A. Singer',
    venue: 'Nature Communications 15(1), 10783',
    year: 2024,
    highlight: true,
    pmid: '39738022',
    citations: 17,
  },
  {
    title:
      'Mapping the 3D position of battery cathode particles in Bragg coherent diffractive imaging',
    authors:
      'A. G. Shabalin, M. Zhang, W. Yao, R. Rysov, Z. Ren, D. Lapkin, Y. Y. Kim, D. Assalauova, N. Mukharamova, M. Sprung, I. A. Vartanyants, Y. S. Meng, and O. G. Shpyrko',
    venue: 'Journal of Synchrotron Radiation 30(Pt 2), 445–448',
    year: 2023,
    highlight: true,
    pmid: '36891858',
    citations: 5,
  },
  {
    title:
      'Multiwavelength anomalous X-ray diffraction for combined imaging of atomic displacement and strain',
    authors: 'A. G. Shabalin and O. G. Shpyrko',
    venue: 'Acta Crystallographica Section A 77(Pt 4), 257–261',
    year: 2021,
    highlight: true,
    pmid: '34196287',
    citations: 2,
  },
  {
    title:
      'Nucleation of dislocations and their dynamics in layered oxide cathode materials during battery charging',
    authors:
      'A. Singer, M. Zhang, S. Hy, D. Cela, C. Fang, T. A. Wynn, B. Qiu, Y. Xia, Z. Liu, A. Ulvestad, N. Hua, J. Wingert, H. Liu, M. Sprung, A. V. Zozulya, E. Maxey, R. Harder, Y. S. Meng, and O. G. Shpyrko',
    venue: 'Nature Energy 3(8), 641–647',
    year: 2018,
    citations: 471,
    highlight: true,
  },
  {
    title: 'Nonequilibrium phase precursors during a photoexcited insulator-to-metal transition in V₂O₃',
    authors:
      'A. Singer, J. G. Ramírez, I. Valmianski, D. Cela, N. Hua, R. Kukreja, J. Wingert, O. Kovalchuk, J. M. Glownia, M. Sikorski, M. Chollet, M. V. Holt, I. K. Schuller, and O. G. Shpyrko',
    venue: 'Physical Review Letters 120(20), 207601',
    year: 2018,
    highlight: true,
    pmid: '29864371',
    citations: 73,
  },
  {
    title: 'Photoinduced enhancement of the charge density wave amplitude',
    authors:
      'A. Singer, S. K. K. Patel, R. Kukreja, V. Uhlíř, J. Wingert, S. Festersen, D. Zhu, J. M. Glownia, H. T. Lemke, S. Nelson, M. Kozina, K. Rossnagel, M. Bauer, B. M. Murphy, O. M. Magnussen, E. E. Fullerton, and O. G. Shpyrko',
    venue: 'Physical Review Letters 117(5), 056401',
    year: 2016,
    highlight: true,
    pmid: '27517781',
    citations: 71,
  },
  {
    title: 'Topological defect dynamics in operando battery nanoparticles',
    authors:
      'A. Ulvestad, A. Singer, J. N. Clark, H.-M. Cho, J. W. Kim, R. Harder, J. M. Maser, Y. S. Meng, and O. G. Shpyrko',
    venue: 'Science 348(6241), 1344–1347',
    year: 2015,
    highlight: true,
    pmid: '26089511',
    citations: 426,
  },
  {
    title:
      'Avalanching strain dynamics during the hydriding phase transformation in individual palladium nanoparticles',
    authors:
      'A. Ulvestad, M. J. Welland, S. S. E. Collins, R. Harder, E. Maxey, J. Wingert, A. Singer, S. Hy, P. A. Mulvaney, P. Zapol, and O. G. Shpyrko',
    venue: 'Nature Communications 6(1), 10092',
    year: 2015,
    highlight: true,
    pmid: '26655832',
    citations: 127,
  },
  {
    title: '3D imaging of twin domain defects in gold nanoparticles',
    authors: 'A. Ulvestad, J. N. Clark, R. Harder, I. K. Robinson, and O. G. Shpyrko',
    venue: 'Nano Letters 15(6), 4066–4070',
    year: 2015,
    highlight: true,
    pmid: '25965558',
    citations: 79,
  },
  {
    title: 'X-ray photon correlation spectroscopy',
    authors: 'O. G. Shpyrko',
    venue: 'Journal of Synchrotron Radiation 21(5), 1057–1064',
    year: 2014,
    highlight: true,
    pmid: '25177994',
    citations: 227,
  },
  {
    title: 'Single particle nanomechanics in operando batteries via lensless strain mapping',
    authors:
      'A. Ulvestad, A. Singer, H.-M. Cho, J. N. Clark, R. Harder, J. M. Maser, Y. S. Meng, and O. G. Shpyrko',
    venue: 'Nano Letters 14(9), 5123–5127',
    year: 2014,
    highlight: true,
    pmid: '25141157',
    citations: 141,
  },
  {
    title:
      'Ptychographic overlap constraint errors and the limits of their numerical recovery using conjugate gradient descent methods',
    authors: 'A. Tripathi, I. McNulty, and O. G. Shpyrko',
    venue: 'Optics Express 22(2), 1452–1466',
    year: 2014,
    highlight: true,
    pmid: '24515152',
    citations: 113,
  },
  {
    title:
      'Nonequilibrium structural dynamics of nanoparticles in LiNi₁/₂Mn₃/₂O₄ cathode under operando conditions',
    authors:
      'A. Singer, A. Ulvestad, H.-M. Cho, J. W. Kim, J. M. Maser, R. Harder, Y. S. Meng, and O. G. Shpyrko',
    venue: 'Nano Letters 14(9), 5295–5300',
    year: 2014,
    highlight: true,
    pmid: '25148536',
    citations: 91,
  },
  {
    title: 'Nanoscale imaging and control of volatile and non-volatile resistive switching in VO₂',
    authors:
      'A. G. Shabalin, J. del Valle, N. Hua, M. J. Cherukara, M. V. Holt, I. K. Schuller, and O. G. Shpyrko',
    venue: 'Small 16(50), e2005439',
    year: 2020,
    highlight: true,
    pmid: '33230936',
    citations: 63,
  },
  {
    title: 'In situ strain evolution during a disconnection event in a battery nanoparticle',
    authors:
      'A. Ulvestad, J. N. Clark, A. Singer, D. J. Vine, H.-M. Cho, R. Harder, Y. S. Meng, and O. G. Shpyrko',
    venue: 'Physical Chemistry Chemical Physics 17(16), 10551–10555',
    year: 2015,
    highlight: true,
    pmid: '25804979',
    citations: 57,
  },
  {
    title: 'Nanoscale strain mapping in battery nanostructures',
    authors:
      'A. Ulvestad, H.-M. Cho, R. Harder, J. W. Kim, S. H. Dietze, E. Fohtung, Y. S. Meng, and O. G. Shpyrko',
    venue: 'Applied Physics Letters 104(7), 073108',
    year: 2014,
    highlight: true,
    citations: 56,
  },
  {
    title: 'In situ 3D imaging of catalysis induced strain in gold nanoparticles',
    authors:
      'A. Ulvestad, K. Sasikumar, J. W. Kim, R. Harder, E. Maxey, J. N. Clark, B. Narayanan, S. A. Deshmukh, N. Ferrier, P. A. Mulvaney, S. K. R. S. Sankaranarayanan, and O. G. Shpyrko',
    venue: 'The Journal of Physical Chemistry Letters 7(15), 3008–3013',
    year: 2016,
    highlight: true,
    pmid: '27429219',
    citations: 51,
  },
  {
    title:
      'Domain morphology, boundaries, and topological defects in biophotonic gyroid nanostructures of butterfly wing scales',
    authors:
      'A. Singer, L. Boucheron, S. H. Dietze, K. E. Jensen, D. J. Vine, I. McNulty, E. R. Dufresne, R. O. Prum, S. G. J. Mochrie, and O. G. Shpyrko',
    venue: 'Science Advances 2(6), e1600149',
    year: 2016,
    highlight: true,
    pmid: '27386575',
    citations: 43,
  },
  {
    title: 'Observation of x-ray radiation pressure effects on nanocrystals',
    authors:
      'J. W. Kim, A. Ulvestad, S. Manna, R. Harder, E. Fohtung, A. Singer, L. Boucheron, E. E. Fullerton, and O. G. Shpyrko',
    venue: 'Journal of Applied Physics 120(16), 163102',
    year: 2016,
    highlight: true,
    citations: 37,
  },
  {
    title:
      'Synchrotron X-ray studies of rapidly evolving morphology of self-assembled nanoparticle films under lateral compression',
    authors: 'Y. Dai, B. Lin, M. Meron, K. Kim, B. Leahy, T. A. Witten, and O. G. Shpyrko',
    venue: 'Langmuir 29(46), 14050–14056',
    year: 2013,
    highlight: true,
    pmid: '24138112',
    citations: 37,
  },
  {
    title:
      'A comparative study of Langmuir surfactant films: grazing incidence x-ray off-specular scattering vs. x-ray specular reflectivity',
    authors: 'Y. Dai, B. Lin, M. Meron, K. Kim, B. Leahy, and O. G. Shpyrko',
    venue: 'Journal of Applied Physics 110(10), 102213',
    year: 2011,
    highlight: true,
    citations: 35,
  },
  {
    title: 'Orbital domain dynamics in magnetite below the Verwey transition',
    authors:
      'R. Kukreja, N. Hua, J. J. Ruby, A. Barbour, W. Hu, C. Mazzoli, S. B. Wilkins, E. E. Fullerton, and O. G. Shpyrko',
    venue: 'Physical Review Letters 121(17), 177601',
    year: 2018,
    highlight: true,
    pmid: '30411967',
    citations: 34,
  },
  {
    title: 'Coherent diffractive imaging: towards achieving atomic resolution',
    authors: 'S. H. Dietze and O. G. Shpyrko',
    venue: 'Journal of Synchrotron Radiation 22(6), 1498–1508',
    year: 2015,
    highlight: true,
    pmid: '26524315',
    citations: 25,
  },
];

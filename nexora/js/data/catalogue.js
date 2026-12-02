// Nexora scalable knowledge catalogue
// Supports mixed hierarchies:
//   Subject -> LearningLevel (grades, levels, or null when direct) -> Chapter -> Topic -> Lecture

export const SUBJECTS = [
  {
    id: 'mathematics',
    title: 'Mathematics',
    description: 'Numbers, algebra, geometry, calculus, matrices, and probability explored through interactive graphs.',
    icon: 'sigma',
    color: '#6366f1',
    levelLabel: 'Grade / Track',
    learningLevels: [
      { id: 'math-foundations', title: 'Grades 6–8 · Foundations' },
      { id: 'math-olevel', title: 'Grades 9–10 / O Levels' },
      { id: 'math-alevel', title: 'Grades 11–12 / A Levels & University' }
    ]
  },
  {
    id: 'physics',
    title: 'Physics',
    description: 'Motion, forces, circuits, waves, optics, and quantum systems driven by live 3D simulations.',
    icon: 'atom',
    color: '#06b6d4',
    levelLabel: 'Grade / Track',
    learningLevels: [
      { id: 'phys-9', title: 'Grade 9 / O Levels' },
      { id: 'phys-10', title: 'Grade 10 / O Levels' },
      { id: 'phys-11-12', title: 'Grades 11–12 / A Levels' }
    ]
  },
  {
    id: 'chemistry',
    title: 'Chemistry',
    description: 'Atoms, chemical bonds, reactions, acids, stoichiometry, and electrochemistry.',
    icon: 'flask-conical',
    color: '#10b981',
    levelLabel: 'Grade / Track',
    learningLevels: [
      { id: 'chem-9-10', title: 'Grades 9–10 / O Levels' },
      { id: 'chem-11-12', title: 'Grades 11–12 / A Levels' }
    ]
  },
  {
    id: 'biology',
    title: 'Biology',
    description: 'Living cells, human organs, photosynthesis, genetics, and ecosystems in animated detail.',
    icon: 'heart-pulse',
    color: '#f43f5e',
    levelLabel: 'Grade / Track',
    learningLevels: [
      { id: 'bio-9', title: 'Grade 9 · Life Processes' },
      { id: 'bio-10-12', title: 'Grades 10–12 · Human Systems & Genetics' }
    ]
  },
  {
    id: 'computer-science',
    title: 'Computer Science & Technology',
    description: 'Programming logic, CPU cycles, networks, software systems, and artificial intelligence.',
    icon: 'cpu',
    color: '#3b82f6',
    levelLabel: 'Track',
    learningLevels: [
      { id: 'cs-core', title: 'Programming & Systems' },
      { id: 'cs-eng', title: 'Software Engineering & AI' }
    ]
  },
  {
    id: 'engineering',
    title: 'Engineering',
    description: 'Electrical machines, thermodynamics, battery technology, electric vehicles, and control systems.',
    icon: 'cog',
    color: '#f59e0b',
    levelLabel: 'Level',
    learningLevels: [
      { id: 'eng-core', title: 'Core Engineering Sciences' },
      { id: 'eng-energy', title: 'Energy, Batteries & EVs' }
    ]
  },
  {
    id: 'business-economics',
    title: 'Business & Economics',
    description: 'Supply and demand, inflation, financial statements, strategy, and supply chains.',
    icon: 'trending-up',
    color: '#14b8a6',
    levelLabel: null,
    learningLevels: []
  },
  {
    id: 'history-geography',
    title: 'History & Geography',
    description: 'Ancient civilizations, industrial shifts, plate tectonics, climate, and Earth systems.',
    icon: 'globe',
    color: '#eab308',
    levelLabel: 'Branch',
    learningLevels: [
      { id: 'hg-history', title: 'World History' },
      { id: 'hg-geography', title: 'Physical & Human Geography' }
    ]
  },
  {
    id: 'astronomy',
    title: 'Astronomy & Space',
    description: 'Orbits, planets, stars, black holes, rockets, and the expanding universe in 3D.',
    icon: 'orbit',
    color: '#8b5cf6',
    levelLabel: null,
    learningLevels: []
  },
  {
    id: 'psychology',
    title: 'Psychology & Human Behavior',
    description: 'Brain anatomy, memory formation, conditioning, cognitive biases, and human decisions.',
    icon: 'brain',
    color: '#ec4899',
    levelLabel: null,
    learningLevels: []
  },
  {
    id: 'everyday-science',
    title: 'Everyday Science & Practical Knowledge',
    description: 'How batteries, motors, solar panels, refrigerators, GPS, aircraft, and the internet work.',
    icon: 'lightbulb',
    color: '#0ea5e9',
    levelLabel: null,
    learningLevels: []
  }
];

export const CHAPTERS = [
  // Mathematics
  { id: 'ch-math-fund', subjectId: 'mathematics', learningLevelId: 'math-foundations', title: 'Fundamentals', description: 'Number systems, fractions, percentages, ratios, and exponents.' },
  { id: 'ch-math-geom', subjectId: 'mathematics', learningLevelId: 'math-foundations', title: 'Geometry', description: 'Points, lines, triangles, circles, area, volume, and coordinate planes.' },
  { id: 'ch-math-alg', subjectId: 'mathematics', learningLevelId: 'math-olevel', title: 'Algebra', description: 'Variables, linear equations, quadratics, polynomials, and graphs.' },
  { id: 'ch-math-adv', subjectId: 'mathematics', learningLevelId: 'math-alevel', title: 'Advanced Mathematics', description: 'Trigonometry, series, limits, calculus, matrices, and probability.' },

  // Physics
  { id: 'ch-phys-mech', subjectId: 'physics', learningLevelId: 'phys-9', title: 'Mechanics', description: 'Motion, velocity, acceleration, Newton laws, friction, energy, and gravity.' },
  { id: 'ch-phys-waves', subjectId: 'physics', learningLevelId: 'phys-10', title: 'Waves & Optics', description: 'Sound, light reflection, refraction, lenses, interference, and EM waves.' },
  { id: 'ch-phys-elec', subjectId: 'physics', learningLevelId: 'phys-10', title: 'Electricity & Magnetism', description: 'Electric charge, fields, voltage, current, Ohm law, circuits, and induction.' },
  { id: 'ch-phys-mod', subjectId: 'physics', learningLevelId: 'phys-11-12', title: 'Modern Physics', description: 'Atomic nuclei, nuclear energy, quantum behavior, relativity, and semiconductors.' },

  // Chemistry
  { id: 'ch-chem-core', subjectId: 'chemistry', learningLevelId: 'chem-9-10', title: 'Atomic & Bonding Foundations', description: 'Subatomic particles, periodic trends, bonding, reactions, and acids.' },
  { id: 'ch-chem-quant', subjectId: 'chemistry', learningLevelId: 'chem-11-12', title: 'Quantitative & Applied Chemistry', description: 'Moles, stoichiometry, thermochemistry, electrochemistry, kinetics, and organic molecules.' },

  // Biology
  { id: 'ch-bio-cell', subjectId: 'biology', learningLevelId: 'bio-9', title: 'Cell Biology', description: 'Organelles, membranes, mitosis, meiosis, and cellular respiration.' },
  { id: 'ch-bio-eco', subjectId: 'biology', learningLevelId: 'bio-9', title: 'Life Processes & Ecology', description: 'Photosynthesis, food webs, ecosystems, and climate balance.' },
  { id: 'ch-bio-human', subjectId: 'biology', learningLevelId: 'bio-10-12', title: 'Human Biology', description: 'Circulatory, respiratory, nervous, digestive, skeletal, and immune systems.' },
  { id: 'ch-bio-gen', subjectId: 'biology', learningLevelId: 'bio-10-12', title: 'Genetics & Evolution', description: 'DNA, RNA, protein synthesis, inheritance, mutations, and natural selection.' },

  // Computer Science
  { id: 'ch-cs-prog', subjectId: 'computer-science', learningLevelId: 'cs-core', title: 'Programming', description: 'Variables, loops, functions, OOP, data structures, algorithms, and recursion.' },
  { id: 'ch-cs-sys', subjectId: 'computer-science', learningLevelId: 'cs-core', title: 'Computer Systems', description: 'CPU fetch-decode-execute cycle, memory, operating systems, and networks.' },
  { id: 'ch-cs-se', subjectId: 'computer-science', learningLevelId: 'cs-eng', title: 'Software Engineering', description: 'SDLC, system design, databases, APIs, authentication, and version control.' },
  { id: 'ch-cs-ai', subjectId: 'computer-science', learningLevelId: 'cs-eng', title: 'Artificial Intelligence & Modern Tech', description: 'Machine learning, neural networks, LLMs, cloud, cybersecurity, and robotics.' },

  // Engineering
  { id: 'ch-eng-core', subjectId: 'engineering', learningLevelId: 'eng-core', title: 'Mechanical, Electrical & Thermal Systems', description: 'Thermodynamics, fluid mechanics, electronics, materials, and control loops.' },
  { id: 'ch-eng-bat', subjectId: 'engineering', learningLevelId: 'eng-energy', title: 'Battery Technology & Electric Vehicles', description: 'Electrochemical cells, LFP vs NMC chemistries, pack assembly, BMS, and EV drivetrains.' },

  // Business & Economics (no grade hierarchy)
  { id: 'ch-biz-econ', subjectId: 'business-economics', learningLevelId: null, title: 'Markets, Macroeconomics & Finance', description: 'Supply and demand, inflation, interest rates, financial statements, and strategy.' },

  // History & Geography
  { id: 'ch-hg-hist', subjectId: 'history-geography', learningLevelId: 'hg-history', title: 'Civilizations & Modern History', description: 'Ancient Egypt, Greece, Rome, Islamic Golden Age, Industrial Revolution, and World Wars.' },
  { id: 'ch-hg-geo', subjectId: 'history-geography', learningLevelId: 'hg-geography', title: 'Earth Systems & Geography', description: 'Tectonic plates, climate patterns, rivers, population, and navigation.' },

  // Astronomy (no grade hierarchy)
  { id: 'ch-astro-main', subjectId: 'astronomy', learningLevelId: null, title: 'Solar System & Deep Space', description: 'Planets, stars, gravity in orbit, black holes, galaxies, rockets, and the Big Bang.' },

  // Psychology (no grade hierarchy)
  { id: 'ch-psych-main', subjectId: 'psychology', learningLevelId: null, title: 'Brain, Cognition & Behavior', description: 'Neurons, memory, conditioning, emotions, cognitive biases, and decision making.' },

  // Everyday Science (no grade hierarchy)
  { id: 'ch-ev-main', subjectId: 'everyday-science', learningLevelId: null, title: 'How Everyday Machines Work', description: 'Batteries, electric motors, solar panels, refrigerators, GPS, aircraft, and fiber optics.' }
];

function makeTopics(subjectId, chapterId, entries) {
  return entries.map(([id, title, summary, difficulty, durationMin, lectureId, has3D, keywords]) => ({
    id,
    subjectId,
    chapterId,
    title,
    summary,
    difficulty: difficulty || 'Beginner',
    durationMin: durationMin || 10,
    lectureId: lectureId || null,
    has3D: Boolean(has3D),
    keywords: keywords || [title.toLowerCase()],
    objectives: [
      `Define the core mechanism behind ${title}.`,
      `Identify how variables change the behavior of ${title}.`,
      `Apply ${title} to a practical real-world scenario.`
    ],
    relatedTopics: []
  }));
}

export const TOPICS = [
  // Mathematics
  ...makeTopics('mathematics', 'ch-math-fund', [
    ['math-numbers', 'Numbers and Number Systems', 'Natural numbers, integers, rationals, irrationals, and the real number line.', 'Beginner', 8],
    ['math-fractions', 'Fractions and Decimals', 'Part-whole proportions, equivalent fractions, and base-10 decimals.', 'Beginner', 9],
    ['math-percentages', 'Percentages', 'Parts per hundred, percentage change, and compounding comparisons.', 'Beginner', 8],
    ['math-ratios', 'Ratios and Proportions', 'Direct scaling, unit rates, and proportional reasoning.', 'Beginner', 9],
    ['math-exponents', 'Exponents and Roots', 'Repeated multiplication, integer powers, and square or cube roots.', 'Intermediate', 10]
  ]),
  ...makeTopics('mathematics', 'ch-math-alg', [
    ['math-variables', 'Variables and Expressions', 'Representing unknown quantities and algebraic rules symbolically.', 'Beginner', 8],
    ['math-linear', 'Linear Equations', 'Slope, y-intercept, and solving constant-rate equations.', 'Beginner', 10],
    ['math-quadratic', 'Quadratic Equations', 'Explore parabolas, vertex shifts, discriminants, and real roots live.', 'Intermediate', 14, 'lec-quadratic', false, ['parabola', 'quadratic', 'roots', 'vertex', 'ax^2+bx+c']],
    ['math-polynomials', 'Polynomials', 'Degree, factoring, and multi-term algebraic curves.', 'Intermediate', 12],
    ['math-functions', 'Functions and Graphs', 'Inputs, outputs, domain, range, and function transformations.', 'Intermediate', 11]
  ]),
  ...makeTopics('mathematics', 'ch-math-geom', [
    ['math-angles', 'Points, Lines and Angles', 'Parallel lines, transversals, and angle relationships.', 'Beginner', 8],
    ['math-triangles', 'Triangles', 'Congruence, similarity, and the Pythagorean theorem.', 'Beginner', 10],
    ['math-circles', 'Circles', 'Radius, circumference, pi, arcs, and tangent geometry.', 'Beginner', 10],
    ['math-area-vol', 'Area and Volume', 'Measuring 2D surfaces and 3D solids.', 'Beginner', 10],
    ['math-coord', 'Coordinate Geometry', 'Distance, midpoint, and equations on the Cartesian plane.', 'Intermediate', 10]
  ]),
  ...makeTopics('mathematics', 'ch-math-adv', [
    ['math-trig', 'Trigonometry', 'Sine, cosine, tangent, and unit-circle oscillations.', 'Intermediate', 14],
    ['math-series', 'Sequences and Series', 'Arithmetic and geometric progressions and convergence.', 'Intermediate', 12],
    ['math-limits', 'Limits', 'Approaching boundary values and continuity.', 'Advanced', 12],
    ['math-diff', 'Differentiation', 'Instantaneous rates of change and tangent slopes.', 'Advanced', 15],
    ['math-int', 'Integration', 'Accumulating area under curves and antiderivatives.', 'Advanced', 15],
    ['math-matrices', 'Matrices', 'Linear transformations, grids of numbers, and determinants.', 'Advanced', 14],
    ['math-prob', 'Probability and Statistics', 'Distributions, variance, expected value, and uncertainty.', 'Intermediate', 13]
  ]),

  // Physics
  ...makeTopics('physics', 'ch-phys-mech', [
    ['phys-motion', 'Motion and Displacement', 'Scalar distance compared with vector displacement.', 'Beginner', 8],
    ['phys-velocity', 'Speed and Velocity', 'Rate of position change with direction.', 'Beginner', 9],
    ['phys-accel', 'Acceleration', 'How velocity changes over time in magnitude or direction.', 'Beginner', 10],
    ['phys-newtons-laws', "Newton's Laws of Motion", 'Apply force, adjust mass and friction, and inspect 3D velocity and acceleration vectors.', 'Beginner', 15, 'lec-newtons-laws', true, ['force', 'mass', 'acceleration', 'inertia', 'friction', 'f=ma', 'newton']],
    ['phys-friction', 'Force and Friction', 'Contact resistance, static vs kinetic friction, and normal force.', 'Beginner', 10],
    ['phys-momentum', 'Momentum', 'Mass in motion, impulse, and conservation in collisions.', 'Intermediate', 11],
    ['phys-energy', 'Work, Energy and Power', 'Kinetic energy, potential energy, and energy transfer rates.', 'Intermediate', 12],
    ['phys-gravity', 'Gravitation', 'Inverse-square attraction between masses across space.', 'Intermediate', 11],
    ['phys-circular', 'Circular Motion', 'Centripetal acceleration keeping objects on curved paths.', 'Intermediate', 11]
  ]),
  ...makeTopics('physics', 'ch-phys-waves', [
    ['phys-wave-prop', 'Wave Properties', 'Wavelength, frequency, amplitude, and wave speed.', 'Beginner', 10],
    ['phys-sound', 'Sound Waves', 'Longitudinal pressure compressions in air and solids.', 'Beginner', 9],
    ['phys-reflection', 'Reflection', 'Angle of incidence equals angle of reflection on surfaces.', 'Beginner', 8],
    ['phys-refraction', 'Refraction', 'Light bending across media of different refractive index.', 'Intermediate', 10],
    ['phys-lenses', 'Lenses', 'Converging and diverging focal points and image formation.', 'Intermediate', 11],
    ['phys-interference', 'Interference', 'Constructive and destructive superposition of waves.', 'Advanced', 12],
    ['phys-em-waves', 'Electromagnetic Waves', 'Radio to gamma spectrum propagating through vacuum.', 'Intermediate', 11]
  ]),
  ...makeTopics('physics', 'ch-phys-elec', [
    ['phys-charge', 'Electric Charge', 'Positive and negative fundamental charge and Coulomb forces.', 'Beginner', 9],
    ['phys-efield', 'Electric Fields', 'Force per unit charge mapped around charged bodies.', 'Intermediate', 11],
    ['phys-voltage-current', 'Voltage and Current', 'Electrical pressure and charge flow rate in conductors.', 'Beginner', 10, 'lec-ohms-law', true, ['electricity', 'voltage', 'current', 'how does electricity work']],
    ['phys-resistance', 'Resistance', 'Material opposition to current flow and Joule heating.', 'Beginner', 9],
    ['phys-ohms-law', "Ohm's Law & Electric Circuits", 'Build and tune a live circuit with voltage, resistors, switches, and glowing electron flow.', 'Beginner', 15, 'lec-ohms-law', true, ['circuit', 'ohms law', 'resistor', 'voltage', 'current', 'electricity']],
    ['phys-circuits', 'Electrical Circuits', 'Series and parallel paths, Kirchhoff rules, and power.', 'Intermediate', 13],
    ['phys-capacitors', 'Capacitors', 'Storing energy in electric fields between conductive plates.', 'Intermediate', 11],
    ['phys-mag-field', 'Magnetic Fields', 'Moving charges and permanent magnets creating flux lines.', 'Intermediate', 11],
    ['phys-induction', 'Electromagnetic Induction', 'Changing magnetic flux generating electromotive force.', 'Intermediate', 12]
  ]),
  ...makeTopics('physics', 'ch-phys-mod', [
    ['phys-atom', 'Atomic Structure (Physics)', 'Energy levels, photon emission, and nuclear binding.', 'Intermediate', 12, 'lec-atom', true],
    ['phys-radioactivity', 'Radioactivity', 'Alpha, beta, and gamma decay and half-life curves.', 'Intermediate', 12],
    ['phys-nuclear', 'Nuclear Fission and Fusion', 'Splitting heavy nuclei vs fusing light nuclei for energy.', 'Intermediate', 12],
    ['phys-quantum', 'Quantum Physics', 'Wave-particle duality, discrete quanta, and uncertainty.', 'Advanced', 15],
    ['phys-relativity', 'Relativity', 'Speed of light invariance, time dilation, and spacetime.', 'Advanced', 15],
    ['phys-semi', 'Semiconductors', 'Doped silicon, p-n junctions, diodes, and transistors.', 'Advanced', 14]
  ]),

  // Chemistry
  ...makeTopics('chemistry', 'ch-chem-core', [
    ['chem-atom', 'Atomic Structure', 'Explore 3D protons, neutrons, and orbiting electron shells across real elements.', 'Beginner', 14, 'lec-atom', true, ['atom', 'proton', 'neutron', 'electron', 'nucleus', 'bohr']],
    ['chem-periodic', 'Periodic Table', 'Groups, periods, valence electrons, and elemental trends.', 'Beginner', 12],
    ['chem-bonding', 'Chemical Bonding', 'Ionic transfer, covalent sharing, and metallic electron seas.', 'Beginner', 12],
    ['chem-reactions', 'Chemical Reactions', 'Breaking and forming bonds with mass conservation.', 'Beginner', 10],
    ['chem-balancing', 'Balancing Equations', 'Matching atom counts on reactant and product sides.', 'Beginner', 10],
    ['chem-acids', 'Acids and Bases', 'Proton donors, pH scale, and neutralization reactions.', 'Beginner', 11],
    ['chem-states', 'States of Matter', 'Particle spacing and energy in solids, liquids, and gases.', 'Beginner', 9]
  ]),
  ...makeTopics('chemistry', 'ch-chem-quant', [
    ['chem-mole', 'Mole Concept', 'Counting 6.022 × 10²³ particles by molar mass.', 'Intermediate', 12],
    ['chem-stoich', 'Stoichiometry', 'Predicting reactant and product quantities from balanced equations.', 'Intermediate', 13],
    ['chem-thermo', 'Thermochemistry', 'Exothermic and endothermic enthalpy changes.', 'Intermediate', 12],
    ['chem-electro', 'Electrochemistry', 'Redox reactions driving galvanic cells and electrolysis.', 'Intermediate', 14, 'lec-battery-academy', false, ['redox', 'battery', 'anode', 'cathode', 'electrochemistry']],
    ['chem-organic', 'Organic Chemistry', 'Carbon chains, functional groups, and hydrocarbons.', 'Intermediate', 13],
    ['chem-polymers', 'Polymers', 'Long repeating monomer chains in plastics and biopolymers.', 'Intermediate', 10],
    ['chem-rates', 'Reaction Rates', 'Collision theory, activation energy, and catalysts.', 'Intermediate', 11],
    ['chem-equil', 'Chemical Equilibrium', 'Reversible reactions and Le Chatelier shifts.', 'Advanced', 13]
  ]),

  // Biology
  ...makeTopics('biology', 'ch-bio-cell', [
    ['bio-cell-struct', 'Cell Structure', 'Organelles inside eukaryotic and prokaryotic cells.', 'Beginner', 11],
    ['bio-animal-plant', 'Animal and Plant Cells', 'Cell walls, chloroplasts, and vacuoles vs animal cells.', 'Beginner', 9],
    ['bio-membrane', 'Cell Membrane', 'Phospholipid bilayer and selective transport.', 'Intermediate', 11],
    ['bio-mitosis', 'Mitosis and Meiosis', 'Identical somatic division vs gamete reduction division.', 'Intermediate', 13],
    ['bio-respiration', 'Cellular Respiration', 'Breaking down glucose with oxygen to generate ATP.', 'Intermediate', 12]
  ]),
  ...makeTopics('biology', 'ch-bio-eco', [
    ['bio-photosynthesis', 'Photosynthesis', 'Control sunlight, water, and CO₂ to watch chloroplasts produce glucose and oxygen.', 'Beginner', 14, 'lec-photosynthesis', false, ['photosynthesis', 'chloroplast', 'light reactions', 'glucose', 'plant']],
    ['bio-ecosystems', 'Ecosystems', 'Energy flow and nutrient cycling among biotic and abiotic parts.', 'Beginner', 10],
    ['bio-food-chains', 'Food Chains', 'Producers, consumers, decomposers, and 10% energy transfer.', 'Beginner', 9],
    ['bio-biodiversity', 'Biodiversity', 'Species richness and ecosystem resilience.', 'Beginner', 9],
    ['bio-climate', 'Climate Change', 'Greenhouse radiation balance and carbon cycle shifts.', 'Intermediate', 12]
  ]),
  ...makeTopics('biology', 'ch-bio-human', [
    ['bio-heart', 'Circulatory System & Human Heart', 'Inspect an animated 3D four-chamber heart, pulmonary circulation, and BPM control.', 'Beginner', 15, 'lec-heart', true, ['heart', 'blood', 'circulation', 'aorta', 'ventricle', 'pulmonary']],
    ['bio-digestive', 'Digestive System', 'Enzymatic breakdown and nutrient absorption along the GI tract.', 'Beginner', 11],
    ['bio-respiratory', 'Respiratory System', 'Alveolar gas exchange bringing O₂ into blood and removing CO₂.', 'Beginner', 11],
    ['bio-nervous', 'Nervous System', 'Neurons, action potentials, and reflex arcs.', 'Intermediate', 12],
    ['bio-skeleton', 'Human Skeleton', 'Structural support, joints, and bone marrow.', 'Beginner', 9],
    ['bio-muscles', 'Muscles', 'Actin-myosin contraction converting ATP to mechanical motion.', 'Intermediate', 10],
    ['bio-hormones', 'Hormones', 'Endocrine signaling regulating metabolism and growth.', 'Intermediate', 11],
    ['bio-immune', 'Immune System', 'Innate barriers, antibodies, and adaptive memory cells.', 'Intermediate', 12]
  ]),
  ...makeTopics('biology', 'ch-bio-gen', [
    ['bio-dna', 'DNA and RNA', 'Double-helix nucleotide coding and transcription.', 'Intermediate', 12],
    ['bio-genes', 'Genes and Chromosomes', 'Hereditary units packaged in chromatin.', 'Intermediate', 10],
    ['bio-protein', 'Protein Synthesis', 'Ribosomes translating mRNA codons into amino acid chains.', 'Intermediate', 13],
    ['bio-mendel', 'Mendelian Genetics', 'Dominant and recessive alleles and Punnett squares.', 'Beginner', 11],
    ['bio-mutations', 'Mutations', 'Base substitutions, insertions, and genetic variation.', 'Intermediate', 10],
    ['bio-evolution', 'Evolution', 'Natural selection and adaptation across generations.', 'Intermediate', 12]
  ]),

  // Computer Science
  ...makeTopics('computer-science', 'ch-cs-prog', [
    ['cs-prog-fund', 'Programming Fundamentals', 'Giving unambiguous instructions to a computer.', 'Beginner', 9],
    ['cs-vars', 'Variables and Data Types', 'Named memory values: integers, floats, strings, booleans.', 'Beginner', 9],
    ['cs-loops', 'Conditions and Loops', 'Branching decisions and iterative execution.', 'Beginner', 10],
    ['cs-functions', 'Functions', 'Reusable parameterized blocks with return values.', 'Beginner', 10],
    ['cs-oop', 'Object-Oriented Programming', 'Encapsulating state and behavior into classes and objects.', 'Intermediate', 13],
    ['cs-ds', 'Data Structures', 'Arrays, linked lists, hash maps, trees, and graphs.', 'Intermediate', 14],
    ['cs-alg', 'Algorithms', 'Sorting, searching, and Big-O time/space complexity.', 'Intermediate', 15],
    ['cs-recursion', 'Recursion', 'Functions calling smaller instances of themselves with base cases.', 'Intermediate', 12]
  ]),
  ...makeTopics('computer-science', 'ch-cs-sys', [
    ['cs-cpu', 'How a CPU Works', 'Step through Fetch, Decode, and Execute across registers, ALU, and memory.', 'Beginner', 16, 'lec-cpu', false, ['cpu', 'fetch decode execute', 'alu', 'registers', 'processor']],
    ['cs-memory', 'Memory', 'CPU cache, RAM volatility, and persistent storage.', 'Beginner', 10],
    ['cs-os', 'Operating Systems', 'Process scheduling, virtual memory, and device drivers.', 'Intermediate', 13],
    ['cs-fs', 'File Systems', 'Organizing blocks, directories, and metadata on disk.', 'Intermediate', 11],
    ['cs-net', 'Computer Networks', 'Packets, routers, switches, and layered communication.', 'Intermediate', 12],
    ['cs-protocols', 'Internet Protocols', 'IP addressing, TCP reliability, DNS, and HTTP.', 'Intermediate', 13]
  ]),
  ...makeTopics('computer-science', 'ch-cs-se', [
    ['cs-sdlc', 'Software Development Life Cycle', 'Planning, building, testing, deploying, and maintaining software.', 'Beginner', 10],
    ['cs-sys-design', 'System Design', 'Scaling services with caching, load balancing, and queues.', 'Advanced', 15],
    ['cs-db', 'Databases', 'Relational tables, indexes, transactions, and queries.', 'Intermediate', 13],
    ['cs-apis', 'APIs', 'Structured request and response contracts between systems.', 'Intermediate', 11],
    ['cs-auth', 'Authentication', 'Passwords, hashing, tokens, and session security.', 'Intermediate', 12],
    ['cs-arch', 'Software Architecture', 'Modular boundaries, separation of concerns, and interfaces.', 'Advanced', 14],
    ['cs-testing', 'Testing and Debugging', 'Unit tests, assertions, and isolating root defects.', 'Intermediate', 11],
    ['cs-git', 'Version Control', 'Tracking commits, branches, and merges.', 'Beginner', 10]
  ]),
  ...makeTopics('computer-science', 'ch-cs-ai', [
    ['cs-ai-fund', 'Artificial Intelligence Fundamentals', 'Search, reasoning, and goal-directed software agents.', 'Beginner', 11],
    ['cs-ml', 'Machine Learning', 'Fitting models from labeled or unlabeled training data.', 'Intermediate', 13],
    ['cs-nn', 'Neural Networks', 'Weighted layers, activation functions, and backpropagation.', 'Intermediate', 14],
    ['cs-dl', 'Deep Learning', 'Multi-layer representation learning at scale.', 'Advanced', 14],
    ['cs-cv', 'Computer Vision', 'Extracting edges, objects, and geometry from images.', 'Intermediate', 12],
    ['cs-nlp', 'Natural Language Processing', 'Tokenization, embeddings, and sequence meaning.', 'Intermediate', 12],
    ['cs-llm', 'Large Language Models', 'Transformer attention predicting tokens in context.', 'Intermediate', 14],
    ['cs-genai', 'Generative AI', 'Synthesizing text, images, audio, and code from learned distributions.', 'Intermediate', 12],
    ['cs-agents', 'AI Agents', 'Tool-using models executing multi-step workflows.', 'Intermediate', 12],
    ['cs-cloud', 'Cloud Computing', 'On-demand compute, storage, and distributed hosting.', 'Beginner', 10],
    ['cs-sec', 'Cybersecurity', 'Encryption, threat modeling, and least-privilege access.', 'Intermediate', 12],
    ['cs-blockchain', 'Blockchain', 'Cryptographically linked append-only ledgers.', 'Intermediate', 12],
    ['cs-iot', 'Internet of Things', 'Embedded sensors and actuators communicating over networks.', 'Beginner', 10],
    ['cs-robotics', 'Robotics', 'Perception, planning, and motor actuation in physical space.', 'Intermediate', 12],
    ['cs-quantum-comp', 'Quantum Computing', 'Qubits, superposition, and interference algorithms.', 'Advanced', 15]
  ]),

  // Engineering
  ...makeTopics('engineering', 'ch-eng-core', [
    ['eng-mech', 'Mechanical Engineering', 'Statics, dynamics, linkages, and load-bearing design.', 'Beginner', 11],
    ['eng-elec', 'Electrical Engineering', 'Power generation, AC/DC conversion, and grid distribution.', 'Intermediate', 12],
    ['eng-civil', 'Civil Engineering', 'Structural tension, compression, foundations, and bridges.', 'Beginner', 11],
    ['eng-electronics', 'Electronics', 'Diodes, MOSFET switches, amplifiers, and microcontrollers.', 'Intermediate', 13],
    ['eng-robotics', 'Robotics Engineering', 'Kinematics, PID feedback, and servo actuation.', 'Intermediate', 13],
    ['eng-thermo', 'Thermodynamics', 'Heat transfer, entropy, and Carnot engine efficiency.', 'Intermediate', 14],
    ['eng-fluid', 'Fluid Mechanics', 'Pressure, laminar vs turbulent flow, and Bernoulli lift.', 'Intermediate', 13],
    ['eng-materials', 'Materials Science', 'Crystal lattices, alloys, composites, and stress-strain.', 'Intermediate', 12],
    ['eng-control', 'Control Systems', 'Closed-loop feedback keeping speed, voltage, or temp steady.', 'Advanced', 13],
    ['eng-renewable', 'Renewable Energy', 'Solar photovoltaics, wind turbines, and grid storage.', 'Beginner', 11]
  ]),
  ...makeTopics('engineering', 'ch-eng-bat', [
    ['eng-battery-tech', 'Battery Technology Academy', 'Master 15 electrical fundamentals, 8 chemistries, S×P pack assembly, and BMS protection.', 'Beginner', 25, 'lec-battery-academy', false, ['battery', 'lfp', 'nmc', 'bms', 'voltage', 'ah', 'c-rate', 'pack']],
    ['eng-ev', 'Electric Vehicles', 'How battery packs, BMS, inverters, and brushless motors move an EV.', 'Beginner', 14, 'lec-electric-motor', true, ['ev', 'electric vehicle', 'motor', 'inverter', 'battery']]
  ]),

  // Business & Economics
  ...makeTopics('business-economics', 'ch-biz-econ', [
    ['biz-fund', 'Business Fundamentals', 'Creating value, pricing, revenue, costs, and profit.', 'Beginner', 9],
    ['biz-entrep', 'Entrepreneurship', 'Validating customer pain, MVP testing, and unit economics.', 'Beginner', 10],
    ['biz-models', 'Business Models', 'How organizations capture recurring or transactional value.', 'Beginner', 10],
    ['biz-marketing', 'Marketing', 'Positioning, demand generation, and customer acquisition.', 'Beginner', 10],
    ['biz-sales', 'Sales', 'Qualifying buyer needs, handling objections, and closing.', 'Beginner', 9],
    ['biz-accounting', 'Accounting', 'Double-entry ledgers, assets, liabilities, and equity.', 'Intermediate', 12],
    ['biz-statements', 'Financial Statements', 'Income statement, balance sheet, and cash flow statement.', 'Intermediate', 13],
    ['biz-supply', 'Supply Chain Management', 'Procurement, lead times, inventory turns, and logistics.', 'Intermediate', 12],
    ['biz-micro', 'Microeconomics & Market Equilibrium', 'Manipulate supply and demand curves to inspect equilibrium price and quantity.', 'Beginner', 14, 'lec-economics', false, ['supply', 'demand', 'equilibrium', 'price', 'microeconomics']],
    ['biz-macro', 'Macroeconomics', 'GDP, unemployment, fiscal policy, and central banks.', 'Intermediate', 12],
    ['biz-inflation', 'Inflation', 'How rising price levels erode money purchasing power over time.', 'Beginner', 11, 'lec-economics', false, ['inflation', 'purchasing power', 'cpi']],
    ['biz-rates', 'Interest Rates', 'Cost of borrowing, discounting future cash, and monetary policy.', 'Intermediate', 11],
    ['biz-investing', 'Investment Fundamentals', 'Compounding, risk vs return, diversification, and ROI.', 'Beginner', 11],
    ['biz-strategy', 'Business Strategy', 'Competitive advantage, moats, and trade-offs.', 'Intermediate', 12],
    ['biz-pm', 'Project Management', 'Scope, critical path, milestones, and risk mitigation.', 'Beginner', 10]
  ]),

  // History & Geography
  ...makeTopics('history-geography', 'ch-hg-hist', [
    ['hist-ancient', 'Ancient Civilizations', 'Mesopotamia, Indus Valley, and early agricultural cities.', 'Beginner', 11],
    ['hist-egypt', 'Egyptian Civilization', 'Nile agriculture, pharaonic governance, and monumental engineering.', 'Beginner', 10],
    ['hist-greece', 'Greek Civilization', 'City-states, philosophy, geometry, and early democracy.', 'Beginner', 11],
    ['hist-rome', 'Roman Empire', 'Law, aqueduct engineering, trade roads, and imperial governance.', 'Beginner', 12],
    ['hist-islamic', 'Islamic Golden Age', 'Baghdad House of Wisdom, algebra, optics, and astronomy.', 'Beginner', 12],
    ['hist-medieval', 'Medieval History', 'Feudal Europe, Silk Road trade, and cultural exchange.', 'Beginner', 11],
    ['hist-industrial', 'Industrial Revolution', 'Steam power, mechanization, and urbanization.', 'Beginner', 12],
    ['hist-ww1', 'World War I', 'Alliance systems, trench warfare, and geopolitical collapse.', 'Intermediate', 13],
    ['hist-ww2', 'World War II', 'Global conflict, technology shifts, and postwar institutions.', 'Intermediate', 14],
    ['hist-modern', 'Modern History', 'Decolonization, Cold War, and digital globalization.', 'Intermediate', 12]
  ]),
  ...makeTopics('history-geography', 'ch-hg-geo', [
    ['geo-earth', "Earth's Structure", 'Inspect Earth core, mantle, and crust in a 3D cutaway globe.', 'Beginner', 13, 'lec-earth', true, ['earth', 'core', 'mantle', 'crust', 'tectonic']],
    ['geo-tectonics', 'Tectonic Plates', 'Divergent, convergent, and transform plate boundaries causing quakes.', 'Beginner', 12, 'lec-earth', true, ['tectonic', 'plates', 'earthquakes', 'volcanoes']],
    ['geo-mountains', 'Mountains and Rivers', 'Erosion, sediment transport, and watershed basins.', 'Beginner', 10],
    ['geo-climate', 'Climate and Weather', 'Atmospheric circulation, monsoons, and long-term climate zones.', 'Beginner', 11],
    ['geo-resources', 'Natural Resources', 'Minerals, freshwater, fossil fuels, and renewable potential.', 'Beginner', 10],
    ['geo-pop', 'Population Geography', 'Demographic transition, density, and migration drivers.', 'Beginner', 10],
    ['geo-urban', 'Urbanization', 'City growth, infrastructure, and transit design.', 'Beginner', 10],
    ['geo-maps', 'Maps and Navigation', 'Latitude, longitude, projections, and scale.', 'Beginner', 10]
  ]),

  // Astronomy
  ...makeTopics('astronomy', 'ch-astro-main', [
    ['astro-solar-system', 'Solar System', 'Orbit and inspect planets around the Sun in an interactive 3D space observatory.', 'Beginner', 15, 'lec-solar-system', true, ['solar system', 'planets', 'orbit', 'sun', 'mercury', 'mars', 'jupiter']],
    ['astro-stars', 'Sun and Stars', 'Hydrogen fusion, main sequence balance, and stellar death.', 'Beginner', 12],
    ['astro-planets', 'Planets', 'Rocky terrestrial worlds vs gas and ice giants.', 'Beginner', 10],
    ['astro-moons', 'Moons', 'Tidal locking, craters, and subsurface oceans like Europa.', 'Beginner', 10],
    ['astro-black-holes', 'Black Holes', 'Event horizons, spacetime curvature, and accretion disks.', 'Intermediate', 13],
    ['astro-galaxies', 'Galaxies', 'Spiral, elliptical, and dark-matter-bound stellar systems.', 'Intermediate', 11],
    ['astro-nebulae', 'Nebulae', 'Interstellar gas clouds forging new stars.', 'Beginner', 9],
    ['astro-gravity', 'Gravity in Space', 'Why astronauts float in continuous free-fall orbit.', 'Beginner', 11],
    ['astro-exploration', 'Space Exploration', 'Probes, rovers, and orbital telescopes.', 'Beginner', 10],
    ['astro-rockets', 'Rockets', 'Newton third law thrust and multi-stage orbital velocity.', 'Intermediate', 12],
    ['astro-satellites', 'Satellites', 'LEO, MEO, and geostationary orbital mechanics.', 'Intermediate', 11],
    ['astro-exoplanets', 'Exoplanets', 'Transit photometry detecting worlds around distant stars.', 'Intermediate', 11],
    ['astro-big-bang', 'Big Bang Theory', 'Cosmic expansion and cosmic microwave background radiation.', 'Intermediate', 13]
  ]),

  // Psychology
  ...makeTopics('psychology', 'ch-psych-main', [
    ['psych-intro', 'Introduction to Psychology', 'Empirical study of mind, cognition, and observable behavior.', 'Beginner', 9],
    ['psych-brain', 'Human Brain', 'Cerebral lobes, limbic system, and neural plasticity.', 'Beginner', 12],
    ['psych-memory', 'Memory', 'Encoding, working memory limits, and long-term consolidation.', 'Beginner', 11],
    ['psych-learning', 'Learning and Conditioning', 'Classical association and operant reinforcement schedules.', 'Beginner', 11],
    ['psych-emotions', 'Emotions', 'Physiological arousal, appraisal, and emotional regulation.', 'Beginner', 10],
    ['psych-decisions', 'Decision Making', 'Dual-process thinking: fast intuition vs slow analysis.', 'Beginner', 11, 'lec-cognitive-bias', false],
    ['psych-biases', 'Cognitive Biases', 'Run an interactive anchoring and framing test to witness mental shortcuts.', 'Beginner', 13, 'lec-cognitive-bias', false, ['cognitive bias', 'anchoring', 'framing', 'heuristics']],
    ['psych-personality', 'Personality', 'Big Five traits and stability across situations.', 'Beginner', 10],
    ['psych-social', 'Social Psychology', 'Conformity, group dynamics, and attribution errors.', 'Beginner', 11],
    ['psych-dev', 'Human Development', 'Cognitive stages from infancy through adulthood.', 'Beginner', 11]
  ]),

  // Everyday Science (all 12 topics feature dedicated 3D Three.js interactive labs)
  ...makeTopics('everyday-science', 'ch-ev-main', [
    ['ev-batteries', 'How Batteries Work', 'Watch Li+ ions shuttle through a 3D cell separator while electrons power an external load, plus full Battery Academy.', 'Beginner', 22, 'lec-ev-batteries', true, ['batteries', 'lithium', 'voltage', 'charging', 'how batteries work', 'anode', 'cathode']],
    ['ev-motors', 'How Electric Motors Work', 'Interact with a 3D rotating armature, magnetic flux vectors, commutator, and Lorentz torque.', 'Beginner', 16, 'lec-electric-motor', true, ['electric motor', 'stator', 'rotor', 'magnet', 'torque', 'lorentz']],
    ['ev-solar', 'How Solar Panels Generate Electricity', 'Watch 3D sunlight photons strike a silicon P-N junction and liberate current across tilted cells.', 'Beginner', 16, 'lec-solar', true, ['solar panel', 'photovoltaic', 'silicon', 'photon', 'p-n junction']],
    ['ev-fridge', 'How Refrigerators Work', 'Trace hot-to-cold refrigerant phase changes across evaporator, compressor, condenser, and expansion valve in 3D.', 'Beginner', 16, 'lec-fridge', true, ['refrigerator', 'thermodynamics', 'compressor', 'evaporator', 'condenser']],
    ['ev-ac', 'How Air Conditioners Work', 'Explore a 3D split AC pumping indoor room heat outdoors across varying ambient temperatures.', 'Beginner', 16, 'lec-ac', true, ['air conditioner', 'hvac', 'cop', 'heat pump', 'evaporator']],
    ['ev-cars', 'How Cars Work', 'Switch between a 3D four-stroke combustion cylinder and an electric vehicle direct-drive powertrain.', 'Beginner', 18, 'lec-cars', true, ['cars', 'engine', 'four-stroke', 'piston', 'drivetrain', 'ev']],
    ['ev-aircraft', 'How Aircraft Fly', 'Test angle of attack and airspeed on a 3D airfoil wing to observe lift, drag, downwash, and aerodynamic stall.', 'Beginner', 18, 'lec-aircraft', true, ['aircraft', 'aerodynamics', 'lift', 'airfoil', 'stall', 'bernoulli']],
    ['ev-gps', 'How GPS Works', 'Lock 1 to 4 orbiting 3D satellites onto a receiver to see trilateration and atomic clock timing solve exact position.', 'Intermediate', 16, 'lec-gps', true, ['gps', 'satellite', 'trilateration', 'atomic clock', 'navigation']],
    ['ev-mobile', 'How Mobile Networks Work', 'Drive across a 3D hexagonal cellular grid and observe live base-station handoffs and dBm signal strength.', 'Intermediate', 16, 'lec-mobile', true, ['mobile network', 'cellular', 'handoff', 'tower', '5g', 'rssi']],
    ['ev-internet', 'How the Internet Works', 'Watch packets travel from client to server across routers and trigger automatic rerouting around a backbone cut.', 'Beginner', 16, 'lec-internet', true, ['internet', 'packet', 'routing', 'dns', 'tcp', 'server']],
    ['ev-cameras', 'How Cameras Work', 'Adjust f-stop aperture and sensor focus distance in a 3D optical bench to form a sharp inverted image.', 'Beginner', 16, 'lec-cameras', true, ['camera', 'lens', 'aperture', 'cmos', 'refraction', 'focus']],
    ['ev-fiber', 'How Fiber Optics Work', 'Change laser launch angle and glass core index in 3D to observe Total Internal Reflection vs critical-angle leakage.', 'Intermediate', 16, 'lec-fiber', true, ['fiber optics', 'laser', 'total internal reflection', 'critical angle', 'photonics']]
  ])
];

// Build fast lookup maps
const SUBJECT_MAP = new Map(SUBJECTS.map(s => [s.id, s]));
const CHAPTER_MAP = new Map(CHAPTERS.map(c => [c.id, c]));
const TOPIC_MAP = new Map(TOPICS.map(t => [t.id, t]));

// Link intra-chapter related topics cleanly
const chapterTopicsCache = new Map();
for (const t of TOPICS) {
  if (!chapterTopicsCache.has(t.chapterId)) chapterTopicsCache.set(t.chapterId, []);
  chapterTopicsCache.get(t.chapterId).push(t.id);
}
for (const t of TOPICS) {
  const siblings = (chapterTopicsCache.get(t.chapterId) || []).filter(id => id !== t.id);
  t.relatedTopics = siblings.slice(0, 3);
}

export function getSubjectById(id) {
  return SUBJECT_MAP.get(id) || null;
}

export function getChapterById(id) {
  return CHAPTER_MAP.get(id) || null;
}

export function getTopicById(id) {
  return TOPIC_MAP.get(id) || null;
}

export function getTopicsBySubject(subjectId) {
  return TOPICS.filter(t => t.subjectId === subjectId);
}

export function getChaptersBySubject(subjectId, levelId = null) {
  return CHAPTERS.filter(c => c.subjectId === subjectId && (!levelId || c.learningLevelId === levelId));
}

export function getTopicsByChapter(chapterId) {
  return TOPICS.filter(t => t.chapterId === chapterId);
}

export function getTopicBreadcrumbPath(topic) {
  const subj = getSubjectById(topic.subjectId);
  const ch = getChapterById(topic.chapterId);
  const lvl = subj && ch && ch.learningLevelId
    ? subj.learningLevels.find(l => l.id === ch.learningLevelId)
    : null;
  return { subject: subj, level: lvl, chapter: ch, topic };
}

export function searchCatalogue(query, limit = 14) {
  const q = (query || '').trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/).filter(Boolean);

  const scored = [];
  for (const t of TOPICS) {
    const subj = getSubjectById(t.subjectId);
    const ch = getChapterById(t.chapterId);
    const hay = `${t.title} ${t.summary} ${t.keywords.join(' ')} ${subj?.title || ''} ${ch?.title || ''}`.toLowerCase();

    let score = 0;
    if (t.title.toLowerCase() === q) score += 100;
    if (t.title.toLowerCase().includes(q)) score += 50;
    if (t.keywords.some(k => k.includes(q))) score += 35;

    let allMatch = true;
    for (const term of terms) {
      if (!hay.includes(term)) {
        allMatch = false;
        break;
      }
      if (t.title.toLowerCase().includes(term)) score += 15;
      else score += 6;
    }

    if (allMatch || score >= 35) {
      if (t.has3D || t.lectureId) score += 8;
      scored.push({ topic: t, subject: subj, chapter: ch, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit);
}

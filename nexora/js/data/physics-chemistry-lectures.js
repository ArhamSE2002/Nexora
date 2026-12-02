// Extensive 3-Tier (Precise / Medium / Detailed) Physics & Chemistry Lectures
// Provides scaled explanations, variable tables, worked examples, misconceptions,
// and dynamic animation suites (1 animation in Precise, 3 in Medium, 4 in Detailed).

const TOPIC_OVERRIDES = {
  'phys-newtons-laws': {
    formula: 'F_net = m · a   |   f_k = μ_k · N   |   F₁₂ = −F₂₁',
    preciseDefinition: 'Newton’s three laws explain how forces alter motion: an object preserves constant velocity unless a net external force acts (inertia), net force equals mass times acceleration (F = ma), and every push creates an equal opposite reaction.',
    mediumMechanism: 'Motion does not require a continuous push to continue; forces are needed only to change velocity. When you apply a forward force to a block on a rough track, static friction resists until the push exceeds μ_s · N. Once moving, kinetic friction subtracts from applied force so acceleration equals F_net / m.',
    detailedDeepDive: 'In an inertial reference frame, linear momentum p = m · v only changes at the rate of the net external vector sum ΣF = dp/dt. For constant mass this simplifies to ΣF = m · a. Because forces are vectors, perpendicular components decouple: vertical equilibrium gives Normal force N = m·g on flat ground, which sets the ceiling for horizontal friction f_k = μ_k · m · g. Notice why heavy objects resist acceleration: inertial mass m in F = ma and gravitational mass m in W = m·g are empirically identical.',
    variables: [
      { symbol: 'F_net', name: 'Net Force', unit: 'Newtons (N)', role: 'Vector sum of push minus opposing friction' },
      { symbol: 'm', name: 'Mass', unit: 'Kilograms (kg)', role: 'Measure of inertia resisting acceleration' },
      { symbol: 'a', name: 'Acceleration', unit: 'm/s²', role: 'Rate of velocity change (F_net / m)' },
      { symbol: 'μ_k', name: 'Kinetic Friction Coeff.', unit: 'Dimensionless', role: 'Surface roughness ratio (0 = ice, 0.7 = rubber)' }
    ],
    workedExample: {
      problem: 'A 5.0 kg crate sits on a horizontal track with kinetic friction coefficient μ_k = 0.20. You push forward with 30 N. Find the net force and acceleration.',
      steps: [
        '1. Compute Normal force: N = m · g = 5.0 kg × 9.81 m/s² = 49.05 N.',
        '2. Compute opposing kinetic friction: f_k = μ_k · N = 0.20 × 49.05 N = 9.81 N.',
        '3. Subtract opposing friction from push: F_net = 30 N − 9.81 N = 20.19 N.',
        '4. Divide by mass: a = F_net / m = 20.19 N / 5.0 kg = 4.04 m/s².'
      ],
      answer: 'F_net = 20.2 N forward, producing a = 4.04 m/s² acceleration.'
    },
    misconceptions: [
      { myth: 'Moving objects need a constant forward force to keep moving.', reality: 'Zero net force maintains constant velocity forever (First Law); friction is what stops everyday objects.' },
      { myth: 'Action and reaction forces cancel out on the same object.', reality: 'They act on two different interacting bodies, so neither cancels the motion of a single object.' }
    ],
    animations: ['three-newtons-laws', '2d-free-body', '3d-pendulum-energy', '2d-collision-momentum'],
    quiz: [
      {
        question: 'If you double the mass of an object while keeping the net force identical, what happens to acceleration?',
        options: ['It doubles', 'It is cut in half', 'It stays constant', 'It drops to zero'],
        correctIndex: 1,
        explanation: 'By Newton’s Second Law (a = F_net / m), doubling mass m halves acceleration a.'
      },
      {
        question: 'A 10 kg sled glides on frictionless ice at 4 m/s with 0 N applied push. What happens next?',
        options: ['It slows and stops in 4 seconds', 'It continues at 4 m/s indefinitely', 'Its mass decreases', 'Gravity pulls it sideways'],
        correctIndex: 1,
        explanation: 'With zero net horizontal force, inertia preserves constant velocity.'
      }
    ]
  },

  'phys-ohms-law': {
    formula: 'V = I · R   |   P = V · I = I² · R   |   R = ρ · L / A',
    preciseDefinition: 'Ohm’s Law states that electric current through an ohmic conductor is directly proportional to applied voltage and inversely proportional to resistance (I = V / R), delivering electrical power P = V · I around a closed loop.',
    mediumMechanism: 'Voltage acts as electrical potential pressure pushing free conduction electrons through a metal lattice. As electrons drift forward, they collide constantly with vibrating metal ions, transferring kinetic energy into lattice heat. Doubling resistance halves current at fixed voltage, while opening the switch breaks loop continuity and stops current everywhere at once.',
    detailedDeepDive: 'Microscopically, drift velocity v_d = (e · E · τ) / m_e is small (~0.1 mm/s), yet the electric field propagates along the circuit at a large fraction of the speed of light, causing all free charges throughout the wire to start drifting nearly simultaneously when the switch closes. Macroscopic resistance scales with resistivity ρ, wire length L, and inverse cross-sectional area A (R = ρL/A). Because dissipated heat scales with I²R, power grids transmit electricity at ultra-high voltages so current I and cable heating stay small.',
    variables: [
      { symbol: 'V', name: 'Voltage', unit: 'Volts (V)', role: 'Potential difference driving charge flow' },
      { symbol: 'I', name: 'Current', unit: 'Amperes (A)', role: 'Charge rate (1 A = 1 Coulomb/sec)' },
      { symbol: 'R', name: 'Resistance', unit: 'Ohms (Ω)', role: 'Lattice opposition limiting current' },
      { symbol: 'P', name: 'Power', unit: 'Watts (W)', role: 'Energy delivered to the load per second' }
    ],
    workedExample: {
      problem: 'A 12 V battery drives a 6 Ω filament lamp in a closed loop. Calculate current, power, and energy used in 10 seconds.',
      steps: [
        '1. Apply Ohm’s Law: I = V / R = 12 V / 6 Ω = 2.00 A.',
        '2. Compute power dissipated in the lamp: P = V × I = 12 V × 2.00 A = 24.0 W.',
        '3. Multiply power by time for energy: E = P × t = 24.0 W × 10 s = 240 J.'
      ],
      answer: 'I = 2.00 A, P = 24.0 W, and 240 Joules transferred.'
    },
    misconceptions: [
      { myth: 'Electrons get consumed inside the light bulb so less current returns to the battery.', reality: 'Charge is conserved; identical current enters and leaves the bulb, while electrical potential energy drops across it.' },
      { myth: 'A single electron shoots from the battery to the bulb instantaneously.', reality: 'The electric field travels near light speed, nudging electrons already present inside the bulb filament immediately.' }
    ],
    animations: ['three-circuit', '2d-iv-power-curve', '3d-em-induction', '2d-capacitor-field'],
    quiz: [
      {
        question: 'A 12 V supply connects across a 4 Ω resistor. What current flows through the closed circuit?',
        options: ['48 A', '3.0 A', '0.33 A', '8.0 A'],
        correctIndex: 1,
        explanation: 'I = V / R = 12 V / 4 Ω = 3.0 A.'
      },
      {
        question: 'If current through a 5 Ω heater doubles from 2 A to 4 A, how does heat power P = I²R change?',
        options: ['Doubles (2×)', 'Quadruples (4×)', 'Halves (0.5×)', 'Stays identical'],
        correctIndex: 1,
        explanation: 'Power scales with the square of current (I²), so 2² = 4× higher heat dissipation.'
      }
    ]
  },

  'chem-atom': {
    formula: 'Z = Protons   |   A = Z + N   |   ΔE = h · f = E_upper − E_lower',
    preciseDefinition: 'An atom consists of a dense central nucleus of positively charged protons and neutral neutrons, surrounded by negatively charged electrons occupying quantized energy shells whose outermost valence electrons dictate chemical bonding.',
    mediumMechanism: 'Nearly all atomic mass resides in the femtometer-scale nucleus, held together by the strong nuclear force overcoming proton-proton electrostatic repulsion. Surrounding electrons cannot spiral continuously into the nucleus; quantum boundary conditions restrict them to discrete shells (K=2, L=8, M=18). Elements react to achieve filled outer shells by transferring or sharing valence electrons.',
    detailedDeepDive: 'Atomic identity is fixed uniquely by atomic number Z (proton count), while isotopes vary neutron count N and mass number A = Z + N. When an electron absorbs an exact quantum of energy ΔE, it jumps to an outer shell; dropping back down emits a photon of frequency f = ΔE / h, producing each element’s unmistakable emission spectrum. Across the periodic table, effective nuclear charge increases left-to-right, pulling valence shells tighter and raising ionization energy.',
    variables: [
      { symbol: 'Z', name: 'Atomic Number', unit: 'Protons', role: 'Defines chemical element identity' },
      { symbol: 'A', name: 'Mass Number', unit: 'Nucleons (p⁺ + n⁰)', role: 'Total protons plus neutrons in nucleus' },
      { symbol: 'n', name: 'Principal Quantum Shell', unit: 'Integer (1, 2, 3…)', role: 'Shell radius and discrete energy level' },
      { symbol: 'ΔE', name: 'Transition Energy', unit: 'Electron-volts (eV)', role: 'Photon energy absorbed or emitted' }
    ],
    workedExample: {
      problem: 'A neutral Carbon-12 atom has Z = 6 and A = 12. Determine its protons, neutrons, electrons, and shell distribution.',
      steps: [
        '1. Proton count equals atomic number: p⁺ = Z = 6.',
        '2. Neutron count equals A − Z: n⁰ = 12 − 6 = 6.',
        '3. Neutral atom balances protons with electrons: e⁻ = 6.',
        '4. Fill inner shell first (max 2): K-shell = 2, remaining in L-shell = 4 (tetravalent).'
      ],
      answer: '6 protons, 6 neutrons, 6 electrons arranged as (2, 4), explaining Carbon’s four covalent bonds.'
    },
    misconceptions: [
      { myth: 'Electrons orbit like miniature planets on flat fixed rings.', reality: 'Rings show energy shells schematically; real electrons occupy 3D probability orbitals.' },
      { myth: 'Changing neutron count creates a new chemical element.', reality: 'Changing neutrons creates an isotope of the same element; only proton count Z changes the element.' }
    ],
    animations: ['three-atom', '2d-bohr-emission', '2d-bonding-reactions', '2d-states-kinetics'],
    quiz: [
      {
        question: 'Carbon has 6 protons and 6 neutrons. What is its Mass Number (A)?',
        options: ['6', '12', '18', '3'],
        correctIndex: 1,
        explanation: 'Mass number A = Protons + Neutrons = 6 + 6 = 12.'
      },
      {
        question: 'Why does Lithium (Z = 3, shells 2, 1) readily lose one electron in reactions?',
        options: ['To fill its core with neutrons', 'Losing 1 outer electron leaves a stable full 2-electron inner shell', 'Protons escape from the nucleus', 'It has zero charge'],
        correctIndex: 1,
        explanation: 'Donating the single outer valence electron produces a stable Li⁺ ion with a filled K-shell.'
      }
    ]
  }
};

const CHAPTER_TEMPLATES = {
  'ch-phys-mech': {
    formula: 'v = Δx / Δt   |   a = Δv / Δt   |   W = F · d   |   p = m · v',
    animations: ['three-newtons-laws', '2d-free-body', '3d-pendulum-energy', '2d-collision-momentum'],
    variables: [
      { symbol: 'x', name: 'Displacement', unit: 'Meters (m)', role: 'Directed change in position' },
      { symbol: 'v', name: 'Velocity', unit: 'm/s', role: 'Speed with direction' },
      { symbol: 'a', name: 'Acceleration', unit: 'm/s²', role: 'Rate velocity changes' },
      { symbol: 'E', name: 'Mechanical Energy', unit: 'Joules (J)', role: 'Sum of kinetic and potential energy' }
    ]
  },
  'ch-phys-waves': {
    formula: 'v = f · λ   |   n₁ sin(θ₁) = n₂ sin(θ₂)   |   1/f = 1/d_o + 1/d_i',
    animations: ['3d-wave-optics', '2d-wave-interference', '2d-bohr-emission', '3d-pendulum-energy'],
    variables: [
      { symbol: 'f', name: 'Frequency', unit: 'Hertz (Hz)', role: 'Oscillations passing a point per second' },
      { symbol: 'λ', name: 'Wavelength', unit: 'Meters (m)', role: 'Distance between consecutive crests' },
      { symbol: 'A', name: 'Amplitude', unit: 'Meters (m)', role: 'Maximum displacement; carries energy as A²' },
      { symbol: 'n', name: 'Refractive Index', unit: 'Dimensionless', role: 'Ratio c / v_medium bending light rays' }
    ]
  },
  'ch-phys-elec': {
    formula: 'V = I · R   |   Q = C · V   |   ε = −N · dΦ/dt',
    animations: ['three-circuit', '2d-iv-power-curve', '3d-em-induction', '2d-capacitor-field'],
    variables: [
      { symbol: 'Q', name: 'Electric Charge', unit: 'Coulombs (C)', role: 'Fundamental source of electric fields' },
      { symbol: 'E', name: 'Electric Field', unit: 'V/m or N/C', role: 'Force per unit positive test charge' },
      { symbol: 'C', name: 'Capacitance', unit: 'Farads (F)', role: 'Charge stored per volt across plates' },
      { symbol: 'Φ', name: 'Magnetic Flux', unit: 'Webers (Wb)', role: 'Field lines passing through a loop' }
    ]
  },
  'ch-phys-mod': {
    formula: 'E = h · f   |   E = m · c²   |   N(t) = N₀ · (½)^(t / t₁/₂)',
    animations: ['three-atom', '2d-bohr-emission', '3d-wave-optics', '2d-iv-power-curve'],
    variables: [
      { symbol: 'h', name: 'Planck Constant', unit: '6.626×10⁻³⁴ J·s', role: 'Links photon frequency to discrete energy' },
      { symbol: 'c', name: 'Speed of Light', unit: '3.00×10⁸ m/s', role: 'Invariant cosmic speed ceiling' },
      { symbol: 't₁/₂', name: 'Half-Life', unit: 'Seconds / Years', role: 'Time for half of unstable nuclei to decay' },
      { symbol: 'ΔE', name: 'Energy Gap', unit: 'eV', role: 'Discrete band or orbital energy jump' }
    ]
  },
  'ch-chem-core': {
    formula: 'Octet Rule (8 valence e⁻)   |   pH = −log₁₀[H₃O⁺]   |   PV = nRT',
    animations: ['2d-bonding-reactions', 'three-atom', '2d-acids-equilibrium', '2d-states-kinetics'],
    variables: [
      { symbol: 'Z', name: 'Atomic Number', unit: 'Protons', role: 'Determines periodic group and valence count' },
      { symbol: 'pH', name: 'Acidity Index', unit: '0–14 scale', role: 'Negative log of hydronium ion concentration' },
      { symbol: 'T', name: 'Temperature', unit: 'Kelvin (K)', role: 'Average molecular kinetic energy' },
      { symbol: 'ΔEN', name: 'Electronegativity Diff.', unit: 'Pauling', role: 'Predicts ionic vs polar vs nonpolar covalent bond' }
    ]
  },
  'ch-chem-quant': {
    formula: 'n = m / M   |   ΔH = ΣH_products − ΣH_reactants   |   K_eq = [Products]/[Reactants]',
    animations: ['2d-bonding-reactions', '2d-acids-equilibrium', '2d-states-kinetics', 'three-atom'],
    variables: [
      { symbol: 'n', name: 'Moles', unit: 'mol (6.022×10²³)', role: 'Particle count bridging mass and equations' },
      { symbol: 'Eₐ', name: 'Activation Energy', unit: 'kJ/mol', role: 'Barrier height lowered by a catalyst' },
      { symbol: 'ΔH', name: 'Enthalpy Change', unit: 'kJ/mol', role: 'Net heat released (<0) or absorbed (>0)' },
      { symbol: 'K_eq', name: 'Equilibrium Constant', unit: 'Ratio', role: 'Product-to-reactant balance at steady state' }
    ]
  }
};

export function buildPhysicsChemistryLecture(topic, baseLecture) {
  const isPhysChem = topic.subjectId === 'physics' || topic.subjectId === 'chemistry';
  if (!isPhysChem) return null;

  const override = TOPIC_OVERRIDES[topic.id];
  const chTpl = CHAPTER_TEMPLATES[topic.chapterId] || CHAPTER_TEMPLATES['ch-phys-mech'];

  const formula = override?.formula || baseLecture.formula || chTpl.formula;
  const animations = override?.animations || chTpl.animations;
  const variables = override?.variables || chTpl.variables;

  const preciseDefinition = override?.preciseDefinition ||
    `${topic.title}: ${topic.summary} Explore the primary simulation below to watch how its governing rule behaves in real time.`;

  const mediumMechanism = override?.mediumMechanism ||
    `${topic.title} connects measurable quantities through ${formula}. Varying any driving input alters the intermediate physical state and shifts the output curve predictably. Compare the 3D spatial view with the labeled 2D companion graph to link microscopic behavior with macroscopic numbers.`;

  const detailedDeepDive = override?.detailedDeepDive ||
    `At an advanced level, ${topic.title} relies on conservation laws, boundary conditions, and scale transitions. Simplified textbook models assume ideal conditions (zero friction, rigid conductors, or isolated systems), whereas real apparatus exhibits energy loss, thermal drift, and finite material limits. Inspect all four interactive animations below to compare force, energy, field, and particle perspectives simultaneously.`;

  const workedExample = override?.workedExample || {
    problem: `Apply the core relationship for ${topic.title} using standard SI units (${formula}).`,
    steps: [
      `1. List known values in SI units (meters, kilograms, seconds, amperes, or moles) before substituting.`,
      `2. Isolate the unknown variable symbolically from ${formula} so units cancel cleanly.`,
      `3. Check limiting cases: verify whether doubling the driving input doubles, halves, or squares the response.`
    ],
    answer: `Confirm both numeric magnitude and physical unit consistency against the live simulation telemetry.`
  };

  const misconceptions = override?.misconceptions || [
    {
      myth: `${topic.title} operates identically regardless of scale or losses.`,
      reality: `Real systems lose energy to heat, resistance, or friction, shifting outputs away from frictionless or ideal curves.`
    },
    {
      myth: `Memorizing ${formula} alone predicts how a system behaves.`,
      reality: `Understanding the direction of vectors, energy barriers, and limiting variables reveals why the formula holds.`
    }
  ];

  const stepsPrecise = (override?.steps || baseLecture.steps || [
    { title: 'Core Rule', text: topic.summary },
    { title: 'Primary Variable', text: `Test how changing the main input alters ${topic.title} inside the primary simulation.` }
  ]).slice(0, 2);

  const stepsMedium = [
    ...stepsPrecise,
    { title: 'Cross-Representation Link', text: `Compare the 3D spatial view with the 2D graph or particle animation to see both mechanism and curve.` },
    { title: 'Operating Boundary', text: `Check where ideal assumptions break down under high load, heat, or friction.` }
  ];

  const stepsDetailed = [
    ...stepsMedium,
    { title: 'Quantitative Substitution', text: `Walk through the worked calculation using ${formula} and verify against live instrument telemetry.` },
    { title: 'Misconception Check', text: `Test edge-case scenarios in the quiz to confirm cause-and-effect reasoning.` }
  ];

  return {
    ...baseLecture,
    supportsDepth: true,
    formula,
    animations,
    levels: {
      precise: {
        label: 'Precise',
        tagline: 'Core definition, formula & 1 focused animation',
        intro: preciseDefinition,
        formula,
        steps: stepsPrecise,
        keyPoints: topic.objectives.slice(0, 2),
        animationCount: 1,
        animations: animations.slice(0, 1)
      },
      medium: {
        label: 'Medium',
        tagline: 'Mechanism, variables & 3 combined 3D + 2D animations',
        intro: `${preciseDefinition} ${mediumMechanism}`,
        formula,
        variables,
        steps: stepsMedium,
        application: baseLecture.application || `${topic.title} underpins practical laboratory design, diagnostics, and engineering calculations.`,
        realWorldLimits: baseLecture.realWorldLimits || 'Ideal equations omit air drag, internal resistance, thermal drift, and non-linear material saturation.',
        animationCount: 3,
        animations: animations.slice(0, 3)
      },
      detailed: {
        label: 'Detailed',
        tagline: 'Deep dive, worked math, misconceptions & all 4 animations',
        intro: `${preciseDefinition} ${mediumMechanism} ${detailedDeepDive}`,
        formula,
        variables,
        workedExample,
        misconceptions,
        steps: stepsDetailed,
        application: baseLecture.application || `${topic.title} underpins practical laboratory design, diagnostics, and engineering calculations.`,
        realWorldLimits: baseLecture.realWorldLimits || 'Ideal equations omit air drag, internal resistance, thermal drift, and non-linear material saturation.',
        animationCount: animations.length,
        animations
      }
    },
    quiz: override?.quiz || baseLecture.quiz
  };
}

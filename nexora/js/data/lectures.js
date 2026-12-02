// Nexora Lecture Repository
// Includes flagship 3D/interactive lectures, the migrated Battery Learning Academy
// from the initial prototype, and domain-accurate structured lessons for every topic.

import { buildPhysicsChemistryLecture } from './physics-chemistry-lectures.js';

export const BATTERY_ACADEMY_DATA = {
  fundamentals: [
    {
      id: 'fund-voltage', order: 1, term: 'Voltage (V)', unit: 'Volts (V)',
      meaning: 'Electrical potential difference pushing electric charge from the negative terminal to the positive terminal.',
      whyItMatters: 'Every motor controller, charger, and integrated circuit operates within a strict voltage window. Excessive voltage destroys semiconductor switches.',
      performanceEffect: 'Higher system voltage delivers the same mechanical power with lower current, cutting resistive heat losses in cables.',
      analogy: 'Water pressure inside a pipe: higher voltage pushes charge harder through the circuit.',
      application: 'A 72 V electric scooter battery must pair with a 72 V controller and matching charger cutoff.',
      misconception: 'Connecting a higher voltage battery does not safely add speed; it usually damages controller capacitors.',
      svgType: 'voltage'
    },
    {
      id: 'fund-current', order: 2, term: 'Current (A)', unit: 'Amperes (A)',
      meaning: 'The rate at which electric charge flows past a point in a circuit each second.',
      whyItMatters: 'Steep climbs and heavy acceleration pull high current. Wires, connectors, and protection circuits must handle peak amperes without overheating.',
      performanceEffect: 'High current draw creates voltage sag across internal cell resistance and warms conductors.',
      analogy: 'If voltage is water pressure, current in amperes is the flow rate of water moving through the pipe.',
      application: 'Heavy electric three-wheelers draw 80 A to 120 A during launch, requiring thick copper busbars.',
      misconception: 'Two batteries with identical voltage can have very different continuous current limits.',
      svgType: 'current'
    },
    {
      id: 'fund-power', order: 3, term: 'Power (W)', unit: 'Watts (W) / Kilowatts (kW)',
      meaning: 'Instantaneous rate of energy transfer, equal to Voltage multiplied by Current (P = V × I).',
      whyItMatters: 'Determines acceleration, hill-climbing capability, and how fast a charger refills a battery.',
      performanceEffect: 'A 1,500 W motor running at 72 V draws about 20.8 A continuously.',
      analogy: 'Horsepower of an engine: how fast work is performed right now, rather than total fuel stored.',
      application: 'Matching motor wattage to battery voltage tells engineers the exact current rating needed for protection.',
      misconception: 'Watts measure power at an instant, while Watt-hours measure stored energy over time.',
      svgType: 'power'
    },
    {
      id: 'fund-energy-wh', order: 4, term: 'Energy (Wh)', unit: 'Watt-hours (Wh)',
      meaning: 'Total electrical energy stored in a cell or pack, calculated as Nominal Voltage multiplied by Ampere-hours.',
      whyItMatters: 'Watt-hours measure total driving range or runtime accurately across different voltages.',
      performanceEffect: 'At 30 Wh per kilometer, a 2,304 Wh pack delivers roughly 76 km of real-world riding.',
      analogy: 'Total liters of fuel in a tank, taking both pressure and volume into account.',
      application: 'Comparing a 60 V 38 Ah pack (2,280 Wh) against a 72 V 32 Ah pack (2,304 Wh) reveals nearly identical stored energy.',
      misconception: 'Higher Ah alone does not guarantee more energy unless the two packs share the same voltage.',
      svgType: 'energy'
    },
    {
      id: 'fund-kwh', order: 5, term: 'Kilowatt-hour (kWh)', unit: 'kWh (1,000 Wh)',
      meaning: 'One thousand Watt-hours, equal to running a 1,000 W appliance continuously for one hour.',
      whyItMatters: 'Standard billing unit for utility electricity and capacity unit for EV cars and home storage.',
      performanceEffect: 'Modern EV passenger cars store 40 kWh to 100 kWh, while electric scooters store 1.5 kWh to 3.5 kWh.',
      analogy: 'One standard unit on a household electricity meter.',
      application: 'Refilling a 2.3 kWh scooter pack from empty consumes roughly 2.6 kWh from the wall outlet after charger losses.',
      misconception: 'Charging an electric two-wheeler uses less electricity per day than running a household air conditioner for two hours.',
      svgType: 'energy'
    },
    {
      id: 'fund-ah', order: 6, term: 'Ampere-hour (Ah)', unit: 'Ampere-hours (Ah)',
      meaning: 'Electric charge capacity: how many amperes a battery can deliver for one hour at its nominal voltage.',
      whyItMatters: 'Labelled on nearly every cell and pack, from 3 Ah smartphone cells to 280 Ah grid storage blocks.',
      performanceEffect: 'Lead-acid effective Ah shrinks under heavy current (Peukert effect), while lithium holds nearly full Ah across loads.',
      analogy: 'Volume of a water tank operating at one fixed pressure.',
      application: 'A 100 Ah LFP pack yields around 85 Ah usable daily capacity, compared with 50 Ah usable from a 100 Ah lead-acid battery.',
      misconception: 'Usable Ah depends on chemistry and safe Depth of Discharge, not just the printed label.',
      svgType: 'ah'
    },
    {
      id: 'fund-charge-cap', order: 7, term: 'Charging Profile (CC-CV)', unit: 'Amps & Cutoff Voltage',
      meaning: 'Controlled two-stage charging: Constant Current (CC) fills bulk capacity, then Constant Voltage (CV) safely tops off cells.',
      whyItMatters: 'Exceeding cutoff voltage causes lithium plating, gas generation, swelling, or thermal runaway.',
      performanceEffect: 'Proper CC-CV tapering keeps cell chemistry stable across thousands of cycles.',
      analogy: 'Filling a bottle fast at first, then slowing to a trickle near the neck so it does not overflow.',
      application: 'A 24S LFP pack stops at 87.6 V, whereas a 20S NMC pack stops at 84.0 V.',
      misconception: 'Chargers cannot be swapped blindly across chemistries even if the nominal pack voltage sounds identical.',
      svgType: 'charge'
    },
    {
      id: 'fund-discharge', order: 8, term: 'Discharging Rate', unit: 'Continuous & Peak Amps',
      meaning: 'The safe rate at which stored chemical energy exits the battery as electrical current.',
      whyItMatters: 'Exceeding safe discharge triggers protective shutdown or overheats electrodes.',
      performanceEffect: 'Peak ratings last 10 to 30 seconds for acceleration, while continuous ratings handle steady cruising.',
      analogy: 'Sprinting briefly vs jogging at a steady pace.',
      application: 'High-power tools and EVs require low-impedance cells rated for 2 C to 5 C continuous discharge.',
      misconception: 'Two cells with equal Ah can have completely different safe discharge ratings.',
      svgType: 'current'
    },
    {
      id: 'fund-crate', order: 9, term: 'C-Rate', unit: 'C (Capacity Multiplier)',
      meaning: 'Charge or discharge current divided by nominal Ah capacity: 1 C empties a battery in 1 hour, and 0.5 C takes 2 hours.',
      whyItMatters: 'Normalizes safe current limits across tiny 2 Ah cells and massive 300 Ah cells.',
      performanceEffect: 'Lower C-rates keep cells cooler and extend cycle life.',
      analogy: 'Percentage of tank capacity emptied per hour.',
      application: 'On a 100 Ah pack, 0.5 C equals 50 A (a 2 hour charge), while 0.2 C equals 20 A (a 5 hour charge).',
      misconception: '1 C does not mean 1 Amp; on a 100 Ah pack, 1 C equals 100 Amps.',
      svgType: 'crate'
    },
    {
      id: 'fund-efficiency', order: 10, term: 'Round-Trip Efficiency', unit: 'Percentage (%)',
      meaning: 'Energy recovered during discharge divided by total energy supplied during charging.',
      whyItMatters: 'Lost energy turns directly into waste heat, raising electricity cost and thermal stress.',
      performanceEffect: 'LFP achieves 92% to 96% round-trip efficiency, while flooded lead-acid averages 70% to 80%.',
      analogy: 'How much water comes out of a leaky bucket compared with what you poured in.',
      application: 'Off-grid solar storage relies on high-efficiency lithium cells to avoid wasting solar array output.',
      misconception: 'Every battery loses some energy as heat during both charging and discharging.',
      svgType: 'efficiency'
    },
    {
      id: 'fund-dod', order: 11, term: 'Depth of Discharge (DoD)', unit: 'Percentage (%) used',
      meaning: 'Fraction of total capacity withdrawn during a cycle; 80% DoD leaves 20% in reserve.',
      whyItMatters: 'Deep daily discharges rapidly shorten lead-acid life, whereas LFP handles 80% to 90% DoD routinely.',
      performanceEffect: 'Limiting daily DoD dramatically multiplies total lifetime cycles.',
      analogy: 'How low you let a car fuel gauge drop before refueling.',
      application: 'Sizing solar backup banks requires dividing daily kWh load by safe DoD (0.5 for lead-acid, 0.85 for LFP).',
      misconception: 'An empty dashboard reading leaves a safety buffer controlled by the Battery Management System.',
      svgType: 'dod'
    },
    {
      id: 'fund-soc', order: 12, term: 'State of Charge (SoC)', unit: 'Percentage (%) left',
      meaning: 'Present fuel gauge level of the battery from 0% empty to 100% full.',
      whyItMatters: 'Accurate SoC prevents unexpected shutdowns mid-journey.',
      performanceEffect: 'NMC voltage drops steadily with SoC, while LFP stays nearly flat between 20% and 85% SoC.',
      analogy: 'The fuel needle on a vehicle dashboard.',
      application: 'LFP battery gauges use current-sensing shunts (coulomb counting) rather than simple voltmeters.',
      misconception: 'A multimeter reading open-circuit voltage cannot give exact percentage on an LFP pack.',
      svgType: 'soc'
    },
    {
      id: 'fund-soh', order: 13, term: 'State of Health (SoH)', unit: 'Percentage (%) vs New',
      meaning: 'Remaining usable capacity compared with factory-rated capacity when new.',
      whyItMatters: 'EV traction packs are commonly retired once SoH falls below 70% to 80%.',
      performanceEffect: 'Lower SoH reduces range and increases internal resistance.',
      analogy: 'Lung capacity of an aging athlete compared with peak fitness.',
      application: 'Retired EV packs at 75% SoH still work well for stationary solar backup ("second life").',
      misconception: 'An old cell can still reach full resting voltage even after losing half its capacity.',
      svgType: 'soh'
    },
    {
      id: 'fund-cycle', order: 14, term: 'Cycle Life', unit: 'Equivalent Full Cycles',
      meaning: 'Number of complete 100% equivalent charge-discharge cycles before capacity drops to 80% SoH.',
      whyItMatters: 'Determines true lifetime cost per cycle or per kilometer.',
      performanceEffect: 'Lead-acid/graphene delivers ~400 to 600 cycles; NMC delivers ~800 to 1,500; Grade-A LFP delivers 3,000 to 6,000.',
      analogy: 'Total engine miles before a major rebuild.',
      application: 'Two partial 50% top-ups count as one equivalent full cycle, and partial cycling actually reduces lithium electrode stress.',
      misconception: 'Plugging in a lithium device at 50% does not waste a full cycle.',
      svgType: 'cycle'
    },
    {
      id: 'fund-ir', order: 15, term: 'Internal Resistance (IR)', unit: 'Milliohms (mΩ)',
      meaning: 'Opposition to current flow inside the cell itself, measured with a 1 kHz AC impedance tester.',
      whyItMatters: 'High internal resistance converts battery energy into heat (P = I² × R) and causes sudden voltage collapse.',
      performanceEffect: 'Matched low IR across series cells prevents imbalance and premature BMS cutoff.',
      analogy: 'Rust inside a water pipe restricting flow under pressure.',
      application: 'A fresh 100 Ah prismatic LFP cell measures ~0.3 to 0.5 mΩ; degraded cells jump above 1.5 mΩ.',
      misconception: 'Open-circuit voltage alone cannot detect a worn-out high-resistance cell.',
      svgType: 'ir'
    }
  ],
  chemistries: [
    { id: 'chem-lfp', name: 'Lithium Iron Phosphate (LFP / LiFePO4)', shortName: 'LFP', category: 'Lithium', nominalCellV: '3.2 V (Max 3.65 V)', energyDensity: '90–160 Wh/kg', cycleLife: '3,000–6,000 cycles', charging: 'CC-CV up to 3.65 V/cell; avoid charging below 0 °C.', safety: 'High thermal runaway threshold (~270 °C); no oxygen release on puncture.', principle: 'Lithium ions shuttle between a graphite anode and an olivine-crystal iron phosphate cathode.', pros: ['Long cycle life', 'High heat safety', 'Cobalt-free'], cons: ['Larger volume than NMC', 'Flat voltage curve requires coulomb counting'], color: '#10b981' },
    { id: 'chem-nmc', name: 'Lithium Nickel Manganese Cobalt (NMC)', shortName: 'NMC', category: 'Lithium', nominalCellV: '3.6–3.7 V (Max 4.20 V)', energyDensity: '160–250 Wh/kg', cycleLife: '800–1,500 cycles', charging: 'CC-CV strict 4.20 V/cell ceiling.', safety: 'Moderate (~210 °C threshold); requires precise thermal and BMS supervision.', principle: 'Layered nickel-manganese-cobalt oxide cathode stores more energy per kilogram.', pros: ['Compact and lightweight', 'High power density'], cons: ['Shorter cycle life than LFP', 'Strict overcharge sensitivity'], color: '#3b82f6' },
    { id: 'chem-nca', name: 'Lithium Nickel Cobalt Aluminum (NCA)', shortName: 'NCA', category: 'Lithium', nominalCellV: '3.6 V (Max 4.20 V)', energyDensity: '200–260 Wh/kg', cycleLife: '500–1,200 cycles', charging: 'CC-CV with active liquid thermal control.', safety: 'Lower thermal margin (~150–200 °C); used with automotive liquid cooling.', principle: 'Aluminum doping stabilizes high-nickel cathodes for maximum range.', pros: ['Very high specific energy', 'Strong power output'], cons: ['Thermal cooling needed', 'Higher cost'], color: '#8b5cf6' },
    { id: 'chem-lead', name: 'Flooded Lead-Acid', shortName: 'Flooded LA', category: 'Lead-Acid', nominalCellV: '2.0 V/cell (12 V = 6 cells)', energyDensity: '30–40 Wh/kg', cycleLife: '200–400 cycles', charging: 'Slow bulk/absorption/float (~14.4–14.8 V per 12 V block).', safety: 'Emits hydrogen gas while charging; liquid sulfuric acid inside.', principle: 'Lead dioxide and spongy lead plates react with sulfuric acid to form lead sulfate.', pros: ['Low upfront cost', 'High starter burst current', 'Widely recycled'], cons: ['Very heavy', 'Needs distilled water top-ups'], color: '#64748b' },
    { id: 'chem-agm', name: 'AGM / Graphene VRLA', shortName: 'AGM / Graphene', category: 'Lead-Acid', nominalCellV: '2.0 V/cell (6×12 V = 72 V)', energyDensity: '35–45 Wh/kg', cycleLife: '350–600 cycles', charging: 'Controlled 14.4–14.7 V/block; overcharging dries glass mat.', safety: 'Sealed spill-proof fiberglass mat electrolyte.', principle: 'Electrolyte absorbed in fiberglass mats allows internal oxygen recombination.', pros: ['Maintenance-free', 'Drop-in standard for entry EV scooters'], cons: ['Heavy weight', '1.5–2.5 year lifespan under daily cycling'], color: '#f59e0b' },
    { id: 'chem-gel', name: 'GEL Lead-Acid', shortName: 'GEL', category: 'Lead-Acid', nominalCellV: '2.0 V/cell', energyDensity: '30–40 Wh/kg', cycleLife: '500–800 cycles', charging: 'Lower 14.1–14.4 V absorption limit.', safety: 'Sealed silica gel resists leakage and heat.', principle: 'Sulfuric acid suspended in fumed silica gel prevents stratification.', pros: ['Better deep slow discharge than flooded'], cons: ['Sensitive to fast charging'], color: '#06b6d4' },
    { id: 'chem-tubular', name: 'Tubular Lead-Acid', shortName: 'Tubular', category: 'Lead-Acid', nominalCellV: '2.0 V/cell', energyDensity: '30–40 Wh/kg', cycleLife: '1,000–1,500 cycles (50% DoD)', charging: 'Slow 0.1 C charge up to ~14.8–15.0 V.', safety: 'Open vented stationary cells requiring ventilated space.', principle: 'Porous gauntlet tubes hold positive active material during deep stationary cycling.', pros: ['Proven for stationary inverter backup'], cons: ['Too bulky for vehicles', '75% round-trip efficiency'], color: '#b45309' },
    { id: 'chem-sodium', name: 'Sodium-Ion (Na-Ion)', shortName: 'Sodium-Ion', category: 'Emerging', nominalCellV: '3.0–3.2 V nominal', energyDensity: '100–160 Wh/kg', cycleLife: '2,000–4,000 cycles', charging: 'Fast-charge capable; operates at sub-zero temperatures.', safety: 'Can be discharged safely to 0 V for transport.', principle: 'Abundant sodium ions shuttle between hard-carbon anodes and layered or Prussian-white cathodes.', pros: ['No lithium or cobalt supply bottleneck', 'Cold-weather resilience'], cons: ['Steeper voltage slope needs tailored electronics'], color: '#ec4899' }
  ],
  packComponents: [
    { id: 'comp-cell', name: 'Individual Cell', role: 'Electrochemical unit (e.g., 3.2 V LFP prismatic or 3.7 V cylindrical cell).' },
    { id: 'comp-series', name: 'Series Connection (S)', role: 'Positive-to-negative wiring multiplies voltage while Ah stays constant.' },
    { id: 'comp-parallel', name: 'Parallel Connection (P)', role: 'Positive-to-positive wiring multiplies Ah capacity while voltage stays constant.' },
    { id: 'comp-bms', name: 'Battery Management System', role: 'Monitors cell voltages, balances charge, and switches MOSFETs on fault.' },
    { id: 'comp-ntc', name: 'Temperature Sensors (NTC)', role: 'Measures cell surface temperature to block charging in extreme heat or cold.' },
    { id: 'comp-fuse', name: 'Main DC Fuse', role: 'Last-resort hardware protection if a short circuit bypasses electronic switching.' }
  ],
  bmsProtections: [
    { name: 'Cell Balancing', detail: 'Equalizes slight voltage drift across series groups using passive bleed resistors or active charge transfer.' },
    { name: 'Overvoltage Protection (OVP)', detail: 'Stops charging as soon as any single cell hits its upper voltage ceiling (3.65 V LFP or 4.20 V NMC).' },
    { name: 'Undervoltage Protection (UVP)', detail: 'Disconnects the load before any cell drops below safe minimum voltage.' },
    { name: 'Overcurrent & Short-Circuit Cutoff', detail: 'Trips MOSFET switches in microseconds on excessive surge or short circuit.' },
    { name: 'Thermal Cutoff', detail: 'Halts charging above ~55 °C or below 0 °C for lithium-ion safety.' },
    { name: 'Telemetry (Bluetooth / CAN)', detail: 'Reports per-cell voltage, current, and state of health to displays or diagnostic apps.' }
  ]
};

export const FLAGSHIP_LECTURES = {
  'lec-newtons-laws': {
    id: 'lec-newtons-laws',
    topicId: 'phys-newtons-laws',
    type: 'three-newtons-laws',
    intro: 'Forces do not maintain motion by themselves; they change motion. When net force is zero, velocity stays constant. When a net force acts on a mass, acceleration grows directly with force and inversely with mass.',
    formula: 'F_net = F_applied - F_friction = m × a',
    steps: [
      { title: 'First Law (Inertia)', text: 'An object remains stationary or moves at constant velocity unless an unbalanced net force acts on it.' },
      { title: 'Second Law (F = ma)', text: 'Applying more force increases acceleration; increasing mass reduces acceleration for the same force.' },
      { title: 'Friction opposes motion', text: 'Kinetic friction f_k = μ × m × g resists sliding motion along the track.' },
      { title: 'Third Law (Action and Reaction)', text: 'Every push exerts an equal and opposite force on the pushing body.' }
    ],
    application: 'Automotive engineers calculate motor torque and braking distance directly from vehicle mass, tire friction coefficient μ, and target acceleration.',
    summary: 'Net force determines acceleration (a = F_net / m). Without friction, a moving object glides forever after a single push.',
    quiz: [
      {
        question: 'If you double the mass of an object while applying the exact same net force, what happens to its acceleration?',
        options: ['It doubles', 'It is cut in half', 'It stays identical', 'It drops to zero'],
        correctIndex: 1,
        explanation: 'By Newton Second Law (a = F / m), doubling mass m halves acceleration a.'
      },
      {
        question: 'What happens when applied forward force equals backward kinetic friction on a moving crate?',
        options: ['The crate moves at constant velocity', 'The crate accelerates infinitely', 'The crate stops immediately', 'Mass increases'],
        correctIndex: 0,
        explanation: 'Zero net force means zero acceleration, so an already moving object continues at steady velocity.'
      }
    ]
  },

  'lec-ohms-law': {
    id: 'lec-ohms-law',
    topicId: 'phys-ohms-law',
    type: 'three-circuit',
    intro: 'Electricity flows when voltage pushes electric charge around a closed conductive loop. Resistance limits that current flow, converting part of the electrical energy into heat or light.',
    formula: 'V = I × R   |   P = V × I',
    steps: [
      { title: 'Closed loop required', text: 'Opening the switch breaks the path and stops electron flow everywhere in the circuit instantly.' },
      { title: 'Voltage pushes charge', text: 'Increasing battery voltage increases current proportionally across a fixed resistor.' },
      { title: 'Resistance opposes current', text: 'Adding resistance reduces current flow and dims the load.' },
      { title: 'Power and heat', text: 'Electrical power P = V × I measures energy delivered per second to the lamp or resistor.' }
    ],
    application: 'Every household dimmer, LED current limiter, and EV motor controller manages current by controlling effective voltage and resistance.',
    summary: 'Current equals Voltage divided by Total Resistance (I = V / R). Closing the switch completes the loop and lights the load.',
    quiz: [
      {
        question: 'A 12 V battery connects across a 4 Ω resistor. What current flows through the closed loop?',
        options: ['48 A', '3 A', '0.33 A', '8 A'],
        correctIndex: 1,
        explanation: 'Using Ohm Law, I = V / R = 12 V / 4 Ω = 3 A.'
      },
      {
        question: 'If two identical resistors are placed in series instead of using one, what happens to total current at the same voltage?',
        options: ['Current doubles', 'Current stays the same', 'Current drops by half', 'Voltage becomes zero'],
        correctIndex: 2,
        explanation: 'Series resistance adds together (R_total = 2R), which halves current I = V / 2R.'
      }
    ]
  },

  'lec-atom': {
    id: 'lec-atom',
    topicId: 'chem-atom',
    type: 'three-atom',
    intro: 'Every chemical element is defined by the number of positively charged protons in its central nucleus. Neutrons stabilize the nucleus, while negatively charged electrons occupy quantized energy shells around it.',
    formula: 'Atomic Number (Z) = Protons   |   Mass Number (A) = Protons + Neutrons',
    steps: [
      { title: 'The Dense Nucleus', text: 'Protons (+1) and neutrons (0) sit packed at the center, holding over 99.9% of the atom mass.' },
      { title: 'Electron Shells', text: 'Electrons (-1) occupy concentric shells (2 in K-shell, up to 8 in L-shell, up to 18 in M-shell).' },
      { title: 'Element Identity', text: 'Changing the proton count changes the element itself: 1 is Hydrogen, 6 is Carbon, 8 is Oxygen.' },
      { title: 'Valence Reactivity', text: 'Electrons in the outermost shell determine whether an atom shares, donates, or accepts electrons in chemical bonds.' }
    ],
    application: 'Lithium (atomic number 3) has one lonely outer valence electron, making it lightweight and eager to release charge inside lithium-ion batteries.',
    summary: 'Protons define element identity, neutrons add nuclear mass, and outer-shell electrons govern chemical behavior.',
    quiz: [
      {
        question: 'Carbon has 6 protons, 6 neutrons, and 6 electrons. What is its Mass Number?',
        options: ['6', '12', '18', '3'],
        correctIndex: 1,
        explanation: 'Mass Number equals Protons + Neutrons = 6 + 6 = 12.'
      },
      {
        question: 'Which subatomic particle determines which chemical element an atom is?',
        options: ['Neutrons', 'Outer electrons', 'Protons', 'Quarks only'],
        correctIndex: 2,
        explanation: 'The atomic number Z equals the number of protons in the nucleus.'
      }
    ]
  },

  'lec-heart': {
    id: 'lec-heart',
    topicId: 'bio-heart',
    type: 'three-heart',
    intro: 'The human heart is a four-chamber muscular double pump. Its right side sends oxygen-poor blood to the lungs, while its left side drives oxygen-rich blood through the aorta to the entire body.',
    formula: 'Cardiac Output = Heart Rate (BPM) × Stroke Volume',
    steps: [
      { title: '1. Right Atrium & Right Ventricle', text: 'Deoxygenated blood returns from the body and is pumped via the pulmonary artery to the lungs.' },
      { title: '2. Gas Exchange in Lungs', text: 'Blood drops off carbon dioxide and absorbs fresh oxygen in lung alveoli.' },
      { title: '3. Left Atrium & Left Ventricle', text: 'Oxygenated blood enters the thick-walled left ventricle, which contracts powerfully.' },
      { title: '4. Systemic Circulation (Aorta)', text: 'Oxygen-rich blood exits through the aorta to nourish brain, muscles, and organs.' }
    ],
    application: 'Cardiologists inspect chamber timing and ejection fraction using echocardiograms and ECG waveforms to diagnose valve or muscle disease.',
    summary: 'Blue blood travels right side to lungs (pulmonary loop); red blood travels left side to body (systemic loop).',
    quiz: [
      {
        question: 'Which chamber pumps oxygenated blood out through the aorta to the rest of the body?',
        options: ['Right Atrium', 'Right Ventricle', 'Left Atrium', 'Left Ventricle'],
        correctIndex: 3,
        explanation: 'The muscular Left Ventricle generates the pressure needed for systemic circulation through the aorta.'
      },
      {
        question: 'Where does blood go immediately after leaving the Right Ventricle?',
        options: ['To the lungs for oxygenation', 'To the brain', 'To the digestive tract', 'Into the left atrium directly'],
        correctIndex: 0,
        explanation: 'The Right Ventricle pumps deoxygenated blood through the pulmonary artery to the lungs.'
      }
    ]
  },

  'lec-photosynthesis': {
    id: 'lec-photosynthesis',
    topicId: 'bio-photosynthesis',
    type: 'lab-photosynthesis',
    intro: 'Plants capture electromagnetic energy from sunlight inside chloroplasts, combining water from roots and carbon dioxide from air to build glucose sugar and release oxygen.',
    formula: '6 CO₂ + 6 H₂O + Light Energy → C₆H₁₂O₆ (Glucose) + 6 O₂',
    steps: [
      { title: 'Photon Capture (Chlorophyll)', text: 'Chlorophyll molecules in thylakoid membranes absorb red and blue wavelengths of sunlight.' },
      { title: 'Water Splitting', text: 'Light energy splits H₂O into electrons, protons, and O₂ gas released through leaf stomata.' },
      { title: 'CO₂ Fixation (Calvin Cycle)', text: 'Enzymes use captured chemical energy (ATP and NADPH) to assemble CO₂ into glucose.' },
      { title: 'Limiting Factors', text: 'If either sunlight, water, or CO₂ drops near zero, the whole production line slows down.' }
    ],
    application: 'Greenhouse operators enrich indoor CO₂ and tune LED light spectra to maximize crop photosynthesis without wasting water.',
    summary: 'Photosynthesis converts solar photons, CO₂, and H₂O into chemical food energy (glucose) and breathable oxygen.',
    quiz: [
      {
        question: 'If a plant has plenty of water and CO₂ but zero light, what happens to glucose production?',
        options: ['It stays high', 'It stops because light-dependent reactions cannot supply ATP', 'Oxygen production doubles', 'Roots stop absorbing water immediately'],
        correctIndex: 1,
        explanation: 'Light is the limiting factor; without photons, ATP and NADPH needed for the Calvin cycle are not generated.'
      },
      {
        question: 'Which gas is released as a byproduct when water molecules are split during photosynthesis?',
        options: ['Nitrogen', 'Carbon monoxide', 'Oxygen (O₂)', 'Methane'],
        correctIndex: 2,
        explanation: 'Splitting H₂O releases O₂ gas into the atmosphere.'
      }
    ]
  },

  'lec-solar-system': {
    id: 'lec-solar-system',
    topicId: 'astro-solar-system',
    type: 'three-solar-system',
    intro: 'Eight planets orbit the Sun along nearly planar elliptical paths held together by gravity. Inner rocky worlds move rapidly close to the Sun, while outer giants sweep wide, slow orbits.',
    formula: 'Kepler Third Law: T² ∝ a³ (Orbital Period squared ~ Distance cubed)',
    steps: [
      { title: 'Central Star (The Sun)', text: 'Contains 99.86% of the Solar System mass, anchoring every planet in orbit.' },
      { title: 'Inner Rocky Planets', text: 'Mercury, Venus, Earth, and Mars have solid silicate crusts and fast orbital speeds.' },
      { title: 'Gas & Ice Giants', text: 'Jupiter, Saturn, Uranus, and Neptune formed beyond the frost line with massive atmospheres.' },
      { title: 'Gravity vs Forward Motion', text: 'Planets continuously fall toward the Sun while moving sideways fast enough to keep missing it.' }
    ],
    application: 'Mission planners time Mars launch windows every 26 months using Hohmann transfer orbits aligned with planetary motion.',
    summary: 'Distance from the Sun dictates both orbital speed and planetary composition.',
    quiz: [
      {
        question: 'Why does Mercury complete an orbit in just 88 Earth days while Neptune takes 165 years?',
        options: ['Mercury has stronger gravity', 'Mercury sits much closer to the Sun, so gravity and orbital velocity are far higher', 'Neptune spins backward', 'Mercury has no moons'],
        correctIndex: 1,
        explanation: 'Closer orbits experience stronger solar gravity and shorter path lengths (T² ∝ a³).'
      }
    ]
  },

  'lec-cpu': {
    id: 'lec-cpu',
    topicId: 'cs-cpu',
    type: 'lab-cpu',
    intro: 'A central processing unit executes billions of tiny instructions per second using one repeating loop: Fetch an instruction from memory, Decode what it means, and Execute it inside the ALU or registers.',
    formula: 'Cycle: Fetch (MAR ← PC, IR ← RAM) → Decode (CU) → Execute (ALU / Store)',
    steps: [
      { title: '1. Fetch', text: 'The Program Counter (PC) holds the next memory address. The CPU reads the instruction from RAM into the Instruction Register (IR).' },
      { title: '2. Decode', text: 'The Control Unit splits the opcode (e.g., LOAD, ADD, STORE) from the operand address.' },
      { title: '3. Execute', text: 'The Arithmetic Logic Unit (ALU) performs addition or comparison, updating the Accumulator (ACC).' },
      { title: '4. Advance PC', text: 'PC increments to the next instruction and the clock pulse starts the next cycle.' }
    ],
    application: 'Every line of Python, C++, or JavaScript ultimately compiles or translates into simple fetch-decode-execute machine instructions.',
    summary: 'Software complexity emerges from executing simple arithmetic and memory moves billions of times per second.',
    quiz: [
      {
        question: 'Which CPU register keeps track of the memory address of the NEXT instruction to fetch?',
        options: ['Accumulator (ACC)', 'Program Counter (PC)', 'ALU Flag', 'Cache Line'],
        correctIndex: 1,
        explanation: 'The Program Counter (PC) points to the next instruction address in RAM.'
      }
    ]
  },

  'lec-battery-academy': {
    id: 'lec-battery-academy',
    topicId: 'eng-battery-tech',
    type: 'lab-battery-academy',
    intro: 'Batteries store electrical energy chemically via redox reactions between an anode and a cathode separated by an electrolyte. Explore electrical fundamentals, chemistries, Series × Parallel pack assembly, and BMS protection below.',
    formula: 'Wh = V × Ah   |   P = V × I   |   Series multiplies V, Parallel multiplies Ah',
    steps: [
      { title: 'Electrical Foundations', text: 'Understand Voltage, Current, Power, Wh, C-Rate, DoD, SoH, and Internal Resistance.' },
      { title: 'Chemistries', text: 'Compare LFP, NMC, Lead-Acid, AGM Graphene, and Sodium-Ion voltage limits and safety.' },
      { title: 'Pack Construction', text: 'Combine individual cells in Series (S) for voltage and Parallel (P) for capacity.' },
      { title: 'BMS Protection', text: 'Supervise every cell group against overvoltage, undervoltage, overcurrent, and heat.' }
    ],
    application: 'From smartphones to electric vehicles and grid solar storage, matching chemistry, C-rate, and BMS design prevents failures.',
    summary: 'Safe, long-lasting battery systems depend on matching cell chemistry, pack S×P layout, charger cutoff, and BMS limits.',
    quiz: [
      {
        question: 'You connect 24 LFP cells (3.2 V, 30 Ah each) in series (24S1P). What is the nominal pack spec?',
        options: ['3.2 V, 720 Ah', '76.8 V, 30 Ah', '72 V, 720 Ah', '24 V, 30 Ah'],
        correctIndex: 1,
        explanation: 'Series wiring multiplies voltage (24 × 3.2 V = 76.8 V) while capacity stays 30 Ah.'
      }
    ]
  },

  'lec-quadratic': {
    id: 'lec-quadratic',
    topicId: 'math-quadratic',
    type: 'lab-quadratic',
    intro: 'A quadratic equation y = ax² + bx + c traces a symmetric U-shaped curve called a parabola. The sign of "a" determines whether it opens upward or downward, and the discriminant Δ = b² - 4ac reveals how many real roots cross the x-axis.',
    formula: 'x = (-b ± √(b² - 4ac)) / 2a   |   Vertex x = -b / 2a',
    steps: [
      { title: 'Shape parameter (a)', text: 'If a > 0 the parabola opens upward with a minimum; if a < 0 it opens downward with a maximum.' },
      { title: 'Horizontal shift (b)', text: 'Moving b shifts the axis of symmetry x = -b / 2a.' },
      { title: 'Vertical intercept (c)', text: 'Changing c raises or lowers the entire parabola directly along the y-axis.' },
      { title: 'Discriminant (b² - 4ac)', text: 'Positive means 2 real roots, zero means 1 tangent root, negative means 0 real x-intercepts.' }
    ],
    application: 'Ballistic trajectories, parabolic satellite dishes, and profit-maximization curves follow quadratic equations.',
    summary: 'Coefficients a, b, and c control curvature, horizontal shift, vertical height, and real x-intercepts.',
    quiz: [
      {
        question: 'If the discriminant b² - 4ac is negative, how many times does the parabola cross the x-axis?',
        options: ['Twice', 'Once', 'Zero times (complex roots)', 'Infinitely many times'],
        correctIndex: 2,
        explanation: 'A negative discriminant has no real square root, so the parabola never touches the real x-axis.'
      }
    ]
  },

  'lec-electric-motor': {
    id: 'lec-electric-motor',
    topicId: 'ev-motors',
    type: 'three-motor',
    intro: 'Electric motors convert electrical energy directly into smooth rotational torque using electromagnetic interaction. When electrical current flows through copper windings sitting inside a magnetic field, each wire experiences a sideways Lorentz force pushing the rotor around its shaft.',
    formula: 'Lorentz Force F = I × L × B   |   Torque τ = r × F   |   V_supply = I·R + Back_EMF',
    components: [
      { name: 'Stator Magnets (North & South)', detail: 'Stationary permanent magnets or electromagnets creating steady magnetic flux across the air gap.' },
      { name: 'Copper Armature Windings', detail: 'Coils mounted on the rotating core carrying electric current perpendicular to magnetic flux.' },
      { name: 'Split-Ring Commutator & Brushes', detail: 'Mechanical rotary switch (replaced by electronic MOSFETs in modern BLDC motors) reversing coil current every 180°.' },
      { name: 'Steel Shaft & Bearings', detail: 'Transfers net electromagnetic torque out to wheels, fans, or industrial machinery.' }
    ],
    steps: [
      { title: '1. Steady Stator Flux', text: 'Magnetic field lines stretch horizontally from the North pole toward the South pole across the rotor gap.' },
      { title: '2. Current Enters Armature', text: 'DC supply drives current inward on one coil side and outward on the opposite side.' },
      { title: '3. Opposite Vertical Forces (Couple)', text: 'By the right-hand rule, one coil side is pushed upward while the other is pushed downward, generating rotational torque.' },
      { title: '4. Commutator Polarity Flip', text: 'Every half-turn (180°), the split-ring commutator reverses coil current so upward/downward pushes stay aligned with continuous rotation.' },
      { title: '5. Back-EMF Speed Equilibrium', text: 'As the spinning coil cuts magnetic flux, it acts as a generator producing opposing Back-EMF until motor speed balances load torque.' }
    ],
    realWorldLimits: 'Brushed DC motors suffer brush wear, sparking, and friction losses. Modern EVs and drones use Brushless DC (BLDC) motors where magnets spin on the rotor and an electronic controller switches stationary coils silently at 88% to 95% efficiency. Under heavy stalled hill loads, Back-EMF drops near zero, causing massive I²R copper heating.',
    application: 'Electric scooter hub motors, EV traction drives, industrial conveyors, cooling fans, and robotic actuators.',
    summary: 'Opposing Lorentz forces on opposite sides of a current-carrying coil spin the rotor continuously once current reverses every half-turn.',
    quiz: [
      {
        question: 'What is the job of the split-ring commutator or electronic inverter in an electric motor?',
        options: ['Cool the magnets', 'Reverse coil current every half-turn so rotation continues in one direction', 'Store charge like a capacitor', 'Increase battery voltage'],
        correctIndex: 1,
        explanation: 'Without reversing current each half-turn, the coil would stall aligned vertically with the stator magnets.'
      },
      {
        question: 'Why does a heavily stalled electric motor draw far more current and heat up faster than one spinning freely?',
        options: ['Magnets lose strength', 'A stationary rotor generates zero opposing Back-EMF, so full supply voltage drives current through low copper resistance', 'Air cooling stops only', 'Commutator reverses voltage'],
        correctIndex: 1,
        explanation: 'Current equals (V_supply - Back_EMF) / R_coil; at zero RPM, Back_EMF is zero, spiking I = V / R.'
      }
    ]
  },

  'lec-earth': {
    id: 'lec-earth',
    topicId: 'geo-earth',
    type: 'three-earth',
    intro: 'Earth is layered like a planetary heat engine: a solid iron-nickel inner core, liquid outer core driving our magnetic shield, convecting silicate mantle, and thin brittle tectonic crust.',
    formula: 'Crust (~5–70 km) → Mantle (~2,900 km) → Outer Core (~2,200 km) → Inner Core (~1,220 km)',
    steps: [
      { title: 'Inner & Outer Core', text: 'Solid inner iron under extreme pressure surrounded by liquid iron generating Earth magnetic field.' },
      { title: 'Mantle Convection', text: 'Slow solid-rock convection cells carry internal heat upward over millions of years.' },
      { title: 'Lithospheric Plates', text: 'The rigid crust breaks into plates riding atop the plastic upper mantle.' },
      { title: 'Plate Boundaries', text: 'Plates diverge to form ocean ridges, collide to raise mountains, or slide past to trigger earthquakes.' }
    ],
    application: 'Seismologists map S-wave shadow zones to measure core boundaries and monitor fault stress.',
    summary: 'Deep internal heat drives mantle convection, which moves surface tectonic plates and powers Earth magnetic field.',
    quiz: [
      {
        question: 'Which layer of Earth is liquid metal responsible for generating the geomagnetic field?',
        options: ['Crust', 'Upper Mantle', 'Outer Core', 'Inner Core'],
        correctIndex: 2,
        explanation: 'Convecting liquid iron-nickel in the Outer Core creates Earth dynamo magnetic field.'
      }
    ]
  },

  'lec-economics': {
    id: 'lec-economics',
    topicId: 'biz-micro',
    type: 'lab-economics',
    intro: 'Market prices emerge where buyer willingness to pay (Demand) intersects seller willingness to supply (Supply). Shifts in either curve move equilibrium price and quantity, while broad money-vs-output imbalances drive inflation.',
    formula: 'Equilibrium: Q_demanded(P) = Q_supplied(P)',
    steps: [
      { title: 'Downward Demand', text: 'Higher prices encourage buyers to purchase fewer units or switch to substitutes.' },
      { title: 'Upward Supply', text: 'Higher prices cover higher marginal production costs and encourage greater output.' },
      { title: 'Market Clearing', text: 'Where Demand meets Supply, there is neither surplus nor shortage.' },
      { title: 'Inflation Pressure', text: 'When total spending grows faster than real goods output, general prices rise and currency purchasing power falls.' }
    ],
    application: 'Central banks raise interest rates to cool excess demand when inflation rises above target.',
    summary: 'Equilibrium balances quantity demanded and supplied; shifts in costs or buyer income move prices predictably.',
    quiz: [
      {
        question: 'If supply remains unchanged while consumer demand shifts sharply upward, what happens to equilibrium price?',
        options: ['Price falls', 'Price rises', 'Quantity drops to zero', 'Supply curve disappears'],
        correctIndex: 1,
        explanation: 'Higher demand chasing unchanged supply bids up both equilibrium price and quantity.'
      }
    ]
  },

  'lec-cognitive-bias': {
    id: 'lec-cognitive-bias',
    topicId: 'psych-biases',
    type: 'lab-bias',
    intro: 'Human brains rely on fast mental shortcuts (heuristics) to make quick decisions. While efficient, heuristics create systematic errors known as cognitive biases, such as anchoring and framing effects.',
    formula: 'Fast Intuition (System 1) vs Deliberate Analysis (System 2)',
    steps: [
      { title: 'Anchoring Effect', text: 'An initial arbitrary number strongly pulls subsequent numerical estimates toward itself.' },
      { title: 'Framing Effect', text: 'Identical facts trigger opposite choices depending on whether they are framed as gains or losses.' },
      { title: 'Confirmation Bias', text: 'People seek evidence supporting existing beliefs and discount contradicting facts.' },
      { title: 'Debiasing', text: 'Writing down quantitative criteria before viewing a seller anchor improves decision quality.' }
    ],
    application: 'Medical risk communication, user interface design, and negotiation rely heavily on understanding framing and anchoring.',
    summary: 'Recognizing cognitive shortcuts lets you pause and verify numbers objectively before committing to a decision.',
    quiz: [
      {
        question: 'Why does a "$900 marked down to $600" price tag feel cheaper than a flat "$600" tag?',
        options: ['Confirmation bias', 'Anchoring effect on the initial $900 figure', 'Memory decay', 'Operant conditioning'],
        correctIndex: 1,
        explanation: 'The brain anchors on $900 as a reference point and perceives $600 as a relative gain.'
      }
    ]
  },

  /* ========================================================================
     EVERYDAY SCIENCE EXTENSIVE 3D LECTURES (All 12 Topics)
     ======================================================================== */
  'lec-ev-batteries': {
    id: 'lec-ev-batteries',
    topicId: 'ev-batteries',
    type: 'three-battery',
    includeBatteryAcademy: true,
    intro: 'A rechargeable battery converts chemical potential energy into electrical energy through reversible oxidation and reduction reactions. Inside the cell, ions move through a liquid or polymer electrolyte across an insulating separator, forcing electrons to travel around the outside copper circuit to power your device.',
    formula: 'Energy (Wh) = Nominal Voltage (V) × Capacity (Ah)   |   Power (W) = V × I',
    components: [
      { name: 'Anode (Negative Electrode)', detail: 'Graphite or silicon-doped carbon layers that store lithium atoms while charged and release electrons during discharge.' },
      { name: 'Cathode (Positive Electrode)', detail: 'Metal oxide crystal (such as LFP or NMC) that accepts lithium ions and returning electrons during discharge.' },
      { name: 'Porous Separator', detail: 'Microporous polymer sheet blocking direct electron contact (short circuit) while letting Li+ ions pass freely.' },
      { name: 'Electrolyte & BMS', detail: 'Lithium salt solvent enabling ion transport, supervised by a Battery Management System against overvoltage and heat.' }
    ],
    steps: [
      { title: '1. Oxidation at the Anode', text: 'During discharge, lithium atoms inside the graphite anode release an electron and become positively charged Li+ ions.' },
      { title: '2. Forced External Electron Path', text: 'Because the separator blocks electrons inside the cell, electrons travel out the negative terminal, through the load bulb or motor, and back to the cathode.' },
      { title: '3. Internal Ion Migration', text: 'Simultaneously, Li+ ions swim through the electrolyte and separator toward the cathode to maintain charge balance.' },
      { title: '4. Intercalation at the Cathode', text: 'Li+ ions settle inside crystal gaps in the cathode material and recombine with incoming electrons.' },
      { title: '5. Recharging Reverses the Flow', text: 'Applying an external charger voltage forces electrons and Li+ ions backward from cathode back into the anode.' }
    ],
    realWorldLimits: 'Simplified diagrams treat cell voltage as fixed, yet real cells lose voltage under heavy load due to internal resistance (V_load = V_open - I × R), lose capacity above 45 °C, and suffer lithium plating if fast-charged below 0 °C.',
    application: 'Electric scooters, smartphones, laptops, solar storage banks, and electric vehicles all scale this single cell reaction by wiring cells in Series (for higher voltage) and Parallel (for higher Ah).',
    summary: 'Ions travel internally across the separator while electrons perform work through the external wire.',
    quiz: [
      {
        question: 'Why must the porous separator inside a lithium-ion cell block electrons while allowing Li+ ions through?',
        options: ['To increase weight', 'So electrons are forced through the external circuit instead of short-circuiting internally', 'To turn DC into AC', 'To absorb sunlight'],
        correctIndex: 1,
        explanation: 'If electrons crossed the separator inside the cell, the cell would short-circuit and overheat without powering the load.'
      },
      {
        question: 'During charging, in which direction do lithium ions (Li+) travel inside the cell?',
        options: ['From cathode to anode', 'From anode to cathode', 'Out through the copper wire', 'They stay stationary'],
        correctIndex: 0,
        explanation: 'External charging voltage pulls electrons and drives Li+ ions back from the cathode into the graphite anode.'
      },
      {
        question: 'A 72 V 30 Ah battery powers a 1,440 W motor. Approximately how many Amperes flow through the wires?',
        options: ['5 A', '20 A', '45 A', '103 A'],
        correctIndex: 1,
        explanation: 'Current I = Power / Voltage = 1,440 W / 72 V = 20 A.'
      }
    ]
  },

  'lec-solar': {
    id: 'lec-solar',
    topicId: 'ev-solar',
    type: 'three-solar',
    intro: 'Solar photovoltaic panels turn sunlight directly into direct-current electricity with no moving parts. When sunlight photons with enough energy strike doped silicon crystals, they knock electrons free, and the internal electric field at the P-N junction sweeps those electrons into metal grid busbars.',
    formula: 'P_out = Irradiance (W/m²) × Area (m²) × Efficiency (η) × cos(θ_tilt_error)',
    components: [
      { name: 'Tempered Anti-Reflective Glass', detail: 'Protects silicon wafers from hail and dust while minimizing sunlight reflection loss.' },
      { name: 'N-Type Silicon Layer', detail: 'Phosphorus-doped top silicon layer carrying extra mobile electrons.' },
      { name: 'P-N Junction Depletion Zone', detail: 'Built-in electric field created where N-type meets P-type silicon, acting as a one-way electron valve.' },
      { name: 'Silver Fingers & Busbars', detail: 'Fine conductive lines collecting liberated electrons while shading minimal surface area.' }
    ],
    steps: [
      { title: '1. Photon Absorption', text: 'Photons exceeding silicon bandgap energy (1.1 eV) transfer their energy to valence electrons inside the wafer.' },
      { title: '2. Electron-Hole Pair Creation', text: 'Each absorbed photon frees a negatively charged electron, leaving behind a positively charged hole.' },
      { title: '3. Junction Charge Separation', text: 'The built-in electric field at the P-N junction pushes free electrons toward the N-side and holes toward the P-side before they recombine.' },
      { title: '4. External DC Current', text: 'Collected electrons flow from top silver busbars through an external inverter or DC load and return to the rear aluminum contact.' },
      { title: '5. Tilt Angle Cosine Law', text: 'Maximum energy hits the cell when rays arrive perpendicular (90°) to the glass surface; tilting away reduces effective capture area.' }
    ],
    realWorldLimits: 'Standard monocrystalline silicon converts ~20% to 23% of sunlight into electricity because infrared photons lack bandgap energy and high-energy blue photons waste excess energy as heat. Hot summer roof temperatures above 25 °C also drop open-circuit voltage by ~0.3% to 0.4% per °C.',
    application: 'Rooftop solar arrays feed hybrid inverters (MPPT trackers) to power daytime buildings, charge LFP battery banks, and run agricultural water pumps.',
    summary: 'Photons liberate electrons inside silicon, and the P-N junction electric field forces them out as DC current.',
    quiz: [
      {
        question: 'What role does the P-N junction electric field play inside a solar cell?',
        options: ['Heats the silicon', 'Separates freed electrons and holes so they flow into the external circuit rather than recombining', 'Converts DC into 220 V AC', 'Reflects UV rays'],
        correctIndex: 1,
        explanation: 'Without the P-N junction field, freed electrons would immediately recombine with holes inside the silicon.'
      },
      {
        question: 'How does excessive midday panel heat (e.g., 60 °C cell temperature) affect a silicon solar panel?',
        options: ['Doubles voltage', 'Reduces voltage and overall power output', 'Turns silicon into glass', 'Eliminates current completely'],
        correctIndex: 1,
        explanation: 'Higher cell temperature narrows silicon bandgap slightly and reduces output voltage.'
      },
      {
        question: 'Why does panel tilt angle matter for output wattage?',
        options: ['Tilted panels spin faster', 'Perpendicular sunlight maximizes photon flux per square meter (cosine law)', 'Steeper tilt increases bandgap', 'Tilt changes solar frequency'],
        correctIndex: 1,
        explanation: 'Tilting away from the sun spreads the same light beam over a larger area, cutting irradiance per square meter.'
      }
    ]
  },

  'lec-fridge': {
    id: 'lec-fridge',
    topicId: 'ev-fridge',
    type: 'three-fridge',
    intro: 'A refrigerator does not create cold; it pumps thermal energy out of an insulated food compartment and dumps that heat into your kitchen. It achieves this by cycling a volatile refrigerant continuously between low-pressure cold boiling inside the cabinet and high-pressure hot condensation outside.',
    formula: 'Q_hot = Q_cold + W_compressor   |   COP_fridge = Q_cold / W_compressor',
    components: [
      { name: 'Evaporator Coils (Inside)', detail: 'Cold low-pressure tubing inside the cabinet where liquid refrigerant boils into gas, absorbing heat from food.' },
      { name: 'Compressor (Bottom Rear)', detail: 'Electric motor-driven pump compressing cool low-pressure vapor into hot high-pressure gas.' },
      { name: 'Condenser Coils (Back Wall)', detail: 'Hot external radiator fins releasing absorbed food heat plus compressor work into kitchen air.' },
      { name: 'Expansion Valve / Capillary Tube', detail: 'Narrow restriction dropping pressure suddenly so warm liquid cools rapidly before entering the evaporator.' }
    ],
    steps: [
      { title: '1. Evaporation Absorbs Cabinet Heat', text: 'Cold low-pressure liquid refrigerant enters the inner evaporator coil and boils at roughly -15 °C, pulling latent heat out of the food compartment.' },
      { title: '2. Compression Raises Pressure & Temp', text: 'The compressor sucks in low-pressure vapor and squeezes it to high pressure, raising its temperature well above kitchen room temperature.' },
      { title: '3. Condensation Rejects Heat Outside', text: 'Hot high-pressure gas travels through the rear condenser fins, cools down into kitchen air, and condenses back into warm liquid.' },
      { title: '4. Expansion Drops Temperature', text: 'Passing through the narrow capillary expansion valve drops pressure abruptly, flashing part of the liquid and chilling the refrigerant back below freezing.' },
      { title: '5. Thermostat Cycling', text: 'Once the cabinet hits target temperature (e.g., 4 °C), a thermostat switches the compressor off until heat leaks back in.' }
    ],
    realWorldLimits: 'Leaving the refrigerator door open inside a closed kitchen actually warms the room overall because Q_hot equals Q_cold plus the compressor electrical power W_compressor. Dirty condenser coils or faulty rubber door gaskets force the compressor to run continuously.',
    application: 'Domestic refrigerators, supermarket cold rooms, vaccine cold chains, and refrigerated cargo trucks all run on this exact four-stage vapor-compression loop.',
    summary: 'Boiling liquid absorbs heat inside the cabinet, and condensing compressed gas dumps that heat out the back.',
    quiz: [
      {
        question: 'Where does the refrigerant absorb heat from the food inside a refrigerator?',
        options: ['At the rear condenser coils', 'Inside the evaporator coils as liquid boils into gas', 'Inside the compressor piston', 'In the power cord'],
        correctIndex: 1,
        explanation: 'Evaporation requires latent heat of vaporization, which the boiling refrigerant draws directly from the cold cabinet air.'
      },
      {
        question: 'Why must the compressor raise refrigerant pressure before it enters the rear condenser coils?',
        options: ['To freeze the kitchen air', 'So the refrigerant condensation temperature rises above room temperature, allowing heat to flow outward', 'To turn gas into electricity', 'To lubricate the door seal'],
        correctIndex: 1,
        explanation: 'Heat only flows naturally from hotter to cooler objects, so the condenser refrigerant must be hotter than the room.'
      },
      {
        question: 'What happens if you leave a refrigerator door open in a sealed room?',
        options: ['The room gets steadily colder', 'The room warms up because electrical compressor heat is added to the room', 'Pressure drops to zero', 'Nothing changes'],
        correctIndex: 1,
        explanation: 'Energy conservation requires Q_out = Q_in + W_elec, so total room heat increases.'
      }
    ]
  },

  'lec-ac': {
    id: 'lec-ac',
    topicId: 'ev-ac',
    type: 'three-ac',
    intro: 'A split air conditioner uses the same vapor-compression physics as a refrigerator, split across an exterior wall. An indoor wall unit absorbs indoor heat and moisture, insulated copper pipes carry that energy outside, and an outdoor condenser fan rejects the heat into outside air.',
    formula: 'COP = Heat Removed (Q_in) / Electrical Input (W)   |   1 Ton Cooling ≈ 3.517 kW thermal',
    components: [
      { name: 'Indoor Evaporator & Cross-Flow Fan', detail: 'Draws warm humid room air across chilled aluminum fins, cooling air and condensing water droplets into a drain pipe.' },
      { name: 'Insulated Copper Line Set', detail: 'Two pipes connecting indoor and outdoor units: one cold suction vapor line and one liquid feed line.' },
      { name: 'Inverter Compressor', detail: 'Variable-speed pump modulating RPM smoothly instead of harsh on/off cycling, cutting startup surges.' },
      { name: 'Outdoor Condenser Coil & Exhaust Fan', detail: 'Dumps indoor room heat outside, even when outdoor summer air exceeds 42 °C.' }
    ],
    steps: [
      { title: '1. Indoor Air Cooling & Dehumidification', text: 'Room air passes over ~5 °C evaporator coils; air cools down while excess humidity condenses onto the fins and drains outside.' },
      { title: '2. Suction Return to Compressor', text: 'Warm refrigerant vapor travels through the thick insulated copper pipe to the outdoor compressor.' },
      { title: '3. High-Pressure Compression', text: 'The compressor raises refrigerant temperature to ~55–65 °C so heat still flows outward even on 45 °C summer afternoons.' },
      { title: '4. Outdoor Heat Rejection', text: 'The outdoor fan blows ambient air across the condenser fins, turning high-pressure gas back into liquid.' },
      { title: '5. Expansion & Return Loop', text: 'An electronic expansion valve drops refrigerant pressure and temperature before sending it back indoors.' }
    ],
    realWorldLimits: 'As outdoor ambient temperature rises from 30 °C to 46 °C, the temperature lift (T_out - T_in) widens, forcing higher compression ratios and lowering Coefficient of Performance (COP). Blocked outdoor airflow or clogged indoor dust filters sharply cut cooling efficiency.',
    application: 'Inverter split ACs, rooftop commercial chillers, EV battery liquid chillers, and reversible heat pumps for winter heating.',
    summary: 'Split ACs pump indoor heat and humidity outdoors across two linked heat exchangers.',
    quiz: [
      {
        question: 'Why does an air conditioner drip water outdoors during humid weather?',
        options: ['Refrigerant is leaking', 'Warm humid indoor air cools below its dew point on the cold evaporator fins, condensing water vapor', 'The outdoor fan sprays mist', 'The compressor generates water'],
        correctIndex: 1,
        explanation: 'Chilled indoor coils condense airborne moisture into liquid water routed out the drain line.'
      },
      {
        question: 'What happens to AC efficiency (COP) when outdoor air climbs from 30 °C to 46 °C?',
        options: ['Efficiency rises', 'Efficiency drops because the compressor works against a larger temperature difference', 'Nothing changes', 'The indoor coil freezes instantly'],
        correctIndex: 1,
        explanation: 'Greater temperature lift requires higher discharge pressure and more electrical compressor work per unit of heat moved.'
      }
    ]
  },

  'lec-cars': {
    id: 'lec-cars',
    topicId: 'ev-cars',
    type: 'three-cars',
    intro: 'Automobiles turn stored energy into wheel rotation using two main architectures. Internal combustion cars burn fuel inside cylinders to push reciprocating pistons onto a rotating crankshaft and multi-speed gearbox, while electric vehicles send battery DC power through an inverter directly to a high-torque electric motor.',
    formula: 'ICE 4-Stroke: 720° Crank (2 Revolutions per Power Stroke)   |   Wheel Torque = Motor Torque × Gear Ratio',
    components: [
      { name: 'Combustion Cylinder & Piston', detail: 'Seals the air-fuel chamber and converts expanding gas pressure into linear downward force.' },
      { name: 'Crankshaft & Connecting Rod', detail: 'Translates linear up-and-down piston motion into continuous rotational torque.' },
      { name: 'EV Battery Pack & Inverter', detail: 'Supplies high-voltage DC and converts it into variable-frequency 3-phase AC to control motor speed.' },
      { name: 'Differential & Drive Axles', detail: 'Splits torque to left and right wheels while letting outer wheels spin faster in turns.' }
    ],
    steps: [
      { title: '1. Intake Stroke (ICE)', text: 'Piston moves downward while the intake valve opens, drawing air (and fuel) into the cylinder.' },
      { title: '2. Compression Stroke (ICE)', text: 'Both valves seal shut and the rising piston squeezes the mixture roughly 10:1, heating it.' },
      { title: '3. Power Stroke (ICE)', text: 'Spark plug ignites the compressed mixture (or diesel auto-ignites), driving the piston down to spin the crankshaft.' },
      { title: '4. Exhaust Stroke (ICE)', text: 'Exhaust valve opens as the piston rises, pushing spent gases out the tailpipe.' },
      { title: '5. EV Direct Alternative', text: 'An EV skips combustion, pistons, and multi-gear shifting: its inverter drives the magnetic rotor immediately from 0 RPM and recovers braking energy regeneratively.' }
    ],
    realWorldLimits: 'Gasoline engines lose ~65% to 72% of fuel energy as exhaust heat, radiator cooling, and friction, reaching peak torque only in a narrow RPM band (requiring 5–8 speed transmissions). Electric drivetrains achieve ~85% to 90% tank-to-wheel efficiency and recover ~60% of kinetic braking energy via regeneration, though battery weight and charging speed remain engineering trade-offs.',
    application: 'Passenger hatchbacks, commercial trucks, hybrid powertrains (combining both), and pure battery-electric vehicles.',
    summary: 'Combustion engines convert four-stroke thermal expansion into rotation via cranks and gears; EVs generate direct electromagnetic torque.',
    quiz: [
      {
        question: 'Out of the four strokes in a gasoline engine, which stroke actually produces positive driving work on the crankshaft?',
        options: ['Intake', 'Compression', 'Power (Ignition)', 'Exhaust'],
        correctIndex: 2,
        explanation: 'Only the Power stroke pushes the piston downward via expanding combustion gas; the flywheel carries the other three strokes.'
      },
      {
        question: 'Why do electric vehicles usually need only a single fixed gear ratio instead of a 6-speed gearbox?',
        options: ['Electric motors produce peak torque immediately from 0 RPM across a wide speed range', 'EVs cannot reverse', 'Batteries change gear automatically', 'EVs have no axles'],
        correctIndex: 0,
        explanation: 'Unlike combustion engines that stall near 0 RPM, electric motors deliver strong torque from standstill to high RPM.'
      }
    ]
  },

  'lec-aircraft': {
    id: 'lec-aircraft',
    topicId: 'ev-aircraft',
    type: 'three-aircraft',
    intro: 'An airplane stays aloft when upward aerodynamic Lift balances downward Weight while forward Thrust overcomes Drag. A cambered wing angled slightly into oncoming air accelerates air over its curved upper surface and deflects the airstream downward behind the trailing edge, generating upward lift.',
    formula: 'Lift L = ½ × ρ × v² × S × C_L   |   Steady Level Flight: Lift = Weight, Thrust = Drag',
    components: [
      { name: 'Cambered Airfoil Wing', detail: 'Curved upper surface and tilted chord line creating lower upper pressure and downward air deflection.' },
      { name: 'Ailerons, Elevators & Rudder', detail: 'Hinged control surfaces steering roll, pitch, and yaw around three flight axes.' },
      { name: 'Jet Turbofan / Propeller', detail: 'Accelerates air rearward to create forward Thrust via Newton Third Law.' },
      { name: 'Flaps & Slats', detail: 'Extend during takeoff and landing to increase wing area and lift at slower speeds.' }
    ],
    steps: [
      { title: '1. Forward Airspeed (Thrust)', text: 'Engines accelerate the aircraft down the runway until relative airflow speed v over the wings is high enough.' },
      { title: '2. Angle of Attack & Pressure Gradient', text: 'Tilting the wing nose-up creates lower static pressure above the wing and higher pressure beneath it.' },
      { title: '3. Downwash (Newton Third Law)', text: 'The wing pushes a mass of air downward behind the trailing edge; the equal and opposite reaction pushes the wing upward.' },
      { title: '4. Induced & Parasitic Drag', text: 'Generating lift and pushing air aside creates backward Drag that engines must continually offset.' },
      { title: '5. Critical Stall Angle (> ~15°)', text: 'Tilting the nose too steep causes smooth airflow to separate from the upper wing surface into turbulent eddies, collapsing lift suddenly.' }
    ],
    realWorldLimits: 'Simplified explanations often credit Bernoulli pressure alone or claim upper air molecules must meet lower molecules at the trailing edge (incorrect equal-transit myth). Real lift involves both pressure distribution around the airfoil and downward momentum transfer; exceeding critical angle of attack triggers stall regardless of engine power.',
    application: 'Commercial airliners, wind turbine blades, Formula 1 inverted downforce wings, and multi-rotor drone propellers.',
    summary: 'Wings generate lift by creating a pressure difference and deflecting oncoming air downward, until excessive angle of attack triggers stall.',
    quiz: [
      {
        question: 'What happens when a pilot increases Angle of Attack beyond the critical stall angle (~15°–18°)?',
        options: ['Lift doubles instantly', 'Smooth airflow separates from the upper wing surface, causing a sharp drop in lift and spike in drag', 'Weight becomes zero', 'Thrust reverses'],
        correctIndex: 1,
        explanation: 'Flow separation breaks the low-pressure suction above the wing, causing an aerodynamic stall.'
      },
      {
        question: 'According to the lift equation (L = ½ ρ v² S C_L), if airspeed v doubles at the same angle of attack, what happens to lift?',
        options: ['Halves', 'Doubles', 'Quadruples (increases 4×)', 'Stays unchanged'],
        correctIndex: 2,
        explanation: 'Lift scales with the square of velocity (v²), so doubling speed multiplies lift by four.'
      }
    ]
  },

  'lec-gps': {
    id: 'lec-gps',
    topicId: 'ev-gps',
    type: 'three-gps',
    intro: 'Global Positioning System receivers find your exact location anywhere on Earth using radio timing signals broadcast by ~30 satellites orbiting 20,200 km overhead. By measuring how many nanoseconds each radio pulse took to arrive, your phone calculates its distance from multiple satellites and pinpoints where those distance spheres intersect.',
    formula: 'Distance d = c × Δt (c ≈ 299,792 km/s)   |   1 ns timing error ≈ 0.30 m position error',
    components: [
      { name: 'MEO Satellite Constellation', detail: 'Satellites carrying rubidium and cesium atomic clocks broadcasting ephemeris orbit data and precise timestamps.' },
      { name: 'Ground Control Stations', detail: 'Monitor orbital drift and upload atomic clock and orbit corrections daily.' },
      { name: 'User Receiver Chip', detail: 'Compact quartz-clock chip inside phones or vehicles solving four simultaneous range equations.' }
    ],
    steps: [
      { title: '1. Satellite Broadcasts Timestamp', text: 'Each GPS satellite transmits its exact orbital coordinates plus the nanosecond timestamp when the signal left.' },
      { title: '2. Time-of-Flight Distance', text: 'Your receiver compares arrival time against transmission time and multiplies by the speed of light c to estimate distance.' },
      { title: '3. Geometric Trilateration (1–3 Sats)', text: '1 satellite places you on a sphere; 2 narrow to a circle; 3 narrow to two candidate points.' },
      { title: '4. Fourth Satellite Fixes Clock Error', text: 'Phones lack expensive atomic clocks; a 4th satellite solves the 4th unknown—your receiver clock offset—locking exact 3D position.' }
    ],
    realWorldLimits: 'GPS satellites require Einstein Special and General Relativity corrections: their clocks tick ~38 microseconds per day faster in weaker orbital gravity minus high-speed time dilation. Without relativistic correction, navigation would drift by over 10 km every single day. Multipath reflections off tall city buildings and ionospheric delays also reduce urban accuracy.',
    application: 'Turn-by-turn street navigation, precision agriculture tractors, aviation approaches, and banking/telecom atomic time synchronization.',
    summary: 'Measuring speed-of-light travel times from four satellites simultaneously solves your 3D coordinates and receiver clock error.',
    quiz: [
      {
        question: 'Why does a GPS receiver normally need signals from at least FOUR satellites instead of three?',
        options: ['One satellite only measures weather', 'To solve four unknowns: X, Y, Z coordinates plus the receiver quartz clock error', 'Because satellites turn off at night', 'To double battery life'],
        correctIndex: 1,
        explanation: 'A tiny 1-millisecond receiver clock offset equals 300 km of error, so a 4th satellite is needed to cancel clock bias.'
      },
      {
        question: 'Approximately how much distance error does a 1-microsecond (1,000 ns) uncompensated clock error cause?',
        options: ['3 millimeters', '300 meters', '30,000 kilometers', '0 meters'],
        correctIndex: 1,
        explanation: 'Light travels ~300 meters per microsecond (3 × 10⁸ m/s × 10⁻⁶ s = 300 m).'
      }
    ]
  },

  'lec-mobile': {
    id: 'lec-mobile',
    topicId: 'ev-mobile',
    type: 'three-mobile',
    intro: 'Mobile networks cover entire countries by dividing geography into small hexagonal "cells," each served by a low-power radio tower. Splitting territory into cells lets millions of callers reuse the exact same radio frequencies safely in non-adjacent cells while software hands your active connection smoothly from tower to tower as you travel.',
    formula: 'Path Loss increases with distance & frequency   |   Capacity scales by Frequency Reuse across Cells',
    components: [
      { name: 'Base Transceiver Station (eNB / gNB)', detail: 'Tower antennas and base-station radios communicating over licensed spectrum bands (700 MHz to 3.5+ GHz).' },
      { name: 'Hexagonal Cell Cluster', detail: 'Neighboring towers use distinct frequency bands to avoid interference, while distant cells reuse frequencies.' },
      { name: 'Core Network & Fiber Backhaul', detail: 'Routes tower traffic onto fiber-optic backbones, tracks device location, and authenticates SIM identity.' }
    ],
    steps: [
      { title: '1. Cell Registration', text: 'When powered on, your phone scans broadcast control channels and registers with the tower offering the strongest signal.' },
      { title: '2. Spectrum Multiplexing', text: 'Towers slice radio channels by time slots, frequency subcarriers (OFDMA), and MIMO spatial beams so thousands share one mast.' },
      { title: '3. Signal Measurement (RSSI)', text: 'As you drive away from Tower A, received power in dBm drops while Tower B becomes stronger.' },
      { title: '4. Make-Before-Break Handoff', text: 'The network transfers your active session to Tower B in milliseconds without dropping your call or video stream.' }
    ],
    realWorldLimits: 'Higher frequencies (like 3.5 GHz or mmWave 5G) carry massive data bandwidth but attenuate rapidly through concrete walls and rain, requiring dense small cells. Lower frequencies (700–900 MHz) travel kilometers across rural roads and penetrate buildings easily but offer narrower bandwidth.',
    application: '4G LTE and 5G smartphones, connected vehicle telemetry, mobile payments, and emergency broadcast alerts.',
    summary: 'Cellular networks achieve massive capacity by reusing radio frequencies across small cells and executing millisecond tower handoffs.',
    quiz: [
      {
        question: 'Why do mobile networks divide cities into many small cells instead of using one giant city-wide tower?',
        options: ['Towers cannot be taller than 10 meters', 'Small cells allow the same radio frequencies to be reused simultaneously in different parts of the city', 'Radio waves only travel 100 meters', 'To use more electricity'],
        correctIndex: 1,
        explanation: 'Frequency reuse across non-adjacent cells multiplies total network capacity by orders of magnitude.'
      },
      {
        question: 'Which frequency band penetrates concrete walls and travels long rural distances better?',
        options: ['Lower band (e.g., 700–850 MHz)', 'Ultra-high mmWave (28 GHz)', 'Visible light', 'X-rays'],
        correctIndex: 0,
        explanation: 'Longer wavelengths at lower frequencies diffract around obstacles and suffer less wall attenuation.'
      }
    ]
  },

  'lec-internet': {
    id: 'lec-internet',
    topicId: 'ev-internet',
    type: 'three-internet',
    intro: 'The internet does not reserve one dedicated wire per conversation. Instead, it chops every webpage, video, or message into tiny numbered packets, resolves human domain names into IP addresses via DNS, and routes packets independently across interconnected routers that automatically steer around broken links.',
    formula: 'DNS (Name → IP) → TCP Handshake (SYN/SYN-ACK/ACK) → TLS Encryption → Packet Routing',
    components: [
      { name: 'DNS Resolver', detail: 'Distributed directory translating human names like nexora.edu into numeric IP addresses.' },
      { name: 'Routers & BGP Tables', detail: 'Network switches inspecting packet destination IP headers and forwarding them along fastest healthy paths.' },
      { name: 'TCP & TLS Protocols', detail: 'TCP numbers and reassembles out-of-order packets reliably; TLS encrypts contents end-to-end.' },
      { name: 'Subsea Fiber Backbones', detail: 'Transoceanic fiber-optic cables carrying >95% of intercontinental internet data.' }
    ],
    steps: [
      { title: '1. DNS Lookup', text: 'Your browser asks a DNS resolver for the destination server IP address.' },
      { title: '2. Packetization & TCP Setup', text: 'Data is split into ~1,500-byte packets with source IP, destination IP, and sequence numbers.' },
      { title: '3. Hop-by-Hop Routing', text: 'Each router reads only the destination header and forwards the packet toward the next backbone hop.' },
      { title: '4. Dynamic Rerouting on Failure', text: 'If a fiber cut or router outage occurs, BGP routing tables converge onto an alternate path automatically.' },
      { title: '5. Reassembly', text: 'The receiving device checks sequence numbers, requests retransmission of any dropped packet, and renders the content.' }
    ],
    realWorldLimits: 'Physical speed of light in glass fiber (~200,000 km/s) sets a hard lower floor on latency between continents (e.g., Karachi to London cannot beat ~70 ms round-trip physically). Congestion at overloaded routers causes queueing jitter and packet drops.',
    application: 'Every web app, video call, cloud backup, and distributed API relies on packet switching and fault-tolerant routing.',
    summary: 'Data travels as numbered encrypted packets guided hop-by-hop across redundant routers that steer around outages.',
    quiz: [
      {
        question: 'What happens if an intermediate backbone router fails mid-download?',
        options: ['The entire global internet stops', 'Routing protocols steer subsequent packets along backup links while TCP requests any missing packets', 'All packets turn into analog radio', 'The browser deletes DNS'],
        correctIndex: 1,
        explanation: 'Packet switching plus dynamic routing (BGP/OSPF) and TCP retransmission make the internet fault-tolerant.'
      },
      {
        question: 'Which system translates human website names into numeric IP addresses?',
        options: ['HDMI', 'DNS (Domain Name System)', 'Bluetooth', 'USB'],
        correctIndex: 1,
        explanation: 'DNS maps domain names to IP addresses so routers can forward packets.'
      }
    ]
  },

  'lec-cameras': {
    id: 'lec-cameras',
    topicId: 'ev-cameras',
    type: 'three-cameras',
    intro: 'A camera gathers diverging light rays reflected off a scene, bends them through a glass lens system onto a flat silicon CMOS sensor, and converts photon counts at millions of microscopic pixels into digital red, green, and blue values.',
    formula: 'Thin Lens Equation: 1/f = 1/d_object + 1/d_image   |   Exposure = Aperture × Shutter Time × ISO',
    components: [
      { name: 'Convex Glass Lens Elements', detail: 'Refract diverging rays from each scene point back to a single sharp point on the sensor.' },
      { name: 'Iris Aperture Blades', detail: 'Adjustable circular opening (f-stop) controlling both brightness and Depth of Field blur.' },
      { name: 'Mechanical / Electronic Shutter', detail: 'Controls how many milliseconds the sensor integrates incoming photons.' },
      { name: 'CMOS Sensor & Bayer Filter', detail: 'Grid of millions of photodiodes beneath R-G-B micro-filters turning light intensity into electrical voltage.' }
    ],
    steps: [
      { title: '1. Light Collection', text: 'Every point on a subject scatters light rays in all directions; the front glass lens intercepts a cone of those rays.' },
      { title: '2. Refraction & Convergence', text: 'Curved glass slows light symmetrically, bending top and bottom rays so they converge behind the lens.' },
      { title: '3. Inverted Real Image', text: 'Because rays cross through the optical center, the image projected onto the CMOS sensor is upside-down and reversed.' },
      { title: '4. Aperture & Depth of Field', text: 'A wide aperture (e.g., f/1.8) admits lots of light and blurs out-of-focus backgrounds; a narrow aperture (f/11) keeps foreground and background sharp.' },
      { title: '5. Digital Readout', text: 'Each pixel photodiode accumulates charge proportional to photons hit, then an ADC converts voltages into pixel numbers.' }
    ],
    realWorldLimits: 'Real camera lenses use 6 to 15 glass elements instead of one lens to cancel chromatic aberration (color fringing) and spherical blur. Closing the aperture too narrow (f/22) introduces wave diffraction blur, while pushing digital ISO amplification amplifies thermal sensor noise in dim light.',
    application: 'Smartphone computational photography, machine vision cameras, medical endoscopes, and astronomical telescopes.',
    summary: 'Lenses refract rays onto a silicon photodiode grid, trading aperture width, shutter time, and focus distance to capture sharp images.',
    quiz: [
      {
        question: 'What happens to image brightness and background blur when you open a lens aperture from f/11 to f/2.0?',
        options: ['Image gets darker and everything stays sharp', 'Much more light enters and background objects blur (shallower Depth of Field)', 'The image flips right-side up', 'Shutter speed stops working'],
        correctIndex: 1,
        explanation: 'A lower f-number means a wider physical opening, gathering more light with a narrower plane of sharp focus.'
      },
      {
        question: 'Why does a single convex lens project an upside-down image onto the sensor?',
        options: ['The sensor flips it electronically', 'Rays from the top of the object bend downward through the lens and hit the bottom of the sensor', 'Gravity pulls photons down', 'Glass absorbs blue light'],
        correctIndex: 1,
        explanation: 'Refraction crosses rays from top to bottom and left to right as they converge behind the lens.'
      }
    ]
  },

  'lec-fiber': {
    id: 'lec-fiber',
    topicId: 'ev-fiber',
    type: 'three-fiber',
    intro: 'Fiber-optic cables transmit terabits of data per second using pulses of infrared laser light trapped inside hair-thin strands of ultra-pure glass. By wrapping a high-refractive-index glass core inside slightly lower-index cladding, light entering within the acceptance cone bounces cleanly along the core for dozens of kilometers via Total Internal Reflection.',
    formula: 'Snell Law: n₁ sin(θ₁) = n₂ sin(θ₂)   |   Critical Angle: sin(θ_c) = n₂ / n₁ (for n₁ > n₂)',
    components: [
      { name: 'Ultra-Pure Silica Core (n₁ ≈ 1.48–1.50)', detail: 'Microscopic glass waveguide (9 μm single-mode or 50 μm multi-mode) carrying modulated laser pulses.' },
      { name: 'Glass Cladding (n₂ ≈ 1.44)', detail: 'Lower-index outer glass shell creating the optical boundary required for Total Internal Reflection.' },
      { name: 'Protective Polymer Jacket', detail: 'Protects brittle glass from moisture, bending stress, and mechanical crush.' },
      { name: 'Laser Diode & Photodiode', detail: 'Converts electrical 1s and 0s into rapid infrared flashes and decodes them at the far end.' }
    ],
    steps: [
      { title: '1. Electrical-to-Optical Modulation', text: 'A laser transmitter encodes digital bits into rapid pulses of infrared light (~1310 nm or 1550 nm).' },
      { title: '2. Grazing Incidence at Core Wall', text: 'Light enters within the acceptance cone and strikes the boundary between higher-index core (n₁) and lower-index cladding (n₂).' },
      { title: '3. Total Internal Reflection (TIR)', text: 'Because the angle from the normal exceeds the critical angle θ_c, 100% of the ray reflects back into the core with zero metallic mirror loss.' },
      { title: '4. Guided Propagation Around Bends', text: 'Gentle cable bends keep reflections above the critical angle, guiding light smoothly around corners.' },
      { title: '5. Critical Angle Violation (Leakage)', text: 'Bending a fiber too sharply or launching light too steeply drops the grazing angle below critical angle, letting laser light escape out the cladding.' }
    ],
    realWorldLimits: 'Even ultra-pure silica glass absorbs or scatters ~0.2 dB per kilometer at 1550 nm, requiring erbium-doped optical amplifiers every ~80 km on undersea cables. In multi-mode fibers, rays bouncing at steeper angles travel slightly longer paths than straight rays (modal dispersion), blurring sharp pulses over long distances.',
    application: 'Undersea internet cables, FTTH gigabit home broadband, data-center interconnects, and medical fiber-optic endoscopes.',
    summary: 'A higher-index glass core surrounded by lower-index cladding traps laser pulses by Total Internal Reflection unless bent past the critical angle.',
    quiz: [
      {
        question: 'Which refractive index relationship is required for Total Internal Reflection inside an optical fiber?',
        options: ['Core index n₁ must be GREATER than cladding index n₂', 'Cladding index n₂ must be greater than core index n₁', 'Both must equal 1.0', 'The core must be opaque copper'],
        correctIndex: 0,
        explanation: 'Total Internal Reflection only occurs when light inside a higher-index medium (n₁) hits a lower-index boundary (n₂).'
      },
      {
        question: 'What happens if you bend an optical fiber cable into a very tight kink?',
        options: ['Data speeds increase', 'Light rays hit the boundary steeper than the critical angle and leak out of the core', 'Glass turns into copper', 'Wavelength doubles'],
        correctIndex: 1,
        explanation: 'Macro-bending drops the internal incidence angle below the critical angle, causing signal attenuation.'
      }
    ]
  }
};

export function getLectureForTopic(topic) {
  let base;
  if (topic.lectureId && FLAGSHIP_LECTURES[topic.lectureId]) {
    base = FLAGSHIP_LECTURES[topic.lectureId];
  } else {
    base = {
      id: `lec-${topic.id}`,
      topicId: topic.id,
      type: 'lab-concept-explorer',
      intro: `${topic.title}: ${topic.summary}`,
      formula: null,
      steps: [
        { title: '1. Core Principle', text: `Identify what defines ${topic.title} and which physical, mathematical, or conceptual rules govern it.` },
        { title: '2. Key Variables', text: `Observe how changing inputs or environmental conditions alters outcomes in ${topic.title}.` },
        { title: '3. Practical Boundary', text: `Distinguish simplified textbook models of ${topic.title} from real-world constraints.` },
        { title: '4. Cross-Topic Links', text: `Connect ${topic.title} to adjacent concepts within the same chapter.` }
      ],
      application: `${topic.title} appears in applied problem solving, engineering models, and everyday analysis across ${topic.subjectId.replace('-', ' ')}.`,
      summary: `${topic.title} connects foundational definitions with measurable real-world behavior.`,
      quiz: [
        {
          question: `Which statement best describes the focus of "${topic.title}"?`,
          options: [
            topic.summary,
            'It refers exclusively to decorative graphical styling.',
            'It only applies when zero variables change.',
            'It cannot be tested or observed.'
          ],
          correctIndex: 0,
          explanation: topic.summary
        }
      ]
    };
  }
  return buildPhysicsChemistryLecture(topic, base) || base;
}


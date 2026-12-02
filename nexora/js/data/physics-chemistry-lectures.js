// Nexora Topic-Specific 3-Tier (Precise / Medium / Detailed) Physics & Chemistry Lectures
// Every Physics (31) and Chemistry (15) topic receives tailored animations matched to its exact topic
// plus a dedicated explanation & lecture-continuation block after EVERY animation.

const RAW_TOPICS = {
  // ================= PHYSICS: MECHANICS =================
  'phys-motion': {
    formula: 'Δx = x_f − x_i   |   Distance d ≥ |Δx|',
    precise: 'Distance measures total path length traveled regardless of direction, whereas displacement Δx is the straight-line vector from initial position to final position.',
    medium: 'Because displacement carries direction, walking 10 m forward and 10 m back accumulates 20 m of distance while producing zero net displacement. Separating scalar path length from vector position makes all higher kinematics consistent.',
    deep: 'In vector kinematics, position r(t) specifies coordinates relative to a chosen origin and reference frame. Path integrals accumulate instantaneous arc length ∫|dr|, whereas net displacement Δr = r(t₂) − r(t₁) depends solely on endpoints—identical to conservative potential accounting.',
    vars: [
      ['x_i, x_f', 'Initial & Final Position', 'm', 'Coordinates relative to the reference origin'],
      ['Δx', 'Displacement', 'm', 'Signed straight-line change from x_i to x_f'],
      ['d', 'Distance Traveled', 'm', 'Always non-negative cumulative path length'],
      ['t', 'Elapsed Time', 's', 'Clock duration over the interval']
    ],
    example: ['A runner sprints 60 m east from x = 0, turns around, and jogs 25 m west. Compute total distance and net displacement.', ['1. Sum positive path segments: d = 60 m + 25 m = 85 m.', '2. Subtract westward backtrack: Δx = +60 m − 25 m = +35 m east.'], 'Distance = 85 m; Displacement = +35 m east.'],
    myths: [
      ['Distance and displacement are interchangeable words for how far you moved.', 'Distance is a directionless scalar sum; displacement points straight from start to finish and can be zero even after long travel.'],
      ['Displacement can exceed distance traveled.', 'By the triangle inequality, straight-line displacement is always less than or equal to path length.']
    ],
    anims: [
      { id: '2d-kinematics-motion', options: { initialMode: 'return' }, title: 'Out-and-Back Track: Distance vs Displacement', obs: 'Watch the cart turn back toward x = 0: the Distance counter keeps climbing while Displacement shrinks and even turns negative.', cont: 'Continuing the lecture: knowing where a body sits is the first step—next, ask how steeply position changes per second.', deep: 'Check the live x(t) curve underneath: displacement is simply the signed vertical height of the curve relative to x = 0.' },
      { id: '2d-projectile-motion', title: 'Two-Dimensional Path Arc vs Straight Chord', obs: 'Across a curved 2D flight arc, total distance follows the bent parabola while horizontal and vertical coordinates decouple cleanly.', cont: 'Next, compare pure kinematics against what actually initiates or opposes motion along a surface.', deep: 'Projectile range equals horizontal velocity times total hang time; vertical motion alone sets time aloft.' },
      { id: '2d-free-body', title: 'Reference Forces Acting Along Motion Axis', obs: 'Resolve forward push against opposing surface friction before integrating acceleration into net displacement.', cont: 'In 3D laboratory space, verify how inertia preserves position symmetry until unbalanced forces intervene.', deep: 'Zero net force yields linear x(t) = x₀ + v·t displacement with zero curvature.' },
      { id: 'three-newtons-laws', title: '3D Track Inertia & Force-Driven Motion', obs: 'Test turning Applied Force to 0 N mid-run to observe steady unaccelerated displacement across low friction.', cont: 'Master this baseline position intuition before introducing speed, velocity, and acceleration.', deep: 'Inertial reference frames ensure Newton’s First Law holds symmetrically along any chosen axis.' }
    ],
    quiz: [
      { question: 'You walk 40 m north then 40 m south back to your doorway. What is your net displacement?', options: ['80 m', '40 m north', '0 m', '160 m'], correctIndex: 2, explanation: 'Start and finish positions coincide, so Δx = 0 m despite 80 m of distance.' },
      { question: 'Which graph feature directly gives displacement over time?', options: ['Slope of x(t)', 'Difference x(t₂) − x(t₁)', 'Y-intercept only', 'Always zero'], correctIndex: 1, explanation: 'Displacement Δx equals final coordinate minus initial coordinate.' }
    ]
  },

  'phys-velocity': {
    formula: 'v_avg = Δx / Δt   |   Speed = Distance / Δt   |   v(t) = dx/dt',
    precise: 'Speed is how fast distance is covered per second (scalar), whereas velocity specifies both speed and direction of displacement (vector).',
    medium: 'An object moving in a circle at a steady 10 m/s has constant speed yet continuously changing velocity because its compass direction rotates every instant. On an x(t) graph, instantaneous velocity equals the tangent slope.',
    deep: 'Instantaneous velocity v(t) = lim(Δt→0) Δx/Δt distinguishes average trip speed from moment-to-moment rate of progress. When velocity reverses sign, the body briefly passes through v = 0 at a turning point even though acceleration may be nonzero.',
    vars: [
      ['v_avg', 'Average Velocity', 'm/s', 'Net displacement divided by elapsed time'],
      ['|v|', 'Speed', 'm/s', 'Magnitude of velocity (never negative)'],
      ['dx/dt', 'Instantaneous Velocity', 'm/s', 'Tangent slope of position-time graph'],
      ['Δt', 'Time Interval', 's', 'Duration between velocity samples']
    ],
    example: ['A cyclist covers 300 m east in 20 s, then 100 m west in 5 s. Compare average speed and average velocity.', ['1. Total distance = 400 m in 25 s → Average speed = 400 / 25 = 16.0 m/s.', '2. Net displacement = 300 − 100 = +200 m east → Average velocity = 200 / 25 = +8.0 m/s east.'], 'Average speed = 16.0 m/s; Average velocity = +8.0 m/s east.'],
    myths: [
      ['Constant speed guarantees zero acceleration.', 'Changing direction at fixed speed—such as rounding a bend—changes the velocity vector and therefore accelerates the body.'],
      ['Average speed across two equal-distance segments is their simple arithmetic mean.', 'You spend more time on the slower segment, so you must divide total distance by total time.']
    ],
    anims: [
      { id: '2d-kinematics-motion', options: { initialMode: 'uniform' }, title: 'Constant Velocity Track & Linear x(t) Slope', obs: 'With acceleration set to zero, the velocity vector stays fixed and x(t) forms a straight diagonal line whose steepness equals speed.', cont: 'Continuing the lecture: speed alone hides turning—watch what happens to the velocity vector along a curved loop.', deep: 'Uniform velocity means the area under v(t) grows smoothly as v·t.' },
      { id: '2d-circular-motion', title: 'Speed Constant, Velocity Turning: Tangent Vectors', obs: 'Notice the green tangent arrow rotating continuously around the circle even when numerical speed remains steady.', cont: 'Next, split velocity into independent horizontal and vertical components during free flight.', deep: 'Vector subtraction v₂ − v₁ points radially inward whenever a curved path bends.' },
      { id: '2d-projectile-motion', title: 'Decoupled vₓ and v_y Velocity Components', obs: 'Watch horizontal vₓ lock steadily while vertical v_y shrinks to zero at the peak and reverses downward.', cont: 'Finally, connect velocity transfers between colliding objects via momentum conservation.', deep: 'At the projectile peak, speed reaches its nonzero minimum equal purely to vₓ.' },
      { id: '2d-collision-momentum', title: 'Velocity Exchange in Two-Body Collisions', obs: 'Track pre- and post-impact velocities when equal or unequal masses exchange linear momentum.', cont: 'You now understand how velocity behaves across 1D, circular, projectile, and collision systems.', deep: 'Relative separation speed matches approach speed in elastic collisions.' }
    ],
    quiz: [
      { question: 'On a position-time graph, what represents instantaneous velocity?', options: ['Total area', 'Steepness (slope) at that instant', 'Y-axis height alone', 'Horizontal line thickness'], correctIndex: 1, explanation: 'Velocity v = Δx/Δt corresponds directly to the slope of x(t).' },
      { question: 'Why is a car cruising a roundabout at a steady 30 km/h still accelerating?', options: ['Engine mass drops', 'Velocity direction keeps turning inward', 'Tires shrink', 'Gravity reverses'], correctIndex: 1, explanation: 'Velocity is a vector, so turning direction counts as velocity change.' }
    ]
  },

  'phys-accel': {
    formula: 'a = Δv / Δt = (v_f − v_i) / Δt   |   x = x₀ + v₀t + ½at²   |   v² = v₀² + 2aΔx',
    precise: 'Acceleration is the rate at which velocity changes over time—speeding up, slowing down (deceleration), or changing direction.',
    medium: 'When acceleration points in the same direction as velocity, the object gains speed and distance grows quadratically (½at²). When acceleration opposes velocity, speed falls linearly toward zero before reversing.',
    deep: 'Integration links all three kinematic levels: constant a produces linear velocity v(t) = v₀ + at and parabolic position x(t) = x₀ + v₀t + ½at². Eliminating t between both yields the time-independent energy kinematics relation v² = v₀² + 2aΔx.',
    vars: [
      ['a', 'Acceleration', 'm/s²', 'Velocity change per second'],
      ['v₀, v_f', 'Initial & Final Velocity', 'm/s', 'Velocities bounding time Δt'],
      ['t', 'Elapsed Time', 's', 'Interval during constant acceleration'],
      ['Δx', 'Displacement', 'm', 'Distance covered quadratically under a']
    ],
    example: ['A commuter train accelerates smoothly from 4 m/s to 22 m/s over 6.0 s. Find acceleration and displacement covered.', ['1. Compute a = (22 − 4) / 6.0 = 18 / 6.0 = 3.0 m/s².', '2. Use Δx = v₀t + ½at² = 4(6) + 0.5(3.0)(36) = 24 + 54 = 78 m.'], 'Acceleration = 3.0 m/s²; Distance = 78 m.'],
    myths: [
      ['Zero velocity guarantees zero acceleration.', 'A tossed ball stops momentarily at its top peak (v = 0) while downward acceleration g = 9.81 m/s² remains at full strength.'],
      ['Negative acceleration always means slowing down.', 'Negative acceleration means changing velocity toward the negative axis; if moving negative already, speed actually increases.']
    ],
    anims: [
      { id: '2d-kinematics-motion', options: { initialMode: 'accel' }, title: 'Uniform Acceleration Track & Parabolic x(t) Curvature', obs: 'Slide Acceleration up from 0 to 5 m/s²: the green velocity arrow lengthens linearly while x(t) bends upward into a parabola.', cont: 'Continuing the lecture: gravity is nature’s clearest constant acceleration—inspect it vertically in projectile flight.', deep: 'Each equal second adds equal increments of Δv while distance intervals climb as 1:3:5:7.' },
      { id: '2d-projectile-motion', title: 'Constant Downward Gravity Acceleration (g = 9.81 m/s²)', obs: 'Notice the red v_y vector shrinks by 9.81 m/s every second upward, crosses zero at the top, and accelerates downward.', cont: 'Next, uncover the physical cause behind acceleration: net unbalanced force acting on inertial mass.', deep: 'Air drag trims peak height and skews landing range inward compared with vacuum flight.' },
      { id: 'three-newtons-laws', title: '3D Cause of Acceleration: Net Force Divided by Mass', obs: 'Watch acceleration respond proportionally to Applied Force − Friction and inversely to Mass.', cont: 'Finally, inspect centripetal acceleration where direction changes at steady speed.', deep: 'Zero acceleration defines mechanical equilibrium even when speed is nonzero.' },
      { id: '2d-circular-motion', title: 'Centripetal Acceleration Without Speed Gain', obs: 'Even with unchanged orbital speed, inward pull bends the path continuously with a_c = v²/r.', cont: 'You now connect kinematic curves directly to dynamic forces and turning trajectories.', deep: 'Perpendicular acceleration performs zero mechanical work because kinetic energy stays unchanged.' }
    ],
    quiz: [
      { question: 'A ball tossed straight upward reaches its very top apex. What is its acceleration at that instant?', options: ['0 m/s²', '9.8 m/s² downward', '9.8 m/s² upward', 'Infinite'], correctIndex: 1, explanation: 'Gravity continuously pulls downward at g ≈ 9.81 m/s² even at v = 0.' },
      { question: 'Under constant acceleration from rest, tripling the time interval multiplies distance covered by:', options: ['3×', '6×', '9×', '1/3×'], correctIndex: 2, explanation: 'x = ½at² scales with time squared (3² = 9×).' }
    ]
  },

  'phys-newtons-laws': {
    formula: 'F_net = m · a   |   f_k = μ_k · N   |   F₁₂ = −F₂₁',
    precise: 'Newton’s three laws connect force and motion: inertia preserves constant velocity unless a net external force acts, net force equals mass times acceleration (F = ma), and forces always arise in equal-opposite interaction pairs.',
    medium: 'When you push a block along a track, static friction holds it until push exceeds threshold; once sliding, kinetic friction subtracts from applied force so acceleration follows F_net / m.',
    deep: 'In inertial frames ΣF = dp/dt; vertical force balance sets normal reaction N = mg on level tracks, fixing horizontal friction f_k = μ_k N. Reaction pairs never act on the same object, which is why objects still accelerate forward.',
    vars: [
      ['F_net', 'Net Force', 'N', 'Vector sum of push minus opposing friction'],
      ['m', 'Mass', 'kg', 'Inertial resistance to velocity change'],
      ['a', 'Acceleration', 'm/s²', 'Resulting rate F_net / m'],
      ['μ_k', 'Friction Coefficient', 'Dimensionless', 'Surface roughness factor opposing slide']
    ],
    example: ['A 5.0 kg crate sits on a flat floor (μ_k = 0.20) under a 30 N horizontal push. Find acceleration.', ['1. N = 5.0 × 9.81 = 49.05 N; kinetic friction f_k = 0.20 × 49.05 = 9.81 N.', '2. F_net = 30 − 9.81 = 20.19 N → a = 20.19 / 5.0 = 4.04 m/s².'], 'Net force = 20.2 N; Acceleration = 4.04 m/s².'],
    myths: [
      ['Moving objects need continuous force just to stay moving.', 'Inertia keeps motion steady with zero force; force is needed solely to overcome friction or accelerate.'],
      ['Equal-and-opposite Third Law forces cancel out.', 'They act on two separate bodies, so each body accelerates independently under its own net force.']
    ],
    anims: [
      { id: 'three-newtons-laws', title: '3D Dynamics Track: Inertia, Push, Mass & Friction', obs: 'Tune Applied Force, Mass, and Friction to watch real-time 3D force and velocity arrows scale dynamically.', cont: 'Continuing the lecture: freeze the 3D scene into a clean 2D Free-Body Diagram to isolate every individual force arrow.', deep: 'Zero friction makes velocity climb indefinitely under any tiny nonzero applied push.' },
      { id: '2d-free-body', title: '2D Vector Free-Body Decomposition', obs: 'Hover Gravity, Normal Reaction, Applied Push, and Friction arrows to verify horizontal vs vertical force cancellation.', cont: 'Next, see how Newton’s Third Law dictates impulse and momentum balance during impacts.', deep: 'Notice vertical balance N − mg = 0 holds regardless of horizontal drive strength on flat ground.' },
      { id: '2d-collision-momentum', title: 'Action–Reaction Impulse & Momentum Transfer', obs: 'Watch colliding bodies experience equal-magnitude opposite forces over contact duration Δt.', cont: 'Finally, connect force × displacement to work and swinging potential-kinetic energy exchange.', deep: 'Total center-of-mass momentum stays strictly invariant when no external friction interferes.' },
      { id: '3d-pendulum-energy', title: '3D Gravity & Tension Exchange in Pendulum Swing', obs: 'Observe tension acting inward toward the pivot while tangential gravity accelerates the bob toward bottom equilibrium.', cont: 'You have spanned all three Newtonian pillars from forces to vector free-body balance and energy.', deep: 'At maximum swing angle, tangential velocity touches zero even though net restoring force peaks.' }
    ],
    quiz: [
      { question: 'Doubling object mass under an identical net force changes acceleration by:', options: ['2×', '0.5×', '4×', 'Unchanged'], correctIndex: 1, explanation: 'a = F_net / m shows inverse proportionality to mass.' },
      { question: 'Where does the reaction pair to Earth pulling you down with gravity act?', options: ['On your shoes', 'Upward on planet Earth', 'Into empty air', 'It cancels inside your legs'], correctIndex: 1, explanation: 'Gravity pulls you toward Earth while you pull Earth upward with equal force.' }
    ]
  },

  'phys-friction': {
    formula: 'f_s ≤ μ_s · N   |   f_k = μ_k · N   |   F_net = F_app − f_k',
    precise: 'Friction is the tangential contact force resisting sliding between two touching surfaces, proportional to normal clamping force N and surface roughness μ.',
    medium: 'Static friction rises automatically up to threshold μ_s·N to prevent motion at rest. Once microscopic surface welds shear apart, slightly lower kinetic friction μ_k·N dissipates mechanical work steadily into surface heat.',
    deep: 'At micro-scale, even polished metal touches only at sharp asperity tips whose true contact area grows with normal load N = mg·cos θ. Fluid lubrication lowers μ by separating solid asperities on a sheared fluid film.',
    vars: [
      ['μ_s, μ_k', 'Static & Kinetic Coeffs', 'Dimensionless', 'Typically μ_s > μ_k due to static cold-welding'],
      ['N', 'Normal Force', 'N', 'Perpendicular support force pressing surfaces together'],
      ['f_k', 'Kinetic Friction', 'N', 'Opposes relative sliding velocity continuously'],
      ['E_th', 'Thermal Loss', 'J', 'Heat dissipated equal to f_k · d']
    ],
    example: ['A 10 kg cabinet rests on wood (μ_s = 0.45, μ_k = 0.30). Find threshold push to start it moving and net force once sliding at 55 N push.', ['1. N = 10 × 9.81 = 98.1 N → Max static f_s = 0.45 × 98.1 = 44.1 N.', '2. Kinetic f_k = 0.30 × 98.1 = 29.4 N → F_net = 55 − 29.4 = 25.6 N.'], 'Breakaway threshold = 44.1 N; sliding net force = 25.6 N.'],
    myths: [
      ['Friction depends strongly on how wide the flat bottom area of a crate is.', 'Microscopic contact spots scale with normal weight rather than apparent area, so area nearly cancels out on rigid surfaces.'],
      ['Friction is always unhelpful.', 'Without static friction tires would spin helplessly and shoes could not push off the ground.']
    ],
    anims: [
      { id: '2d-free-body', title: '2D Normal Clamping Force vs Opposing Friction', obs: 'Watch the opposing crimson friction vector grow proportionally when you raise roughness μ or Normal mass.', cont: 'Continuing the lecture: apply these surface clamping forces along the dynamic 3D track.', deep: 'Notice how sliding breaks only once applied drive exceeds static friction ceiling.' },
      { id: 'three-newtons-laws', title: '3D Surface Drag & Deceleration Test', obs: 'Push the block up to speed, drop drive force to zero, and adjust Friction μ to measure stopping distance.', cont: 'Next, verify on the velocity graph how constant kinetic friction produces steady linear deceleration.', deep: 'Rough tires exploit high static μ_s so braking stays controlled without skidding into lower μ_k.' },
      { id: '2d-kinematics-motion', options: { initialMode: 'accel' }, title: 'Velocity Slope Under Frictional Drag vs Ideal Glide', obs: 'Compare ideal coasting against accelerating or slowing x(t)/v(t) profiles.', cont: 'Finally, inspect how damping friction bleeds away mechanical pendulum height over cycles.', deep: 'Area lost under the energy envelope equals heat f_k · d radiated into air and surface.' },
      { id: '3d-pendulum-energy', title: '3D Energy Dissipation Through Pivot Damping', obs: 'Turn up Damping in the 3D pendulum to watch conserved swing energy decay steadily toward zero.', cont: 'You have traced friction from microscopic clamping to 3D thermal damping.', deep: 'Total Energy + Thermal Heat stays conserved even when mechanical amplitude drops.' }
    ],
    quiz: [
      { question: 'Why does anti-lock braking (ABS) stop a car shorter than locking the wheels into a skid?', options: ['Mass decreases', 'Static rolling grip (μ_s) exceeds sliding kinetic grip (μ_k)', 'Gravity triples', 'Air drag turns off'], correctIndex: 1, explanation: 'Keeping tires just shy of skidding harnesses higher static friction coefficient μ_s.' },
      { question: 'Doubling weight on a sled doubles the normal force. Friction force becomes:', options: ['Unchanged', 'Halved', 'Doubled', 'Quadrupled'], correctIndex: 2, explanation: 'f = μ·N scales directly with normal reaction N.' }
    ]
  },

  'phys-momentum': {
    formula: 'p = m · v   |   J = F · Δt = Δp   |   m₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′',
    precise: 'Linear momentum p = m·v measures how hard an object is to stop; in an isolated collision with zero external net force, total system momentum before and after impact is conserved.',
    medium: 'Changing momentum requires an impulse J = F·Δt. Crumple zones and airbags protect passengers by stretching impact time Δt, slashing peak collision force F for the same momentum change.',
    deep: 'While kinetic energy can convert into sound and heat during inelastic crunches, vector momentum m₁v₁ + m₂v₂ remains invariant whenever external forces balance—making it fundamental from billiard balls to particle accelerators.',
    vars: [
      ['p', 'Momentum', 'kg·m/s', 'Vector quantity m · v'],
      ['J', 'Impulse', 'N·s', 'Force integrated over impact duration'],
      ['e', 'Restitution Coeff.', '0 to 1', '1 = elastic bounce, 0 = sticky inelastic'],
      ['m₁, m₂', 'Colliding Masses', 'kg', 'Set recoil and post-impact share']
    ],
    example: ['A 2.0 kg glider moving right at 4.0 m/s strikes and sticks to a stationary 2.0 kg glider. Find joint speed.', ['1. Initial momentum p_i = (2.0 × 4.0) + (2.0 × 0) = +8.0 kg·m/s.', '2. Combined mass = 4.0 kg → v_f = 8.0 / 4.0 = +2.0 m/s.'], 'Shared final velocity = 2.0 m/s (half KE turns into heat/sound).'],
    myths: [
      ['Total kinetic energy is conserved in every collision.', 'Only purely elastic collisions preserve KE; sticky or denting impacts lose KE while conserving vector momentum.'],
      ['Heavier cars always exert larger force than lighter cars in head-on hits.', 'Newton’s Third Law makes contact force equal on both, though the lighter car suffers greater acceleration.']
    ],
    anims: [
      { id: '2d-collision-momentum', title: '2D Elastic vs Inelastic Momentum Conservation', obs: 'Adjust Restitution between 1.0 (Elastic) and 0.0 (Inelastic Stick) and verify Total p_total never shifts mid-impact.', cont: 'Continuing the lecture: compare impact force duration Δt with steady continuous thrust on our 3D track.', deep: 'In 0-restitution sticky mode, observe KE drop by half for equal masses while momentum locks steady.' },
      { id: 'three-newtons-laws', title: '3D Force-Time Acceleration & Mass Scaling', obs: 'See how heavier mass requires longer force duration or higher push to reach equivalent momentum p = mv.', cont: 'Next, visualize impulse vs steady push vectors around the contact zone.', deep: 'dp/dt = F_net shows force is literally the time rate of momentum delivery.' },
      { id: '2d-free-body', title: 'Impulse Boundary & External Friction Caveat', obs: 'Inspect why external friction slowly drains system momentum unless contact time Δt is rapid.', cont: 'Finish by verifying velocity-energy transformations in a non-colliding swing.', deep: 'In real air tracks, brief collision duration lets impulse dominate minor residual drag.' },
      { id: '3d-pendulum-energy', title: '3D Periodic Momentum Swings (Newton’s Cradle Analogy)', obs: 'Track peak bob momentum through the bottom equilibrium where speed maxes out before reversing.', cont: 'You now command momentum, impulse cushioning, and collision restitution.', deep: 'At swing turnaround points momentum briefly vanishes while tension & gravity reverse it smoothly.' }
    ],
    quiz: [
      { question: 'Why do car airbags reduce injury during sudden crashes?', options: ['They decrease car mass', 'They extend stop time Δt, reducing average force F for identical Δp', 'They double kinetic energy', 'They erase momentum'], correctIndex: 1, explanation: 'Since J = F·Δt = Δp, larger Δt yields smaller peak force F.' },
      { question: 'In an inelastic collision where two carts lock together, which quantity stays conserved?', options: ['Kinetic Energy only', 'Total Vector Momentum', 'Velocity magnitude sum', 'Heat energy drops'], correctIndex: 1, explanation: 'Vector momentum p_total is always conserved in isolated impacts.' }
    ]
  },

  'phys-energy': {
    formula: 'KE = ½ m v²   |   PE_g = m g h   |   W = F · d · cos θ   |   P = W / t',
    precise: 'Work transfers energy by pushing across displacement (W = F·d); Kinetic Energy belongs to motion (½mv²), Gravitational Potential Energy to height (mgh), and their sum stays conserved without friction.',
    medium: 'As a pendulum drops toward bottom center, height decreases linearly while speed squared accelerates, smoothly converting gravitational PE into KE and back again every half-swing.',
    deep: 'Power P = dW/dt = F·v measures transfer rate in Watts. Notice velocity appears squared in KE = ½mv², meaning doubling car speed quadruples braking distance under constant brake friction force.',
    vars: [
      ['KE', 'Kinetic Energy', 'J', 'Motion energy ½ m v² (scales as v²)'],
      ['PE_g', 'Potential Energy', 'J', 'Gravitational stored height energy m g h'],
      ['W', 'Mechanical Work', 'J', 'Force component parallel to displacement'],
      ['P', 'Power', 'W (J/s)', 'Energy transfer rate per second']
    ],
    example: ['A 2.0 kg pendulum bob starts 0.45 m higher at release than its lowest point. Find its bottom speed (neglecting drag).', ['1. Equate PE_top = KE_bottom: mgh = ½mv² → mass cancels.', '2. v = √(2 · 9.81 · 0.45) = √8.83 = 2.97 m/s.'], 'Peak bottom speed = 2.97 m/s independent of bob mass.'],
    myths: [
      ['Carrying a heavy suitcase level across a room performs mechanical work against gravity.', 'Lift force acts vertically perpendicular to horizontal travel (cos 90° = 0), so zero work is done against gravity.'],
      ['Doubling speed only doubles stopping distance.', 'KE grows as v², so braking work f·d requires 4× stopping distance.']
    ],
    anims: [
      { id: '3d-pendulum-energy', title: '3D Energy Conservation: Live PE ↔ KE Conversion', obs: 'Watch the height potential convert smoothly into peak bottom speed and inspect thermal loss when damping rises.', cont: 'Continuing the lecture: verify why perpendicular normal forces do zero work while horizontal push accelerates kinetic energy.', deep: 'Notice how mass cancels out of ideal swing frequency: frequency depends on √(g/L).' },
      { id: '2d-free-body', title: '2D Parallel vs Perpendicular Force Work Vectors', obs: 'Only forces aligned parallel to displacement perform positive or negative mechanical work.', cont: 'Next, contrast elastic energy conservation in collisions against inelastic heat loss.', deep: 'Kinetic friction always acts at 180° to displacement, performing negative work.' },
      { id: '2d-collision-momentum', title: 'Elastic Energy Preservation vs Inelastic Heat Loss', obs: 'Compare KE bars before and after collision when shifting Restitution from 1.0 down to 0.0.', cont: 'Close by watching applied power W/t accelerate mass along the 3D dynamics track.', deep: 'Completely sticky collisions conserve momentum while maximizing kinetic energy conversion into heat.' },
      { id: 'three-newtons-laws', title: '3D Work-Energy Track Push Integration', obs: 'Measure velocity buildup under constant applied force; notice speed climbs rapidly initially then power demands surge.', cont: 'You have unified work, gravitational potential, kinetic energy, and dissipated heat.', deep: 'Work-Energy Theorem guarantees ΔKE = W_net across curved or flat segments alike.' }
    ],
    quiz: [
      { question: 'If highway speed doubles from 40 km/h to 80 km/h, kinetic energy multiplies by:', options: ['2×', '3×', '4×', '8×'], correctIndex: 2, explanation: 'KE = ½mv² scales with speed squared (2² = 4×).' },
      { question: 'Where does a frictionless swinging pendulum reach its peak kinetic energy?', options: ['Highest left peak', 'Lowest bottom point', 'Halfway down', 'Zero everywhere'], correctIndex: 1, explanation: 'Minimum height yields minimum PE and maximum KE.' }
    ]
  },

  'phys-gravity': {
    formula: 'F_g = G · M · m / r²   |   g(r) = G · M / r²   |   v_orb = √(GM / r)',
    precise: 'Every pair of masses attracts along their center-to-center line with gravitational force proportional to their product and inversely proportional to the square of distance (1/r²).',
    medium: 'Earth satellites do not float because gravity vanishes in orbit—gravity at ISS altitude is still ~89% of surface strength! Orbits work because sideways velocity keeps the spacecraft curving around Earth at the exact rate gravity bends its fall.',
    deep: 'Equating centripetal demand mv²/r to universal gravitation GMm/r² yields orbital speed v = √(GM/r) and escape speed vₑ = √(2GM/r). Raising radius doubles distance r -> cuts pull to 1/4, slowing orbital frequency via Kepler’s Third Law T² ∝ r³.',
    vars: [
      ['G', 'Gravitational Constant', '6.67×10⁻¹¹ N·m²/kg²', 'Universal coupling constant of mass'],
      ['M, m', 'Interacting Masses', 'kg', 'Central planet and orbiting satellite'],
      ['r', 'Center-to-Center Radius', 'm', 'Distance measured between centers of mass'],
      ['v_orb', 'Circular Orbital Speed', 'm/s', 'Exact tangent speed sustaining closed orbit']
    ],
    example: ['By what factor does gravitational pull drop if a probe climbs from radius 1 Earth-radius (surface) to 3 Earth-radii?', ['1. Apply F ∝ 1/r² scaling with r = 3×.', '2. F_new / F₀ = 1 / 3² = 1/9 (≈11.1% of surface pull).'], 'Gravitational attraction drops to 1/9 its surface strength.'],
    myths: [
      ['Astronauts inside the Space Station experience zero gravity.', 'They sit in constant sideways free fall together with their capsule; gravity still exerts ~89% surface weight.'],
      ['Heavy hammers hit the Moon faster than light feathers.', 'Mass cancels out of F/m = GM/r², so all objects fall identically in vacuum.']
    ],
    anims: [
      { id: '3d-gravity-orbits', title: '3D Orbital Gravitation & Inverse-Square Force Tuning', obs: 'Slide Orbital Radius r and Central Mass M to watch gravity arrow shrink as 1/r² while tangent speed v_orb tracks √(GM/r).', cont: 'Continuing the lecture: bring gravity down to flat ground to watch its local uniform approximation.', deep: 'Notice escape velocity vₑ always equals √2 × v_orb regardless of planet mass or orbit radius.' },
      { id: '2d-projectile-motion', title: 'Local Constant-g Parabolic Free Fall Approximation', obs: 'Near Earth’s surface where height ≪ Earth radius, GM/r² simplifies to nearly uniform downward g = 9.81 m/s².', cont: 'Next, link inward gravitational force directly to circular centripetal curvature.', deep: 'Newton’s cannonball thought experiment links projectile parabolas smoothly to closed planetary orbits.' },
      { id: '2d-circular-motion', title: 'Gravity as Centripetal Force vs Tangent Inertia', obs: 'Cut the tether in circular motion to visualize what happens if gravity vanished instantaneously: straight tangent flight.', cont: 'Finally, explore how gravitational height energy trades against kinetic speed in pendulum oscillations.', deep: 'Every bound circular orbit sits in continuous free-fall balance between inertia and inward pull.' },
      { id: '3d-pendulum-energy', title: '3D Local Gravity Driven Oscillation (g-Restoring Force)', obs: 'Inspect how local g pulls the swinging bob symmetrically back toward lowest potential well.', cont: 'You now connect universal 1/r² astrodynamics to everyday surface acceleration and free fall.', deep: 'Double the orbital pendulum gravity field and period tightens by 1/√g.' }
    ],
    quiz: [
      { question: 'If a spacecraft orbits 2× farther from a planet center, gravitational force becomes:', options: ['1/2', '1/4', '2×', '1/8'], correctIndex: 1, explanation: 'Inverse-square gravity scales as 1/r², so 1/2² = 1/4.' },
      { question: 'Why don’t satellites fall straight into Earth?', options: ['Air buoys them up', 'Their sideways orbital speed curves them continuously around Earth’s curvature', 'Gravity ends at 100 km', 'Solar wind cancels gravity'], correctIndex: 1, explanation: 'Orbits are continuous sideways free fall around a curved planet.' }
    ]
  },

  'phys-circular': {
    formula: 'a_c = v² / r = ω² · r   |   F_c = m v² / r   |   v = 2π r / T',
    precise: 'An object travels in a circle at steady speed only when a net inward Centripetal Force bends its velocity vector continuously toward the center without adding sideways speed.',
    medium: 'Centripetal force is not a new mysterious force—tension, friction, or gravity must supply F_c = mv²/r. If that inward tether snaps, the object never flies radially outward; inertia carries it straight along the instantaneous tangent line.',
    deep: 'Differentiating uniform circular coordinates r(t) = (r cos ωt, r sin ωt) twice yields inward acceleration −ω²r = −(v²/r) r̂. Because velocity stays strictly perpendicular to centripetal force, F_c does zero work and speed stays constant.',
    vars: [
      ['a_c', 'Centripetal Acceleration', 'm/s²', 'Directed strictly radially toward center'],
      ['F_c', 'Centripetal Force', 'N', 'Required inward net force m v² / r'],
      ['v', 'Tangential Speed', 'm/s', 'Linear perimeter speed 2π r / T'],
      ['r', 'Turn Radius', 'm', 'Tighter curves require higher inward force']
    ],
    example: ['A 1,200 kg car rounds a flat curve of radius 40 m at 20 m/s. Find required inward tire friction.', ['1. Calculate a_c = v² / r = 20² / 40 = 400 / 40 = 10.0 m/s².', '2. Multiply by mass: F_c = 1,200 × 10.0 = 12,000 N inward.'], 'Required centripetal friction = 12,000 N.'],
    myths: [
      ['Objects spun in circles feel a real outward "centrifugal force" pushing them outward when released.', 'Cutting the string reveals zero outward push; the object moves along the tangent due to First Law inertia.'],
      ['Faster circular speed at larger radius always lowers centripetal force.', 'At fixed linear speed v, larger r reduces F_c = mv²/r; at fixed spin rate ω, larger r increases F_c = mω²r.']
    ],
    anims: [
      { id: '2d-circular-motion', title: '2D Uniform Circular Tether & Tangent Escape Test', obs: 'Adjust speed v and radius r, then click "Cut Tether" to see inertia send the mass cleanly along the tangent line.', cont: 'Continuing the lecture: see centripetal balance operating at planetary scale where gravity supplies the tether.', deep: 'Notice doubling speed quadruples centripetal tension demand (v²).' },
      { id: '3d-gravity-orbits', title: '3D Space Scale: Gravity Supplying Centripetal Hold', obs: 'Observe gravity pulling inward perpendicularly to the green velocity tangent to bend orbit smoothly.', cont: 'Next, verify the vector force diagram at any instant around a curved turn.', deep: 'Non-circular orbits trade speed and radius symmetrically whenever orbital speed differs from √(GM/r).' },
      { id: '2d-free-body', title: 'Instantaneous Radial Free-Body Snapshot', obs: 'Trace vertical support balance against radial inward friction or string tension keeping the turn curved.', cont: 'End by seeing circular tension vary through vertical pendulum swings.', deep: 'In banked highway curves, tilted Normal force provides inward F_c even on slick asphalt.' },
      { id: '3d-pendulum-energy', title: '3D Vertical Arc Centripetal Tension', obs: 'At the bottom of the pendulum arc, string tension must exceed mg so net upward pull supplies mv²/L.', cont: 'You have mastered circular dynamics from tether release to banked turns and orbital curves.', deep: 'Top-to-bottom swing speed makes maximum rod stress happen strictly at the bottom midpoint.' }
    ],
    quiz: [
      { question: 'If you whirl a stone overhead on a string and let go, which path does it follow?', options: ['Straight radially outward away from hand', 'Straight along the instantaneous tangent line', 'Spirals inward', 'Stops immediately'], correctIndex: 1, explanation: 'First Law inertia preserves its instantaneous tangent velocity vector.' },
      { question: 'Doubling car speed into the same circular corner requires how much more inward grip?', options: ['2×', '3×', '4×', '1/2×'], correctIndex: 2, explanation: 'F_c = mv²/r scales with v² (2² = 4×).' }
    ]
  },

  // ================= PHYSICS: WAVES & OPTICS =================
  'phys-wave-prop': {
    formula: 'v = f · λ   |   T = 1 / f   |   Energy ∝ A²',
    precise: 'Waves transfer energy through space or a medium without carrying bulk matter forward, governed by the universal speed relation v = f · λ linking frequency f and wavelength λ.',
    medium: 'Wavelength is the spatial crest-to-crest separation; frequency counts complete crests passing a point per second. Within a uniform medium speed v stays constant, so raising frequency squeezes crests closer together proportionally.',
    deep: 'Traveling harmonic disturbances obey y(x,t) = A sin(kx − ωt), where k = 2π/λ and ω = 2πf. Energy density scales with square of amplitude A², explaining why louder sound or brighter waves carry dramatically more power.',
    vars: [
      ['v', 'Wave Speed', 'm/s', 'Propagation speed set by medium elasticity/density'],
      ['f', 'Frequency', 'Hz', 'Cycles per second set by the wave source'],
      ['λ', 'Wavelength', 'm', 'Spatial distance per full cycle'],
      ['A', 'Amplitude', 'm', 'Peak excursion from equilibrium (Energy ∝ A²)']
    ],
    example: ['A water wave travels at 6.0 m/s with frequency 3.0 Hz. Calculate its wavelength and oscillation period.', ['1. λ = v / f = 6.0 / 3.0 = 2.0 m.', '2. T = 1 / f = 1 / 3.0 = 0.33 s.'], 'Wavelength = 2.0 m; Period = 0.33 s.'],
    myths: [
      ['Waves carry medium particles permanently from source to detector.', 'Particles merely oscillate locally while energy and phase sweep across the medium.'],
      ['Higher amplitude waves travel faster through air or string.', 'Wave speed depends on medium stiffness and tension, not amplitude (in linear media).']
    ],
    anims: [
      { id: '3d-wave-optics', title: '3D Transverse Harmonic Wave & Amplitude–Frequency Tuning', obs: 'Tune Frequency and Amplitude in 3D to confirm λ shrinks as f rises while ribbon points bob solely vertically.', cont: 'Continuing the lecture: overlap two waves together to watch crest-to-crest superposition.', deep: 'Phase velocity v_p = ω/k stays independent of A in harmonic waves.' },
      { id: '2d-wave-interference', title: '2D Two-Wave Phase Overlap & Constructive Addition', obs: 'Watch phase shift align crests into double amplitude or cancel them into calm flat line.', cont: 'Next, contrast transverse motion against longitudinal pressure oscillations in sound.', deep: 'Energy redistributes spatially between maxima and minima without vanishing overall.' },
      { id: '2d-sound-waves', title: 'Longitudinal Compressions vs Transverse Oscillations', obs: 'Watch air particles oscillate horizontally parallel to propagation rather than vertically.', cont: 'Finish by seeing how electromagnetic waves propagate across empty vacuum without any medium.', deep: 'Both longitudinal and transverse waves strictly satisfy v = f·λ.' },
      { id: '2d-em-spectrum', title: 'Electromagnetic Spectrum Across f·λ = c', obs: 'Sweep from Radio to Gamma to see wavelength shrink billions of times at fixed speed c.', cont: 'You have connected wave anatomy, interference, longitudinal sound, and EM radiation.', deep: 'Quantum energy E = hf climbs alongside frequency even though velocity c stays fixed.' }
    ],
    quiz: [
      { question: 'In the same taut rope, doubling wave frequency makes wavelength become:', options: ['Doubled', 'Halved', 'Quadrupled', 'Unchanged'], correctIndex: 1, explanation: 'With fixed speed v, f·λ = const so doubling f halves λ.' },
      { question: 'Tripling wave amplitude multiplies transported wave energy by:', options: ['3×', '6×', '9×', '1/3×'], correctIndex: 2, explanation: 'Wave intensity and energy scale as amplitude squared (3² = 9×).' }
    ]
  },

  'phys-sound': {
    formula: 'v = f · λ   |   v_steel > v_water > v_air (343 m/s)',
    precise: 'Sound consists of longitudinal mechanical pressure waves—alternating compressions and rarefactions—propagating through solids, liquids, and gases (never vacuum).',
    medium: 'A vibrating speaker cone crowds nearby molecules together (compression) then pulls back leaving low density (rarefaction). Because tightly bonded solids transmit elastic pushes far faster than sparse gas collisions, sound races nearly 15× faster in steel than air.',
    deep: 'Acoustic speed depends on bulk elasticity B and density ρ via v = √(B/ρ). Loudness tracks logarithmic decibel intensity I ∝ (ΔP)² while musical pitch correlates directly with fundamental frequency f (Hz).',
    vars: [
      ['v_air', 'Speed in 20 °C Air', '343 m/s', 'Rises slightly with higher gas temperature'],
      ['f', 'Pitch Frequency', 'Hz', 'Human hearing spans ~20 Hz to 20,000 Hz'],
      ['ΔP', 'Pressure Amplitude', 'Pa', 'Deviation above/below ambient pressure (loudness)'],
      ['λ', 'Acoustic Wavelength', 'm', 'Distance from compression peak to next peak']
    ],
    example: ['A 686 Hz tuning fork rings in 20 °C air (343 m/s). What wavelength reaches your ear?', ['1. λ = v / f = 343 / 686 = 0.50 m.'], 'Acoustic wavelength = 0.50 m (50 cm).'],
    myths: [
      ['Sound waves look like up-and-down ocean ripples in air.', 'Air molecules actually oscillate back-and-forth parallel to travel direction; the sine curve plots pressure rather than vertical position.'],
      ['Explosions thunder loudly through outer space.', 'Without gas molecules to collide, outer space carries zero audible acoustic waves.']
    ],
    anims: [
      { id: '2d-sound-waves', title: '2D Longitudinal Speaker Column & Medium Speed Test', obs: 'Switch medium between Air, Water, and Steel while watching individual particles shuffle locally yet send pressure peaks forward.', cont: 'Continuing the lecture: overlap two sound tones to hear constructive loudness and dead-spot cancellation.', deep: 'Notice air molecules stay near their equilibrium columns while high-pressure bands sweep cleanly right.' },
      { id: '2d-wave-interference', title: 'Acoustic Beats & Noise-Cancelling Interference', obs: 'Push Phase Shift to π rad (180°) to watch opposing sound pressure profiles cancel flat.', cont: 'Next, link frequency and wavelength graphically on a 3D harmonic grid.', deep: 'Active noise-canceling headphones sample external sound and invert phase by 180°.' },
      { id: '3d-wave-optics', title: '3D Amplitude (Loudness) vs Frequency (Pitch) Inspector', obs: 'Compare amplitude elevation against dense high-frequency pitch ripples.', cont: 'Finally, connect gas speed dependence to thermal molecular kinetic speed.', deep: 'Higher air temperature raises molecular thermal speed, speeding up acoustic propagation.' },
      { id: '2d-states-kinetics', title: 'Why Sound Needs Matter & Speeds Up in Dense Solids', obs: 'Inspect tightly coupled solid lattices vs fast sparse gas collisions explaining medium speed differences.', cont: 'You now connect macro acoustics to microscopic molecular collision mechanics.', deep: 'Strong intermolecular springs in solids outperform gas density inertia.' }
    ],
    quiz: [
      { question: 'Where does sound travel fastest?', options: ['Dry room air', 'Ocean water', 'Solid steel rail', 'Deep space vacuum'], correctIndex: 2, explanation: 'High elastic stiffness in solid steel transmits compressions fastest (~5,100 m/s).' },
      { question: 'How do air molecules move as a sound wave heads north?', options: ['Fly permanently north', 'Vibrate north-south locally (longitudinal)', 'Vibrate east-west', 'Move in circles'], correctIndex: 1, explanation: 'Sound is longitudinal, oscillating parallel to wave propagation.' }
    ]
  },

  'phys-reflection': {
    formula: 'θ_i = θ_r   (measured from surface Normal)',
    precise: 'Reflection bounces incident light back into its original medium with the reflected angle θ_r strictly matching the incident angle θ_i measured relative to the perpendicular Normal line.',
    medium: 'Smooth mirrors create specular reflection where parallel beams remain parallel, preserving crisp virtual images behind the glass. Rough walls create diffuse reflection by scattering rays across jagged micro-normals.',
    deep: 'Plane-mirror virtual images sit identically far behind the silvered plane as the real object sits in front, reversed front-to-back along the normal. Law of reflection follows directly from Fermat’s principle of least optical time.',
    vars: [
      ['θ_i', 'Angle of Incidence', 'Degrees (°)', 'Angle between incoming ray and Normal'],
      ['θ_r', 'Angle of Reflection', 'Degrees (°)', 'Always equal to θ_i on reflective boundary'],
      ['Normal', 'Perpendicular Axis', '90°', 'Constructed upright line from contact spot']
    ],
    example: ['A laser strikes a flat mirror at 32° relative to the flat mirror surface itself. What is θ_r from the Normal?', ['1. Convert from surface angle to Normal angle: θ_i = 90° − 32° = 58°.', '2. Law of Reflection: θ_r = θ_i = 58°.'], 'Reflected angle = 58° from the Normal.'],
    myths: [
      ['Angles are measured between the beam and the flat mirror glass.', 'Optical laws always measure angles from the perpendicular Normal line.'],
      ['Rough paper breaks the Law of Reflection.', 'Every tiny paper fiber still obeys θ_i = θ_r locally; tilted fiber orientations scramble outgoing rays smoothly.']
    ],
    anims: [
      { id: '2d-refraction-snell', options: { initialMode: 'reflection' }, title: '2D Plane Mirror Bench & Equal-Angle Symmetry', obs: 'Drag Incident Angle θ_i from 5° to 80° and watch the reflected beam lock symmetrically on the other side of the dashed Normal.', cont: 'Continuing the lecture: switch optics benches to watch rays pass across a refractive glass boundary.', deep: 'Total internal reflection acts like a flawless 100% silver mirror inside fiber cables.' },
      { id: '2d-lenses-raytrace', title: 'Curved Focusing Comparison (Mirrors vs Lenses)', obs: 'See how curved surfaces bend parallel incoming rays symmetrically toward a shared focal point F.', cont: 'Next, visualize wavefront crests reflecting in 3D phase.', deep: 'Parabolic dish antennas apply specular reflection to focus distant radio beams.' },
      { id: '3d-wave-optics', title: '3D Wavefront Phase Behavior', obs: 'Inspect how wave phase reverses upon reflecting off a denser optical boundary.', cont: 'Finally, see how electromagnetic wave spectrum bands behave across reflective coatings.', deep: 'Metals reflect visible light cleanly because free electrons reradiate the E-field wave.' },
      { id: '2d-em-spectrum', title: 'Reflective Selectivity Across EM Wavelengths', obs: 'Explore why aluminum mirrors bounce visible light yet meshes block longer radio waves.', cont: 'You have connected geometric ray symmetry with electromagnetic wavefront reflection.', deep: 'Dish surface roughness matters only when bump height nears wavelength λ.' }
    ],
    quiz: [
      { question: 'All reflection angles are officially measured with respect to the:', options: ['Mirror horizontal edge', 'Perpendicular Normal line', 'Ground floor', 'Viewer eye line'], correctIndex: 1, explanation: 'Both θ_i and θ_r are referenced from the perpendicular Normal.' },
      { question: 'If a laser hits at θ_i = 25°, what is the total angle between incoming and reflected rays?', options: ['25°', '50°', '65°', '90°'], correctIndex: 1, explanation: '25° + 25° = 50° total spread.' }
    ]
  },

  'phys-refraction': {
    formula: 'n₁ · sin(θ₁) = n₂ · sin(θ₂)   |   n = c / v_medium   |   sin(θ_c) = n₂ / n₁',
    precise: 'Refraction bends light as it crosses between transparent materials of differing optical index n because wave speed shifts across the boundary while frequency remains unchanged.',
    medium: 'Entering denser glass or water (n₂ > n₁) slows the wavefront and bends the ray closer toward the Normal line. Exiting back into air speeds the beam up and bends away—until beyond the critical angle θ_c, light traps completely inside via Total Internal Reflection.',
    deep: 'Because boundary oscillations must stay synchronized in time, wave frequency f never changes during refraction; instead wavelength compresses as λ_n = λ₀ / n. Dispersion occurs because blue light experiences slightly higher n than red light, fanning white light into a rainbow.',
    vars: [
      ['n', 'Refractive Index', '1.00–2.42', 'Speed ratio c / v (Air ≈ 1.00, Water = 1.33, Glass = 1.50)'],
      ['θ₁, θ₂', 'Incident & Refracted Angles', '°', 'Measured from Normal on each side'],
      ['θ_c', 'Critical Angle', '°', 'Threshold for Total Internal Reflection (when n₁ > n₂)']
    ],
    example: ['Light enters water (n₂ = 1.33) from air (n₁ = 1.00) at 40°. Calculate θ₂.', ['1. 1.00 · sin(40°) = 1.33 · sin(θ₂).', '2. sin(θ₂) = 0.6428 / 1.33 = 0.483 → θ₂ = arcsin(0.483) = 28.9°.'], 'Ray bends inward to 28.9° toward the Normal.'],
    myths: [
      ['Light bends away from the Normal when entering glass.', 'Slower wave speed in higher-index glass bends rays closer toward the Normal.'],
      ['Light frequency changes inside glass or water.', 'Frequency stays identical; wavelength and speed both drop by factor n.']
    ],
    anims: [
      { id: '2d-refraction-snell', options: { initialMode: 'refraction' }, title: '2D Snell Refraction Bench (Air → Glass / Diamond)', obs: 'Increase Target Index n₂ toward Diamond (2.40) and watch the blue refracted beam bend sharply closer to the Normal.', cont: 'Continuing the lecture: shape refractive boundaries into curved lenses to focus images cleanly.', deep: 'Water at n=1.33 bends light less steeply than optical crown glass at n=1.50.' },
      { id: '2d-lenses-raytrace', title: 'Curved Glass Refraction: Focal Convergence', obs: 'Double convex curvature exploits Snell’s Law at two surfaces to bring parallel rays to one crisp focal point.', cont: 'Next, see why optical wavelength shrinks inside denser media while frequency stays constant.', deep: 'Chromatic aberration happens because violet n slightly exceeds red n.' },
      { id: '3d-wave-optics', title: '3D Wavefront Wavelength Compression Overview', obs: 'Connect slowed propagation speed to tighter crest spacing inside refractive media.', cont: 'Finally, verify wavefront phase addition across thin-film interference coatings.', deep: 'Anti-reflective camera coatings tune thickness to λ/(4n) for destructive reflection.' },
      { id: '2d-wave-interference', title: 'Thin-Film Optical Path Delay Superposition', obs: 'Watch phase shift between top and bottom film reflections dictate colored rainbow interference.', cont: 'You now trace refraction from Snell ray geometry through lenses and wave coatings.', deep: 'Quarter-wave thickness produces π phase difference canceling unwanted glare.' }
    ],
    quiz: [
      { question: 'As a beam crosses from air (n=1.0) into sapphire (n=1.77), the ray bends:', options: ['Away from Normal', 'Closer toward Normal', '90° sideways', 'Backward only'], correctIndex: 1, explanation: 'Entering a higher refractive index slows light and bends it toward the Normal.' },
      { question: 'When light enters glass, which property remains unchanged?', options: ['Speed', 'Wavelength', 'Frequency', 'Ray direction'], correctIndex: 2, explanation: 'Wave frequency f is fixed by the source; speed and wavelength both shrink.' }
    ]
  },

  'phys-lenses': {
    formula: '1 / f = 1 / d_o + 1 / d_i   |   M = h_i / h_o = − d_i / d_o',
    precise: 'Lenses shape glass surfaces to converge parallel rays to a focal point (convex) or spread them apart from a virtual focus (concave), projecting magnified, reduced, real, or virtual images.',
    medium: 'Tracing just two principal rays predicts any thin lens: a parallel ray bends through focal point F, while a central ray passes straight through the optical middle without bending. Real inverted images project onto screens when objects sit outside F.',
    deep: 'Moving an object closer inside the focal distance of a convex lens switches d_i negative—creating a large upright virtual magnifying-glass image. Camera autofocus shifts lens-to-sensor spacing d_i continuously to satisfy 1/f = 1/d_o + 1/d_i.',
    vars: [
      ['f', 'Focal Length', 'm / cm', 'Positive for convex converging, negative for concave diverging'],
      ['d_o', 'Object Distance', 'm / cm', 'Distance from object to lens center'],
      ['d_i', 'Image Distance', 'm / cm', '+ real opposite side; − virtual same side'],
      ['M', 'Magnification', 'Ratio', 'Negative = inverted; |M| > 1 = enlarged']
    ],
    example: ['An object sits 30 cm in front of a +10 cm convex lens. Locate image distance and magnification.', ['1. 1/d_i = 1/10 − 1/30 = 2/30 → d_i = +15 cm (real image).', '2. M = −d_i / d_o = −15 / 30 = −0.50 (inverted, half-size).'], 'Real inverted image forms at +15 cm, magnification −0.50×.'],
    myths: [
      ['Covering half a lens crops away half the projected picture.', 'Every slice of the lens bends light from the entire scene; masking half merely dims brightness 50% while keeping the full image.'],
      ['Concave diverging lenses can project upside-down images onto walls.', 'Single diverging lenses yield strictly upright, reduced virtual images (M > 0, d_i < 0).']
    ],
    anims: [
      { id: '2d-lenses-raytrace', title: '2D Convex & Concave Principal Ray Simulator', obs: 'Drag Object Distance d_o past focal dot F to watch the real inverted image flip dramatically into an upright virtual magnifier.', cont: 'Continuing the lecture: zoom down to the glass surface itself to see why ray bending follows Snell’s Law.', deep: 'Notice magnification |M| diverges near d_o = f where outgoing rays exit parallel to focus at infinity.' },
      { id: '2d-refraction-snell', options: { initialMode: 'refraction' }, title: 'Underlying Snell Surface Bending at Lens Glass', obs: 'Every curved lens wedge simply applies n₁ sin θ₁ = n₂ sin θ₂ at steeper angles near the rim than center.', cont: 'Next, see why tiny aperture edges create wave diffraction rings limiting sharp camera focus.', deep: 'Higher-index polycarbonate eyewear achieves identical focal power with thinner edge profiles.' },
      { id: '3d-wave-optics', title: '3D Wavelength Focus & Color Dispersion Limits', obs: 'Visualize wave crests arriving cleanly when spherical glass profiles compensate edge delay.', cont: 'End by exploring circular diffraction interference limits across telescope optics.', deep: 'Thicker glass center delays central wave crests so outer rim waves arrive simultaneously at F.' },
      { id: '2d-wave-interference', title: 'Aperture Diffraction & Resolution Interference Limits', obs: 'Even perfect lenses blur point stars slightly into Airy rings due to wave interference across finite aperture width.', cont: 'You have bridged geometric ray tracing cleanly to wave refraction and diffraction limits.', deep: 'Shorter ultraviolet wavelengths permit denser microchip lithography printing.' }
    ],
    quiz: [
      { question: 'Where must an object sit for a convex magnifying glass to produce a giant upright virtual image?', options: ['Beyond 2f', 'Exactly at 2f', 'Closer than focal point F (d_o < f)', 'Infinitely far'], correctIndex: 2, explanation: 'Inside focal distance f, outgoing rays diverge slightly and extend back upright.' },
      { question: 'If half of a camera lens is covered by black tape, what happens to a photo?', options: ['Top half turns black', 'Full scene remains visible at half brightness', 'Focus doubles', 'Image turns virtual'], correctIndex: 1, explanation: 'Rays from all object parts still traverse the uncovered glass half.' }
    ]
  },

  'phys-interference': {
    formula: 'Δr = m·λ (Constructive)   |   Δr = (m + ½)·λ (Destructive)   |   d sin θ = mλ',
    precise: 'Interference occurs when two coherent waves overlap and sum algebraically (Superposition Principle): aligned crests double amplitude cleanly, while crest-plus-trough phases cancel toward stillness.',
    medium: 'When light passes through twin slits, waves arriving at path difference Δr = 0, λ, 2λ interfere constructively into bright fringes, whereas half-integer λ/2 shifts produce dark nodal lines.',
    deep: 'Young’s double-slit spacing proves light behaves as a wave; remarkably, firing single photons or electrons one-by-one still builds the identical interference pattern over time, anchoring quantum probability amplitudes.',
    vars: [
      ['Δr', 'Path Difference', 'm', 'Extra distance one wave travels over the other'],
      ['Δφ', 'Phase Difference', 'Radians (0–2π)', '0 = in-phase reinforcement; π = cancellation'],
      ['d', 'Slit Separation', 'm', 'Narrower slits fan interference fringes wider'],
      ['m', 'Fringe Order', 'Integer', '0 = central bright maximum']
    ],
    example: ['Two coherent speakers emit 1.0 m wavelength sound waves. At a point 3.5 m from Speaker A and 4.0 m from Speaker B, what happens?', ['1. Compute path difference: Δr = 4.0 m − 3.5 m = 0.5 m = ½ λ.', '2. Half-wavelength offset guarantees crest meets trough cleanly.'], 'Destructive interference (quiet nodal spot).'],
    myths: [
      ['Destructive interference permanently destroys wave energy.', 'Energy shifts laterally into brighter constructive fringes so integrated total intensity remains conserved.'],
      ['Any two flashlights produce stationary rainbow interference stripes.', 'Incoherent sources flip phase randomly trillions of times per second, washing out interference fringes.']
    ],
    anims: [
      { id: '2d-wave-interference', title: '2D Coherent Phase Shift & Fringe Superposition', obs: 'Slide Phase Shift smoothly toward 3.14 rad (π) to witness two identical amber and blue waves erase cleanly into flat green.', cont: 'Continuing the lecture: inspect single wave geometry in 3D before testing real acoustic & photon wave cases.', deep: 'Total superposition y_net(x,t) = y₁ + y₂ holds rigorously for linear waves.' },
      { id: '3d-wave-optics', title: '3D Frequency Scaling of Fringe Spacing', obs: 'Watch shorter wavelength (higher f) squeeze oscillations closer—just as blue double-slit fringes cluster tighter than red.', cont: 'Next, verify how acoustic interference creates dead acoustic corners in halls.', deep: 'Visible fringes expand linearly with wavelength λ.' },
      { id: '2d-sound-waves', title: 'Acoustic Longitudinal Standing Waves & Nodal Spots', obs: 'Compare air compression bands where reflected longitudinal tones reinforce or deaden.', cont: 'Finally, connect double-slit wave interference to single-photon quantum behavior.', deep: 'Harmonic pipe instruments resonate solely at wavelengths matching node boundary conditions.' },
      { id: '2d-quantum-photoelectric', title: 'Quantum Duality: Photon Interference Meets Particle Quanta', obs: 'Even light that exhibits double-slit interference transfers energy in discrete photon lumps hf at detectors.', cont: 'You have explored interference across water, sound, laser slits, and quantum photons.', deep: 'Wave amplitude squared predicts where each discrete particle quantum is likeliest to land.' }
    ],
    quiz: [
      { question: 'Two identical waves arrive 180° (π radians / λ/2) out of phase. Their net amplitude becomes:', options: ['Doubled', 'Halved', 'Zero (Cancelled)', 'Quadrupled'], correctIndex: 2, explanation: 'Crest aligns directly with trough, producing destructive cancellation.' },
      { question: 'What proves light acts as a wave in Young’s double-slit setup?', options: ['Shadows stay razor sharp', 'Alternating bright and dark interference fringes', 'Light heats black paper', 'Gravity bends beams'], correctIndex: 1, explanation: 'Only waves exhibit spatial constructive and destructive fringes.' }
    ]
  },

  'phys-em-waves': {
    formula: 'c = f · λ = 3.00 × 10⁸ m/s   |   E = h · f   |   E ⟂ B ⟂ v',
    precise: 'Electromagnetic waves are self-propagating transverse oscillations of perpendicular Electric (E) and Magnetic (B) fields traveling across empty vacuum at universal speed c = 3.00 × 10⁸ m/s.',
    medium: 'Unlike sound, electromagnetic radiation needs zero air or matter: changing E generates changing B, which regenerates E forward indefinitely. Radio, visible light, X-rays, and Gamma rays differ purely in frequency f and wavelength λ.',
    deep: 'Maxwell’s equations predict electromagnetic wave speed strictly from vacuum constants c = 1/√(μ₀ε₀). Across the continuous spectrum, lower frequencies reflect easily off conductive antennas for wireless comms while ultraviolet and gamma photons pack ionizing energy E = hf.',
    vars: [
      ['c', 'Vacuum Speed', '3.00×10⁸ m/s', 'Shared speed across all EM bands in free space'],
      ['f', 'Frequency', 'Hz', 'Ranges from kHz (radio) to 10²⁰ Hz (gamma)'],
      ['λ', 'Wavelength', 'm', 'Spans kilometers (radio) to femtometers (gamma)'],
      ['E, B', 'Field Vectors', 'V/m, T', 'Mutually orthogonal fields oscillating in phase']
    ],
    example: ['An FM station broadcasts at 100 MHz (1.0 × 10⁸ Hz). Compute its radio wavelength.', ['1. λ = c / f = (3.00 × 10⁸) / (1.00 × 10⁸) = 3.00 m.'], 'Radio wavelength = 3.00 meters.'],
    myths: [
      ['X-rays travel faster through empty space than radio signals.', 'All electromagnetic bands traverse vacuum at the identical speed ceiling c.'],
      ['Radio signals are sound waves floating in air.', 'Radio waves are transverse EM field oscillations converted into audio sound only inside your receiver speaker.']
    ],
    anims: [
      { id: '2d-em-spectrum', title: '2D EM Spectrum Bands & Orthogonal E/B Oscillation', obs: 'Sweep across Radio, IR, Visible, UV, and Gamma while watching E and B stay orthogonal at constant propagation speed c.', cont: 'Continuing the lecture: inspect 3D transverse propagation and see Faraday induction behind E ↔ B.', deep: 'Higher frequency gamma rays demand zero speed boost—just vastly tighter spatial field cycles.' },
      { id: '3d-wave-optics', title: '3D Transverse Oscillation Dynamics', obs: 'Tune frequency and observe sinusoidal wave propagation perpendicular to field displacement.', cont: 'Next, explore the Faraday mechanism explaining how changing B induces E.', deep: 'Polarizing sunglasses filter light by absorbing one E-field orientation.' },
      { id: '3d-em-induction', title: '3D Faraday Induction: How Changing Flux Sustains E-Fields', obs: 'Push magnet flux through the coil to witness magnetic change inducing circulating electric EMF directly.', cont: 'Close with how high-frequency EM photons eject electrons quantum-by-quantum.', deep: 'Maxwell extended Faraday induction by adding displacement current so fields regenerate in free space.' },
      { id: '2d-quantum-photoelectric', title: 'High-Frequency Photon Threshold at Quantum Scale', obs: 'See why UV knocks electrons free while lower-frequency red radiation cannot overcome metal Φ.', cont: 'You have unified Maxwell’s EM spectrum with field induction and photon quanta.', deep: 'Ionizing biological damage begins above ultraviolet frequencies where hf exceeds molecular bond energies.' }
    ],
    quiz: [
      { question: 'How do infrared, visible light, and X-rays compare in empty space speed?', options: ['X-rays move fastest', 'Radio moves fastest', 'All travel identically at c ≈ 3×10⁸ m/s', 'Visible light stops in vacuum'], correctIndex: 2, explanation: 'All electromagnetic radiation shares exact vacuum speed c.' },
      { question: 'In an EM wave, how are E-field, B-field, and travel direction aligned?', options: ['All parallel', 'All three mutually perpendicular (90°)', 'Random', 'Circular only'], correctIndex: 1, explanation: 'E, B, and velocity v form a mutually orthogonal triad.' }
    ]
  },

  // ================= PHYSICS: ELECTRICITY & MAGNETISM =================
  'phys-charge': {
    formula: 'q = n · e (e = 1.602×10⁻¹⁹ C)   |   F = k · |q₁ · q₂| / r²',
    precise: 'Electric charge is a conserved, quantized property (+ or −) carried by protons and electrons; like charges repel while opposite charges attract with Coulomb force shrinking as 1/r².',
    medium: 'Rubbing insulators transfers outer electrons—never nucleus protons—leaving one object negatively charged and the other positively charged with identical magnitude. Because q = n·e, net charge always changes in discrete electron steps.',
    deep: 'Coulomb’s constant k = 8.99 × 10⁹ N·m²/C² reveals electric forces vastly dwarf gravity inside atoms (~10³⁹× stronger between two protons). Grounding discharges excess charge smoothly by sharing across huge planetary capacitance.',
    vars: [
      ['q', 'Net Charge', 'Coulombs (C)', 'Quantized integer multiples of e = 1.602×10⁻¹⁹ C'],
      ['k', 'Coulomb Constant', '8.99×10⁹ N·m²/C²', 'Electrostatic proportionality scale'],
      ['r', 'Separation Distance', 'm', 'Halving r quadruples electrostatic pull/push'],
      ['F', 'Coulomb Force', 'N', 'Equal & opposite along center line']
    ],
    example: ['Two +2.0 μC charges sit 0.30 m apart. Compute repulsive electrostatic force.', ['1. F = (8.99×10⁹)(2.0×10⁻⁶)(2.0×10⁻⁶) / (0.30)².', '2. Numerator = 0.036; Denominator = 0.09 → F = 0.40 N repulsive.'], 'Repulsive force = 0.40 N pushing apart.'],
    myths: [
      ['Friction creates brand-new positive protons out of nowhere.', 'Total charge stays conserved; loose outer electrons simply transfer from one surface to the other.'],
      ['Protons rush through copper wires in everyday circuits.', 'Atomic nuclei stay locked in metal lattices; free conduction electrons carry metallic current.']
    ],
    anims: [
      { id: '2d-coulomb-charges', title: '2D Coulomb Attraction & Repulsion Calculator', obs: 'Flip q₁ and q₂ signs or compress separation r to watch interaction forces flip and scale by 1/r².', cont: 'Continuing the lecture: trap opposite charges across parallel plates inside a uniform field capacitor.', deep: 'Even neutral paper bits get pulled by charged combs via microscopic charge polarization.' },
      { id: '2d-capacitor-field', title: '2D Separated Plate Charge Storage & Uniform Field', obs: 'Watch +Q and −Q build symmetrically across parallel conductive plates when voltage rises.', cont: 'Next, look inside a single neutral atom to see where quantized + and − charges reside.', deep: 'Plate isolation holds separated charge intact even after disconnecting voltage.' },
      { id: 'three-atom', title: '3D Atomic Source of Quantized Charge (Protons vs Electrons)', obs: 'Compare massive positive core protons locked in center against mobile outer valence electrons.', cont: 'Finish by letting mobile charges drift cleanly as electric current.', deep: 'Losing one valence electron forms a +1 cation; gaining one forms a −1 anion.' },
      { id: '2d-iv-power-curve', title: 'Steady Charge Flow Rate (Amperes = Coulombs / Second)', obs: 'See how continuous potential pushes mobile charge carriers steadily through resistance.', cont: 'You have spanned electrostatics from discrete electrons to Coulomb forces and flowing charge.', deep: 'One Ampere corresponds to 6.24 × 10¹⁸ electrons crossing a wire slice every second.' }
    ],
    quiz: [
      { question: 'Why is rubbing plastic positive-charged actually a transfer of electrons?', options: ['Protons evaporate easily', 'Electrons sit loosely in outer shells while protons are bound in nuclei', 'Neutrons carry + charge', 'Plastic creates protons'], correctIndex: 1, explanation: 'Electrons transfer easily across surfaces while nuclei stay anchored.' },
      { question: 'Tripling separation distance between two charges changes force to:', options: ['1/3', '1/6', '1/9', '9×'], correctIndex: 2, explanation: '1/r² scaling gives 1/3² = 1/9.' }
    ]
  },

  'phys-efield': {
    formula: 'E = F / q = k · Q / r²   |   E_uniform = V / d',
    precise: 'An Electric Field maps the electrostatic force per unit positive test charge (N/C or V/m) existing in space around charged objects, pointing away from + and toward −.',
    medium: 'Rather than mysterious action-at-a-distance, every source charge Q alters surrounding space first; any second charge q placed at point P simply feels local field force F = q·E. Field line density visually represents strength.',
    deep: 'Inside parallel plates held at voltage ΔV separated by d, field lines stay strictly parallel and uniform E = ΔV/d. Moving a positive charge against E stores electrostatic potential energy q·ΔV just as lifting mass stores mgh.',
    vars: [
      ['E', 'Electric Field', 'N/C or V/m', 'Vector force per +1 C test charge'],
      ['V', 'Potential Difference', 'Volts (V)', 'Work per Coulomb pushing across field'],
      ['d', 'Plate Spacing', 'm', 'Sets uniform gradient V / d'],
      ['F', 'Force on Charge', 'N', 'F = q·E (+ along E, − opposite E)']
    ],
    example: ['Parallel plates spaced 0.02 m apart hold 100 V. Find electric field and force on a +2 nC dust speck.', ['1. E = V / d = 100 / 0.02 = 5,000 V/m.', '2. F = q·E = (2×10⁻⁹)(5,000) = 1.0×10⁻⁵ N.'], 'Field = 5,000 V/m; Force = 10 μN toward negative plate.'],
    myths: [
      ['Electric field lines are physical strings pulling charges.', 'Field lines are directional maps of invisible force vectors; closely spaced lines signal intense field strength.'],
      ['A strong electric field requires a moving charge to exist.', 'Static charges sustain permanent electrostatic fields around themselves.']
    ],
    anims: [
      { id: '2d-capacitor-field', title: '2D Uniform Electric Field Arrows Between Plates', obs: 'Tune Plate Voltage and Gap d to see E = V/d vector arrows intensify between opposite surfaces.', cont: 'Continuing the lecture: compare uniform parallel fields with radial 1/r² fields around isolated point charges.', deep: 'Metal cages block external fields by rearranging surface electrons until internal E cancels to zero.' },
      { id: '2d-coulomb-charges', title: '2D Radial Point-Charge Field Decay (1/r²)', obs: 'Observe field symmetry around + and − charges spreading outward spherically in space.', cont: 'Next, see how changing magnetic flux induces swirling non-conservative electric fields.', deep: 'Zero closed electric field lines exist for static charges; loops arise only during magnetic changes.' },
      { id: '3d-em-induction', title: '3D Induced Electric Field Circulating Inside Coil', obs: 'Move magnet through wire turns to generate induced electromotive E-field driving current without a battery.', cont: 'Connect electric field pressure inside wires to drifting current and circuit power.', deep: 'Induced electric fields drive generators and transformers worldwide.' },
      { id: '2d-iv-power-curve', title: 'Electric Field Inside Wires Driving Drift Current', obs: 'Battery voltage establishes weak uniform E along circuit wires pushing free electrons continuously against resistance.', cont: 'You have connected static plate fields, radial point fields, induced loops, and wire current.', deep: 'Voltage drop equals line integral of E along the conductor.' }
    ],
    quiz: [
      { question: 'What direction does an electric field line point by convention?', options: ['From negative toward positive', 'Direction a positive (+1 C) test charge is pushed', 'Direction electrons float', 'Always vertically downward'], correctIndex: 1, explanation: 'E points outward from + toward − (path of + test charge).' },
      { question: 'Halving gap distance between capacitor plates at fixed voltage makes electric field strength:', options: ['Halved', 'Doubled', 'Unchanged', 'Zero'], correctIndex: 1, explanation: 'E = V/d doubles when d cuts in half at fixed V.' }
    ]
  },

  'phys-voltage-current': {
    formula: 'V = W / Q   |   I = ΔQ / Δt   |   P = V · I',
    precise: 'Voltage (Volts) is electrical potential energy per unit charge pushing electrons forward, whereas Current (Amperes) measures how many Coulombs of charge pass through a wire slice each second.',
    medium: 'Think of Voltage as water-pump pressure and Current as flow rate in liters/sec. A high-voltage source creates potential pressure even across an open switch, yet zero current flows until a closed conductive loop closes.',
    deep: 'Conduction electrons drift slowly (~0.1 mm/s) inside copper, colliding constantly with thermal metal ions, yet closing a switch propagates the guiding electric field at near light speed—setting every electron along the entire loop moving simultaneously.',
    vars: [
      ['V', 'Voltage (EMF)', 'Volts (J/C)', 'Energy supplied or dropped per Coulomb'],
      ['I', 'Current', 'Amperes (C/s)', 'Rate of net charge flow past cross-section'],
      ['Q', 'Charge Flown', 'Coulombs (C)', 'Total electrons moved over interval t'],
      ['P', 'Power', 'Watts (J/s)', 'Energy rate delivered P = V · I']
    ],
    example: ['A 9.0 V battery pushes 2.0 A through a lamp for 30 s. Find charge transferred and energy delivered.', ['1. Q = I · t = 2.0 × 30 = 60 C.', '2. Energy W = V · Q = 9.0 × 60 = 540 J (or P·t = 18 W × 30 s).'], 'Charge moved = 60 C; Energy = 540 J.'],
    myths: [
      ['High voltage automatically equals deadly current in any situation.', 'Touch static shock can reach 10,000 V yet carry negligible sustained charge and milliamps; resistance and source capacity determine actual current.'],
      ['Current slows down gradually after passing through a resistor.', 'Steady loop current stays equal entering and leaving every series element; voltage drops across loads while charge flow rate stays conserved.']
    ],
    anims: [
      { id: 'three-circuit', title: '3D Closed Loop Current Speed vs Open Switch Cutoff', obs: 'Flip the circuit switch and raise Battery Voltage to watch glowing conduction flow respond instantaneously across the whole loop.', cont: 'Continuing the lecture: plot Voltage vs Current linearly to quantify resistance slope and power Watts.', deep: 'Opening the switch breaks loop continuity everywhere at once, dropping I to 0.00 A despite active 12 V pressure.' },
      { id: '2d-iv-power-curve', title: '2D Voltage–Current Line & Wattage Area', obs: 'Read current I proportional to V along fixed resistor load lines and watch power rectangle P = V·I grow.', cont: 'Next, compare how parallel and series wires split voltage vs split current.', deep: 'Slope 1/R quantifies electrical conductance.' },
      { id: '2d-series-parallel', title: 'Voltage Dividing vs Current Branching', obs: 'Toggle Series vs Parallel to verify why parallel paths pull double current under identical battery voltage.', cont: 'Finish by comparing steady DC circuits against charging capacitor transient buildup.', deep: 'Kirchhoff’s junction rule states sum of incoming currents equals outgoing currents.' },
      { id: '2d-capacitor-field', title: 'Transient Charging Current vs Static Voltage Hold', obs: 'See why a capacitor acts like an open circuit once fully charged to supply V.', cont: 'You now master voltage push, ampere flow, series/parallel branching, and capacitive storage.', deep: 'Displacement current inside changing plate E-fields bridges gaps briefly for AC signals.' }
    ],
    quiz: [
      { question: 'How many Joules of energy does 1 Volt impart to 1 Coulomb of charge?', options: ['0.5 J', '1.0 J', '10 J', '1.6×10⁻¹⁹ J'], correctIndex: 1, explanation: 'By definition, 1 Volt = 1 Joule / 1 Coulomb.' },
      { question: 'Before flipping a light switch ON, what exists at the outlet contacts?', options: ['Current flows continuously', 'Voltage potential exists with zero current flow', 'Neither exists', 'Electrons evaporate'], correctIndex: 1, explanation: 'Voltage pressure waits across open terminals; closed continuity enables current.' }
    ]
  },

  'phys-resistance': {
    formula: 'R = V / I   |   R = ρ · L / A   |   P_heat = I² · R',
    precise: 'Electrical resistance measures how strongly a conductor opposes current flow (Ohms Ω), converting electrical work into thermal lattice vibration heat P = I²R.',
    medium: 'Just as long narrow hallways crowd runners more than short wide corridors, conductor resistance climbs proportionally with length L and inverse area 1/A (R = ρL/A). Heating a metal wire vibrates atoms harder, scattering drifting electrons more often and raising resistance.',
    deep: 'Ohmic materials hold constant V/I ratio across operating range; filaments and diodes behave non-ohmically because self-heating or semiconductor barriers curve the I–V graph. High-voltage grids step V up so transmitted current I drops, cutting I²R wire heat exponentially.',
    vars: [
      ['R', 'Resistance', 'Ohms (Ω)', 'Voltage drop required per Ampere of current'],
      ['ρ', 'Resistivity', 'Ω·m', 'Material property (Copper low, Nichrome high, Glass huge)'],
      ['L, A', 'Length & Cross Area', 'm, m²', 'Long thin wires resist strongly'],
      ['I²R', 'Joule Heat Rate', 'Watts (W)', 'Thermal dissipation rising steeply with I²']
    ],
    example: ['A heater element carries 4.0 A across 30 Ω. Find thermal wattage and voltage required.', ['1. Voltage V = I · R = 4.0 × 30 = 120 V.', '2. Power P = I² · R = 16 × 30 = 480 W.'], 'Supply = 120 V; Heat output = 480 W.'],
    myths: [
      ['Copper wire has literally zero resistance at room temperature.', 'Copper has very low resistivity ρ, yet long extension cords or starter cables still drop voltage under heavy current.'],
      ['Higher resistor Ohm value always means more heat.', 'At fixed Voltage (P = V²/R), larger R lowers current so much that heat output drops! Only at fixed Current (P = I²R) does larger R heat more.']
    ],
    anims: [
      { id: '2d-iv-power-curve', title: '2D I–V Slope & Quadratic Joule Heating (P = I²R)', obs: 'Crank up Resistance slider to flatten the I–V slope and watch current fall under fixed Voltage.', cont: 'Continuing the lecture: view how resistor load temperature and brightness respond inside a 3D loop.', deep: 'Ohmic linearity preserves fixed gradient V/I across the sweep.' },
      { id: 'three-circuit', title: '3D Resistor Load Thermal Glow & Drift Slowdown', obs: 'Lower resistance in 3D to flood the loop with fast current vs high R throttling flow.', cont: 'Next, wire two resistors side-by-side vs end-to-end to change effective circuit R_eq.', deep: 'High current makes the 3D resistor glow brighter as dissipated I²R climbs.' },
      { id: '2d-series-parallel', title: 'Combined Series vs Parallel Resistance Rules', obs: 'Notice adding a parallel resistor cuts R_eq below the smallest branch while series sums R₁ + R₂.', cont: 'Look microscopically at crystal vibrations scattering drifting electrons.', deep: 'Parallel branches effectively widen total conductor cross-section A.' },
      { id: '2d-states-kinetics', title: 'Thermal Lattice Agitation Underlying Metal Resistance', obs: 'Raise temperature K to watch lattice vibration grow—explaining why hotter metal wires scatter electrons harder.', cont: 'You now connect macroscopic Ohms to geometry, networks, and thermal phonon scattering.', deep: 'Superconductors cool below critical temperature T_c where electrical resistance plunges strictly to zero.' }
    ],
    quiz: [
      { question: 'Doubling wire length while keeping thickness identical makes resistance:', options: ['Halved', 'Doubled', 'Quadrupled', 'Unchanged'], correctIndex: 1, explanation: 'R = ρL/A is directly proportional to length L.' },
      { question: 'Adding a second resistor in parallel with an existing bulb makes total circuit current:', options: ['Drop', 'Increase because extra path lowers R_eq', 'Drop to zero', 'Stay fixed'], correctIndex: 1, explanation: 'Parallel wiring adds another current pathway and lowers equivalent R_eq.' }
    ]
  },

  'phys-ohms-law': {
    formula: 'V = I · R   |   P = V · I = I² · R   |   R_series = R₁ + R₂',
    precise: 'Ohm’s Law relates circuit Voltage, Current, and Resistance linearly (I = V / R), predicting exact branch flow and power dissipation P = V·I around a complete closed loop.',
    medium: 'Voltage pushes free electrons around a closed conductive path while load resistance limits drift speed and transforms electrical energy into light and heat. Increasing battery voltage lifts current proportionally if R holds constant.',
    deep: 'Kirchhoff’s Loop Rule guarantees total voltage rise from batteries equals summed I·R drops across every passive load. Non-ohmic devices such as incandescent filaments curve downward on I–V plots as white-hot temperature increases resistance.',
    vars: [
      ['V', 'Voltage', 'Volts (V)', 'Potential push across resistor terminals'],
      ['I', 'Current', 'Amperes (A)', 'Charge flow rate (V / R)'],
      ['R', 'Resistance', 'Ohms (Ω)', 'Opposition constant for ohmic conductors'],
      ['P', 'Power', 'Watts (W)', 'Energy converted to heat/light per second']
    ],
    example: ['A 12 V supply powers a 6 Ω lamp. Compute current, power, and 10 s energy.', ['1. I = 12 / 6 = 2.00 A.', '2. P = 12 × 2.00 = 24.0 W; Energy = 24 × 10 = 240 J.'], 'I = 2.00 A, Power = 24.0 W, Energy = 240 J.'],
    myths: [
      ['Electrons vanish inside light bulbs.', 'Same current leaves the bulb as enters; energy drops across voltage potential, not particle count.'],
      ['Ohm’s Law applies to every semiconductor and diode.', 'Diodes and LEDs turn on sharply past threshold ~0.7–2 V and are strongly non-ohmic.']
    ],
    anims: [
      { id: 'three-circuit', title: '3D Live DC Circuit Loop, Switch & Glowing Load', obs: 'Control Voltage, Resistance, and the toggle Switch to see live drift velocity and resistor glow respond immediately.', cont: 'Continuing the lecture: sweep Voltage continuously across the resistor to plot its characteristic I–V curve.', deep: 'Watch electrons resume drifting simultaneously around every wire corner upon closing the switch.' },
      { id: '2d-iv-power-curve', title: '2D Characteristic I–V Line & Power Dissipation', obs: 'Observe straight-line slope (1/R) and read real-time Joule Watts P = V·I.', cont: 'Next, scale single-resistor Ohm’s Law up to combined Series and Parallel circuits.', deep: 'Any bend in an experimental I–V graph exposes heating or non-ohmic behavior.' },
      { id: '2d-series-parallel', title: 'Multi-Resistor Series/Parallel Ohm Calculations', obs: 'Apply I = V/R_eq globally then resolve individual branch currents or series voltage drops.', cont: 'Close by introducing reactive charge-storing capacitors alongside resistors.', deep: 'Parallel voltage stays fixed at 12 V across both branches regardless of individual Ω.' },
      { id: '2d-capacitor-field', title: 'Adding Capacitive Storage to Resistor Loops', obs: 'See how stored charge Q = C·V sets initial voltage opposition during RC charging.', cont: 'You now master Ohm’s Law from single loads to multi-branch topologies and RC circuits.', deep: 'Time constant τ = R·C governs exponential charging speed.' }
    ],
    quiz: [
      { question: '12 V across 4 Ω produces how much circuit current?', options: ['48 A', '3.0 A', '0.33 A', '8.0 A'], correctIndex: 1, explanation: 'I = 12 V / 4 Ω = 3.0 A.' },
      { question: 'If current through a 5 Ω heater doubles, heat wattage multiplies by:', options: ['2×', '4×', '0.5×', '1×'], correctIndex: 1, explanation: 'P = I²R grows with current squared (2² = 4×).' }
    ]
  },

  'phys-circuits': {
    formula: 'Series: R_eq = R₁ + R₂ (same I)   |   Parallel: 1/R_eq = 1/R₁ + 1/R₂ (same V)',
    precise: 'Electrical circuits arrange loads in Series (one shared current path whose voltages add) or Parallel (shared voltage across multiple current branches whose currents add).',
    medium: 'Because household outlets wire in parallel, turning off one bedroom lamp never cuts power to the kitchen fridge—and adding extra appliances raises total breaker current. Breaking a single series link, conversely, kills the entire loop.',
    deep: 'Kirchhoff’s Current Law (ΣI_in = ΣI_out, charge conservation) and Voltage Law (ΣV_loop = 0, energy conservation) systematically solve arbitrary multi-loop mesh networks, bridge circuits, and internal battery voltage sag under heavy draw.',
    vars: [
      ['R_eq', 'Equivalent Resistance', 'Ω', 'Single load drawing identical total source current'],
      ['I_branch', 'Branch Current', 'A', 'Higher through the lower-resistance parallel path'],
      ['V_drop', 'Voltage Share', 'V', 'Larger across the higher-resistance series load'],
      ['P_tot', 'Total Circuit Power', 'W', 'V_source × I_total summed over every resistor']
    ],
    example: ['Wire 4 Ω and 6 Ω in parallel across a 12 V battery. Find branch currents and R_eq.', ['1. I₁ = 12/4 = 3.0 A; I₂ = 12/6 = 2.0 A → I_tot = 5.0 A.', '2. R_eq = 12 / 5.0 = 2.40 Ω (less than 4 Ω).'], 'R_eq = 2.40 Ω; total draw = 5.0 A.'],
    myths: [
      ['Electricity takes ONLY the lowest-resistance path in parallel.', 'Current splits across ALL closed branches inversely proportional to resistance; zero current travels only through open paths.'],
      ['Adding another parallel appliance increases circuit resistance.', 'Each new branch opens another flow lane, lowering total equivalent resistance R_eq and increasing source draw.']
    ],
    anims: [
      { id: '2d-series-parallel', title: '2D Series Loop vs Parallel Kirchhoff Branching', obs: 'Switch topologies to watch electrons split asymmetrically by branch Ω while parallel voltage stays equal.', cont: 'Continuing the lecture: inspect 3D physical wiring & switch interruption around an ohmic loop.', deep: 'Parallel 1/R_eq formula generalizes cleanly to arbitrary N appliances on one house breaker.' },
      { id: 'three-circuit', title: '3D Single Loop Reference Voltage & Current Baseline', obs: 'Verify global V/I behavior when all parallel reductions collapse into one effective R_eq.', cont: 'Next, inspect total power draw vs supply voltage on the characteristic curve.', deep: 'Excess total parallel current trips household thermal breakers.' },
      { id: '2d-iv-power-curve', title: 'Total Load Characteristic & Overload Power Threshold', obs: 'Track total wattage P = V²/R_eq rising steeply as parallel loads drop R_eq.', cont: 'Finish by seeing how smoothing capacitors stabilize DC supply rails.', deep: 'Real batteries include tiny internal resistance r_int causing terminal voltage sag V − I·r_int.' },
      { id: '2d-capacitor-field', title: 'Bypass Capacitor Smoothing Across Supply Rails', obs: 'See how parallel capacitors store reserve charge to hold rail voltage steady during brief current spikes.', cont: 'You have mastered multi-path Kirchhoff analysis and real network stability.', deep: 'Decoupling capacitors sit directly across microchip power pins.' }
    ],
    quiz: [
      { question: 'Why are car headlights wired in parallel rather than series?', options: ['Higher wire cost', 'If one bulb burns out, the second stays bright at full voltage', 'Uses double batteries', 'Lowers brightness'], correctIndex: 1, explanation: 'Parallel independence preserves 12 V across every remaining working lamp.' },
      { question: 'Putting two identical 10 Ω resistors in parallel gives equivalent resistance:', options: ['20 Ω', '10 Ω', '5 Ω', '100 Ω'], correctIndex: 2, explanation: 'Two equal paths halve total opposition: 10 / 2 = 5 Ω.' }
    ]
  },

  'phys-capacitors': {
    formula: 'C = Q / V = ε · A / d   |   E_stored = ½ C V²',
    precise: 'A capacitor stores electrical energy directly in an electric field by holding equal and opposite charges (+Q and −Q) across two conductive plates separated by an insulator.',
    medium: 'Widening plate area A or squeezing plate gap d closer boosts capacitance C because opposite plate charges stabilize each other more strongly. A dielectric insulator further multiplies capacitance κ-fold while preventing sparks.',
    deep: 'Unlike batteries storing energy slowly via chemical reactions, capacitors release huge pulse currents in microseconds and block steady DC once charged while passing high-frequency AC signals cleanly (X_C = 1 / 2πfC).',
    vars: [
      ['C', 'Capacitance', 'Farads (F)', 'Charge stored per Volt across plates'],
      ['Q', 'Plate Charge', 'Coulombs (C)', '+Q on positive plate, −Q on opposite plate'],
      ['d', 'Gap Distance', 'm', 'Closer gap raises C and field strength E = V/d'],
      ['U', 'Stored Energy', 'Joules (J)', 'Electrostatic potential energy ½ C V²']
    ],
    example: ['A 200 μF camera flash capacitor charges to 300 V. Calculate stored energy and charge.', ['1. Q = C·V = (200×10⁻⁶)(300) = 0.060 C.', '2. E = ½ C V² = 0.5(200×10⁻⁶)(90,000) = 9.0 J released in milliseconds.'], 'Charge = 60 mC; Energy = 9.0 J flash burst.'],
    myths: [
      ['A capacitor holds net overall electric charge.', 'One plate holds +Q and the other −Q, so net capacitor charge totals zero; what it holds is charge separation and field energy.'],
      ['Air gap conducts electrons steadily once charged.', 'Once Q = C·V finishes building up, DC steady-state current drops completely to zero.']
    ],
    anims: [
      { id: '2d-capacitor-field', title: '2D Parallel-Plate Charge Separation & E-Field Storage', obs: 'Shrink Gap d or raise Voltage V to watch Q, uniform field lines, and stored energy ½CV² climb live.', cont: 'Continuing the lecture: review the underlying point-charge Coulomb force locking +Q and −Q across the gap.', deep: 'Dielectric dipoles align opposite to the plate field, lowering voltage per unit charge and boosting C.' },
      { id: '2d-coulomb-charges', title: 'Opposite-Plate Electrostatic Pull Holding Charge Density', obs: 'Closer opposite charges attract more strongly, allowing more charge to accumulate per Volt.', cont: 'Next, inspect how capacitors interact alongside resistors in series/parallel networks.', deep: 'Parallel capacitors sum cleanly (C_tot = C₁ + C₂) because effective plate area adds.' },
      { id: '2d-series-parallel', title: 'Capacitor Integration Inside Multi-Branch Networks', obs: 'Trace charging pathways and transient voltage sharing across loads.', cont: 'Close by watching steady DC resistance compared to charging transients.', deep: 'Time constant τ = R·C sets 63.2% charging time.' },
      { id: 'three-circuit', title: '3D Supply Loop Charging vs Continuous Load Drain', obs: 'Contrast continuous resistor heat flow against static potential energy storage.', cont: 'You have covered geometric capacitance, electrostatic energy, and network integration.', deep: 'Supercapacitors achieve huge Farads via nanometer carbon pore areas.' }
    ],
    quiz: [
      { question: 'Cutting plate spacing d in half (no dielectric change) makes capacitance:', options: ['Halved', 'Doubled', 'Quadrupled', 'Unchanged'], correctIndex: 1, explanation: 'C = εA/d doubles when d cuts in half.' },
      { question: 'Where is a charged capacitor’s energy physically stored?', options: ['Inside the metal copper leads', 'Within the electric field between the plates', 'Magnetic earth field', 'Lost as sound'], correctIndex: 1, explanation: 'Energy density u = ½ε₀E² resides directly in the inter-plate electric field.' }
    ]
  },

  'phys-mag-field': {
    formula: 'F = q · v · B · sin θ   |   F_wire = I · L · B · sin θ   |   r = m v / (q B)',
    precise: 'Moving charges and permanent magnets generate magnetic flux loops exiting North poles and entering South poles, exerting sideways Lorentz forces purely on moving charges.',
    medium: 'Unlike electric fields that accelerate stationary charges, magnetic fields only push charges already in motion—acting always perpendicular to velocity to bend paths into circles or drive motor coils.',
    deep: 'Notice magnetic poles never isolate singly: snapping a bar magnet spawns two complete N–S dipoles down to atomic electron spins. Perpendicular cyclotron motion balances F = qvB against mv²/r, separating isotopes by mass inside spectrometers.',
    vars: [
      ['B', 'Magnetic Flux Density', 'Tesla (T)', 'Earth surface ≈ 50 μT; MRI ≈ 1.5–3 T'],
      ['v', 'Charge Speed', 'm/s', 'Stationary charges (v=0) feel zero magnetic force'],
      ['F', 'Lorentz Force', 'N', 'Perpendicular to both v and B by right-hand rule'],
      ['r', 'Orbit Radius', 'm', 'Tighter spiral in stronger Tesla B fields']
    ],
    example: ['A proton (q=1.6×10⁻¹⁹ C) shoots at 2.0×10⁶ m/s perpendicular to a 0.50 T field. Find magnetic force.', ['1. sin 90° = 1 → F = q·v·B = (1.6×10⁻¹⁹)(2.0×10⁶)(0.50) = 1.6×10⁻¹³ N sideways.'], 'Perpendicular force = 1.6 × 10⁻¹³ N bending proton cleanly into a circle.'],
    myths: [
      ['Cutting a bar magnet in half produces an isolated North piece.', 'Magnetic field lines are always closed loops; splitting a magnet yields two complete smaller N–S magnets.'],
      ['Magnetic fields speed up moving protons like electric batteries do.', 'Perpendicular Lorentz force curves trajectory direction without doing mechanical work or adding speed.']
    ],
    anims: [
      { id: '2d-magnetic-fields', title: '2D Closed N–S Dipole Loops & Lorentz Cyclotron Deflection', obs: 'Crank Tesla B up to watch the moving +q charge tighten its circular orbit while bar dipole lines close symmetrically.', cont: 'Continuing the lecture: move from static magnetic steering to moving magnetic flux inducing real voltage.', deep: 'Particle accelerators bend relativistic beams around huge rings using superconducting electromagnets.' },
      { id: '3d-em-induction', title: '3D Moving Flux Generating Induced Coil Voltage', obs: 'Slide or oscillate the magnet through wire coils—stationary magnets induce zero EMF!', cont: 'Next, see how current-carrying wire coils inside permanent magnets spin electric motors continuously.', deep: 'Faraday’s law connects changing magnetic flux directly to power generation.' },
      { id: 'three-motor', title: '3D Lorentz Motor Torque (I · L × B)', obs: 'Inspect commutator switching keeping coil torque rotating smoothly inside stator poles.', cont: 'Close by uniting oscillating E and B fields into free-space electromagnetic radiation.', deep: 'Reversing commutator current every half-turn keeps torque continuous.' },
      { id: '2d-em-spectrum', title: 'Coupled Oscillating E and B Fields in Radiation', obs: 'Watch orthogonal electric and magnetic waves carry energy across space at speed c.', cont: 'You have traced magnetism from bar dipoles to particle steering, motors, and EM waves.', deep: 'Special relativity reveals magnetism as electric force viewed from a moving charge frame.' }
    ],
    quiz: [
      { question: 'When does a uniform magnetic field exert ZERO force on an electron?', options: ['Moving perpendicular to B', 'Moving very fast', 'Standing stationary (v=0) or moving strictly parallel to B', 'Near North pole'], correctIndex: 2, explanation: 'F = qvB sin θ vanishes when v = 0 or θ = 0° (parallel).' },
      { question: 'Breaking a bar magnet across its middle yields:', options: ['One North monopole and one South monopole', 'Two complete magnets each having N and S poles', 'Demagnetized iron', 'Reversed gravity'], correctIndex: 1, explanation: 'Atomic magnetic domains keep aligned dipoles intact in every fragment.' }
    ]
  },

  'phys-induction': {
    formula: 'ε = − N · dΦ_B / dt   |   Φ_B = B · A · cos θ',
    precise: 'Faraday’s Law shows that changing magnetic flux through a wire coil induces electromotive force (voltage), while Lenz’s Law directs the induced current to oppose the flux change.',
    medium: 'Holding a strong magnet perfectly still inside a copper coil generates zero Volts—only motion, rotation, or changing field strength alters Φ_B over time to power wind turbines, transformers, and induction cooktops.',
    deep: 'Notice Lenz’s negative sign embodies energy conservation: pushing a magnet toward a closed coil induces a repelling pole so your mechanical hand must perform work F·dx to generate electrical Watts I²R.',
    vars: [
      ['ε', 'Induced EMF', 'Volts (V)', 'Voltage proportional to turns N and speed of flux change'],
      ['Φ_B', 'Magnetic Flux', 'Webers (Wb)', 'Field lines threading coil face (B·A·cos θ)'],
      ['N', 'Coil Turns', 'Count', 'Each turn adds equal series voltage'],
      ['− sign', 'Lenz Opposition', 'Direction', 'Induced current fights original flux change']
    ],
    example: ['Magnetic flux through a 200-turn coil shifts by 0.04 Wb in 0.10 s. Calculate induced voltage.', ['1. |ε| = N · |ΔΦ/Δt| = 200 × (0.04 / 0.10) = 200 × 0.4 = 80 V.'], 'Induced EMF = 80 Volts.'],
    myths: [
      ['A stronger stationary magnet near a wire always generates electricity.', 'Without relative time change dΦ/dt ≠ 0, voltage remains strictly 0 V.'],
      ['Induced voltage violates energy conservation.', 'Lenz braking resists turbine motion in proportion to electrical load drawn—more Watts out demands more mechanical torque in.']
    ],
    anims: [
      { id: '3d-em-induction', title: '3D Faraday Magnet Plunge, Coil Turns & Galvanometer Pulse', obs: 'Change magnet speed and coil turns N; note how reversing plunge direction flips induced EMF polarity cleanly.', cont: 'Continuing the lecture: compare the static B field surrounding the magnet against time-varying induction.', deep: 'Doubling plunge speed doubles instantaneous peak voltage while keeping total transferred charge identical.' },
      { id: '2d-magnetic-fields', title: '2D Magnetic Flux Line Density & Lorentz Origins', obs: 'Inspect why pushing wires across dense magnetic pole lines forces mobile electrons sideways via F = qvB.', cont: 'Next, see the reverse process inside a motor where current turns a coil inside magnetic poles.', deep: 'Motional EMF ε = B·L·v emerges directly from Lorentz force on wire conduction electrons.' },
      { id: 'three-motor', title: '3D Motor vs Generator Symmetry (Back-EMF)', obs: 'Spinning an electric motor automatically induces counter-EMF opposing applied battery voltage.', cont: 'Finish with Maxwell’s displacement generalization turning changing fields into radiating EM waves.', deep: 'Transformers step AC voltage cleanly using mutual flux linkage inside shared iron cores.' },
      { id: '2d-em-spectrum', title: 'Faraday Induction in Free Space: Propagating EM Waves', obs: 'Watch alternating B and E sustain one another seamlessly without conductive copper.', cont: 'You have linked stationary flux, dynamic induction, generators, and light propagation.', deep: 'Grid AC transformers operate at 50–60 Hz precisely so dΦ/dt reverses continuously.' }
    ],
    quiz: [
      { question: 'How can you generate electricity using a magnet and wire coil?', options: ['Leave magnet resting inside coil', 'Keep changing magnetic flux through the coil over time (motion/spin)', 'Paint coil black', 'Freeze the wire'], correctIndex: 1, explanation: 'ε = −N dΦ/dt requires time-varying flux.' },
      { question: 'Why does pulling a magnet out feel harder when the coil circuit closes vs stays open?', options: ['Air suction', 'Lenz’s Law induces an opposing magnetic pole demanding mechanical work', 'Wire weight triples', 'Static glue forms'], correctIndex: 1, explanation: 'Closed loop current creates an opposing magnetic field converting work into electrical energy.' }
    ]
  },

  // ================= PHYSICS: MODERN PHYSICS =================
  'phys-atom': {
    formula: 'ΔE = E_upper − E_lower = h · f = h c / λ   |   E_n = −13.6 eV / n²',
    precise: 'An atom places nearly all mass in a tiny positive nucleus surrounded by electrons restricted to discrete quantized energy levels; jumping downward emits single photons of exact color frequency.',
    medium: 'Classical physics predicted spiraling electrons would crash into the nucleus in nanoseconds; Niels Bohr quantized angular momentum so stable orbits occupy fixed n=1,2,3 shells emitting discrete element fingerprints.',
    deep: 'Nuclear binding energy keeps protons packed despite fierce Coulomb repulsion via the short-range Strong Nuclear Force. Splitting or fusing nuclei alters binding energy per nucleon millions of times greater than outer chemical electron jumps.',
    vars: [
      ['n', 'Principal Energy Level', '1, 2, 3…', 'Discrete quantum shell index'],
      ['h', 'Planck Constant', '6.626×10⁻³⁴ J·s', 'Links photon frequency f to energy jump'],
      ['λ', 'Spectral Wavelength', 'nm', 'Color fingerprint unique to every element'],
      ['Z', 'Proton Number', 'Integer', 'Sets electrostatic core pull and chemical identity']
    ],
    example: ['An electron drops from n=3 (−1.51 eV) to n=2 (−3.40 eV) in Hydrogen. Find emitted photon energy.', ['1. ΔE = −1.51 − (−3.40) = +1.89 eV (656 nm deep red H-alpha line).'], 'Emitted red photon = 1.89 eV (656 nm).'],
    myths: [
      ['Electrons glide smoothly through any radius between shells.', 'Electrons transition discontinuously between discrete allowed quantum states, never halting in between.'],
      ['Bohr planetary rings depict literal solid tracks.', 'Real electrons occupy 3D standing probability clouds called orbitals.']
    ],
    anims: [
      { id: 'three-atom', title: '3D Atomic Core Protons, Neutrons & Orbital Shells', obs: 'Switch elements to see core nucleons scale alongside filled inner and outer quantum shells.', cont: 'Continuing the lecture: inspect why electron jumps radiate crisp discrete colored emission lines.', deep: 'Heavier nuclei need extra neutrons to space repelling protons within strong-force range.' },
      { id: '2d-bohr-emission', title: '2D Quantum Energy Ladder & Photon Emission Spectra', obs: 'Trigger n=3→2 or n=4→2 transitions to fire exact red, cyan, or violet wavelength quanta.', cont: 'Next, flip emission upside down: see incoming light eject electrons in the photoelectric effect.', deep: 'Lyman ultraviolet lines end on n=1; visible Balmer lines end on n=2.' },
      { id: '2d-quantum-photoelectric', title: 'Inverse Process: Absorbing Photons to Escape Metal', obs: 'Watch discrete photons deliver quantized hf packets—confirming light itself behaves as energy lumps.', cont: 'Close by peeking inside the unstable nucleus itself where radioactive transitions emit MeV quanta.', deep: 'Work function Φ acts like an inverted ionization threshold.' },
      { id: '2d-nuclear-decay', title: 'Nuclear Scale Decay Inside Unstable Isotopes', obs: 'Contrast electron-volt shell spectra against million-times-stronger nuclear decays.', cont: 'You have spanned atomic architecture from electron spectra down into nuclear cores.', deep: 'Gamma rays originate inside nuclear level jumps rather than electron shells.' }
    ],
    quiz: [
      { question: 'Why does heated Neon glow sharp red-orange lines instead of a smooth rainbow?', options: ['Glass filters out blue', 'Electrons jump strictly between fixed discrete energy gaps ΔE', 'Neon protons spin slower', 'Gravity shifts wavelength'], correctIndex: 1, explanation: 'Discrete shell jumps yield sharp characteristic photon frequencies f = ΔE/h.' },
      { question: 'Where does >99.9% of an atom’s mass live?', options: ['Outer valence cloud', 'Tiny central nucleus of protons & neutrons', 'Evenly spread everywhere', 'Between shells'], correctIndex: 1, explanation: 'A proton outweighs an electron ~1,836 times.' }
    ]
  },

  'phys-radioactivity': {
    formula: 'N(t) = N₀ · (½)^(t / t₁/₂)   |   A = λ · N   |   t₁/₂ = ln(2) / λ',
    precise: 'Radioactivity is the spontaneous random breakdown of unstable atomic nuclei emitting Alpha (⁴He), Beta (fast e⁻/e⁺), or Gamma rays at an unchangeable characteristic half-life t₁/₂.',
    medium: 'You can never predict which individual atom will decay next, yet across billions of nuclei one half-life always cuts unstable population strictly by 50%. Heating, crushing, or chemically bonding isotopes leaves nuclear decay completely untouched.',
    deep: 'Alpha decay sheds heavy clusters (Z−2, A−4) blocked by paper; Beta turns a neutron into proton+electron+antineutrino (Z+1, same A); Gamma vents excess nuclear excitation energy as penetrating photons. Carbon-14 dating measures residual fraction to date organic artifacts accurately over millennia.',
    vars: [
      ['t₁/₂', 'Half-Life', 's to Gy', 'Time for half of remaining parent sample to decay'],
      ['N₀, N(t)', 'Nuclei Count', 'Atoms', 'Exponential decay never depends on past age'],
      ['α', 'Alpha Particle', '²⁴He nucleus', 'High ionization, stopped by paper or skin'],
      ['β, γ', 'Beta / Gamma', 'e⁻ / Photon', 'Medium foil vs thick lead shielding needed']
    ],
    example: ['An 80 mg medical sample of Technetium-99m has half-life 6 hours. How much remains after 18 hours?', ['1. Count half-lives: n = 18 / 6 = 3 intervals.', '2. 80 → 40 → 20 → 10 mg remaining.'], '10 mg remains (1/8 of initial activity).'],
    myths: [
      ['After two half-lives, 100% of radioactive material vanishes.', 'First half-life leaves 50%, second leaves 25%, third leaves 12.5% exponentially.'],
      ['Boiling or reacting a radioisotope speeds up its decay.', 'Electron-volt chemical reactions cannot touch MeV nuclear forces.']
    ],
    anims: [
      { id: '2d-nuclear-decay', title: '2D Stochastic Isotope Grid & Exponential N(t) Curve', obs: 'Adjust Half-Life t₁/₂ and track live unstable parent dots flipping into stable blue daughters along the exponential curve.', cont: 'Continuing the lecture: compare spontaneous single-nucleus decay with triggered chain fission & fusion.', deep: 'Activity count decays cleanly along the exact same t₁/₂ curve as sample mass.' },
      { id: '2d-fission-fusion', title: 'Spontaneous Decay vs Neutron-Triggered Splitting', obs: 'Contrast natural decay rates against induced fission cascading across heavy nuclei.', cont: 'Next, inspect the 3D nucleus proton–neutron ratio that separates stable from unstable isotopes.', deep: 'Too many or too few neutrons push nuclides off the Valley of Stability.' },
      { id: 'three-atom', title: '3D Nuclear Proton-Neutron Ratio & Stability', obs: 'Heavy nuclei pack dozens of repelling protons, requiring rising neutron buffers to prevent breakdown.', cont: 'Close by linking nuclear radiation energy directly to Einstein’s mass-energy relation.', deep: 'Atomic number Z > 82 contains no completely stable isotopes.' },
      { id: '2d-relativity-clock', title: 'Relativistic Survival of Fast Cosmic-Ray Muons', obs: 'Notice unstable particles racing near c appear to live much longer in lab clocks due to relativistic time dilation γ!', cont: 'You now connect random quantum half-lives to shielding, stability, and relativistic clocks.', deep: 'Muons formed high in the atmosphere reach ground detectors solely thanks to time dilation.' }
    ],
    quiz: [
      { question: 'Starting with 100 g of an isotope (half-life 4 days), how much remains after 12 days?', options: ['0 g', '25 g', '12.5 g', '33.3 g'], correctIndex: 2, explanation: '12 days = 3 half-lives → 100 → 50 → 25 → 12.5 g.' },
      { question: 'Which radiation is stopped simply by a single sheet of paper?', options: ['Gamma rays', 'High-energy X-rays', 'Alpha (⁴He) particles', 'Neutrons'], correctIndex: 2, explanation: 'Heavy +2 charged alpha particles collide heavily and stop within millimeters of air or paper.' }
    ]
  },

  'phys-nuclear': {
    formula: 'ΔE = Δm · c²   |   n + ²³⁵U → Ba + Kr + 3n + 200 MeV   |   ²H + ³H → ⁴He + n',
    precise: 'Nuclear Fission splits massive heavy nuclei like Uranium-235 to yield huge energy + stray neutrons, whereas Nuclear Fusion merges ultra-light nuclei like Hydrogen isotopes into Helium.',
    medium: 'Both opposite reactions release energy because Iron-56 sits at the peak of nuclear stability (binding energy per nucleon): moving either down from Uranium or up from Hydrogen settles nucleons tighter and turns missing mass Δm directly into kinetic heat.',
    deep: 'Fusion outputs far more energy per kilogram and leaves zero long-lived actinide waste, yet requires >100 million Kelvin or immense plasma pressure to overcome proton-proton Coulomb repulsion before strong force snaps nuclei together.',
    vars: [
      ['Δm', 'Mass Defect', 'kg / u', 'Products weigh slightly less than reactants'],
      ['c²', 'Conversion Factor', '9×10¹⁶ J/kg', 'Huge multiplier turning tiny mass into gigantic energy'],
      ['k_eff', 'Multiplication Factor', '1.0 steady', 'Fission chain balance (<1 dies, >1 runaway)'],
      ['MeV', 'Nuclear Energy Unit', '1.6×10⁻¹³ J', 'Millions of times larger than chemical reactions']
    ],
    example: ['During fusion, 0.019 u of mass disappears per event (1 u ≈ 931.5 MeV). Find energy released.', ['1. E = 0.019 × 931.5 = 17.7 MeV released mostly as fast neutron & alpha KE.'], '17.6–17.7 MeV per single D–T fusion reaction.'],
    myths: [
      ['Splitting ANY atom releases net nuclear energy.', 'Only heavy nuclei beyond Iron release fission energy; splitting light Helium absorbs energy!'],
      ['Nuclear power plants can detonate like atomic weapons.', 'Power reactors use low ~3–5% U-235 enrichment unable to reach prompt explosive criticality.']
    ],
    anims: [
      { id: '2d-fission-fusion', title: '2D Heavy Uranium Fission vs Light D–T Fusion', obs: 'Switch modes between neutron-triggered U-235 splitting (releasing 3 neutrons) and D–T fusion releasing 17.6 MeV.', cont: 'Continuing the lecture: track what happens to unstable radioactive fission daughters afterward.', deep: 'Control rods absorb excess fission neutrons to keep chain factor k = 1.00 cleanly.' },
      { id: '2d-nuclear-decay', title: 'Daughter Fragment Decay & Spent-Fuel Half-Lives', obs: 'Watch radioactive products step down along multi-half-life decay curves.', cont: 'Next, compare nucleon packing across light vs heavy 3D nuclei.', deep: 'Iron-56 represents the tightest average binding energy per nucleon.' },
      { id: 'three-atom', title: '3D Nuclear Scale & Neutron Buffering', obs: 'Compare tiny light Hydrogen vs crowded heavy isotopes needing neutron spacing.', cont: 'Verify Einstein’s relativistic speed-energy scaling underlying Δm·c².', deep: 'Strong nuclear attraction drops off cleanly past ~2–3 femtometers.' },
      { id: '2d-relativity-clock', title: 'Relativistic Basis of E = mc² Mass-Energy Equivalence', obs: 'Binding energy shifts measured nuclear mass through relativistic mass-energy equivalence.', cont: 'You have connected binding curves, chain controls, radioactive waste, and E = mc².', deep: 'Every sunlit second fuses ~600 million tons of Hydrogen inside the solar core.' }
    ],
    quiz: [
      { question: 'Why can BOTH splitting Uranium and fusing Hydrogen release energy?', options: ['Mass increases', 'Both move nucleons toward higher binding energy per nucleon near Iron-56', 'Electrons burn up', 'Gravity powers nuclei'], correctIndex: 1, explanation: 'Both extremes climb toward the Iron-56 binding-energy peak.' },
      { question: 'Why is controlled fusion hard to achieve on Earth?', options: ['Lack of Hydrogen', 'Extreme temperature needed to overcome +/+ Coulomb repulsion', 'Electrons block heat', 'Helium melts steel'], correctIndex: 1, explanation: 'Nuclei must slam close enough for strong nuclear force despite electrostatic repulsion.' }
    ]
  },

  'phys-quantum': {
    formula: 'E = h · f = h c / λ   |   KE_max = h f − Φ   |   λ_dB = h / p',
    precise: 'Quantum physics reveals that energy, light, and atomic states arrive in discrete packets called quanta (photons E = hf), while electrons exhibit particle-and-wave duality.',
    medium: 'Classical wave optics predicted bright red light would eventually boil electrons off metal. In reality, zero electrons escape below threshold frequency f₀—whereas even dim ultraviolet light ejects electrons instantly because single photons deliver concentrated energy packets.',
    deep: 'De Broglie generalized duality to matter (λ = h/p), explaining Bohr’s quantized orbits as integer standing electron waves around nuclei and limiting simultaneous knowledge of position and momentum via Heisenberg’s Δx·Δp ≥ ħ/2.',
    vars: [
      ['h', 'Planck Constant', '6.626×10⁻³⁴ J·s', 'Fundamental quantum scale constant'],
      ['f₀', 'Threshold Frequency', 'Hz', 'Minimum photon frequency freeing metal electrons'],
      ['Φ', 'Work Function', 'eV', 'Surface binding barrier (h f₀)'],
      ['λ_dB', 'de Broglie Wavelength', 'm', 'Wave extent h/(m·v) of moving matter']
    ],
    example: ['Sodium has work function Φ = 2.3 eV. Photons with energy 3.1 eV hit it. Find max photoelectron KE.', ['1. KE_max = hf − Φ = 3.1 − 2.3 = 0.8 eV.'], 'Maximum photoelectron kinetic energy = 0.80 eV.'],
    myths: [
      ['Brighter dim-red laser delivers higher individual photon energy.', 'Higher intensity sends MORE photons per second, each still carrying low red energy hf.'],
      ['Quantum uncertainty happens merely because lab microscopes bump things clumsily.', 'Even with ideal zero-disturbance measurements, wave packets inherently trade Δx localization against Δp spread.']
    ],
    anims: [
      { id: '2d-quantum-photoelectric', title: '2D Photoelectric Cutoff & Discrete Photon Quanta', obs: 'Slide frequency f below Work Function Φ to witness emission halt completely; raise f above Φ to accelerate ejected electrons.', cont: 'Continuing the lecture: compare free-electron photon ejection against bound atomic energy ladders.', deep: 'Stopping potential voltage measures KE_max cleanly without catching electrons mechanically.' },
      { id: '2d-bohr-emission', title: '2D Bound Atomic Energy Jumps Emitting Discrete Photons', obs: 'Fire discrete orbital drops inside Hydrogen; quantization inside atoms mirrors photon quanta outside.', cont: 'Next, verify the wave half of wave-particle duality via superposition interference.', deep: 'Integer standing electron wave circumferences n·λ = 2πr reproduce Bohr radii directly.' },
      { id: '2d-wave-interference', title: 'Matter & Single-Photon Wave Superposition', obs: 'Coherent quantum probability waves interfere smoothly before individual particle detection collapses outcomes.', cont: 'Close by inspecting quantized atomic shells in 3D.', deep: 'Electron microscopes exploit tiny picometer de Broglie wavelengths to resolve individual crystal atoms.' },
      { id: 'three-atom', title: '3D Quantized Electron Shells & Orbital Structure', obs: 'Inspect shells n=1,2,3 formed by 3D quantum standing-wave constraints.', cont: 'You have spanned photons, photoelectric cutoff, discrete spectra, and matter-wave duality.', deep: 'Pauli Exclusion forbids identical electrons sharing identical quantum numbers.' }
    ],
    quiz: [
      { question: 'Red light fails to eject electrons from Zinc, no matter how intense the spotlight. Why?', options: ['Zinc reflects red waves', 'Each red photon carries less than work function Φ (hf < Φ)', 'Electrons sleep', 'Heat blocks current'], correctIndex: 1, explanation: 'Single-photon energy depends solely on frequency f, not intensity.' },
      { question: 'As an electron accelerates to higher momentum p, its de Broglie wavelength λ = h/p:', options: ['Lengthens', 'Shrinks', 'Stays constant', 'Turns zero'], correctIndex: 1, explanation: 'Inverse proportionality shrinks wavelength at higher momentum.' }
    ]
  },

  'phys-relativity': {
    formula: 'γ = 1 / √(1 − v² / c²)   |   Δt = γ · Δt₀   |   L = L₀ / γ   |   E = γ m c²',
    precise: 'Special Relativity rests on two postulates: physics laws hold identically in all inertial frames, and light speed c = 3.00×10⁸ m/s is invariant for every observer—causing moving clocks to tick slower and lengths to contract.',
    medium: 'Inside a high-speed spacecraft light clock, a photon bouncing vertically in ship frame traces a much longer diagonal hypotenuse when watched from Earth. Since photon speed stays strictly fixed at c, Earth observers measure longer ticks Δt = γ·Δt₀.',
    deep: 'Space and time weave together into four-dimensional spacetime preserving invariant interval (cΔt)² − Δx². General Relativity extends this to acceleration and gravity: mass curves spacetime geometry, slowing clocks slightly even at GPS satellite altitude compared with Earth surface!',
    vars: [
      ['β', 'Speed Fraction (v/c)', '0 to <1', 'Ratio of ship speed relative to c'],
      ['γ', 'Lorentz Factor', '≥ 1.00', 'Scales time dilation & relativistic energy (γ = 1.25 at 0.6c)'],
      ['Δt₀', 'Proper Rest Time', 's', 'Tick measured by clock sitting at rest with event'],
      ['L₀', 'Proper Length', 'm', 'Maximum measured length in object rest frame']
    ],
    example: ['A starship cruises past Earth at v = 0.80c while 6.0 years pass on ship clocks. How many years pass on Earth?', ['1. Compute γ = 1 / √(1 − 0.80²) = 1 / √(0.36) = 1 / 0.60 = 1.67.', '2. Earth time Δt = γ · Δt₀ = 1.67 × 6.0 = 10.0 years.'], '10.0 Earth years pass for 6.0 ship years.'],
    myths: [
      ['Astronauts feel their heartbeat moving in slow motion aboard the ship.', 'Inside their own inertial frame, clocks tick normally; each observer measures the OTHER moving clock running slow.'],
      ['Everyday rockets can exceed c if thrusters burn long enough.', 'As v approaches c, kinetic energy γmc² climbs toward infinity, barring massive particles from reaching c.']
    ],
    anims: [
      { id: '2d-relativity-clock', title: '2D Stationary vs Moving Light-Clock Time Dilation', obs: 'Push Spacecraft Speed β toward 0.90c to watch the diagonal photon trail stretch and Lorentz γ climb past 2.2×.', cont: 'Continuing the lecture: inspect why universal wave speed c stays invariant across all EM bands.', deep: 'Simultaneity itself becomes relative: spatially separated simultaneous events disagree across moving frames.' },
      { id: '2d-em-spectrum', title: 'Constant Vacuum Speed c Underlying Second Postulate', obs: 'Electromagnetic wave speed c relies purely on empty-space constants ε₀μ₀—zero medium wind exists.', cont: 'Next, see General Relativity’s curved spacetime extension governing satellite GPS orbits.', deep: 'Relativistic Doppler shift stretches receding galaxy light smoothly toward red.' },
      { id: '3d-gravity-orbits', title: '3D Orbital Frame: Velocity + Gravitational Clock Shifts', obs: 'GPS satellites require correcting BOTH orbital velocity time dilation and weaker-gravity speedup every day.', cont: 'Finish by verifying relativistic E = Δm·c² inside nuclear reactions.', deep: 'Without relativistic corrections, GPS navigation drifts by kilometers daily.' },
      { id: '2d-fission-fusion', title: 'Mass-Energy Conservation at Relativistic Limit (E = mc²)', obs: 'See tiny nuclear binding mass deficits unlock staggering kinetic energy directly from c² scaling.', cont: 'You have connected light-clock kinematics, constant c, curved GPS orbits, and E = mc².', deep: 'Rest energy E₀ = mc² accounts for >99% of proton mass via internal quark-gluon binding energy.' }
    ],
    quiz: [
      { question: 'At what speed does an empty-space flash from a 0.9c spaceship’s headlight pass Earth?', options: ['1.9 c', '0.1 c', 'Exactly 1.0 c', '0 c'], correctIndex: 2, explanation: 'Speed of light c is invariant regardless of source velocity.' },
      { question: 'As a rocket accelerates to v = 0.8c relative to an observer, along its travel direction it appears:', options: ['Longer', 'Contracted shorter (60% rest length)', 'Unchanged', 'Transparent'], correctIndex: 1, explanation: 'L = L₀/γ; at 0.8c, γ = 1.67 so L = 0.60 L₀.' }
    ]
  },

  'phys-semi': {
    formula: 'Silicon E_g ≈ 1.1 eV   |   V_diode ≈ 0.7 V (Forward)   |   P-Type (+ Holes) / N-Type (− e⁻)',
    precise: 'Semiconductors sit between conductors and insulators; doping pure silicon creates Electron-rich n-type and Hole-rich p-type crystals whose P–N junction conducts one way like an electrical valve.',
    medium: 'At a P–N junction, diffusing charges create an insulating Depletion Wall. Forward battery polarity shrinks the barrier past ~0.7 V so current surges cleanly; reverse polarity widens the depletion wall and blocks current.',
    deep: 'Adding trace Phosphorus (5 valence e⁻) donates conduction electrons (n-type), while Boron (3 valence e⁻) introduces mobile positive vacancies called holes (p-type). Layering three doped regions builds transistors—microscopic voltage-controlled switches powering modern CPUs.',
    vars: [
      ['E_g', 'Bandgap Energy', '~1.1 eV (Si)', 'Energy needed to promote valence electrons to conduction'],
      ['N-Type', 'Donor Doped', 'Electrons −', 'Group-15 atoms add negative majority carriers'],
      ['P-Type', 'Acceptor Doped', 'Holes +', 'Group-13 atoms add positive majority vacancies'],
      ['V_knee', 'Forward Threshold', '~0.7 V (Si)', 'Bias needed to collapse depletion barrier']
    ],
    example: ['A red LED drops 2.0 V at 20 mA from a 5.0 V USB rail. Compute series current-limiting resistor.', ['1. Remaining drop across resistor: V_R = 5.0 − 2.0 = 3.0 V.', '2. R = V_R / I = 3.0 / 0.020 = 150 Ω.'], 'Use a 150 Ω series resistor to prevent burnout.'],
    myths: [
      ['Semiconductors obey straight linear Ohm’s Law.', 'Diodes conduct almost zero current below ~0.7 V then rise exponentially—strongly non-ohmic.'],
      ['Positive holes are actual stray protons moving inside silicon.', 'A hole is an empty covalent bond vacancy shifting backward as neighbor valence electrons hop into it.']
    ],
    anims: [
      { id: '2d-semiconductor-pn', title: '2D P–N Junction Diode: Forward vs Reverse Depletion Wall', obs: 'Switch between Forward Bias (+0.8 V) and Reverse Bias (−3.0 V) to see the depletion wall collapse or widen dramatically.', cont: 'Continuing the lecture: compare the steep diode turn-on curve against a flat linear ohmic resistor.', deep: 'Photodiodes and solar cells flip this process—sunlight generates electron-hole pairs swept across the depletion zone.' },
      { id: '2d-iv-power-curve', title: '2D Load Resistance & Voltage Regulation', obs: 'Explore why diodes need series resistors once forward bias drops barrier resistance cleanly.', cont: 'Next, visualize why Silicon’s discrete ~1.1 eV crystal bandgap differs from isolated atomic lines.', deep: 'Overlapping atomic orbitals inside silicon crystals broaden sharp shells into valence and conduction bands.' },
      { id: '2d-bohr-emission', title: '2D Discrete Energy Jumps & LED Photon Emission', obs: 'When electrons fall across direct bandgap semiconductor junctions (GaAs/GaN), they emit colored LED photons!', cont: 'Finish inside a simple DC supply loop driving real diode loads safely.', deep: 'Blue GaN LEDs have wide ~3.4 eV bandgaps while infrared diodes sit near ~1.3 eV.' },
      { id: 'three-circuit', title: '3D Circuit Voltage Control with Series Limiting', obs: 'Tune loop voltage and protection resistance mimicking diode safety wiring.', cont: 'You have spanned doping, junction depletion, LED bandgaps, and circuit biasing.', deep: 'Transistors place a control gate over a tiny channel to perform billions of switches per second.' }
    ],
    quiz: [
      { question: 'Why does doping pure Silicon with Boron (3 valence electrons) create p-type material?', options: ['Boron adds free extra electrons', 'Each Boron atom lacks a 4th bond electron, creating mobile positive holes', 'Boron melts silicon', 'Voltage vanishes'], correctIndex: 1, explanation: 'Group-13 acceptors leave electron vacancies (holes) acting as positive carriers.' },
      { question: 'In Reverse Bias, what happens to the P–N depletion barrier?', options: ['Disappears completely', 'Widens sharply and blocks current flow', 'Turns into copper', 'Emits bright laser light'], correctIndex: 1, explanation: 'Reverse voltage pulls carriers away from the junction, widening the insulating barrier.' }
    ]
  },

  // ================= CHEMISTRY: ATOMIC & BONDING FOUNDATIONS =================
  'chem-atom': {
    formula: 'Z = Protons   |   A = Z + N   |   Shell Capacities: 2, 8, 18   |   ΔE = h f',
    precise: 'An atom consists of a tiny dense nucleus of protons (+1) and neutrons (0) balanced by negatively charged electrons arranged in quantized energy shells whose outermost valence ring governs chemical reactions.',
    medium: 'Proton number Z fixes which element an atom is (Z=6 is always Carbon). Varying neutrons produces isotopes of identical chemistry, while gaining or losing outer valence electrons forms charged ions pursuing full outer octets.',
    deep: 'Inner shells screen part of nuclear positive pull from outermost valence electrons. When heated or electrified, electrons leap temporarily to excited outer shells and drop back emitting signature spectral colors f = ΔE / h used across astronomy and forensics.',
    vars: [
      ['Z', 'Atomic Number', 'Protons', 'Uniquely identifies the chemical element'],
      ['A', 'Mass Number', 'p⁺ + n⁰', 'Total core nucleons setting isotope mass'],
      ['Valence e⁻', 'Outer Ring Count', '1 to 8', 'Dictates ion charge and covalent bond count'],
      ['ΔE', 'Shell Transition Gap', 'eV', 'Quantum gap emitted as photon color']
    ],
    example: ['Chlorine-35 has Z = 17 and A = 35. Determine protons, neutrons, electrons, and valence count.', ['1. p⁺ = 17; n⁰ = 35 − 17 = 18; neutral e⁻ = 17.', '2. Shell filling: K=2, L=8, M=7 → 7 valence electrons (needs 1 to fill octet!).'], '17 p⁺, 18 n⁰, 17 e⁻ (2,8,7) → readily forms Cl⁻ or 1 covalent bond.'],
    myths: [
      ['Chemical reactions split or transform atomic nuclei.', 'Chemical bonding exclusively exchanges or shares outer valence electrons; nuclei stay unchanged.'],
      ['Isotopes of the same element behave differently in chemistry.', 'Chemistry is driven by electron count Z; Carbon-12 and Carbon-14 react identically.']
    ],
    anims: [
      { id: 'three-atom', title: '3D Nucleus Nucleons & Quantized Electron Shells', obs: 'Switch elements across H, Li, C, and Ne to inspect core proton/neutron buildup and octet shell filling.', cont: 'Continuing the lecture: excite those quantized shells to watch characteristic elemental emission spectra.', deep: 'Outer-shell closure at He (2) and Ne (2,8) accounts for noble gas chemical inertness.' },
      { id: '2d-bohr-emission', title: '2D Atomic Spectral Fingerprints & Shell Jumps', obs: 'Click electron transitions between n=4,3,2 to observe element-specific emission wavelengths.', cont: 'Next, trace how shell filling across the Periodic Table shapes size and pull.', deep: 'Flame tests identify metals like Copper (green) and Sodium (yellow) via atomic transitions.' },
      { id: '2d-periodic-trends', title: '2D Valence Filling & Atomic Size Across Periods', obs: 'Step from Li → C → O → F → Na to see added protons shrink radius while added shells expand it.', cont: 'Finally, bring outer valence shells into contact to form real chemical bonds.', deep: 'Fluorine’s high Z and compact 2-shell geometry make it the strongest electron attractor.' },
      { id: '2d-bonding-reactions', title: 'Valence Octet Fulfillment Through Ion & Covalent Bonds', obs: 'Compare full electron transfer in NaCl against shared valence electron pairs in H₂O.', cont: 'You have traced atomic structure from nucleons through shells to periodic reactivity and bonding.', deep: 'Shared pairs lower combined potential energy below isolated free atoms.' }
    ],
    quiz: [
      { question: 'Carbon-12 and Carbon-14 both react cleanly with Oxygen to form CO₂. Why?', options: ['Equal neutrons', 'Identical proton count (6) and valence electrons (4)', 'Equal density', 'Identical half-lives'], correctIndex: 1, explanation: 'Chemical bonding relies on outer electron configuration, not neutrons.' },
      { question: 'An atom with Z = 11 (2, 8, 1) stabilizes most easily by:', options: ['Gaining 7 protons', 'Losing its 1 outer valence electron (+1 ion)', 'Losing 8 neutrons', 'Gaining 2 nuclei'], correctIndex: 1, explanation: 'Donating the lone M-shell electron exposes a full 2,8 Neon-like core.' }
    ]
  },

  'chem-periodic': {
    formula: 'Group # → Valence e⁻   |   Period # → Occupied Shells   |   Radius: ↓ increases, → shrinks',
    precise: 'The Periodic Table organizes elements by atomic number Z so vertical Groups share outer valence electron counts and similar chemistry, while horizontal Periods fill successive main energy shells.',
    medium: 'Moving left to right adds protons in the same outer shell—pulling electrons tighter, shrinking atomic radius, and climbing electronegativity and ionization energy toward Halogens. Stepping down a column opens a brand-new outer shell, jumping size outward.',
    deep: 'Noble gases (Group 18) cap each row with ultra-stable octets; Alkali metals (Group 1) sit one electron past stability and react fiercely with water, whereas Halogens (Group 17) sit one electron shy and pull valence charge aggressively.',
    vars: [
      ['Period', 'Row Index (1–7)', 'Shells', 'Number of occupied principal shells'],
      ['Group', 'Column Family (1–18)', 'Valence', 'Matches outer bonding capacity'],
      ['r_atom', 'Atomic Radius', 'pm', 'Grows downward, shrinks rightward'],
      ['EN', 'Electronegativity', '0.7–3.98', 'Pull on shared electrons (peaks at Fluorine)']
    ],
    example: ['Rank Sodium (Na, Period 3 Grp 1), Magnesium (Mg, P3 Grp 2), and Chlorine (Cl, P3 Grp 17) from largest to smallest radius.', ['1. All three sit in Period 3 (3 electron shells).', '2. Higher nuclear pull (Z=17 vs 11) contracts Cl sharpest.'], 'Largest → Smallest: Na > Mg > Cl.'],
    myths: [
      ['Moving right across a row makes atoms bigger because they are heavier.', 'Adding protons inside the same shell boosts inward Coulomb pull, actually shrinking atomic radius left-to-right!'],
      ['Mendeleev sorted elements strictly by weight.', 'Modern periodicity follows atomic number Z, explaining rare mass inversions like Argon/Potassium.']
    ],
    anims: [
      { id: '2d-periodic-trends', title: '2D Periodic Size, Valence & Electronegativity Explorer', obs: 'Slide from Li (Z=3) across Period 2 to F (Z=9), then jump down to Na (Z=11) to witness sudden shell expansion.', cont: 'Continuing the lecture: examine how the 3D electron shell architecture locks periodic group rules in place.', deep: 'Notice Group-1 Li and Na both carry exactly 1 valence electron despite differing shell counts.' },
      { id: 'three-atom', title: '3D Shell Completion Pattern (H → Li → C → Ne)', obs: 'Compare inner core screening vs exposed valence shells across rows 1 and 2.', cont: 'Next, see how periodic differences in electronegativity ΔEN govern ionic vs covalent bonding.', deep: 'Full inner shells shield ~85% of core charge per shell.' },
      { id: '2d-bonding-reactions', title: 'How ΔEN Dictates Ionic Transfer vs Covalent Sharing', obs: 'Large EN gap (Na + Cl) triggers ionic electron capture; moderate gap (H + O) yields polar sharing.', cont: 'Finish by linking valence energy jumps back to atomic absorption lines.', deep: 'Metalloids sit along the diagonal border switching conductivity cleanly.' },
      { id: '2d-bohr-emission', title: 'Ionization & Optical Gaps Across Families', obs: 'Contrast tight high-ionization Fluorine shells against loosely held outer alkali electrons.', cont: 'You now read periodic geography as predictive physical behavior.', deep: 'Alkali metals yield iconic colored emission flames easily at Bunsen temperatures.' }
    ],
    quiz: [
      { question: 'Why is Chlorine smaller than Sodium despite having more protons and electrons?', options: ['Chlorine loses a shell', 'Higher Z (+17 vs +11) pulls the shared 3rd shell much tighter', 'Sodium neutrons expand', 'Chlorine is liquid'], correctIndex: 1, explanation: 'Stronger nuclear attraction across the same Period 3 pulls outer shells inward.' },
      { question: 'Which element has the strongest pull on shared bonding electrons (highest electronegativity)?', options: ['Sodium', 'Carbon', 'Fluorine', 'Neon'], correctIndex: 2, explanation: 'Fluorine (3.98) sits top-right excluding unreactive Noble gases.' }
    ]
  },

  'chem-bonding': {
    formula: 'Ionic (ΔEN > 1.7)   |   Polar Covalent (0.4–1.7)   |   Nonpolar (< 0.4)   |   Octet Rule',
    precise: 'Chemical bonds tie atoms together as valence electrons redistribute to achieve lower energy full outer shells—via Ionic transfer (metal + nonmetal), Covalent sharing (nonmetals), or Metallic electron seas.',
    medium: 'Sodium transfers its single outer electron to Chlorine, forming oppositely charged Na⁺ and Cl⁻ ions locked in crystal lattices. Two nonmetals like Oxygen and Hydrogen instead share overlapping electron pairs tightly between nuclei.',
    deep: 'Electronegativity difference ΔEN maps bonding along a continuous spectrum rather than rigid silos: identical atoms (Cl₂) share symmetrically, H₂O pulls electrons slightly toward Oxygen creating partial dipoles and hydrogen bonds raising boiling point.',
    vars: [
      ['ΔEN', 'Electronegativity Gap', 'Pauling scale', 'Determines ionic vs polar vs nonpolar share'],
      ['Valence Pair', 'Shared/Donated e⁻', '2 e⁻ / bond', 'Single (2), double (4), triple (6) covalent bonds'],
      ['Lattice Energy', 'Ionic Crystal Hold', 'kJ/mol', 'Makes salts brittle high-melting solids'],
      ['Dipole', 'Partial Charge Shift', 'δ⁺ / δ⁻', 'Causes polarity and water solubility']
    ],
    example: ['Classify bonding in NaCl (EN: Na 0.93, Cl 3.16) vs CH₄ (C 2.55, H 2.20).', ['1. NaCl: ΔEN = 3.16 − 0.93 = 2.23 (>1.7) → Ionic crystal transfer.', '2. CH₄: ΔEN = 2.55 − 2.20 = 0.35 (<0.4) → Nonpolar covalent sharing.'], 'NaCl is Ionic; CH₄ is Nonpolar Covalent.'],
    myths: [
      ['Water molecules stay joined in crystal slabs like table salt.', 'Covalent H₂O molecules exist as discrete neutral units attracted mildly via intermolecular H-bonds.'],
      ['Solid table salt conducts electricity.', 'Locked ions in NaCl crystals cannot move; dissolving in water or melting frees ions to conduct.']
    ],
    anims: [
      { id: '2d-bonding-reactions', title: '2D Ionic Electron Transfer vs Covalent Orbital Sharing', obs: 'Toggle Covalent H₂O and Ionic Na⁺Cl⁻ to observe electron sharing between nonmetals vs full donation.', cont: 'Continuing the lecture: inspect why periodic electronegativity differences drive these two distinct paths.', deep: 'Breaking vs forming these bonds sets net enthalpy ΔH during chemical reactions.' },
      { id: '2d-periodic-trends', title: '2D Donor vs Acceptor Periodic Positions', obs: 'Compare low-EN left-column donors (Li, Na) against high-EN right-column acceptors (O, F, Cl).', cont: 'Next, see how ionic vs covalent attractions set solid melting points and phase transitions.', deep: 'Metal-metal bonding pools delocalized valence electrons into shiny malleable electron seas.' },
      { id: 'three-atom', title: '3D Valence Ring Capacity Driving Octet Pairing', obs: 'Look directly at empty outer shell slots in Carbon (4 gaps) vs Oxygen (2 gaps).', cont: 'End by seeing how bond strength controls solid lattice melting vs gas evaporation.', deep: 'Carbon’s 4 symmetrical covalent bonds unlock rich 3D organic chains and diamond strength.' },
      { id: '2d-states-kinetics', title: 'Bond Strength Controlling Phase & Melting Point', obs: 'Watch weak intermolecular forces melt early while strong ionic/covalent networks resist intense heat.', cont: 'You have linked periodic electron pull directly to molecular structure and bulk material properties.', deep: 'Diamond melts above 3,500 °C because every bond is continuous 3D covalent lattice.' }
    ],
    quiz: [
      { question: 'Why does Magnesium (2 valence e⁻) bond with TWO Chlorine atoms to make MgCl₂?', options: ['Mg absorbs nuclei', 'Mg transfers 1 valence electron to each Cl so all three fill octets', 'Cl weighs half', 'Magnetic attraction'], correctIndex: 1, explanation: 'Mg loses 2 e⁻ → Mg²⁺ while two Cl atoms each gain 1 e⁻ → 2 Cl⁻.' },
      { question: 'Which bond forms between two Oxygen atoms in breathable O₂?', options: ['Ionic transfer', 'Double covalent share (2 electron pairs)', 'Metallic sea', 'Nuclear fusion'], correctIndex: 1, explanation: 'Each Oxygen needs 2 electrons and shares two pairs equally.' }
    ]
  },

  'chem-reactions': {
    formula: 'Reactants → Products   |   Total Mass & Atom Counts Conserved',
    precise: 'Chemical reactions rearrange atoms by breaking reactant bonds and forming new product bonds with different properties—never creating or destroying atoms (Conservation of Mass).',
    medium: 'Signs of reaction include gas bubbling, precipitate formation, color change, or temperature shift. Energy must first be invested to strain initial reactant bonds (Activation Eₐ) before new product bonds click cleanly into place and release or absorb net enthalpy ΔH.',
    deep: 'Classification groups reactions by pattern: Synthesis (A+B→AB), Decomposition (AB→A+B), Single/Double Replacement, Acid-Base Neutralization, Combustion, and Redox electron shifts—every one obeying exact integer mole ratios.',
    vars: [
      ['Reactants', 'Starting Substances', 'mol', 'Bonds break initially via collision energy'],
      ['Products', 'New Substances', 'mol', 'New bond geometry with distinct properties'],
      ['Eₐ', 'Activation Energy', 'kJ/mol', 'Minimum collision threshold required'],
      ['ΔH', 'Enthalpy Shift', 'kJ/mol', 'Heat absorbed (>0) or released (<0)']
    ],
    example: ['Burning 16 g Methane (CH₄) with 64 g Oxygen produces 44 g CO₂ plus water. How much water forms?', ['1. Conservation of Mass: Total Reactants = 16 + 64 = 80 g.', '2. Total Products = 80 g → Water = 80 − 44 = 36 g H₂O.'], '36 g of H₂O forms with zero mass lost.'],
    myths: [
      ['Burning wood destroys mass completely because ashes weigh little.', 'Escaping CO₂ and water vapor gases carry the missing mass; weighed inside a sealed chamber, mass stays 100% constant.'],
      ['Phase boiling (H₂O liquid → steam) is a chemical reaction.', 'Boiling breaks weak attractions between intact water molecules without breaking internal O–H bonds.']
    ],
    anims: [
      { id: '2d-balancing-equations', title: '2D Atomic Rearrangement & Mass Conservation', obs: 'Watch reactant molecules split and reassemble into new product pairs while every element tally matches across the arrow.', cont: 'Continuing the lecture: inspect the energy hill reactant molecules must climb before rearranging.', deep: 'Balancing coefficients ensures every reaction respects Daltons’ indestructible atomic conservation.' },
      { id: '2d-thermochemistry-profile', title: '2D Energy Barrier Eₐ & Heat Release/Absorption', obs: 'Compare exothermic heat release against endothermic cooling and test how catalysts lower peak Eₐ.', cont: 'Next, see how raising temperature speeds molecular collisions over that activation hill.', deep: 'Bond energy sums ΔH ≈ Σ(Bonds Broken) − Σ(Bonds Formed).' },
      { id: '2d-states-kinetics', title: 'Collision Speed & Kinetic Activation Threshold', obs: 'Raise Kelvin temperature to push faster molecular impacts over threshold speed.', cont: 'Finish by reviewing the bond break/form pairs driving reactions forward.', deep: 'Only properly oriented, energetic collisions succeed in forming products.' },
      { id: '2d-bonding-reactions', title: 'Bonding Shifts Behind Reaction Energy', obs: 'Compare ionic vs covalent rearrangements across molecular species.', cont: 'You have traced chemical reactions across atom conservation, energy barriers, and collision rates.', deep: 'Spontaneous reactions maximize overall entropy plus enthalpy favorability (ΔG = ΔH − TΔS).' }
    ],
    quiz: [
      { question: 'Why must sealed iron rusting gain weight slightly in open air?', options: ['Iron grows protons', 'Oxygen gas from air binds chemically onto the iron lattice', 'Heat weighs down', 'Moisture evaporates'], correctIndex: 1, explanation: 'Iron + O₂ forms heavier Fe₂O₃ oxide; total system mass (Fe + O₂) stays constant.' },
      { question: 'Which process is strictly a physical change rather than a chemical reaction?', options: ['Cooking an egg', 'Burning paper', 'Melting ice cubes', 'Rusting steel'], correctIndex: 2, explanation: 'Melting preserves intact H₂O molecules cleanly.' }
    ]
  },

  'chem-balancing': {
    formula: 'a Reactant₁ + b Reactant₂ → c Product   |   Σ Atoms_Left = Σ Atoms_Right',
    precise: 'Balancing a chemical equation adjusts leading whole-number coefficients until every element has identical atom counts on both reactant and product sides—never altering chemical subscripts.',
    medium: 'Subscripts define molecule identity (changing H₂O to H₂O₂ turns harmless water into toxic peroxide!). Instead, coefficients multiply entire molecules, starting with complex formulas and balancing lone H₂ or O₂ gases last.',
    deep: 'Coefficients simultaneously specify individual molecule ratios AND macroscopic molar ratios used in industrial stoichiometry—making balanced equations the accounting ledger for chemical manufacturing, fuel-air engine tuning, and pharmaceutical yields.',
    vars: [
      ['Coefficient', 'Leading Multiplier', 'Integer', 'Scales total molecules without changing identity'],
      ['Subscript', 'In-Formula Count', 'Fixed', 'Defines chemical identity; never edit when balancing'],
      ['Reactants / Products', 'Left / Right Sides', 'Mass-equal', 'Every element must match count across →'],
      ['Yield Ratio', 'Mole Proportion', 'a : b : c', 'Sets exact industrial feedstock proportions']
    ],
    example: ['Balance Methane combustion: __ CH₄ + __ O₂ → __ CO₂ + __ H₂O.', ['1. Balance C: 1 CH₄ → 1 CO₂ (C=1). Balance H: 4 H in CH₄ → 2 H₂O (H=4).', '2. Count O on right: 2 (in CO₂) + 2 (in 2 H₂O) = 4 O → put 2 O₂ on left.'], 'Balanced: CH₄ + 2 O₂ → CO₂ + 2 H₂O.'],
    myths: [
      ['You can fix unbalanced oxygen counts by writing H₂O₂ instead of 2 H₂O.', 'Changing subscripts invents a totally different compound rather than balancing the reaction!'],
      ['Balancing matches molecule count (total numbers of molecules) on both sides.', 'Atom counts per element must match; 3 molecules (N₂ + 3H₂ = 4) routinely yield 2 NH₃ molecules!']
    ],
    anims: [
      { id: '2d-balancing-equations', title: '2D Interactive Coefficient Balancer (H₂O & NH₃)', obs: 'Step coefficients a, b, c interactively until element balance counters snap cleanly to equal on both sides.', cont: 'Continuing the lecture: link tiny balanced molecule counts up to gram-scale mole ratios.', deep: 'Total mass balances whenever every element tally matches across both sides.' },
      { id: '2d-mole-avogadro', title: 'Scaling Equations From Molecules Up to Avogadro Moles', obs: 'Understand why 2 H₂ + 1 O₂ → 2 H₂O reads equally well as "2 moles + 1 mole → 2 moles".', cont: 'Next, visualize why subscripts represent rigid bonded molecule shapes that coefficients never alter.', deep: 'Molar masses allow weighing exact Avogadro multiples on digital lab scales.' },
      { id: '2d-bonding-reactions', title: 'Why Subscripts Are Locked by Fixed Chemical Bonds', obs: 'Observe fixed H₂O atomic geometry explaining why coefficients multiply intact molecules.', cont: 'Finish with neutralization equations preserving H⁺ and OH⁻ balance.', deep: 'Doubling coefficients doubles reaction enthalpy ΔH proportionally.' },
      { id: '2d-acids-equilibrium', title: 'Stoichiometric Charge & Proton Balance in Solution Reactions', obs: 'Track ion counts balancing H₃O⁺ and OH⁻ cleanly into neutral H₂O.', cont: 'You now master balancing mechanics, subscript discipline, and mole-scale scaling.', deep: 'Net ionic equations strip away unchanged spectator ions.' }
    ],
    quiz: [
      { question: 'What is the ONLY part of a formula you may change when balancing equations?', options: ['Chemical element symbols', 'Leading whole-number coefficients', 'Atomic subscripts', 'Charge signs'], correctIndex: 1, explanation: 'Only coefficients scale molecule count without changing substance identity.' },
      { question: 'Balance: ___ Fe + ___ O₂ → ___ Fe₂O₃. What are the coefficients?', options: ['1, 1, 1', '2, 3, 2', '4, 3, 2', '2, 1, 1'], correctIndex: 2, explanation: '4 Fe + 3 O₂ → 2 Fe₂O₃ balances 4 Fe and 6 O atoms cleanly.' }
    ]
  },

  'chem-acids': {
    formula: 'pH = −log₁₀[H₃O⁺]   |   [H₃O⁺][OH⁻] = 10⁻¹⁴   |   Acid + Base → Salt + H₂O',
    precise: 'Acids donate hydrogen protons (H⁺ → H₃O⁺, pH < 7), bases accept protons or supply hydroxide ions (OH⁻, pH > 7), and mixing them neutralizes pH toward 7 forming water and salt.',
    medium: 'Because the pH scale is base-10 logarithmic, stepping from pH 5 to pH 3 boosts hydronium acidity 100-fold! Strong acids (HCl) ionize 100% immediately, while weak acids (vinegar CH₃COOH) sit in partial reversible equilibrium.',
    deep: 'Brønsted-Lowry theory generalizes beyond water: every acid transfers H⁺ to become its conjugate base, while biological buffers pair weak acids with conjugate bases to keep human blood tightly locked near pH 7.35–7.45.',
    vars: [
      ['pH', 'Acidity Scale', '0–14 (25 °C)', '7 = Neutral; <7 Acidic; >7 Basic'],
      ['[H₃O⁺]', 'Hydronium Molarity', 'mol/L (M)', 'Drops 10× per single upward pH step'],
      ['[OH⁻]', 'Hydroxide Molarity', 'mol/L (M)', 'Dominates alkaline solutions above pH 7'],
      ['K_w', 'Water Constant', '1.0 × 10⁻¹⁴', 'Links [H₃O⁺] and [OH⁻] inversely in water']
    ],
    example: ['Orange juice measures [H₃O⁺] = 1.0 × 10⁻⁴ M. Find pH and compare against pH 6 rainwater.', ['1. pH = −log₁₀(10⁻⁴) = 4.0.', '2. Difference = 6 − 4 = 2 pH units → 10² = 100× more acidic than pH 6.'], 'Juice is pH 4.0 (100× stronger H₃O⁺ than pH 6).'],
    myths: [
      ['pH 2 acid is only twice as acidic as pH 4 acid.', 'Every unit shift represents 10× factor, so pH 2 is 10² = 100× more concentrated!'],
      ['All acids burn skin instantly while all bases are harmless soaps.', 'Concentrated strong bases like NaOH drain cleaner burn tissue even faster via saponification!']
    ],
    anims: [
      { id: '2d-acids-equilibrium', title: '2D Aqueous H₃O⁺ vs OH⁻ Beaker & Logarithmic pH Scale', obs: 'Slide pH from 1 (strong acid) across 7 (neutral) to 14 (alkaline base) and watch ion balance invert.', cont: 'Continuing the lecture: inspect why covalent H–Cl dissolves ionically into solvated hydronium.', deep: 'Even pure neutral pH 7 water contains equal 10⁻⁷ M trace H₃O⁺ and OH⁻ ions via self-ionization.' },
      { id: '2d-bonding-reactions', title: 'Polar Bond Dissociation Forming Aqueous Ions', obs: 'Watch strongly electronegative groups release proton H⁺ cleanly inside polar water.', cont: 'Next, verify neutralization reaction conservation (HCl + NaOH → NaCl + H₂O).', deep: 'Electronegative oxygen centers stabilize acid anions and boost acid strength.' },
      { id: '2d-balancing-equations', title: 'Neutralization Equation Atom & Charge Accounting', obs: 'Balance H⁺ + OH⁻ → H₂O and inspect ionic salt spectating conservation.', cont: 'Close by watching proton transfer drive battery and pH electrode potentials.', deep: 'Acid-base titrations pinpoint unknown sample concentrations precisely at stoichiometric equivalence.' },
      { id: '2d-electrochem-cell', title: '2D Aqueous Ion Migration & Glass pH Sensing Link', obs: 'Digital pH meters measure tiny millivolt half-cell potentials proportional directly to solution pH.', cont: 'You have spanned logarithmic pH, proton transfer, neutralization stoichiometry, and pH sensing.', deep: 'Nernst slope shifts roughly 59 mV per pH unit at room temperature.' }
    ],
    quiz: [
      { question: 'How much more acidic (higher [H₃O⁺]) is pH 3 vinegar compared with pH 6 milk?', options: ['2×', '3×', '100×', '1,000×'], correctIndex: 3, explanation: '3 units difference → 10³ = 1,000× higher hydronium concentration.' },
      { question: 'Neutralizing an acid cleanly with an alkali base produces water and:', options: ['Pure hydrogen gas', 'An ionic salt', 'Heavy metal', 'Pure oxygen'], correctIndex: 1, explanation: 'Acid + Base → Salt + H₂O.' }
    ]
  },

  'chem-states': {
    formula: 'KE_avg = (3/2) k_B T   |   P V = n R T   |   Latent Heat q = m · L',
    precise: 'Solids, liquids, and gases contain the exact same molecules—differing solely in kinetic thermal energy versus intermolecular attraction, which sets fixed crystal order, fluid sliding, or fast chaotic gas expansion.',
    medium: 'Adding heat inside a solid raises vibration amplitude until reaching melting point—where extra energy breaks rigid lattice bonds at constant temperature (Latent Heat) rather than speeding temperature further until phase change completes.',
    deep: 'Kinetic Molecular Theory relates macroscopic temperature directly to average translational speed (T ∝ ½mv²), generating gas pressure through billions of elastic container wall impacts per second (PV = nRT) and explaining diffusion rates across lighter vs heavier molecules.',
    vars: [
      ['T', 'Absolute Temperature', 'Kelvin (K)', 'Proportional directly to average molecular KE'],
      ['P', 'Gas Pressure', 'Pa / atm', 'Wall force per area from molecule collisions'],
      ['V', 'Container Volume', 'm³ / L', 'Space freely traversed in gas phase'],
      ['L_f, L_v', 'Latent Heat', 'J/kg', 'Energy spent rearranging bonds during phase shifts']
    ],
    example: ['Double the Kelvin temperature of sealed rigid Nitrogen gas from 200 K to 400 K. What happens to pressure?', ['1. Constant V and moles n mean P ∝ T (Gay-Lussac Law).', '2. T doubles (400/200 = 2×) → Pressure P doubles cleanly!'], 'Pressure doubles (2×) due to faster, harder wall collisions.'],
    myths: [
      ['Boiling bubbles inside water contain trapped air or split Hydrogen/Oxygen gas.', 'Boiling bubbles inside pure water are pure H₂O water-vapor steam pockets!'],
      ['A thermometer keeps climbing steadily even while ice melts inside an ice-water bath.', 'Incoming heat goes into breaking crystal attractions (latent heat), locking ice-water cleanly at 0 °C until fully melted.']
    ],
    anims: [
      { id: '2d-states-kinetics', title: '2D Solid → Liquid → Gas Transitions & Speed Histogram', obs: 'Slide Temperature from 100 K (vibrating crystal solid) through 300 K (sliding liquid) up to 550 K (fast gas collisions).', cont: 'Continuing the lecture: compare latent phase bond breakage on an energy coordinate.', deep: 'Watch the Boltzmann speed bars spread right smoothly as Kelvin temperature climbs.' },
      { id: '2d-thermochemistry-profile', title: 'Endothermic Latent Bond Absorption During Phase Changes', obs: 'Breaking liquid surface attractions during vaporization absorbs latent enthalpy ΔH > 0, cooling sweating skin.', cont: 'Next, explore why strong ionic or H-bond attractions raise melting and boiling points.', deep: 'Evaporative cooling strips away the fastest high-KE molecules first.' },
      { id: '2d-bonding-reactions', title: 'Intermolecular Attraction Strength vs Boiling Point', obs: 'Compare polar H₂O dipole attraction against nonpolar methane to explain high liquid water stability.', cont: 'Compare molecular kinetic exchange macroscopically with mechanical KE conservation.', deep: 'Hydrogen bonding elevates water’s boiling point nearly 200 °C above similar-mass hydrides.' },
      { id: '3d-pendulum-energy', title: '3D Macroscopic KE ↔ PE Analogy to Thermal Energy', obs: 'Visualize kinetic-to-potential energy exchange mirrored down at microscopic crystal spring vibrations.', cont: 'You now connect macro pressure/temperature gauges to microscopic Boltzmann speed distributions.', deep: 'Solid crystal heat capacity comes equally from vibration KE and lattice spring PE.' }
    ],
    quiz: [
      { question: 'Why does water temperature plateau flat at 100 °C during vigorous boiling?', options: ['Stove turns off', 'Heat goes into breaking intermolecular attractions (latent vaporization) instead of raising KE', 'Molecules shrink', 'Pressure vanishes'], correctIndex: 1, explanation: 'Latent heat separates liquid molecules into gas without increasing average temperature.' },
      { question: 'What happens to average molecular kinetic energy if Kelvin temperature triples?', options: ['Divides by 3', 'Triples cleanly', 'Unchanged', 'Increases 9×'], correctIndex: 1, explanation: 'Absolute Kelvin T is directly proportional to average translational kinetic energy.' }
    ]
  },

  // ================= CHEMISTRY: QUANTITATIVE & APPLIED =================
  'chem-mole': {
    formula: 'n = m / M   |   N = n · N_A   (N_A = 6.022 × 10²³ mol⁻¹)   |   C = n / V',
    precise: 'The Mole is chemistry’s counting dozen (6.022 × 10²³ particles), bridging tiny invisible atomic masses cleanly to exact laboratory gram weighings via Molar Mass M (g/mol).',
    medium: 'Because Iron atoms weigh ~4.6× more than Carbon atoms, weighing 55.8 g of Fe and 12.0 g of C puts the EXACT same number of reactive atoms inside both beakers—1.00 mole each—so reactions mix cleanly in particle ratios.',
    deep: 'At Standard Temperature & Pressure (STP), 1.00 mole of ANY ideal gas occupies ~22.4 L because particle spacing dominates molecule size. Molarity (mol/L) extends mole counting cleanly into liquid titrations.',
    vars: [
      ['n', 'Amount in Moles', 'mol', 'Quantity count in units of 6.022×10²³'],
      ['m', 'Sample Mass', 'g', 'Laboratory balance reading'],
      ['M', 'Molar Mass', 'g/mol', 'Numerically matches periodic atomic weight sum'],
      ['N_A', 'Avogadro Constant', '6.022×10²³ mol⁻¹', 'Count of particles per single mole']
    ],
    example: ['Calculate moles inside 36.0 g of pure water (H₂O: H=1.0, O=16.0 g/mol).', ['1. Sum Molar Mass M = 2(1.0) + 16.0 = 18.0 g/mol.', '2. Divide: n = 36.0 / 18.0 = 2.00 mol (1.20 × 10²⁴ H₂O molecules).'], '2.00 moles of water molecules.'],
    myths: [
      ['Equal gram masses of two elements hold equal numbers of atoms.', 'Heavier atoms need more grams per mole; 10 g H₂ holds 28× more molecules than 10 g N₂.'],
      ['One mole of H₂O and one mole of Fe weigh the same.', 'Equal moles hold equal particle COUNT, yielding distinct masses (18 g vs 55.8 g).']
    ],
    anims: [
      { id: '2d-mole-avogadro', title: '2D Mole Comparator: Equal Particle Count, Different Gram Masses', obs: 'Step Moles n up to verify all three beakers hold matching particle counts while Fe mass climbs far above Carbon and H₂O.', cont: 'Continuing the lecture: plug mole ratios directly into balanced chemical equations.', deep: 'Atomic weight on the Periodic Table simultaneously reads amu per atom AND grams per mole!' },
      { id: '2d-balancing-equations', title: 'Converting Lab Grams → Moles → Balanced Reaction Ratios', obs: 'Balanced coefficients count moles directly, never raw grams!', cont: 'Next, verify how gas moles dictate collision density and pressure at temperature T.', deep: 'Skipping the gram-to-mole step is the #1 error in chemical formulation.' },
      { id: '2d-states-kinetics', title: 'Equal Gas Moles Occupying Equal STP Volumes (PV = nRT)', obs: 'Compare identical gas particle counts pushing container walls identically regardless of molecular weight.', cont: 'Finally, look down at single Carbon-12 nucleons defining the gram-to-mole standard.', deep: 'Light H₂ bounces faster to match heavy CO₂ pressure cleanly at identical temperature and mole count.' },
      { id: 'three-atom', title: '3D Carbon-12 Nucleon Standard Setting Molar Mass Scale', obs: '12 grams of Carbon-12 atoms (6p⁺ + 6n⁰) serves as the classic molar calibration benchmark.', cont: 'You have spanned Avogadro counting, molar mass scales, gas volume, and equation stoichiometry.', deep: 'SI redefined N_A as an exact fixed integer multiple 6.02214076×10²³ mol⁻¹ in 2019.' }
    ],
    quiz: [
      { question: 'Which sample contains the largest number of atoms?', options: ['12 g Carbon (12 g/mol)', '12 g Iron (55.8 g/mol)', '12 g Helium (4 g/mol)', 'All equal'], correctIndex: 2, explanation: '12 g / 4 g/mol = 3.0 moles Helium (highest particle count!).' },
      { question: 'How many molecules exist inside 0.50 mole of CO₂?', options: ['6.022×10²³', '3.011×10²³', '22.0', '1.2×10²⁴'], correctIndex: 1, explanation: '0.50 × N_A = 3.011 × 10²³ molecules.' }
    ]
  },

  'chem-stoich': {
    formula: 'Grams_A ÷ M_A → Moles_A × (b/a) → Moles_B × M_B → Grams_B',
    precise: 'Stoichiometry calculates exact reactant weights needed and product yields expected by converting lab grams into moles, scaling by balanced equation ratios, and converting back to grams.',
    medium: 'Whenever reactants aren’t mixed in exact equation ratios, one ingredient runs out completely first—the Limiting Reagent—capping total product output while leaving unused excess reactant sitting behind.',
    deep: 'Percent Yield compares actual harvested product against theoretical stoichiometric ceiling (% Yield = Actual/Theoretical × 100%). Real industrial plants run cheap air/water reactants slightly in excess to drive expensive catalysts or precious precursors near 100% conversion.',
    vars: [
      ['Mole Ratio', 'Coeff b / Coeff a', 'mol/mol', 'Bridge directly read from balanced equation'],
      ['Limiting Reagent', 'First Depleted Input', 'mol', 'Determines maximum theoretical product formed'],
      ['Excess Reagent', 'Leftover Reactant', 'mol / g', 'Portion remaining untouched after reaction stops'],
      ['% Yield', 'Process Efficiency', '%', '(Actual Output / Theoretical Output) × 100%']
    ],
    example: ['In 2 H₂ + O₂ → 2 H₂O, you mix 3 mol H₂ with 1 mol O₂. Which limits yield and how much water forms?', ['1. 1 mol O₂ consumes 2 mol H₂ → produces 2 mol H₂O.', '2. O₂ empties completely first (Limiting); 1 mol H₂ remains leftover in excess.'], 'O₂ limits output; 2.0 moles H₂O form with 1.0 mol H₂ leftover.'],
    myths: [
      ['Whichever reactant starts with fewer grams is automatically limiting.', 'You must convert grams into MOLES first and divide by equation coefficients!'],
      ['100% theoretical yield always happens automatically in real lab glassware.', 'Side reactions, reversible equilibrium, and vessel losses keep real yields under 100%.']
    ],
    anims: [
      { id: '2d-balancing-equations', title: '2D Stoichiometric Coefficient Ratios & Limiting Excess Counts', obs: 'Try uneven ratios (like 3 H₂ vs 1 O₂) to see unused molecules leftover once reaction pairs complete.', cont: 'Continuing the lecture: remember why every coefficient ratio operates strictly in moles rather than raw grams.', deep: 'Divide starting moles by each coefficient: the smallest quotient exposes the limiting reagent immediately.' },
      { id: '2d-mole-avogadro', title: 'Gram-to-Mole Mass Translation Step', obs: 'Convert scale weighings cleanly via n = m/M before multiplying by balanced stoichiometric coefficients.', cont: 'Next, track heat released per stoichiometric mole of reaction progress.', deep: 'Industrial ammonia plants compute stoichiometric gas feed ratios continuously using mass flow sensors.' },
      { id: '2d-thermochemistry-profile', title: 'Enthalpy Scaling Per Balanced Mole Converted', obs: 'Notice ΔH scales linearly with moles of limiting reagent reacted.', cont: 'Finish with titration stoichiometry measuring unknown acid/base concentrations precisely.', deep: 'Burning double moles of fuel doubles kJ heat output cleanly.' },
      { id: '2d-acids-equilibrium', title: 'Solution Stoichiometry & Neutralization Titrations', obs: 'See exact proton-to-hydroxide 1:1 stoichiometric match hit crisp neutral pH 7.', cont: 'You now master limiting reagents, gram-mole-gram pipelines, and titration stoichiometry.', deep: 'Incomplete combustion shifts hydrocarbon stoichiometry toward CO instead of CO₂.' }
    ],
    quiz: [
      { question: 'In N₂ + 3H₂ → 2NH₃, reacting 2 mol N₂ with 3 mol H₂ yields how much NH₃?', options: ['4 mol', '2 mol (H₂ is limiting)', '5 mol', '6 mol'], correctIndex: 1, explanation: '3 mol H₂ limits the reaction cleanly to 1× equation cycle → 2 mol NH₃ (1 mol N₂ leftover).' },
      { question: 'Before reading mole ratios from an equation, you must first convert masses into:', options: ['Liters', 'Degrees Kelvin', 'Moles (via Molar Mass)', 'Newtons'], correctIndex: 2, explanation: 'Balanced coefficients relate particle/mole counts rather than grams.' }
    ]
  },

  'chem-thermo': {
    formula: 'ΔH = H_products − H_reactants   |   q = m · c · ΔT   |   ΔG = ΔH − TΔS',
    precise: 'Thermochemistry tracks heat flow during reactions: Exothermic reactions (ΔH < 0) release net warmth because product bonds sit lower and tighter in energy, while Endothermic reactions (ΔH > 0) absorb surrounding heat.',
    medium: 'Even vigorous exothermic fuels need an initial spark (Activation Energy Eₐ) to break existing reactant bonds first. Calorimetry measures reaction heat q = m·c·ΔT cleanly from water temperature change inside insulated cups.',
    deep: 'Catalysts accelerate reactions without altering ΔH—they merely provide an alternate route with lower peak barrier Eₐ. Enthalpy also obeys Hess’s Law: stacking intermediate steps sums cleanly to identical net ΔH.',
    vars: [
      ['ΔH', 'Enthalpy Change', 'kJ/mol', 'Negative = heat released; Positive = heat absorbed'],
      ['Eₐ', 'Activation Barrier', 'kJ/mol', 'Hill height lowered exclusively by catalysts'],
      ['c', 'Specific Heat Capacity', '4.184 J/g·°C (H₂O)', 'Water resists ΔT strongly due to H-bonds'],
      ['q', 'Thermal Transfer', 'Joules (J)', 'Measured calorimetry heat q = m · c · ΔT']
    ],
    example: ['Dissolving a salt warms 100 g water from 22.0 °C to 28.0 °C (c = 4.18 J/g°C). Compute heat released.', ['1. ΔT = 28.0 − 22.0 = +6.0 °C.', '2. q_water = 100 × 4.18 × 6.0 = +2,508 J absorbed by water → ΔH < 0 (−2.51 kJ exothermic).'], 'Water absorbs 2.51 kJ; salt dissolution is Exothermic.'],
    myths: [
      ['Exothermic reactions feel cold because heat leaves the chemicals.', 'Heat leaves chemical bonds INTO the beaker and thermometer, so exothermic flasks feel HOT!'],
      ['Adding a catalyst increases total ΔH heat output of a reaction.', 'Start and finish enthalpy levels stay identical; catalysts solely lower activation barrier Eₐ.']
    ],
    anims: [
      { id: '2d-thermochemistry-profile', title: '2D Reaction Enthalpy Coordinate & Catalyst Shortcut', obs: 'Flip between Exothermic and Endothermic curves and toggle a Catalyst to watch Eₐ drop while ΔH stays fixed.', cont: 'Continuing the lecture: link ΔT temperature jumps directly to molecular speed and calorimetry.', deep: 'Note ΔH_reverse simply flips sign (−ΔH_forward) while Eₐ_reverse = Eₐ_fwd − ΔH.' },
      { id: '2d-states-kinetics', title: 'Calorimetry Temperature Link: Faster Molecular Motion', obs: 'Exothermic bond energy dumps kinetic warmth into solvent molecules, climbing thermometer K.', cont: 'Next, look directly at reactant bond breaking vs new bond formation energy.', deep: 'Water’s high specific heat makes oceans stabilize global coastal weather.' },
      { id: '2d-bonding-reactions', title: 'Breaking Weak Bonds vs Forming Tight Product Bonds', obs: 'Energy goes IN to break reactant bonds and spills OUT when stronger product bonds click shut.', cont: 'Close by checking how balanced stoichiometry scales total thermochemical kJ released.', deep: 'Combustion fuels pack unstable O₂ double-bonds yielding ultra-stable CO₂ and H₂O.' },
      { id: '2d-balancing-equations', title: 'Thermochemical Equations: Scaling kJ With Moles', obs: 'Balanced coefficients set exact stoichiometric mole heat ΔH per run.', cont: 'You have connected reaction coordinates, calorimetry ΔT, catalysts, and Hess stoichiometry.', deep: 'Bomb calorimeters measure ΔU at fixed volume rigorously for nutrition & rocket fuels.' }
    ],
    quiz: [
      { question: 'An instant cold pack chills water sharply upon squeezing. Its reaction enthalpy ΔH is:', options: ['Negative (Exothermic)', 'Positive (Endothermic absorbing water heat)', 'Zero', 'Nuclear'], correctIndex: 1, explanation: 'Pulling thermal heat from surrounding water yields cold feel and ΔH > 0.' },
      { question: 'Adding a catalyst lowers which feature on an enthalpy diagram?', options: ['Reactants height', 'Products height', 'Activation energy peak Eₐ', 'Net ΔH difference'], correctIndex: 2, explanation: 'Catalysts lower activation threshold Eₐ without modifying ΔH.' }
    ]
  },

  'chem-electro': {
    formula: 'Oxidation: Loss of e⁻ (Anode)   |   Reduction: Gain of e⁻ (Cathode)   |   E°_cell = E°_cath − E°_an',
    precise: 'Electrochemistry couples oxidation-reduction electron transfers cleanly through external wires to turn chemical energy into voltage (galvanic batteries) or drive non-spontaneous reactions with external power (electrolysis).',
    medium: 'Remember AN OX & RED CAT: oxidation occurs at the Anode (e.g. Zn → Zn²⁺ + 2e⁻), releasing electrons through the external load to reduce ions at the Cathode (Cu²⁺ + 2e⁻ → Cu). A salt bridge completes ion neutrality inside solutions.',
    deep: 'Standard reduction potentials predict spontaneous voltage E°_cell = E°_cathode − E°_anode. Rechargeable lithium-ion EV cells reverse electron and ion flow cleanly under charger voltage—balancing cathode chemistry (LFP vs NMC) against thermal safety and BMS thresholds.',
    vars: [
      ['Anode', 'Oxidation Electrode', 'e⁻ Source (−)', 'Releases electrons into external circuit'],
      ['Cathode', 'Reduction Electrode', 'e⁻ Sink (+)', 'Receives arriving electrons to reduce ions'],
      ['E°_cell', 'Cell Voltage', 'Volts (V)', 'Potential driving current (+ = spontaneous)'],
      ['Salt Bridge', 'Ionic Channel', 'K⁺ / NO₃⁻', 'Prevents charge buildup between half-cells']
    ],
    example: ['Given E°(Cu²⁺/Cu) = +0.34 V and E°(Zn²⁺/Zn) = −0.76 V, find spontaneous Daniell cell voltage.', ['1. Copper has higher potential → Cathode (+0.34 V); Zinc oxidizes → Anode (−0.76 V).', '2. E°_cell = +0.34 − (−0.76) = +1.10 V.'], 'Spontaneous Galvanic voltage = +1.10 V.'],
    myths: [
      ['Electrons swim straight through the liquid electrolyte between anode and cathode.', 'Electrons travel ONLY along the external metal wire; dissolved ions carry current inside liquid electrolytes and salt bridges!'],
      ['Pulling out the salt bridge keeps battery voltage intact.', 'Removing the salt bridge stops current immediately as half-cells polarize oppositely.']
    ],
    anims: [
      { id: '2d-electrochem-cell', title: '2D Galvanic Cell: Anode Oxidation, Wire Flow & Salt Bridge', obs: 'Toggle the external switch to watch Zn oxidize, electrons cross externally toward Cu plating, and salt bridge balance hold.', cont: 'Continuing the lecture: scale up from beaker half-cells into an engineered modern 3D Lithium-Ion battery.', deep: 'Over time Zinc electrode thins away while Copper cathode noticeably thickens.' },
      { id: 'three-battery', title: '3D Lithium-Ion Electrochemical Cell Architecture', obs: 'Inspect graphite anode, lithium separator membrane, and metal-oxide cathode working inside EV & phone cells.', cont: 'Next, see how electrode acidity/pH shifts redox stability and corrosion.', deep: 'Lithium-ion intercalation avoids destructive electrode dissolving for thousands of recharge cycles.' },
      { id: '2d-acids-equilibrium', title: 'Aqueous Ion Balance & Corrosion Acid Influence', obs: 'Acidic H₃O⁺ accelerates iron rusting oxidation while passivation slows alkaline batteries.', cont: 'Close by watching chemical voltage drive steady DC current around an electric circuit.', deep: 'Nernst equation links cell voltage slightly to ion concentration shifts.' },
      { id: 'three-circuit', title: '3D Battery Voltage Pushing External Circuit Power', obs: 'Connect redox electrochemical potential directly to load current I = V / R.', cont: 'You have bridged beaker redox half-reactions to Lithium-ion engineering and load circuits.', deep: 'Electrolysis reverses spontaneous voltage—forcing water into pure H₂ + O₂.' }
    ],
    quiz: [
      { question: 'Where does Oxidation (loss of electrons) always occur in any electrochemical cell?', options: ['Salt bridge only', 'Always at the Anode', 'Always at the Cathode', 'Outside the wires'], correctIndex: 1, explanation: 'AN OX: Oxidation always takes place at the Anode.' },
      { question: 'What happens immediately if you yank the salt bridge out of a working Zn/Cu cell?', options: ['Voltage doubles', 'Current drops to zero as charge neutrality breaks', 'Copper melts', 'Acid boils'], correctIndex: 1, explanation: 'Without internal ion balance, half-cell electrostatic buildup stops electron flow instantly.' }
    ]
  },

  'chem-organic': {
    formula: 'Alkanes: CₙH₂ₙ₊₂   |   Alkenes: CₙH₂ₙ (C=C)   |   Functional Groups: −OH, −COOH',
    precise: 'Organic Chemistry studies Carbon compounds; Carbon’s 4 valence electrons let it form endless stable chains, branched rings, and multiple bonds customized by reactive functional groups.',
    medium: 'Alkanes hold saturated single bonds (low reactivity fuels like methane & octane), whereas Alkenes feature C=C double bonds ready for chemical additions. Attaching an Oxygen-Hydrogen group (−OH) turns hydrocarbon ethane into polar soluble Ethanol.',
    deep: 'Isomers share identical chemical formulas (e.g. C₄H₁₀) yet rearrange carbon skeletons into radically different boiling points and biological receptor shapes. Functional groups (−OH alcohols, −COOH acids, −NH₂ amines) govern organic reactivity far more reliably than raw chain length.',
    vars: [
      ['Tetravalent C', '4 Covalent Bonds', '109.5° / 120°', 'Builds sturdy carbon-to-carbon backbones'],
      ['Alkane / Alkene', 'Single / C=C Double', 'Saturated vs Unsat.', 'Double bonds react readily across π electrons'],
      ['−OH Group', 'Hydroxyl Alcohol', 'Polar H-bond', 'Raises boiling point and water solubility'],
      ['−COOH', 'Carboxylic Acid', 'Weak Acid', 'Organic vinegars and amino acid building block']
    ],
    example: ['Predict whether C₄H₈ and C₄H₁₀ belong to Alkanes or Alkenes.', ['1. Alkane rule 2n+2 for n=4 → 2(4)+2 = 10 → C₄H₁₀ is saturated Butane.', '2. Alkene rule 2n for n=4 → 2(4) = 8 → C₄H₈ is unsaturated Butene (1 double bond).'], 'C₄H₁₀ = Alkane; C₄H₈ = Alkene.'],
    myths: [
      ['"Organic" in chemistry always means pesticide-free farm produce.', 'In chemistry, organic simply denotes carbon-backbone molecules—including nylon, aspirin, gasoline, and DNA.'],
      ['Carbon chains lie flat like straight printed stick ladders.', 'Tetrahedral 109.5° bond angles bend saturated alkanes cleanly into 3D zig-zags.']
    ],
    anims: [
      { id: '2d-organic-hydrocarbons', title: '2D Carbon Backbone, Double Bonds & −OH Functional Groups', obs: 'Switch between Methane, double-bonded Ethene, and polar Ethanol to inspect carbon 4-bond valence geometry.', cont: 'Continuing the lecture: watch unsaturated Ethene double bonds snap together into plastics!', deep: 'Notice Ethanol’s oxygen introduces strong polarity absent in nonpolar hydrocarbons.' },
      { id: '2d-polymers-chain', title: 'Alkene Addition Linking Monomers into Polymers', obs: 'Click "Link Monomers" to watch C=C double bonds open and chain into durable polyethene plastics.', cont: 'Next, verify the underlying covalent sharing electrons holding carbon rings steady.', deep: 'Polymer molecular weights climb into millions of grams per mole.' },
      { id: '2d-bonding-reactions', title: '2D Covalent Electron Pairs Anchoring Organic Chains', obs: 'Compare nonpolar C–C vs polar O–H covalent bond polarity driving organic boiling behavior.', cont: 'Finish by examining combustion enthalpy released when hydrocarbon fuels oxidize cleanly.', deep: 'Higher branching in gasoline isomers boosts octane anti-knock stability cleanly.' },
      { id: '2d-thermochemistry-profile', title: 'Hydrocarbon Fuel Enthalpy & Combustion Activation', obs: 'Understand why high-energy fuels store cleanly yet demand spark activation Eₐ before releasing ΔH.', cont: 'You have spanned carbon valence geometry, functional groups, polymers, and fuel energetics.', deep: 'Longer chains pack tighter van der Waals contact, raising wax and tar melting points.' }
    ],
    quiz: [
      { question: 'Why can Carbon form millions more compounds than any other element?', options: ['Carbon is magnetic', 'Carbon forms 4 strong covalent bonds with itself and other nonmetals into chains & rings', 'Carbon has 1 proton', 'Carbon evaporates quickly'], correctIndex: 1, explanation: 'Stable catenation (C–C chaining) and tetravalency make carbon uniquely versatile.' },
      { question: 'Attaching a Hydroxyl (−OH) group turns nonpolar Ethane gas into which liquid?', options: ['Methane', 'Ethanol (polar water-miscible alcohol)', 'Propane', 'PVC polymer'], correctIndex: 1, explanation: 'Adding −OH creates hydrogen-bonding alcohol functionality.' }
    ]
  },

  'chem-polymers': {
    formula: 'n (CH₂=CH₂) → −[CH₂−CH₂]ₙ−   |   Addition & Condensation Polymerization',
    precise: 'Polymers are giant macromolecules woven from thousands of small repeating subunits (monomers) covalently linked end-to-end into fibers, plastics, rubbers, and biological proteins/DNA.',
    medium: 'In Addition Polymerization, an initiator pops unsaturated C=C double bonds open across ethene or vinyl monomers so they zip together smoothly into saturated carbon backbones. Cross-linking chains turns soft plastics into rigid thermosets.',
    deep: 'Thermoplastics (polyethene, PET) soften repeatedly on warming because unlinked chains slide past each other, enabling mechanical recycling; Vulcanized rubber and epoxy resins weld chains laterally with covalent cross-links so they resist melting cleanly.',
    vars: [
      ['Monomer', 'Repeating Unit', 'Small molecule', 'Must carry C=C bond or dual reactive ends'],
      ['n (DP)', 'Degree of Polymerization', '10³–10⁶ units', 'Longer chains boost tensile toughness & viscosity'],
      ['Backbone', 'Covalent Chain', '−C−C−', 'Strong single covalent spine resisting chemicals'],
      ['Cross-Link', 'Chain Bridge', 'Inter-chain bond', 'Turns flexible chains into elastic/rigid networks']
    ],
    example: ['One polyethene chain links n = 5,000 Ethene monomers (M_monomer = 28 g/mol). Find macromolecule molar mass.', ['1. Multiply degree of polymerization × monomer mass: M_poly = 5,000 × 28 = 140,000 g/mol.'], 'Polymer macromolecule weighs 140,000 g/mol.'],
    myths: [
      ['Polymers exist only inside synthetic plastic factories.', 'Starch, cellulose wood fibers, silk, rubber latex, proteins, and DNA are all natural biopolymers!'],
      ['Polymerization adds or removes mass.', 'Addition polymerization conserves 100% of monomer atoms cleanly inside the polymer spine.']
    ],
    anims: [
      { id: '2d-polymers-chain', title: '2D Addition Polymerization: Opening Double Bonds into Chains', obs: 'Trigger polymerization to watch separate C=C monomers link covalently into a continuous saturated −C−C− chain.', cont: 'Continuing the lecture: zoom closely into an individual monomer’s double-bond structure.', deep: 'Condensation polymers (like Nylon and Polyesters) instead eject small H₂O molecules per link.' },
      { id: '2d-organic-hydrocarbons', title: '2D Alkene Double-Bond Precursor Architecture', obs: 'Inspect Ethene C=C saturation vs single bonds explaining why saturated Alkanes cannot chain smoothly.', cont: 'Next, compare strong covalent polymer backbones vs intermolecular chain tangle.', deep: 'Attaching Cl creates PVC; attaching Benzene creates rigid Polystyrene.' },
      { id: '2d-bonding-reactions', title: 'Covalent Chain Spine vs Van der Waals Tangle', obs: 'Understand why plastics hold together without crumbling yet soften under moderate kitchen temperatures.', cont: 'Close by watching thermal temperature untangle thermoplastic chains into viscous melts.', deep: 'HDPE linear chains pack tightly for rigid bottles; branched LDPE stays soft for grocery film.' },
      { id: '2d-states-kinetics', title: 'Thermal Chain Motion: Glassy Rigid vs Soft Moldable Melt', obs: 'Raising Kelvin thermal energy lets long polymer strands slide smoothly inside molds.', cont: 'You have connected unsaturated monomers to addition chains, chain packing, and polymer recycling.', deep: 'Thermoset cross-links char instead of melting above decomposition temperatures.' }
    ],
    quiz: [
      { question: 'What bond inside Ethene allows thousands of units to zip smoothly into Polyethene?', options: ['Ionic lattice', 'Unsaturated C=C double bond opening into C−C chain links', 'Metallic sea', 'Hydrogen bond'], correctIndex: 1, explanation: 'Opening the reactive π-bond forms new covalent links between adjacent monomers.' },
      { question: 'Which natural molecule is also a biological polymer?', options: ['Table salt', 'DNA & Starch polysaccharides', 'Pure Helium', 'Distilled water'], correctIndex: 1, explanation: 'DNA chains nucleotides and starch chains glucose monomers into biopolymers.' }
    ]
  },

  'chem-rates': {
    formula: 'Rate = k · [A]ᵐ[B]ⁿ   |   k = A · e^(−Eₐ / R T)   |   Collision Theory',
    precise: 'Reaction rate measures how quickly reactants turn into products per second, speeding up when collisions happen more frequently (concentration/surface area), more forcefully (temperature), or over lower barriers (catalysts).',
    medium: 'Not every bump reacts! Colliding molecules must simultaneously pack kinetic energy above Activation Barrier Eₐ AND meet at correct geometric orientation. Raising temperature accelerates average speed AND exponentially swells the high-energy tail exceeding Eₐ.',
    deep: 'Arrhenius kinetics k = A·e^(−Eₐ/RT) explains why a modest 10 °C rise roughly doubles biological/chemical rates—because the Boltzmann energy fraction clearing Eₐ multiplies far faster than mere collision frequency.',
    vars: [
      ['Rate', 'Speed of Reaction', 'mol / (L·s)', 'Decrease in reactant concentration per second'],
      ['Eₐ', 'Activation Energy', 'kJ/mol', 'Energy cliff separating collisions from products'],
      ['T', 'Temperature', 'Kelvin (K)', 'Drives exponential Boltzmann fraction above Eₐ'],
      ['Catalyst', 'Alternate Pathway', 'Unconsumed', 'Lowers Eₐ cleanly and regenerates every cycle']
    ],
    example: ['Compare powdered chalk reacting in acid vs an identical solid marble chunk of equal mass.', ['1. Equal mass holds identical moles, so total gas yield stays identical.', '2. Crushed powder exposes 100× more surface area, multiplying initial collision frequency and reaction rate.'], 'Powder finishes bubbling dramatically faster to identical final gas volume.'],
    myths: [
      ['Adding a catalyst doubles total final product yield.', 'Catalysts only speed HOW FAST equilibrium or completion arrives; final mass/yield depends on limiting reagent moles.'],
      ['Warming doubles rate solely because particles move twice as fast.', 'Speed barely rises by a few percent at 10 °C; exponential growth in particles clearing Eₐ dominates cleanly!']
    ],
    anims: [
      { id: '2d-states-kinetics', title: '2D Collision Speed Distribution & Boltzmann Energy Tail', obs: 'Watch temperature push molecules past the amber high-energy threshold bars required for reactive collisions.', cont: 'Continuing the lecture: compare the speed histogram directly against the activation hill Eₐ.', deep: 'Shifting temperature up shifts the peak right exponentially above fixed Eₐ.' },
      { id: '2d-thermochemistry-profile', title: '2D Catalyst Activation Lowering vs Enthalpy', obs: 'Enable the Catalyst toggle to watch peak Eₐ plunge so far more ambient collisions succeed immediately.', cont: 'Next, verify how concentration & pressure shift opposing forward vs reverse rates.', deep: 'Biological enzymes lower physiological Eₐ so body chemistry runs cleanly at 37 °C.' },
      { id: '2d-acids-equilibrium', title: '2D Concentration Crowding Raising Ion Collision Frequency', obs: 'Higher molarity squeezes ions tightly so productive encounters climb proportionally.', cont: 'Close by checking that faster reaction rate leaves overall stoichiometric balance unchanged.', deep: 'Zero-order surface reactions saturate when catalyst sites stay 100% occupied.' },
      { id: '2d-balancing-equations', title: 'Stoichiometric Product Ceiling Independent of Rate', obs: 'Faster or catalyzed paths still honor the identical balanced final atom yield.', cont: 'You have unified Boltzmann speed tails, catalyst hills, concentration crowding, and stoichiometry.', deep: 'Rate laws must be determined experimentally rather than guessed from overall coefficients.' }
    ],
    quiz: [
      { question: 'How does crushing solid zinc tablets into powder speed up acid hydrogen bubbling?', options: ['Lowers activation energy', 'Exposes vastly greater solid surface area for acid collisions', 'Raises molarity of acid', 'Changes zinc mass'], correctIndex: 1, explanation: 'More exposed surface atoms permit far more simultaneous collisions per second.' },
      { question: 'Which statement accurately describes a chemical catalyst?', options: ['Consumed permanently as reactant', 'Raises temperature automatically', 'Speeds up reaction via lower Eₐ pathway without getting used up', 'Changes final equilibrium yield'], correctIndex: 2, explanation: 'Catalysts lower activation energy for both forward and reverse routes cleanly.' }
    ]
  },

  'chem-equil': {
    formula: 'aA + bB ⇌ cC + dD   |   K_c = ([C]ᶜ[D]ᵈ) / ([A]ᵃ[B]ᵇ)   |   Le Chatelier Principle',
    precise: 'Chemical equilibrium occurs in closed reversible systems when forward and reverse reaction speeds match identically—locking concentrations macroscopically steady even as reactions stay dynamically active.',
    medium: 'By Le Chatelier’s Principle, disturbing an equilibrium (adding reactant, changing pressure, or shifting temperature) pushes net balance opposite to the disturbance to restore equilibrium ratio K_c.',
    deep: 'Notice catalysts boost forward AND reverse speeds equally, reaching equilibrium sooner without shifting K_eq! Only temperature changes the numerical constant K_eq itself by favoring either the endothermic (heating) or exothermic (cooling) direction.',
    vars: [
      ['Rate_fwd = Rate_rev', 'Dynamic Balance', 'mol/(L·s)', 'Microscopic conversions keep running equally'],
      ['K_c', 'Equilibrium Constant', 'Ratio', '>1 favors products; <1 favors reactants'],
      ['Q', 'Reaction Quotient', 'Ratio', 'Compares current mix against target K_c'],
      ['Shift Direction', 'Le Chatelier Response', 'Left / Right', 'Counteracts added concentration, pressure, or heat']
    ],
    example: ['In exothermic N₂(g) + 3H₂(g) ⇌ 2NH₃(g) + heat (4 moles gas → 2 moles gas), how does raising pressure affect Ammonia yield?', ['1. Higher pressure squeezes toward fewer gas molecules.', '2. Right side holds 2 moles vs 4 moles on left → Equilibrium shifts Right, boosting NH₃!'], 'Increasing pressure favors Ammonia formation cleanly.'],
    myths: [
      ['At equilibrium, all forward and reverse chemical reactions stop dead.', 'Dynamic equilibrium keeps both opposing reactions running nonstop at identical matching rates.'],
      ['Equilibrium guarantees 50% reactants and 50% products.', 'Steady-state concentrations stay constant, not necessarily equal—K_c can be 10⁻⁵ or 10⁸!']
    ],
    anims: [
      { id: '2d-acids-equilibrium', title: '2D Dynamic Reversible Ion Equilibrium & Thermal Shifts', obs: 'Disturb Equilibrium Temperature to watch reverse/forward populations rebalance while particles continue colliding nonstop.', cont: 'Continuing the lecture: link endothermic vs exothermic heat terms cleanly to Le Chatelier shifts.', deep: 'Adding temperature drives the endothermic direction just like adding extra reactant.' },
      { id: '2d-thermochemistry-profile', title: 'Forward vs Reverse Activation Hills Dictating Temperature Response', obs: 'Inspect why heating accelerates the taller endothermic hill preferentially, altering K_eq.', cont: 'Next, verify how gas-phase pressure/volume squeezes dynamic collision balance.', deep: 'Note catalyst drops BOTH hills identically, leaving final equilibrium balance unshifted!' },
      { id: '2d-states-kinetics', title: 'Gas Pressure Crowding & Kinetic Balance', obs: 'Watch crowded molecules raise forward vs reverse collision chances unevenly when mole counts differ.', cont: 'Close by tracking reversible stoichiometric balances across both arrows.', deep: 'Inert gas dilution at fixed volume leaves partial pressures and K_p unaffected.' },
      { id: '2d-balancing-equations', title: 'Stoichiometric Exponents in Equilibrium Quotient K_c', obs: 'Balanced coefficients set exact power exponents inside [Products]/[Reactants] equilibrium mass-action law.', cont: 'You have connected dynamic forward/reverse equality, Le Chatelier stress shifts, and thermodynamics.', deep: 'Haber-Bosch ammonia factories balance lower-yield high temperature speed against high-pressure yield.' }
    ],
    quiz: [
      { question: 'Why is equilibrium called "dynamic" rather than static?', options: ['Temperature swings wildly', 'Both forward and reverse reactions continue steadily at identical rates', 'Total moles vanish', 'Catalysts melt'], correctIndex: 1, explanation: 'Macroscopic levels stay constant solely because opposing rates cancel evenly.' },
      { question: 'Does adding a catalyst shift final equilibrium concentrations?', options: ['Yes, makes 100% products', 'No, reaches the identical equilibrium position faster', 'Destroys reactants', 'Reverses temperature'], correctIndex: 1, explanation: 'Equal lowering of forward and reverse Eₐ preserves K_eq.' }
    ]
  }
};

export function buildPhysicsChemistryLecture(topic, baseLecture) {
  const isPhysChem = topic.subjectId === 'physics' || topic.subjectId === 'chemistry';
  if (!isPhysChem) return null;

  const data = RAW_TOPICS[topic.id];
  if (!data) return null;

  const formatVars = data.vars.map(([symbol, meaning, unit, role]) => ({
    symbol,
    meaning: `${meaning} — ${role}`,
    unit
  }));

  const workedExample = {
    title: data.example[0],
    work: [...data.example[1], `Answer: ${data.example[2]}`].join(' ')
  };

  const formatAnimItem = (item, idx, isDeep) => ({
    id: item.id,
    options: item.options || null,
    bridgeTitle: `Stage ${idx + 1}: ${item.title}`,
    observation: item.obs,
    continuation: item.cont,
    deepNote: isDeep ? item.deep : ''
  });

  const baseSteps = [
    { title: 'Core Mental Model', text: data.precise },
    { title: 'Variable Mechanics', text: data.medium }
  ];

  const medSteps = [
    ...baseSteps,
    { title: 'Cross-Model Link', text: data.anims[1]?.cont || 'Compare the primary model with its secondary representation above.' },
    { title: 'Real System Limits', text: baseLecture.realWorldLimits || 'Compare idealized frictionless/ohmic assumptions against thermal drift and real apparatus limits.' }
  ];

  const deepSteps = [
    ...medSteps,
    { title: 'Quantitative Worked Solution', text: `${workedExample.title} → ${workedExample.work}` },
    { title: 'Theoretical Foundations & Exceptions', text: data.deep }
  ];

  return {
    ...baseLecture,
    supportsDepth: true,
    formula: data.formula,
    animations: data.anims.map(a => formatAnimItem(a, 0, true)),
    levels: {
      precise: {
        label: 'Precise',
        tagline: 'Core definition, formula & 1 topic-matched simulation',
        intro: data.precise,
        formula: data.formula,
        steps: baseSteps,
        keyPoints: topic.objectives.slice(0, 2),
        animationCount: 1,
        animations: data.anims.slice(0, 1).map((a, i) => formatAnimItem(a, i, false))
      },
      medium: {
        label: 'Medium',
        tagline: 'Mechanism, variables & 3 combined 3D + 2D animations',
        intro: `${data.precise} ${data.medium}`,
        formula: data.formula,
        variables: formatVars,
        steps: medSteps,
        application: baseLecture.application || `${topic.title} underpins practical laboratory instruments, industrial processes, and engineering design.`,
        realWorldLimits: baseLecture.realWorldLimits || 'Real hardware introduces drag, internal resistance, heat loss, and non-ideal boundaries.',
        animationCount: 3,
        animations: data.anims.slice(0, 3).map((a, i) => formatAnimItem(a, i, false))
      },
      detailed: {
        label: 'Detailed',
        tagline: 'Deep dive, worked math, misconceptions & all 4 animations',
        intro: `${data.precise} ${data.medium} ${data.deep}`,
        formula: data.formula,
        variables: formatVars,
        workedExample,
        misconceptions: data.myths.map(([myth, reality]) => ({ myth, reality })),
        steps: deepSteps,
        application: baseLecture.application || `${topic.title} underpins practical laboratory instruments, industrial processes, and engineering design.`,
        realWorldLimits: baseLecture.realWorldLimits || 'Real hardware introduces drag, internal resistance, heat loss, and non-ideal boundaries.',
        animationCount: 4,
        animations: data.anims.slice(0, 4).map((a, i) => formatAnimItem(a, i, true))
      }
    },
    quiz: data.quiz || baseLecture.quiz
  };
}

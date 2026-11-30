// Physics formulas for the Formula Hub mini app (Classes 10, 11, 12).
// Videos are Khan Academy lessons, verified by search and page check on 2026-11-30.
window.FORMULAS_PHYSICS = [
  {
    id: "p10-1",
    board: "Both",
    class: 10,
    subject: "Physics",
    chapter: "Electricity",
    topic: "Ohm's law",
    title: "Ohm's Law",
    formulaHtml: "V = IR",
    symbols: [
      { s: "V", meaning: "Potential difference across the resistor (volts)" },
      { s: "I", meaning: "Current through the resistor (amperes)" },
      { s: "R", meaning: "Resistance of the resistor (ohms)" }
    ],
    steps: [
      "When a voltage V is applied across a conductor, charges flow and we get a current I.",
      "The conductor opposes this flow. That opposition is the resistance R.",
      "Experiments show that for a fixed temperature, V is directly proportional to I.",
      "The constant of proportionality is R, so V = IR.",
      "Rearrange to find any one value: I = V / R or R = V / I."
    ],
    example: "A 12 V battery is connected across a 4 ohm resistor.\nI = V / R = 12 / 4 = 3 A\nThe current through the resistor is 3 A.",
    diagram: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><rect x="35" y="30" width="130" height="60" fill="#FFFDF5" stroke="#1B2A4A" stroke-width="2"/><polyline points="70,30 78,22 86,38 94,22 102,38 110,22 118,38 126,30" fill="none" stroke="#5B3EDB" stroke-width="2"/><line x1="80" y1="82" x2="80" y2="98" stroke="#1B2A4A" stroke-width="3"/><line x1="88" y1="86" x2="88" y2="94" stroke="#1B2A4A" stroke-width="3"/><text x="92" y="20" font-size="11" fill="#5B3EDB">R</text><text x="92" y="105" font-size="11" fill="#1B2A4A">V</text><text x="170" y="62" font-size="11" fill="#1B2A4A">I</text></svg>',
    diagramCaption: "A battery V pushes current I through resistor R.",
    video: { title: "Ohm's law graph (verifying Ohm's law)", url: "https://www.khanacademy.org/science/in-in-class10th-physics/in-in-electricity/in-in-circuits-ohms-law-resistance/v/ohms-law-graph-verifying-ohms-law", chapter: false }
  },
  {
    id: "p10-2",
    board: "Both",
    class: 10,
    subject: "Physics",
    chapter: "Electricity",
    topic: "Electric power",
    title: "Electric Power",
    formulaHtml: "P = VI",
    symbols: [
      { s: "P", meaning: "Electric power (watts)" },
      { s: "V", meaning: "Potential difference across the device (volts)" },
      { s: "I", meaning: "Current through the device (amperes)" }
    ],
    steps: [
      "Power is the rate at which energy is used or transferred.",
      "A charge Q moving through a voltage V gains or loses energy QV.",
      "Current is charge per second, I = Q / t.",
      "So energy per second is V times Q / t, which is V times I.",
      "Hence P = VI. With Ohm's law this also gives P = I^2 R = V^2 / R."
    ],
    example: "A bulb runs on 230 V and draws a current of 2 A.\nP = V x I = 230 x 2 = 460 W\nThe bulb uses 460 W of power.",
    diagram: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><circle cx="100" cy="55" r="28" fill="#FFFDF5" stroke="#1B2A4A" stroke-width="2"/><polyline points="88,55 94,45 100,65 106,45 112,55" fill="none" stroke="#5B3EDB" stroke-width="2"/><line x1="100" y1="83" x2="100" y2="100" stroke="#1B2A4A" stroke-width="2"/><line x1="88" y1="100" x2="112" y2="100" stroke="#1B2A4A" stroke-width="2"/><text x="60" y="18" font-size="11" fill="#1B2A4A">Bulb: P = VI</text><text x="132" y="60" font-size="11" fill="#5B3EDB">I</text><text x="58" y="115" font-size="11" fill="#1B2A4A">V across bulb, I through it</text></svg>',
    diagramCaption: "A bulb converts electric power P = VI into light and heat.",
    video: { title: "Electric power", url: "https://www.khanacademy.org/science/in-in-class-12th-physics-india/in-in-current-electricity/in-in-electric-power-and-dc-circuits/v/electric-power", chapter: false }
  },
  {
    id: "p10-3",
    board: "Both",
    class: 10,
    subject: "Physics",
    chapter: "Light: Reflection and Refraction",
    topic: "Mirror formula",
    title: "Mirror Formula",
    formulaHtml: "1/f = 1/v + 1/u",
    symbols: [
      { s: "f", meaning: "Focal length of the mirror (metres)" },
      { s: "v", meaning: "Image distance from the mirror (metres)" },
      { s: "u", meaning: "Object distance from the mirror (metres)" }
    ],
    steps: [
      "A spherical mirror forms an image by reflecting rays from the object.",
      "Two standard rays (parallel to the axis, and through the centre of curvature) meet at the image.",
      "Similar triangles from the ray diagram link the object distance, image distance and focal length.",
      "That geometry gives 1/f = 1/v + 1/u.",
      "Use the sign convention: distances in front of the mirror are negative, so f is negative for a concave mirror."
    ],
    example: "A concave mirror has f = -15 cm. An object is placed at u = -30 cm.\n1/v = 1/f - 1/u = -1/15 + 1/30 = -1/30\nv = -30 cm, so a real image forms 30 cm in front of the mirror.",
    diagram: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><path d="M150 15 Q120 60 150 105" fill="none" stroke="#1B2A4A" stroke-width="2"/><line x1="40" y1="90" x2="40" y2="55" stroke="#5B3EDB" stroke-width="2"/><polygon points="40,50 36,58 44,58" fill="#5B3EDB"/><line x1="30" y1="90" x2="190" y2="90" stroke="#1B2A4A" stroke-width="1"/><line x1="40" y1="55" x2="135" y2="60" stroke="#5B3EDB" stroke-width="1"/><line x1="135" y1="60" x2="75" y2="90" stroke="#5B3EDB" stroke-width="1"/><text x="20" y="18" font-size="11" fill="#1B2A4A">Object</text><text x="130" y="115" font-size="11" fill="#1B2A4A">Mirror, focus and image</text></svg>',
    diagramCaption: "Rays from the object reflect off a concave mirror to form an image.",
    video: { title: "Convex/Concave - lenses and mirrors: CBSE board practice", url: "https://www.khanacademy.org/science/in-in-class10th-physics/in-in-10th-physics-light-reflection-refraction/in-in-prepare-for-cbse-exam-light-class-10/v/cbse-board-practice-lenses-mirrors-light-physics-khan-academy", chapter: true }
  },
  {
    id: "p10-4",
    board: "Both",
    class: 10,
    subject: "Physics",
    chapter: "Light: Reflection and Refraction",
    topic: "Lens formula",
    title: "Lens Formula",
    formulaHtml: "1/f = 1/v - 1/u",
    symbols: [
      { s: "f", meaning: "Focal length of the lens (metres)" },
      { s: "v", meaning: "Image distance from the lens (metres)" },
      { s: "u", meaning: "Object distance from the lens (metres)" }
    ],
    steps: [
      "A lens forms an image by refracting rays from the object.",
      "Two standard rays (parallel to the axis, and through the optical centre) meet at the image.",
      "Similar triangles from the ray diagram link the object distance, image distance and focal length.",
      "That geometry gives 1/f = 1/v - 1/u. Note the minus sign, unlike the mirror formula.",
      "Use the sign convention: light travels left to right, so u is negative, and f is positive for a convex lens."
    ],
    example: "A convex lens has f = +20 cm. An object is placed at u = -30 cm.\n1/v = 1/f + 1/u = 1/20 - 1/30 = 1/60\nv = +60 cm, so a real image forms 60 cm beyond the lens.",
    diagram: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><path d="M100 20 Q112 60 100 100" fill="none" stroke="#1B2A4A" stroke-width="2"/><path d="M100 20 Q88 60 100 100" fill="none" stroke="#1B2A4A" stroke-width="2"/><line x1="20" y1="90" x2="180" y2="90" stroke="#1B2A4A" stroke-width="1"/><line x1="55" y1="90" x2="55" y2="67" stroke="#5B3EDB" stroke-width="2"/><polygon points="55,62 51,70 59,70" fill="#5B3EDB"/><line x1="145" y1="90" x2="145" y2="110" stroke="#5B3EDB" stroke-width="2"/><polygon points="145,115 141,107 149,107" fill="#5B3EDB"/><line x1="55" y1="65" x2="145" y2="115" stroke="#1B2A4A" stroke-width="1"/><text x="25" y="18" font-size="11" fill="#1B2A4A">Object</text><text x="130" y="18" font-size="11" fill="#1B2A4A">Image</text></svg>',
    diagramCaption: "A convex lens forms an inverted real image on the far side.",
    video: { title: "Convex/Concave - lenses and mirrors: CBSE board practice", url: "https://www.khanacademy.org/science/in-in-class10th-physics/in-in-10th-physics-light-reflection-refraction/in-in-prepare-for-cbse-exam-light-class-10/v/cbse-board-practice-lenses-mirrors-light-physics-khan-academy", chapter: true }
  },
  {
    id: "p10-5",
    board: "Both",
    class: 10,
    subject: "Physics",
    chapter: "Light: Reflection and Refraction",
    topic: "Refractive index",
    title: "Refractive Index",
    formulaHtml: "n = c/v",
    symbols: [
      { s: "n", meaning: "Refractive index of the medium (no unit)" },
      { s: "c", meaning: "Speed of light in vacuum (3.0 x 10^8 m/s)" },
      { s: "v", meaning: "Speed of light in the medium (m/s)" }
    ],
    steps: [
      "Light travels fastest in vacuum, at speed c.",
      "In a denser medium such as glass or water, light slows down to speed v.",
      "The refractive index n compares the two speeds: n = c / v.",
      "A larger n means light slows down more and bends more at the surface.",
      "Since v is always less than c, n is always greater than 1."
    ],
    example: "Light travels at 2.0 x 10^8 m/s in glass. Speed in vacuum is 3.0 x 10^8 m/s.\nn = c / v = (3.0 x 10^8) / (2.0 x 10^8) = 1.5\nThe refractive index of glass is 1.5.",
    diagram: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><rect x="20" y="60" width="160" height="45" fill="#E8E4F8" stroke="none"/><line x1="20" y1="60" x2="180" y2="60" stroke="#1B2A4A" stroke-width="2"/><line x1="100" y1="15" x2="100" y2="105" stroke="#1B2A4A" stroke-width="1" stroke-dasharray="3 3"/><line x1="60" y1="15" x2="100" y2="60" stroke="#5B3EDB" stroke-width="2"/><line x1="100" y1="60" x2="125" y2="105" stroke="#5B3EDB" stroke-width="2"/><text x="25" y="30" font-size="11" fill="#1B2A4A">Air, speed c</text><text x="120" y="95" font-size="11" fill="#1B2A4A">Water, speed v</text><text x="55" y="118" font-size="11" fill="#1B2A4A">Light bends toward the normal</text></svg>',
    diagramCaption: "Light slows down and bends toward the normal on entering water.",
    video: { title: "Convex/Concave - lenses and mirrors: CBSE board practice", url: "https://www.khanacademy.org/science/in-in-class10th-physics/in-in-10th-physics-light-reflection-refraction/in-in-prepare-for-cbse-exam-light-class-10/v/cbse-board-practice-lenses-mirrors-light-physics-khan-academy", chapter: true }
  },
  {
    id: "p10-6",
    board: "TN State Board",
    class: 10,
    subject: "Physics",
    chapter: "Light: Reflection and Refraction",
    topic: "Magnification",
    title: "Magnification",
    formulaHtml: "m = v/u",
    symbols: [
      { s: "m", meaning: "Magnification (no unit)" },
      { s: "v", meaning: "Image distance from the lens or mirror (metres)" },
      { s: "u", meaning: "Object distance from the lens or mirror (metres)" }
    ],
    steps: [
      "Magnification tells how big the image is compared with the object.",
      "From similar triangles in the ray diagram, image height over object height equals image distance over object distance.",
      "For a lens this gives m = v / u.",
      "If |m| is greater than 1 the image is enlarged; if less than 1 it is diminished.",
      "A negative m means the image is inverted; a positive m means it is erect."
    ],
    example: "For a lens, the image forms at v = +60 cm and the object is at u = -30 cm.\nm = v / u = 60 / (-30) = -2\nThe image is twice as big as the object and inverted.",
    diagram: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><path d="M100 20 Q112 60 100 100" fill="none" stroke="#1B2A4A" stroke-width="2"/><path d="M100 20 Q88 60 100 100" fill="none" stroke="#1B2A4A" stroke-width="2"/><line x1="20" y1="90" x2="180" y2="90" stroke="#1B2A4A" stroke-width="1"/><line x1="50" y1="90" x2="50" y2="74" stroke="#5B3EDB" stroke-width="2"/><polygon points="50,68 46,76 54,76" fill="#5B3EDB"/><line x1="150" y1="90" x2="150" y2="106" stroke="#5B3EDB" stroke-width="2"/><polygon points="150,112 146,104 154,104" fill="#5B3EDB"/><line x1="50" y1="72" x2="150" y2="108" stroke="#1B2A4A" stroke-width="1"/><text x="30" y="18" font-size="11" fill="#1B2A4A">Object</text><text x="128" y="18" font-size="11" fill="#1B2A4A">Image, 2x</text></svg>',
    diagramCaption: "The image is twice as tall as the object, so magnification is 2.",
    video: { title: "Convex/Concave - lenses and mirrors: CBSE board practice", url: "https://www.khanacademy.org/science/in-in-class10th-physics/in-in-10th-physics-light-reflection-refraction/in-in-prepare-for-cbse-exam-light-class-10/v/cbse-board-practice-lenses-mirrors-light-physics-khan-academy", chapter: true }
  },
  {
    id: "p11-1",
    board: "Both",
    class: 11,
    subject: "Physics",
    chapter: "Laws of Motion",
    topic: "Newton's second law",
    title: "Newton's Second Law",
    formulaHtml: "F = ma",
    symbols: [
      { s: "F", meaning: "Net force acting on the object (newtons)" },
      { s: "m", meaning: "Mass of the object (kilograms)" },
      { s: "a", meaning: "Acceleration of the object (m/s^2)" }
    ],
    steps: [
      "A net force changes the motion of an object; without it, velocity stays constant.",
      "Experiments show the change in velocity depends on the force and on the mass.",
      "Doubling the force doubles the acceleration, for the same mass.",
      "Doubling the mass halves the acceleration, for the same force.",
      "So acceleration a = F / m, which rearranges to F = ma."
    ],
    example: "A force acts on a 5 kg block and gives it an acceleration of 4 m/s^2.\nF = m x a = 5 x 4 = 20 N\nThe net force on the block is 20 N.",
    diagram: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><rect x="70" y="55" width="60" height="35" fill="#E8E4F8" stroke="#1B2A4A" stroke-width="2"/><line x1="20" y1="72" x2="62" y2="72" stroke="#5B3EDB" stroke-width="2"/><polygon points="70,72 60,67 60,77" fill="#5B3EDB"/><text x="25" y="60" font-size="11" fill="#5B3EDB">F</text><text x="92" y="78" font-size="11" fill="#1B2A4A">m</text><line x1="135" y1="45" x2="160" y2="45" stroke="#1B2A4A" stroke-width="1"/><polygon points="168,45 158,41 158,49" fill="#1B2A4A"/><text x="140" y="35" font-size="11" fill="#1B2A4A">a</text><line x1="20" y1="100" x2="180" y2="100" stroke="#1B2A4A" stroke-width="1"/><text x="55" y="18" font-size="11" fill="#1B2A4A">Push F, mass m speeds up</text></svg>',
    diagramCaption: "A push F accelerates a mass m in the direction of the push.",
    video: { title: "Newton's second law of motion", url: "https://www.khanacademy.org/science/bridge-course-class-11th-physics/x4c0d503cda725c32:laws-of-motion/x4c0d503cda725c32:newton-s-second-law-of-motion/v/newton-s-second-law-of-motion", chapter: false }
  },
  {
    id: "p11-2",
    board: "Both",
    class: 11,
    subject: "Physics",
    chapter: "Work, Energy and Power",
    topic: "Kinetic energy",
    title: "Kinetic Energy",
    formulaHtml: "KE = (1/2)mv<sup>2</sup>",
    symbols: [
      { s: "KE", meaning: "Kinetic energy of the object (joules)" },
      { s: "m", meaning: "Mass of the object (kilograms)" },
      { s: "v", meaning: "Speed of the object (m/s)" }
    ],
    steps: [
      "A moving object can do work when it hits something, so motion itself is a form of energy.",
      "Work done by a constant force is F times s, and F = ma.",
      "Using v^2 = u^2 + 2as for an object starting from rest gives work = (1/2)mv^2.",
      "That work is stored as the kinetic energy of the motion.",
      "Energy grows with the square of speed: doubling v makes KE four times bigger."
    ],
    example: "A 2 kg ball moves at 10 m/s.\nKE = (1/2) x m x v^2 = 0.5 x 2 x 10^2 = 0.5 x 2 x 100 = 100 J\nThe kinetic energy of the ball is 100 J.",
    diagram: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><circle cx="80" cy="75" r="18" fill="#E8E4F8" stroke="#1B2A4A" stroke-width="2"/><text x="76" y="80" font-size="11" fill="#1B2A4A">m</text><line x1="105" y1="75" x2="155" y2="75" stroke="#5B3EDB" stroke-width="2"/><polygon points="163,75 153,70 153,80" fill="#5B3EDB"/><text x="125" y="62" font-size="11" fill="#5B3EDB">v</text><line x1="20" y1="95" x2="180" y2="95" stroke="#1B2A4A" stroke-width="1"/><text x="45" y="18" font-size="11" fill="#1B2A4A">A moving mass has kinetic energy</text></svg>',
    diagramCaption: "A mass m moving at speed v carries kinetic energy.",
    video: { title: "Work done from kinetic energy - solved example", url: "https://en.khanacademy.org/science/in-in-class9th-physics-india/in-in-work-energy/in-in-work-energy-theorem/v/work-done-from-kinetic-energy-solved-example-work-energy-physics-khan-academy", chapter: false }
  },
  {
    id: "p11-3",
    board: "Both",
    class: 11,
    subject: "Physics",
    chapter: "Work, Energy and Power",
    topic: "Work done by a force",
    title: "Work Done by a Force",
    formulaHtml: "W = Fs cos θ",
    symbols: [
      { s: "W", meaning: "Work done by the force (joules)" },
      { s: "F", meaning: "Magnitude of the force (newtons)" },
      { s: "s", meaning: "Displacement of the object (metres)" },
      { s: "θ", meaning: "Angle between the force and the displacement (degrees)" }
    ],
    steps: [
      "Work is done when a force moves an object.",
      "Only the part of the force along the displacement does work.",
      "That part is F cos θ, where θ is the angle between force and displacement.",
      "Multiplying by the displacement s gives W = Fs cos θ.",
      "If the force is along the motion, θ = 0 and W = Fs; if it is at 90 degrees, no work is done."
    ],
    example: "A 50 N force pushes a box 4 m in the direction of the force (angle 0 degrees).\nW = F x s x cos 0 = 50 x 4 x 1 = 200 J\nThe work done on the box is 200 J.",
    diagram: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><rect x="80" y="60" width="50" height="30" fill="#E8E4F8" stroke="#1B2A4A" stroke-width="2"/><line x1="30" y1="35" x2="72" y2="58" stroke="#5B3EDB" stroke-width="2"/><polygon points="80,62 68,58 72,66" fill="#5B3EDB"/><text x="30" y="28" font-size="11" fill="#5B3EDB">F</text><line x1="80" y1="100" x2="160" y2="100" stroke="#1B2A4A" stroke-width="1"/><line x1="135" y1="100" x2="175" y2="100" stroke="#5B3EDB" stroke-width="1"/><polygon points="180,100 170,96 170,104" fill="#5B3EDB"/><text x="140" y="90" font-size="11" fill="#5B3EDB">s</text><text x="45" y="18" font-size="11" fill="#1B2A4A">Force F moves the block by s</text></svg>',
    diagramCaption: "A force F acting at an angle moves the block through distance s.",
    video: { title: "Work as the transfer of energy", url: "https://www.khanacademy.org/test-prep/mcat/physical-processes/work-and-energy-mcat/v/work-as-the-transfer-of-energy", chapter: false }
  },
  {
    id: "p11-4",
    board: "Both",
    class: 11,
    subject: "Physics",
    chapter: "Gravitation",
    topic: "Universal gravitation",
    title: "Universal Gravitation",
    formulaHtml: "F = G m<sub>1</sub> m<sub>2</sub> / r<sup>2</sup>",
    symbols: [
      { s: "F", meaning: "Gravitational force between the masses (newtons)" },
      { s: "G", meaning: "Universal gravitational constant (6.67 x 10^-11 N m^2/kg^2)" },
      { s: "m1", meaning: "Mass of the first object (kilograms)" },
      { s: "m2", meaning: "Mass of the second object (kilograms)" },
      { s: "r", meaning: "Distance between the centres of the masses (metres)" }
    ],
    steps: [
      "Every mass attracts every other mass in the universe.",
      "The pull grows with the masses: double one mass and the force doubles.",
      "The pull weakens fast with distance: double the distance and the force falls to one fourth.",
      "Newton combined this into F = G m1 m2 / r^2, an inverse square law.",
      "G is a tiny universal constant, so the force is only noticeable for very large masses."
    ],
    example: "Two 1000 kg masses are 1 m apart.\nF = G x m1 x m2 / r^2 = 6.67 x 10^-11 x 1000 x 1000 / 1 = 6.67 x 10^-5 N\nThe gravitational pull between them is 6.67 x 10^-5 N.",
    diagram: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><circle cx="55" cy="60" r="20" fill="#E8E4F8" stroke="#1B2A4A" stroke-width="2"/><circle cx="150" cy="60" r="14" fill="#E8E4F8" stroke="#1B2A4A" stroke-width="2"/><text x="48" y="64" font-size="11" fill="#1B2A4A">m1</text><text x="143" y="64" font-size="11" fill="#1B2A4A">m2</text><line x1="78" y1="60" x2="133" y2="60" stroke="#5B3EDB" stroke-width="1"/><polygon points="78,60 88,56 88,64" fill="#5B3EDB"/><polygon points="133,60 123,56 123,64" fill="#5B3EDB"/><text x="95" y="50" font-size="11" fill="#5B3EDB">r</text><text x="45" y="18" font-size="11" fill="#1B2A4A">The masses pull each other</text></svg>',
    diagramCaption: "Two masses attract each other along the line joining their centres.",
    video: { title: "Gravitational forces and fields", url: "https://www.khanacademy.org/science/ap-college-physics-1/xf557a762645cccc5:force-and-translational-dynamics/xf557a762645cccc5:gravitational-force/v/gravitational-forces-and-fields", chapter: false }
  },
  {
    id: "p11-5",
    board: "Both",
    class: 11,
    subject: "Physics",
    chapter: "Mechanical Properties of Fluids",
    topic: "Pressure",
    title: "Pressure",
    formulaHtml: "P = F/A",
    symbols: [
      { s: "P", meaning: "Pressure (pascals)" },
      { s: "F", meaning: "Force acting perpendicular to the surface (newtons)" },
      { s: "A", meaning: "Area over which the force acts (m^2)" }
    ],
    steps: [
      "The same force can feel very different depending on the area it acts on.",
      "A sharp pin hurts because its tiny tip concentrates the force.",
      "Pressure is defined as force per unit area: P = F / A.",
      "In a fluid at rest, pressure acts equally in all directions at a point.",
      "The SI unit is the pascal: 1 Pa = 1 N/m^2."
    ],
    example: "A force of 100 N acts on an area of 0.5 m^2.\nP = F / A = 100 / 0.5 = 200 Pa\nThe pressure is 200 Pa.",
    diagram: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><rect x="70" y="45" width="60" height="25" fill="#E8E4F8" stroke="#1B2A4A" stroke-width="2"/><line x1="100" y1="15" x2="100" y2="38" stroke="#5B3EDB" stroke-width="2"/><polygon points="100,45 95,35 105,35" fill="#5B3EDB"/><text x="108" y="28" font-size="11" fill="#5B3EDB">F</text><line x1="30" y1="70" x2="170" y2="70" stroke="#1B2A4A" stroke-width="2"/><rect x="70" y="70" width="60" height="8" fill="#5B3EDB" opacity="0.25"/><text x="135" y="90" font-size="11" fill="#1B2A4A">Area A</text><text x="45" y="112" font-size="11" fill="#1B2A4A">Force spread over area A</text></svg>',
    diagramCaption: "A force F spread over area A produces pressure P.",
    video: { title: "Pressure at a depth in a fluid", url: "https://www.khanacademy.org/science/cambridge-o-level-physics-cie/x0e04e0cb682fb793:pressure/x0e04e0cb682fb793:pressure-in-liquids/v/fluids-part-3?t=517", chapter: true }
  },
  {
    id: "p11-6",
    board: "Both",
    class: 11,
    subject: "Physics",
    chapter: "Motion in a Straight Line",
    topic: "First equation of motion",
    title: "First Equation of Motion",
    formulaHtml: "v = u + at",
    symbols: [
      { s: "v", meaning: "Final velocity (m/s)" },
      { s: "u", meaning: "Initial velocity (m/s)" },
      { s: "a", meaning: "Constant acceleration (m/s^2)" },
      { s: "t", meaning: "Time taken (seconds)" }
    ],
    steps: [
      "Acceleration is the rate of change of velocity: a = (v - u) / t.",
      "This holds when the acceleration stays constant.",
      "Multiply both sides by t: at = v - u.",
      "Add u to both sides to get v = u + at.",
      "So the final velocity is the starting velocity plus the gain from acceleration over time t."
    ],
    example: "A car starts at u = 5 m/s and accelerates at a = 2 m/s^2 for t = 3 s.\nv = u + a x t = 5 + 2 x 3 = 5 + 6 = 11 m/s\nThe final velocity is 11 m/s.",
    diagram: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><line x1="20" y1="80" x2="180" y2="80" stroke="#1B2A4A" stroke-width="2"/><circle cx="40" cy="80" r="6" fill="#5B3EDB"/><circle cx="160" cy="80" r="6" fill="#1B2A4A"/><text x="30" y="60" font-size="11" fill="#1B2A4A">u</text><text x="150" y="60" font-size="11" fill="#1B2A4A">v</text><text x="88" y="60" font-size="11" fill="#5B3EDB">a, time t</text><line x1="60" y1="80" x2="140" y2="80" stroke="#5B3EDB" stroke-width="2"/><polygon points="148,80 138,75 138,85" fill="#5B3EDB"/><text x="55" y="112" font-size="11" fill="#1B2A4A">Speed grows from u to v</text></svg>',
    diagramCaption: "Under constant acceleration, speed grows steadily from u to v.",
    video: { title: "Using equations of motion (1 step numerical)", url: "https://www.khanacademy.org/science/in-in-class11th-physics/in-in-class11th-physics-motion-in-a-straight-line/in-in-class11th-physics-motion-in-a-straight-line-kinematic-formulas/v/using-equations-of-motion-1-step-numerical", chapter: false }
  },
  {
    id: "p12-1",
    board: "Both",
    class: 12,
    subject: "Physics",
    chapter: "Electric Charges and Fields",
    topic: "Coulomb's law",
    title: "Coulomb's Law",
    formulaHtml: "F = k q<sub>1</sub> q<sub>2</sub> / r<sup>2</sup>",
    symbols: [
      { s: "F", meaning: "Electrostatic force between the charges (newtons)" },
      { s: "k", meaning: "Coulomb constant (9 x 10^9 N m^2/C^2)" },
      { s: "q1", meaning: "Charge of the first particle (coulombs)" },
      { s: "q2", meaning: "Charge of the second particle (coulombs)" },
      { s: "r", meaning: "Distance between the charges (metres)" }
    ],
    steps: [
      "Like charges repel and unlike charges attract.",
      "Experiments show the force grows with the size of each charge.",
      "The force weakens fast with distance: double r and the force falls to one fourth.",
      "Combining this gives F = k q1 q2 / r^2, an inverse square law like gravitation.",
      "The law applies to point charges, or to small charged bodies far apart."
    ],
    example: "Two charges q1 = 2 microC and q2 = 3 microC are 0.1 m apart.\nF = k x q1 x q2 / r^2 = 9 x 10^9 x 2 x 10^-6 x 3 x 10^-6 / 0.1^2 = 0.054 / 0.01 = 5.4 N\nThe force between them is 5.4 N.",
    diagram: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><circle cx="60" cy="60" r="16" fill="#E8E4F8" stroke="#1B2A4A" stroke-width="2"/><circle cx="140" cy="60" r="16" fill="#E8E4F8" stroke="#1B2A4A" stroke-width="2"/><text x="56" y="65" font-size="12" fill="#1B2A4A">+</text><text x="136" y="65" font-size="12" fill="#1B2A4A">+</text><line x1="40" y1="60" x2="22" y2="60" stroke="#5B3EDB" stroke-width="2"/><polygon points="20,60 30,55 30,65" fill="#5B3EDB"/><line x1="160" y1="60" x2="178" y2="60" stroke="#5B3EDB" stroke-width="2"/><polygon points="180,60 170,55 170,65" fill="#5B3EDB"/><text x="88" y="45" font-size="11" fill="#1B2A4A">r apart</text><text x="45" y="112" font-size="11" fill="#1B2A4A">Like charges repel</text></svg>',
    diagramCaption: "Two like charges push each other apart with force F.",
    video: { title: "Coulomb's law", url: "https://www.khanacademy.org/science/ap-physics-2/x0e2f5a2c:electric-force-field-and-potential/x0e2f5a2c:electric-charge-and-electric-force/v/coulombs-law", chapter: false }
  },
  {
    id: "p12-2",
    board: "Both",
    class: 12,
    subject: "Physics",
    chapter: "Electric Charges and Fields",
    topic: "Electric field strength",
    title: "Electric Field Strength",
    formulaHtml: "E = F/q",
    symbols: [
      { s: "E", meaning: "Electric field strength (N/C)" },
      { s: "F", meaning: "Force on the test charge (newtons)" },
      { s: "q", meaning: "Test charge (coulombs)" }
    ],
    steps: [
      "A charge alters the space around it, so another charge placed there feels a force.",
      "That influence is called the electric field.",
      "Field strength is defined as the force per unit charge: E = F / q.",
      "A positive test charge moves in the direction of E.",
      "E does not depend on the test charge q; it is a property of the source charge and the position."
    ],
    example: "A test charge of q = 2 microC feels a force of F = 0.6 N.\nE = F / q = 0.6 / (2 x 10^-6) = 3 x 10^5 N/C\nThe electric field strength is 3 x 10^5 N/C.",
    diagram: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><circle cx="100" cy="60" r="14" fill="#E8E4F8" stroke="#1B2A4A" stroke-width="2"/><text x="96" y="65" font-size="12" fill="#1B2A4A">+</text><line x1="118" y1="60" x2="150" y2="60" stroke="#5B3EDB" stroke-width="2"/><polygon points="156,60 146,55 146,65" fill="#5B3EDB"/><line x1="82" y1="60" x2="50" y2="60" stroke="#5B3EDB" stroke-width="2"/><polygon points="44,60 54,55 54,65" fill="#5B3EDB"/><line x1="100" y1="42" x2="100" y2="18" stroke="#5B3EDB" stroke-width="2"/><polygon points="100,12 95,22 105,22" fill="#5B3EDB"/><circle cx="165" cy="60" r="5" fill="#5B3EDB"/><text x="160" y="80" font-size="11" fill="#1B2A4A">q</text><text x="45" y="112" font-size="11" fill="#1B2A4A">Field pushes a test charge q</text></svg>',
    diagramCaption: "Field lines point outward from a positive charge and push a test charge q.",
    video: { title: "Magnitude of electric field created by a charge", url: "https://en.khanacademy.org/science/in-in-class-12th-physics-india/in-in-electric-charges-and-field/x51bd77206da864f3:electric-field-due-to-point-charges/v/magnitude-of-electric-field-created-by-a-charge", chapter: false }
  },
  {
    id: "p12-3",
    board: "Both",
    class: 12,
    subject: "Physics",
    chapter: "Electrostatic Potential and Capacitance",
    topic: "Capacitance",
    title: "Capacitance",
    formulaHtml: "C = Q/V",
    symbols: [
      { s: "C", meaning: "Capacitance (farads)" },
      { s: "Q", meaning: "Charge stored on one plate (coulombs)" },
      { s: "V", meaning: "Potential difference between the plates (volts)" }
    ],
    steps: [
      "A capacitor stores charge on two metal plates separated by an insulator.",
      "Connecting a battery moves charge Q onto the plates and builds a voltage V.",
      "Experiments show Q is directly proportional to V for a given capacitor.",
      "The constant of proportionality is the capacitance: Q = CV, so C = Q / V.",
      "C depends only on the plates (area, separation, dielectric), not on Q or V."
    ],
    example: "A capacitor stores Q = 6 microC when the voltage across it is V = 3 V.\nC = Q / V = 6 x 10^-6 / 3 = 2 x 10^-6 F\nThe capacitance is 2 microF.",
    diagram: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><rect x="60" y="25" width="80" height="8" fill="#E8E4F8" stroke="#1B2A4A" stroke-width="2"/><rect x="60" y="87" width="80" height="8" fill="#E8E4F8" stroke="#1B2A4A" stroke-width="2"/><text x="145" y="32" font-size="11" fill="#5B3EDB">+Q</text><text x="145" y="98" font-size="11" fill="#5B3EDB">-Q</text><line x1="70" y1="40" x2="70" y2="80" stroke="#1B2A4A" stroke-width="1" stroke-dasharray="3 3"/><text x="75" y="62" font-size="11" fill="#1B2A4A">V</text><text x="45" y="118" font-size="11" fill="#1B2A4A">Two plates store charge Q at voltage V</text></svg>',
    diagramCaption: "Two plates hold equal and opposite charge Q at voltage V.",
    video: { title: "Capacitors and capacitance", url: "https://www.khanacademy.org/science/in-in-class-12th-physics-india/in-in-electrostatic-potential-and-capacitance/x51bd77206da864f3:capacitance-parallel-plate-capacitors/v/capacitors-and-capacitance", chapter: false }
  },
  {
    id: "p12-4",
    board: "CBSE",
    class: 12,
    subject: "Physics",
    chapter: "Electromagnetic Induction",
    topic: "Faraday's law of induction",
    title: "Faraday's Law of Induction",
    formulaHtml: "ε = -dΦ/dt",
    symbols: [
      { s: "ε", meaning: "Induced emf in the coil (volts)" },
      { s: "Φ", meaning: "Magnetic flux through the coil (webers)" },
      { s: "t", meaning: "Time (seconds)" }
    ],
    steps: [
      "A steady magnetic field through a coil produces no current.",
      "When the magnetic flux through the coil changes, an emf is induced.",
      "The size of the emf equals the rate of change of flux: ε = -dΦ/dt.",
      "Faster change means larger emf; a coil with N turns gives N times the emf.",
      "The minus sign is Lenz's law: the induced current opposes the change that caused it."
    ],
    example: "The flux through a coil falls from 0.5 Wb to 0.1 Wb in 0.2 s.\nChange in flux = 0.5 - 0.1 = 0.4 Wb\nepsilon = 0.4 / 0.2 = 2 V (the minus sign shows the emf opposes the change)\nThe induced emf is 2 V.",
    diagram: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><ellipse cx="100" cy="60" rx="12" ry="28" fill="none" stroke="#1B2A4A" stroke-width="2"/><ellipse cx="118" cy="60" rx="12" ry="28" fill="none" stroke="#1B2A4A" stroke-width="2"/><rect x="20" y="48" width="28" height="24" fill="#5B3EDB"/><text x="24" y="64" font-size="11" fill="#FFFDF5">N</text><line x1="52" y1="60" x2="82" y2="60" stroke="#5B3EDB" stroke-width="2"/><polygon points="88,60 78,55 78,65" fill="#5B3EDB"/><text x="120" y="30" font-size="11" fill="#1B2A4A">Coil</text><text x="45" y="112" font-size="11" fill="#1B2A4A">Moving magnet changes flux, emf appears</text></svg>',
    diagramCaption: "A moving magnet changes the flux through the coil and induces an emf.",
    video: { title: "Faraday's Law Introduction", url: "https://www.khanacademy.org/science/ap-physics-class-12/xe587f66f1e34e48a:in-in-electromagnetic-induction/xe587f66f1e34e48a:faraday-s-laws-of-induction/v/faradays-law-introduction", chapter: false }
  },
  {
    id: "p12-5",
    board: "Both",
    class: 12,
    subject: "Physics",
    chapter: "Dual Nature of Radiation and Matter",
    topic: "de Broglie wavelength",
    title: "de Broglie Wavelength",
    formulaHtml: "λ = h/p",
    symbols: [
      { s: "λ", meaning: "de Broglie wavelength (metres)" },
      { s: "h", meaning: "Planck constant (6.63 x 10^-34 J s)" },
      { s: "p", meaning: "Momentum of the particle (kg m/s)" }
    ],
    steps: [
      "Light shows both wave and particle behaviour, so de Broglie asked if matter does too.",
      "For light, wavelength and momentum are linked by λ = h / p.",
      "He proposed the same link for every particle: λ = h / p.",
      "Since p = mv, faster or heavier particles have shorter wavelengths.",
      "The wavelength is tiny for everyday objects but measurable for electrons, which is why electron microscopes work."
    ],
    example: "An electron (mass 9.1 x 10^-31 kg) moves at 1.0 x 10^6 m/s.\np = m x v = 9.1 x 10^-31 x 1.0 x 10^6 = 9.1 x 10^-25 kg m/s\nlambda = h / p = 6.63 x 10^-34 / 9.1 x 10^-25 = 7.3 x 10^-10 m\nThe de Broglie wavelength is 7.3 x 10^-10 m.",
    diagram: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><path d="M20 60 Q35 30 50 60 T80 60 T110 60 T140 60 T170 60" fill="none" stroke="#5B3EDB" stroke-width="2"/><circle cx="100" cy="60" r="5" fill="#1B2A4A"/><line x1="50" y1="95" x2="80" y2="95" stroke="#1B2A4A" stroke-width="1"/><line x1="50" y1="90" x2="50" y2="100" stroke="#1B2A4A" stroke-width="1"/><line x1="80" y1="90" x2="80" y2="100" stroke="#1B2A4A" stroke-width="1"/><text x="58" y="88" font-size="12" fill="#1B2A4A">λ</text><text x="45" y="18" font-size="11" fill="#1B2A4A">A particle has a wavelength</text></svg>',
    diagramCaption: "A moving particle behaves like a wave with wavelength lambda.",
    video: { title: "de Broglie wavelength", url: "https://www.khanacademy.org/science/in-in-class-12th-physics-india/in-in-dual-nature-of-radiation-and-matter/x51bd77206da864f3:matter-waves/v/de-broglie-wavelength", chapter: false }
  },
  {
    id: "p12-6",
    board: "TN State Board",
    class: 12,
    subject: "Physics",
    chapter: "Dual Nature of Radiation and Matter",
    topic: "Energy of a photon",
    title: "Energy of a Photon",
    formulaHtml: "E = hf",
    symbols: [
      { s: "E", meaning: "Energy of one photon (joules)" },
      { s: "h", meaning: "Planck constant (6.63 x 10^-34 J s)" },
      { s: "f", meaning: "Frequency of the radiation (hertz)" }
    ],
    steps: [
      "Light comes in small packets called photons.",
      "Each photon carries an energy that depends only on the frequency of the light.",
      "Planck found the energy is E = hf, where h is a universal constant.",
      "Higher frequency means more energy per photon: blue light photons carry more energy than red ones.",
      "This explains the photoelectric effect: only photons above a threshold frequency can eject electrons."
    ],
    example: "Light has frequency f = 5.0 x 10^14 Hz.\nE = h x f = 6.63 x 10^-34 x 5.0 x 10^14 = 3.3 x 10^-19 J\nOne photon carries 3.3 x 10^-19 J of energy.",
    diagram: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><path d="M20 60 Q35 35 50 60 T80 60 T110 60 T140 60" fill="none" stroke="#5B3EDB" stroke-width="2"/><polygon points="150,60 138,54 138,66" fill="#5B3EDB"/><circle cx="165" cy="60" r="6" fill="#1B2A4A"/><text x="30" y="30" font-size="11" fill="#1B2A4A">f = frequency</text><text x="45" y="112" font-size="11" fill="#1B2A4A">One photon carries energy hf</text></svg>',
    diagramCaption: "A photon is a packet of light with energy E = hf.",
    video: { title: "Photon energy", url: "https://www.khanacademy.org/science/in-in-class-12th-physics-india/in-in-dual-nature-of-radiation-and-matter/in-in-photons/v/photon-energy", chapter: false }
  }
];

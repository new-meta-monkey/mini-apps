window.FORMULAS_CHEMISTRY = [
  {
    id: "c10-1",
    board: "Both",
    class: 10,
    subject: "Chemistry",
    chapter: "Chemical Reactions and Equations",
    topic: "Moles from mass",
    title: "Number of Moles",
    formulaHtml: "n = m/M",
    symbols: [
      { s: "n", meaning: "number of moles (mol)" },
      { s: "m", meaning: "mass of the substance (g)" },
      { s: "M", meaning: "molar mass (g/mol)" }
    ],
    steps: [
      "One mole holds Avogadro's number of particles, 6.022 x 10^23.",
      "The molar mass M is the mass of one mole, read from the periodic table in g/mol.",
      "Divide the sample mass m by M to count how many moles it holds.",
      "The grams cancel, leaving the answer in moles."
    ],
    example: "Find the moles in 11.7 g of NaCl (M = 58.5 g/mol).\nn = m / M = 11.7 / 58.5\nn = 0.20 mol",
    diagram: "<svg viewBox='0 0 200 120' xmlns='http://www.w3.org/2000/svg'><rect width='200' height='120' fill='#FFF8E7'/><circle cx='55' cy='50' r='14' fill='#5B3EDB'/><circle cx='100' cy='50' r='14' fill='none' stroke='#1B2A4A' stroke-width='2'/><circle cx='145' cy='50' r='14' fill='none' stroke='#1B2A4A' stroke-width='2'/><text x='100' y='95' font-size='12' text-anchor='middle' fill='#1B2A4A'>1 mol = 6.022 x 10^23 particles</text></svg>",
    diagramCaption: "One mole always holds 6.022 x 10^23 particles.",
    video: { title: "Calculating molar mass and number of moles", url: "https://www.khanacademy.org/science/class-9-chemistry/x46dd29ce84a663ea:atoms-and-molecules/x46dd29ce84a663ea:molecular-mass-and-mole-concept/v/worked-example-calculating-molar-mass-and-number-of-moles", chapter: false }
  },
  {
    id: "c10-2",
    board: "Both",
    class: 10,
    subject: "Chemistry",
    chapter: "Acids, Bases and Salts",
    topic: "Solution concentration",
    title: "Molarity",
    formulaHtml: "M = n/V",
    symbols: [
      { s: "M", meaning: "molarity (mol/L)" },
      { s: "n", meaning: "moles of solute (mol)" },
      { s: "V", meaning: "volume of solution (L)" }
    ],
    steps: [
      "Molarity counts the moles of solute in each litre of solution.",
      "Find n from mass and molar mass if it is not given.",
      "Measure V in litres, not millilitres.",
      "Divide n by V to get mol/L."
    ],
    example: "0.50 mol of NaCl is dissolved to make 2.0 L of solution.\nM = n / V = 0.50 / 2.0\nM = 0.25 mol/L",
    diagram: "<svg viewBox='0 0 200 120' xmlns='http://www.w3.org/2000/svg'><rect width='200' height='120' fill='#FFF8E7'/><path d='M70 25 L70 95 L130 95 L130 25' fill='none' stroke='#1B2A4A' stroke-width='2'/><rect x='73' y='55' width='54' height='37' fill='#5B3EDB' opacity='0.35'/><text x='100' y='18' font-size='11' text-anchor='middle' fill='#1B2A4A'>n moles in V litres</text><text x='100' y='112' font-size='12' text-anchor='middle' fill='#5B3EDB'>M = n / V</text></svg>",
    diagramCaption: "Molarity is moles of solute per litre of solution.",
    video: { title: "Molarity", url: "https://en.khanacademy.org/science/hs-chemistry/x2613d8165d88df5e:solutions-acids-and-bases/x2613d8165d88df5e:molarity/v/molarity", chapter: false }
  },
  {
    id: "c10-3",
    board: "Both",
    class: 10,
    subject: "Chemistry",
    chapter: "Acids, Bases and Salts",
    topic: "Measuring acidity",
    title: "pH of a Solution",
    formulaHtml: "pH = -log[H<sup>+</sup>]",
    symbols: [
      { s: "pH", meaning: "acidity value (no unit)" },
      { s: "[H+]", meaning: "hydrogen ion concentration (mol/L)" },
      { s: "log", meaning: "base 10 logarithm" }
    ],
    steps: [
      "Acids release H+ ions in water.",
      "More H+ means a lower pH, so pH uses a log scale.",
      "Take the base 10 log of [H+] and change its sign.",
      "pH below 7 is acidic, 7 is neutral, above 7 is basic."
    ],
    example: "A solution has [H+] = 1.0 x 10^-3 mol/L.\npH = -log(1.0 x 10^-3) = -(-3)\npH = 3 (acidic)",
    diagram: "<svg viewBox='0 0 200 120' xmlns='http://www.w3.org/2000/svg'><rect width='200' height='120' fill='#FFF8E7'/><rect x='20' y='45' width='160' height='18' fill='none' stroke='#1B2A4A' stroke-width='2'/><rect x='20' y='45' width='53' height='18' fill='#5B3EDB' opacity='0.4'/><line x1='100' y1='40' x2='100' y2='68' stroke='#1B2A4A' stroke-width='2'/><text x='20' y='85' font-size='11' fill='#1B2A4A'>0 acid</text><text x='92' y='85' font-size='11' fill='#1B2A4A'>7</text><text x='160' y='85' font-size='11' fill='#1B2A4A'>14 base</text><text x='100' y='30' font-size='11' text-anchor='middle' fill='#5B3EDB'>pH 3 here</text></svg>",
    diagramCaption: "The pH scale runs from 0 (acidic) to 14 (basic), with 7 neutral.",
    video: { title: "Introduction to pH", url: "https://www.khanacademy.org/science/hs-chemistry-tx/x1ff71253c4e4a747:acids-and-bases/x1ff71253c4e4a747:the-ph-scale/v/introduction-to-ph", chapter: false }
  },
  {
    id: "c10-4",
    board: "Both",
    class: 10,
    subject: "Chemistry",
    chapter: "Chemical Reactions and Equations",
    topic: "Counting particles",
    title: "Number of Particles",
    formulaHtml: "N = n x N<sub>A</sub>",
    symbols: [
      { s: "N", meaning: "number of particles" },
      { s: "n", meaning: "number of moles (mol)" },
      { s: "N_A", meaning: "Avogadro's number, 6.022 x 10^23 per mol" }
    ],
    steps: [
      "A mole is a counting unit, like a dozen, but for atoms.",
      "One mole holds 6.022 x 10^23 particles.",
      "Multiply the moles n by Avogadro's number.",
      "The moles cancel, leaving a pure count."
    ],
    example: "How many molecules are in 0.50 mol of water?\nN = n x N_A = 0.50 x 6.022 x 10^23\nN = 3.011 x 10^23 molecules",
    diagram: "<svg viewBox='0 0 200 120' xmlns='http://www.w3.org/2000/svg'><rect width='200' height='120' fill='#FFF8E7'/><g fill='#5B3EDB'><circle cx='60' cy='35' r='7'/><circle cx='100' cy='35' r='7'/><circle cx='140' cy='35' r='7'/><circle cx='60' cy='62' r='7'/><circle cx='100' cy='62' r='7'/><circle cx='140' cy='62' r='7'/></g><text x='100' y='95' font-size='12' text-anchor='middle' fill='#1B2A4A'>n moles x N_A = N particles</text></svg>",
    diagramCaption: "Multiply moles by Avogadro's number to count particles.",
    video: { title: "The mole and Avogadro's number", url: "https://www.khanacademy.org/science/class-11-chemistry-india/xfbb6cb8fc2bd00c8:in-in-some-basic/xfbb6cb8fc2bd00c8:in-in-mole-concept-molar-mass-percentage-composition/v/the-mole-and-avogadro-s-number", chapter: false }
  },
  {
    id: "c10-5",
    board: "TN State Board",
    class: 10,
    subject: "Chemistry",
    chapter: "Chemical Reactions and Equations",
    topic: "Reaction efficiency",
    title: "Percentage Yield",
    formulaHtml: "% yield = (actual yield / theoretical yield) x 100",
    symbols: [
      { s: "% yield", meaning: "percentage yield (%)" },
      { s: "actual yield", meaning: "mass actually obtained (g)" },
      { s: "theoretical yield", meaning: "mass expected from the equation (g)" }
    ],
    steps: [
      "The balanced equation gives the theoretical yield, the most product possible.",
      "The actual yield is what you really collect in the lab.",
      "Losses happen through spills, side reactions and impure product.",
      "Divide actual by theoretical and multiply by 100."
    ],
    example: "A reaction should give 20 g of product, but only 18 g is collected.\n% yield = (18 / 20) x 100\n% yield = 90%",
    diagram: "<svg viewBox='0 0 200 120' xmlns='http://www.w3.org/2000/svg'><rect width='200' height='120' fill='#FFF8E7'/><rect x='45' y='25' width='28' height='60' fill='none' stroke='#1B2A4A' stroke-width='2'/><rect x='45' y='25' width='28' height='60' fill='#5B3EDB' opacity='0.25'/><rect x='125' y='31' width='28' height='54' fill='#5B3EDB'/><text x='59' y='100' font-size='11' text-anchor='middle' fill='#1B2A4A'>theory 20 g</text><text x='139' y='100' font-size='11' text-anchor='middle' fill='#1B2A4A'>actual 18 g</text></svg>",
    diagramCaption: "Actual yield is usually less than the theoretical yield.",
    video: { title: "Calculating the amount of product formed from a limiting reactant", url: "https://en.khanacademy.org/science/class-11-chemistry-india/xfbb6cb8fc2bd00c8:in-in-some-basic/xfbb6cb8fc2bd00c8:in-in-stoichiometry/v/worked-example-calculating-the-amount-of-product-formed-from-a-limiting-reactant", chapter: true }
  },
  {
    id: "c10-6",
    board: "CBSE",
    class: 10,
    subject: "Chemistry",
    chapter: "Acids, Bases and Salts",
    topic: "Making dilute solutions",
    title: "Dilution of a Solution",
    formulaHtml: "M<sub>1</sub>V<sub>1</sub> = M<sub>2</sub>V<sub>2</sub>",
    symbols: [
      { s: "M1", meaning: "initial molarity (mol/L)" },
      { s: "V1", meaning: "initial volume" },
      { s: "M2", meaning: "final molarity (mol/L)" },
      { s: "V2", meaning: "final volume" }
    ],
    steps: [
      "Adding water changes the volume, not the moles of solute.",
      "Moles before dilution equal moles after dilution.",
      "Moles equal molarity times volume, so M1V1 = M2V2.",
      "Use the same volume units on both sides."
    ],
    example: "Dilute 50 mL of 2.0 M stock to 0.50 M.\nV2 = M1V1 / M2 = (2.0 x 50) / 0.50\nV2 = 200 mL (add 150 mL of water)",
    diagram: "<svg viewBox='0 0 200 120' xmlns='http://www.w3.org/2000/svg'><rect width='200' height='120' fill='#FFF8E7'/><rect x='35' y='30' width='40' height='60' fill='none' stroke='#1B2A4A' stroke-width='2'/><rect x='38' y='45' width='34' height='42' fill='#5B3EDB'/><rect x='125' y='30' width='40' height='60' fill='none' stroke='#1B2A4A' stroke-width='2'/><rect x='128' y='70' width='34' height='17' fill='#5B3EDB' opacity='0.35'/><text x='55' y='105' font-size='11' text-anchor='middle' fill='#1B2A4A'>2.0 M</text><text x='145' y='105' font-size='11' text-anchor='middle' fill='#1B2A4A'>0.5 M</text></svg>",
    diagramCaption: "Dilution adds solvent, so the volume rises and the concentration falls.",
    video: { title: "Dilutions", url: "https://en.khanacademy.org/science/hs-chemistry/x2613d8165d88df5e:solutions-acids-and-bases/x2613d8165d88df5e:molarity/v/dilutions", chapter: false }
  },
  {
    id: "c11-1",
    board: "Both",
    class: 11,
    subject: "Chemistry",
    chapter: "States of Matter",
    topic: "Gas behaviour",
    title: "Ideal Gas Law",
    formulaHtml: "PV = nRT",
    symbols: [
      { s: "P", meaning: "pressure (atm)" },
      { s: "V", meaning: "volume (L)" },
      { s: "n", meaning: "number of moles (mol)" },
      { s: "R", meaning: "gas constant, 0.0821 L atm / (mol K)" },
      { s: "T", meaning: "absolute temperature (K)" }
    ],
    steps: [
      "Boyle's law: at fixed T and n, P times V is constant.",
      "Charles's law: at fixed P and n, V grows with T.",
      "Avogadro's law: at fixed P and T, V grows with n.",
      "Combine the three laws with one constant R to get PV = nRT.",
      "Always use T in kelvin."
    ],
    example: "Find the pressure of 2.0 mol of gas in 10 L at 300 K.\nP = nRT / V = (2.0 x 0.0821 x 300) / 10\nP = 49.26 / 10 = 4.93 atm",
    diagram: "<svg viewBox='0 0 200 120' xmlns='http://www.w3.org/2000/svg'><rect width='200' height='120' fill='#FFF8E7'/><rect x='50' y='30' width='100' height='65' fill='none' stroke='#1B2A4A' stroke-width='2'/><rect x='50' y='30' width='100' height='10' fill='#5B3EDB'/><g fill='#5B3EDB'><circle cx='75' cy='60' r='5'/><circle cx='100' cy='75' r='5'/><circle cx='125' cy='58' r='5'/><circle cx='110' cy='85' r='5'/></g><text x='100' y='110' font-size='11' text-anchor='middle' fill='#1B2A4A'>gas pushes the piston up</text></svg>",
    diagramCaption: "Pressure, volume, moles and temperature of a gas are linked by one equation.",
    video: { title: "The ideal gas law (PV = nRT)", url: "https://en.khanacademy.org/science/in-in-class11th-physics/in-in-phy-kinetic-theory/in-in-phy-ideal-gas-laws/v/ideal-gas-equation-pv-nrt", chapter: false }
  },
  {
    id: "c11-2",
    board: "Both",
    class: 11,
    subject: "Chemistry",
    chapter: "Thermodynamics",
    topic: "Spontaneity of reactions",
    title: "Gibbs Free Energy",
    formulaHtml: "ΔG = ΔH - TΔS",
    symbols: [
      { s: "ΔG", meaning: "change in Gibbs free energy (kJ/mol)" },
      { s: "ΔH", meaning: "enthalpy change (kJ/mol)" },
      { s: "T", meaning: "temperature (K)" },
      { s: "ΔS", meaning: "entropy change (kJ/(mol K))" }
    ],
    steps: [
      "ΔH is the heat released or absorbed by the reaction.",
      "ΔS is the change in disorder from reactants to products.",
      "Heat and disorder fight each other, and T sets the weight of disorder.",
      "A negative ΔG means the reaction can run on its own.",
      "Keep ΔH and ΔS in the same energy units."
    ],
    example: "For a reaction, ΔH = -92 kJ/mol and ΔS = -0.199 kJ/(mol K) at 298 K.\nΔG = -92 - 298 x (-0.199) = -92 + 59.3\nΔG = -32.7 kJ/mol (spontaneous)",
    diagram: "<svg viewBox='0 0 200 120' xmlns='http://www.w3.org/2000/svg'><rect width='200' height='120' fill='#FFF8E7'/><line x1='40' y1='40' x2='110' y2='40' stroke='#1B2A4A' stroke-width='2'/><line x1='90' y1='85' x2='160' y2='85' stroke='#1B2A4A' stroke-width='2'/><line x1='150' y1='40' x2='150' y2='85' stroke='#5B3EDB' stroke-width='2'/><text x='75' y='32' font-size='11' text-anchor='middle' fill='#1B2A4A'>reactants</text><text x='125' y='100' font-size='11' text-anchor='middle' fill='#1B2A4A'>products</text><text x='162' y='65' font-size='11' fill='#5B3EDB'>ΔG</text></svg>",
    diagramCaption: "A negative Gibbs free energy means the reaction is spontaneous.",
    video: { title: "Gibbs free energy example", url: "https://www.khanacademy.org/science/class-11-chemistry-india/xfbb6cb8fc2bd00c8:in-in-thermodynamics/xfbb6cb8fc2bd00c8:in-in-gibbs-energy-change-equilibrium/v/gibbs-free-energy-example", chapter: false }
  },
  {
    id: "c11-3",
    board: "CBSE",
    class: 11,
    subject: "Chemistry",
    chapter: "Equilibrium",
    topic: "pH of buffer solutions",
    title: "Henderson-Hasselbalch Equation",
    formulaHtml: "pH = pK<sub>a</sub> + log([A<sup>-</sup>]/[HA])",
    symbols: [
      { s: "pH", meaning: "pH of the buffer solution" },
      { s: "pKa", meaning: "negative log of the acid dissociation constant Ka" },
      { s: "[A-]", meaning: "conjugate base concentration (mol/L)" },
      { s: "[HA]", meaning: "weak acid concentration (mol/L)" }
    ],
    steps: [
      "A weak acid HA partly splits into H+ and A-.",
      "Its Ka links the three concentrations at equilibrium.",
      "Take the negative log of both sides to get pH and pKa.",
      "When [A-] equals [HA], the log term is zero and pH equals pKa."
    ],
    example: "Acetic acid buffer: pKa = 4.76, [A-] = 0.20 M, [HA] = 0.10 M.\npH = 4.76 + log(0.20 / 0.10) = 4.76 + log(2)\npH = 4.76 + 0.30 = 5.06",
    diagram: "<svg viewBox='0 0 200 120' xmlns='http://www.w3.org/2000/svg'><rect width='200' height='120' fill='#FFF8E7'/><path d='M60 25 L60 90 L140 90 L140 25' fill='none' stroke='#1B2A4A' stroke-width='2'/><circle cx='85' cy='60' r='10' fill='#5B3EDB'/><circle cx='120' cy='60' r='10' fill='none' stroke='#1B2A4A' stroke-width='2'/><text x='85' y='105' font-size='11' text-anchor='middle' fill='#1B2A4A'>HA</text><text x='120' y='105' font-size='11' text-anchor='middle' fill='#1B2A4A'>A-</text><text x='100' y='18' font-size='11' text-anchor='middle' fill='#1B2A4A'>buffer pair</text></svg>",
    diagramCaption: "A buffer resists pH change because its acid and base pair share the load.",
    video: { title: "Buffer solution pH calculations", url: "https://www.khanacademy.org/test-prep/mcat/chemical-processes/acid-base-equilibria/v/buffer-solution-calculations", chapter: false }
  },
  {
    id: "c11-4",
    board: "Both",
    class: 11,
    subject: "Chemistry",
    chapter: "Thermodynamics",
    topic: "Heat and temperature change",
    title: "Heat Absorbed or Released",
    formulaHtml: "q = mcΔT",
    symbols: [
      { s: "q", meaning: "heat transferred (J)" },
      { s: "m", meaning: "mass (g)" },
      { s: "c", meaning: "specific heat capacity (J/(g K))" },
      { s: "ΔT", meaning: "temperature change (K)" }
    ],
    steps: [
      "Heating a substance raises the kinetic energy of its particles.",
      "More mass needs more heat for the same temperature rise.",
      "Each substance has its own specific heat c.",
      "Multiply mass, specific heat and temperature change to get q.",
      "A positive q means heat gained, a negative q means heat lost."
    ],
    example: "Heat 200 g of water from 25 C to 35 C (c = 4.18 J/(g K)).\nq = 200 x 4.18 x 10 = 8360 J\nq = 8.36 kJ (heat gained)",
    diagram: "<svg viewBox='0 0 200 120' xmlns='http://www.w3.org/2000/svg'><rect width='200' height='120' fill='#FFF8E7'/><rect x='45' y='30' width='12' height='60' fill='none' stroke='#1B2A4A' stroke-width='2'/><rect x='48' y='55' width='6' height='32' fill='#5B3EDB'/><circle cx='51' cy='92' r='9' fill='#5B3EDB'/><rect x='90' y='40' width='70' height='50' fill='none' stroke='#1B2A4A' stroke-width='2'/><text x='125' y='105' font-size='11' text-anchor='middle' fill='#1B2A4A'>water warms up</text></svg>",
    diagramCaption: "Heat gained equals mass times specific heat times temperature change.",
    video: { title: "Constant-pressure calorimetry", url: "https://www.khanacademy.org/science/class-11-chemistry-india/xfbb6cb8fc2bd00c8:in-in-thermodynamics/xfbb6cb8fc2bd00c8:in-in-measurement-of-change-in-u-and-h-calorimetry/v/constant-pressure-calorimetry", chapter: false }
  },
  {
    id: "c11-5",
    board: "Both",
    class: 11,
    subject: "Chemistry",
    chapter: "Structure of Atom",
    topic: "Hydrogen spectral lines",
    title: "Rydberg Formula",
    formulaHtml: "1/λ = R(1/n<sub>1</sub><sup>2</sup> - 1/n<sub>2</sub><sup>2</sup>)",
    symbols: [
      { s: "λ", meaning: "wavelength of the light (m)" },
      { s: "R", meaning: "Rydberg constant, 1.097 x 10^7 per m" },
      { s: "n1", meaning: "lower energy level" },
      { s: "n2", meaning: "higher energy level (n2 > n1)" }
    ],
    steps: [
      "Hydrogen gives sharp lines of light, not a continuous rainbow.",
      "Each line comes from an electron dropping between two fixed energy levels.",
      "The photon energy equals the gap between the levels.",
      "Rydberg's formula turns the two level numbers into a wavelength.",
      "n1 = 2 gives the visible Balmer lines."
    ],
    example: "Hydrogen line for n2 = 4 dropping to n1 = 2.\n1/λ = 1.097 x 10^7 x (1/4 - 1/16) = 1.097 x 10^7 x 0.1875\n1/λ = 2.06 x 10^6 per m, so λ = 486 nm (blue-green)",
    diagram: "<svg viewBox='0 0 200 120' xmlns='http://www.w3.org/2000/svg'><rect width='200' height='120' fill='#FFF8E7'/><line x1='40' y1='25' x2='120' y2='25' stroke='#1B2A4A' stroke-width='2'/><line x1='40' y1='50' x2='120' y2='50' stroke='#1B2A4A' stroke-width='2'/><line x1='40' y1='75' x2='120' y2='75' stroke='#1B2A4A' stroke-width='2'/><line x1='40' y1='100' x2='120' y2='100' stroke='#1B2A4A' stroke-width='2'/><line x1='80' y1='25' x2='80' y2='75' stroke='#5B3EDB' stroke-width='2'/><text x='130' y='29' font-size='11' fill='#1B2A4A'>n=4</text><text x='130' y='79' font-size='11' fill='#1B2A4A'>n=2</text><text x='100' y='60' font-size='11' fill='#5B3EDB'>light out</text></svg>",
    diagramCaption: "Each hydrogen line comes from an electron falling between two levels.",
    video: { title: "Atomic spectra", url: "https://www.khanacademy.org/science/ap-physics-2/x0e2f5a2c:modern-physics/x0e2f5a2c:atoms-and-light/v/atomic_spectra", chapter: true }
  },
  {
    id: "c11-6",
    board: "TN State Board",
    class: 11,
    subject: "Chemistry",
    chapter: "Some Basic Concepts of Chemistry",
    topic: "Weighted atomic mass",
    title: "Average Atomic Mass",
    formulaHtml: "average atomic mass = (m<sub>1</sub> x f<sub>1</sub>) + (m<sub>2</sub> x f<sub>2</sub>) + ...",
    symbols: [
      { s: "m1, m2", meaning: "mass of each isotope (u)" },
      { s: "f1, f2", meaning: "fractional abundance of each isotope (no unit)" }
    ],
    steps: [
      "Most elements are a mix of isotopes with different masses.",
      "Each isotope has its own mass and its own share of the mix.",
      "Multiply each isotope mass by its fraction, then add them up.",
      "The fractions must add up to 1."
    ],
    example: "Chlorine: Cl-35 (mass 35, 75.77%) and Cl-37 (mass 37, 24.23%).\nAverage = (35 x 0.7577) + (37 x 0.2423)\nAverage atomic mass = 35.48 u",
    diagram: "<svg viewBox='0 0 200 120' xmlns='http://www.w3.org/2000/svg'><rect width='200' height='120' fill='#FFF8E7'/><circle cx='70' cy='55' r='26' fill='#5B3EDB' opacity='0.8'/><circle cx='140' cy='55' r='14' fill='none' stroke='#1B2A4A' stroke-width='2'/><text x='70' y='59' font-size='12' text-anchor='middle' fill='#FFFFFF'>35</text><text x='140' y='59' font-size='12' text-anchor='middle' fill='#1B2A4A'>37</text><text x='70' y='100' font-size='11' text-anchor='middle' fill='#1B2A4A'>75.8%</text><text x='140' y='100' font-size='11' text-anchor='middle' fill='#1B2A4A'>24.2%</text></svg>",
    diagramCaption: "The periodic table mass is a weighted average of the isotopes.",
    video: { title: "Worked example: Atomic weight calculation", url: "https://www.khanacademy.org/science/class-11-chemistry-india/xfbb6cb8fc2bd00c8:in-in-some-basic/xfbb6cb8fc2bd00c8:in-in-atomic-and-molecular-masses/v/atomic-weight-calculation", chapter: false }
  },
  {
    id: "c12-1",
    board: "Both",
    class: 12,
    subject: "Chemistry",
    chapter: "Electrochemistry",
    topic: "Cell voltage off standard state",
    title: "Nernst Equation",
    formulaHtml: "E = E<sup>o</sup> - (RT/nF) ln Q",
    symbols: [
      { s: "E", meaning: "cell potential (V)" },
      { s: "Eo", meaning: "standard cell potential (V)" },
      { s: "n", meaning: "number of electrons transferred" },
      { s: "F", meaning: "Faraday constant, 96485 C/mol" },
      { s: "Q", meaning: "reaction quotient" }
    ],
    steps: [
      "Eo is the voltage when all concentrations are 1 M.",
      "Real cells run at other concentrations, so the voltage shifts.",
      "Free energy links voltage to concentrations through ΔG = ΔGo + RT ln Q.",
      "Divide by -nF to turn free energy into voltage.",
      "At 298 K this becomes E = Eo - (0.0592/n) log Q."
    ],
    example: "Zn-Cu cell: Eo = 1.10 V, n = 2, Q = 10 at 298 K.\nE = 1.10 - (0.0592 / 2) x log(10) = 1.10 - 0.0296\nE = 1.07 V",
    diagram: "<svg viewBox='0 0 200 120' xmlns='http://www.w3.org/2000/svg'><rect width='200' height='120' fill='#FFF8E7'/><rect x='30' y='45' width='45' height='50' fill='none' stroke='#1B2A4A' stroke-width='2'/><rect x='125' y='45' width='45' height='50' fill='none' stroke='#1B2A4A' stroke-width='2'/><rect x='75' y='30' width='50' height='12' fill='none' stroke='#1B2A4A' stroke-width='2'/><text x='52' y='110' font-size='11' text-anchor='middle' fill='#1B2A4A'>Zn</text><text x='147' y='110' font-size='11' text-anchor='middle' fill='#1B2A4A'>Cu</text><text x='100' y='26' font-size='11' text-anchor='middle' fill='#5B3EDB'>salt bridge</text></svg>",
    diagramCaption: "The cell voltage falls as the reaction runs and Q grows.",
    video: { title: "The Nernst equation", url: "https://www.khanacademy.org/science/ap-chemistry-beta/x2eef969c74e0d802:applications-of-thermodynamics/x2eef969c74e0d802:cell-potential-under-nonstandard-conditions/v/the-nernst-equation", chapter: false }
  },
  {
    id: "c12-2",
    board: "Both",
    class: 12,
    subject: "Chemistry",
    chapter: "Chemical Kinetics",
    topic: "First order decay time",
    title: "Half-Life of a First Order Reaction",
    formulaHtml: "t<sub>1/2</sub> = 0.693/k",
    symbols: [
      { s: "t1/2", meaning: "half-life (s or min)" },
      { s: "k", meaning: "first order rate constant (per s or per min)" },
      { s: "0.693", meaning: "ln 2" }
    ],
    steps: [
      "In a first order reaction the rate depends on one concentration.",
      "Its integrated rate law is ln[A] = ln[A]o - kt.",
      "At the half-life, [A] is half of [A]o.",
      "Put [A]o/2 in and solve: ln 2 = k t1/2.",
      "So t1/2 is fixed and does not depend on the starting amount."
    ],
    example: "A first order reaction has k = 0.0462 per min.\nt1/2 = 0.693 / 0.0462\nt1/2 = 15 min",
    diagram: "<svg viewBox='0 0 200 120' xmlns='http://www.w3.org/2000/svg'><rect width='200' height='120' fill='#FFF8E7'/><polyline points='30,25 60,45 90,65 120,80 150,90 175,95' fill='none' stroke='#5B3EDB' stroke-width='2'/><line x1='30' y1='25' x2='30' y2='100' stroke='#1B2A4A' stroke-width='1'/><line x1='30' y1='100' x2='180' y2='100' stroke='#1B2A4A' stroke-width='1'/><line x1='60' y1='45' x2='60' y2='100' stroke='#1B2A4A' stroke-width='1' stroke-dasharray='4 3'/><text x='100' y='115' font-size='11' text-anchor='middle' fill='#1B2A4A'>time, each t1/2 halves [A]</text></svg>",
    diagramCaption: "Every half-life cuts the reactant to half, in the same time each time.",
    video: { title: "Half-life of a first-order reaction", url: "https://www.khanacademy.org/science/ap-chemistry/kinetics-ap/relationship-between-concentrations-and-time-ap/v/half-life-of-a-first-order-reaction", chapter: false }
  },
  {
    id: "c12-3",
    board: "Both",
    class: 12,
    subject: "Chemistry",
    chapter: "Chemical Kinetics",
    topic: "Rate constant and temperature",
    title: "Arrhenius Equation",
    formulaHtml: "k = Ae<sup>(-Ea/RT)</sup>",
    symbols: [
      { s: "k", meaning: "rate constant" },
      { s: "A", meaning: "frequency factor (same units as k)" },
      { s: "Ea", meaning: "activation energy (J/mol)" },
      { s: "R", meaning: "gas constant, 8.314 J/(mol K)" },
      { s: "T", meaning: "temperature (K)" }
    ],
    steps: [
      "Molecules must collide with enough energy and the right aim to react.",
      "A counts how often well-aimed collisions happen.",
      "The e term is the fraction of molecules with energy above Ea.",
      "A higher T or a lower Ea raises that fraction, so k grows.",
      "Plot ln k against 1/T to find Ea from the slope."
    ],
    example: "A = 1.0 x 10^13 per s, Ea = 50,000 J/mol, T = 300 K.\nEa/RT = 50,000 / (8.314 x 300) = 20.05\nk = 1.0 x 10^13 x e^-20.05 = 1.97 x 10^4 per s",
    diagram: "<svg viewBox='0 0 200 120' xmlns='http://www.w3.org/2000/svg'><rect width='200' height='120' fill='#FFF8E7'/><path d='M30 95 Q 100 10 170 95' fill='none' stroke='#1B2A4A' stroke-width='2'/><line x1='100' y1='52' x2='100' y2='95' stroke='#5B3EDB' stroke-width='2'/><text x='112' y='75' font-size='11' fill='#5B3EDB'>Ea</text><text x='45' y='110' font-size='11' fill='#1B2A4A'>reactants</text><text x='140' y='110' font-size='11' fill='#1B2A4A'>products</text></svg>",
    diagramCaption: "Only the molecules over the energy hill can react.",
    video: { title: "The Arrhenius equation", url: "https://en.khanacademy.org/science/chemistry/chem-kinetics/arrhenius-equation/v/arrhenius-equation", chapter: false }
  },
  {
    id: "c12-4",
    board: "Both",
    class: 12,
    subject: "Chemistry",
    chapter: "Solutions",
    topic: "Vapour pressure of solutions",
    title: "Raoult's Law",
    formulaHtml: "P = xP<sup>o</sup>",
    symbols: [
      { s: "P", meaning: "vapour pressure of the solution" },
      { s: "x", meaning: "mole fraction of the solvent (no unit)" },
      { s: "Po", meaning: "vapour pressure of the pure solvent" }
    ],
    steps: [
      "Solvent molecules escape from the surface to form vapour.",
      "A non-volatile solute takes up surface spots, so fewer escape.",
      "The escaping share equals the mole fraction of the solvent.",
      "Multiply the pure vapour pressure by that fraction."
    ],
    example: "Water at 25 C has Po = 23.8 mmHg. A solution has solvent mole fraction 0.90.\nP = 0.90 x 23.8\nP = 21.4 mmHg",
    diagram: "<svg viewBox='0 0 200 120' xmlns='http://www.w3.org/2000/svg'><rect width='200' height='120' fill='#FFF8E7'/><rect x='30' y='55' width='55' height='40' fill='none' stroke='#1B2A4A' stroke-width='2'/><rect x='115' y='55' width='55' height='40' fill='none' stroke='#1B2A4A' stroke-width='2'/><g fill='#5B3EDB'><circle cx='45' cy='40' r='4'/><circle cx='65' cy='32' r='4'/><circle cx='75' cy='42' r='4'/><circle cx='130' cy='40' r='4'/></g><text x='57' y='110' font-size='11' text-anchor='middle' fill='#1B2A4A'>pure solvent</text><text x='142' y='110' font-size='11' text-anchor='middle' fill='#1B2A4A'>solution</text></svg>",
    diagramCaption: "Adding solute lowers the vapour pressure of the solvent.",
    video: { title: "Solutions (Class 12 Chemistry)", url: "https://www.khanacademy.org/science/up-class-12-chemistry/xf544292e349f3984:solutions/xf544292e349f3984:abnormal-molar-masses", chapter: true }
  },
  {
    id: "c12-5",
    board: "TN State Board",
    class: 12,
    subject: "Chemistry",
    chapter: "Solutions",
    topic: "Pressure from osmosis",
    title: "Osmotic Pressure",
    formulaHtml: "π = CRT",
    symbols: [
      { s: "π", meaning: "osmotic pressure (atm)" },
      { s: "C", meaning: "molar concentration (mol/L)" },
      { s: "R", meaning: "gas constant, 0.0821 L atm / (mol K)" },
      { s: "T", meaning: "temperature (K)" }
    ],
    steps: [
      "Solvent flows through a semipermeable membrane toward the saltier side.",
      "Osmotic pressure is the pressure that stops that flow.",
      "It follows the same form as the ideal gas law, with C in place of n/V.",
      "It depends only on particle count, not on what the particles are."
    ],
    example: "A 0.50 M solution at 300 K.\nπ = 0.50 x 0.0821 x 300\nπ = 12.3 atm",
    diagram: "<svg viewBox='0 0 200 120' xmlns='http://www.w3.org/2000/svg'><rect width='200' height='120' fill='#FFF8E7'/><path d='M60 25 L60 95 L140 95 L140 25' fill='none' stroke='#1B2A4A' stroke-width='2'/><line x1='100' y1='55' x2='100' y2='95' stroke='#5B3EDB' stroke-width='3'/><rect x='103' y='55' width='34' height='40' fill='#5B3EDB' opacity='0.25'/><text x='80' y='112' font-size='11' text-anchor='middle' fill='#1B2A4A'>water</text><text x='122' y='112' font-size='11' text-anchor='middle' fill='#1B2A4A'>solution</text></svg>",
    diagramCaption: "Osmotic pressure pushes back against solvent flowing into a solution.",
    video: { title: "Solutions (Class 12 Chemistry)", url: "https://www.khanacademy.org/science/up-class-12-chemistry/xf544292e349f3984:solutions/xf544292e349f3984:abnormal-molar-masses", chapter: true }
  },
  {
    id: "c12-6",
    board: "CBSE",
    class: 12,
    subject: "Chemistry",
    chapter: "Electrochemistry",
    topic: "Standard cell voltage",
    title: "Standard Cell EMF",
    formulaHtml: "E<sup>o</sup><sub>cell</sub> = E<sup>o</sup><sub>cathode</sub> - E<sup>o</sup><sub>anode</sub>",
    symbols: [
      { s: "Eo cell", meaning: "standard cell EMF (V)" },
      { s: "Eo cathode", meaning: "standard reduction potential of the cathode (V)" },
      { s: "Eo anode", meaning: "standard reduction potential of the anode (V)" }
    ],
    steps: [
      "Reduction happens at the cathode, oxidation at the anode.",
      "Each half-cell has a standard reduction potential from a table.",
      "The cell EMF is the gap between the two potentials.",
      "Subtract the anode value from the cathode value.",
      "A positive EMF means the cell can run on its own."
    ],
    example: "Zn-Cu cell: cathode Cu2+/Cu = +0.34 V, anode Zn2+/Zn = -0.76 V.\nEo cell = 0.34 - (-0.76)\nEo cell = 1.10 V",
    diagram: "<svg viewBox='0 0 200 120' xmlns='http://www.w3.org/2000/svg'><rect width='200' height='120' fill='#FFF8E7'/><rect x='40' y='45' width='45' height='50' fill='none' stroke='#1B2A4A' stroke-width='2'/><rect x='115' y='45' width='45' height='50' fill='none' stroke='#1B2A4A' stroke-width='2'/><circle cx='100' cy='30' r='14' fill='none' stroke='#1B2A4A' stroke-width='2'/><text x='100' y='34' font-size='10' text-anchor='middle' fill='#5B3EDB'>1.10 V</text><text x='62' y='110' font-size='11' text-anchor='middle' fill='#1B2A4A'>anode Zn</text><text x='137' y='110' font-size='11' text-anchor='middle' fill='#1B2A4A'>cathode Cu</text></svg>",
    diagramCaption: "The cell voltage is the gap between the two half-cell potentials.",
    video: { title: "Standard cell potential", url: "https://en.khanacademy.org/science/ap-chemistry-beta/x2eef969c74e0d802:applications-of-thermodynamics/x2eef969c74e0d802:cell-potential-and-free-energy/v/standard-cell-potential", chapter: false }
  }
];

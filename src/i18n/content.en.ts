import type { Brand, Category, Product } from '../data/products'

/* English translations for the catalog and company data. Everything is keyed
   by the Persian source so the Persian data stays the single source of truth. */

type LocalizedCategory = Pick<Category, 'name' | 'short' | 'tagline' | 'description'>

type LocalizedProduct = Pick<
  Product,
  'name' | 'subtitle' | 'origin' | 'summary' | 'specs' | 'compatibility' | 'features' | 'stock' | 'leadTime'
>

type LocalizedBrand = Pick<Brand, 'country' | 'focus' | 'note'>

export const enCategories: Record<string, LocalizedCategory> = {
  braking: {
    name: 'Brake System',
    short: 'Brakes',
    tagline: 'Discs, calipers, pads, hydraulics',
    description:
      'Thermally matched discs, monobloc calipers and ceramic pad compounds for continuous heavy-duty cycles.',
  },
  engine: {
    name: 'Engine & Filtration',
    short: 'Engine',
    tagline: 'Turbo assemblies, timing kits, filtration',
    description:
      'OEM-matched rotating assemblies, timing systems and filtration engineered to factory tolerances.',
  },
  suspension: {
    name: 'Suspension & Steering',
    short: 'Suspension',
    tagline: 'Coilovers, control arms, steering gear',
    description:
      'Forged and cast suspension parts with certified spring rates, reinforced bushings and tuned geometry.',
  },
  electrical: {
    name: 'Electrical & Sensors',
    short: 'Electrical',
    tagline: 'ECU sensors, injectors, ignition',
    description:
      'Calibrated sensors and injection equipment with test-bench-verified tolerances and full traceability.',
  },
  cooling: {
    name: 'Cooling & Thermal',
    short: 'Cooling',
    tagline: 'Radiators, intercoolers, thermostats',
    description:
      'Aluminium cores and bar-and-plate intercoolers, pressure-tested for sustained heat loads.',
  },
  drivetrain: {
    name: 'Drivetrain',
    short: 'Drivetrain',
    tagline: 'CV axles, flywheels, clutch assemblies',
    description:
      'Drivetrain components that are heat-treated, balanced and sealed before shipping.',
  },
}

export const enProducts: Record<string, LocalizedProduct> = {
  'ignition-switch-lock-set': {
    name: 'Ignition switch and steering lock set',
    subtitle: 'With keys and wiring plug',
    origin: 'On request',
    summary:
      'Ignition switch and steering lock set with the lock body, mounting bracket, wiring plug, screws and keys. Several lock barrels and keys come with the set.',
    specs: [
      { label: 'Type', value: 'Ignition switch and steering lock set' },
      { label: 'Parts included', value: 'Lock body, wiring plug, screws, keys' },
      { label: 'Mounting', value: 'On the steering column' },
      { label: 'Packaging', value: 'No maker carton' },
    ],
    compatibility: [{ model: 'Confirm by VIN', years: '—', notes: 'Confirm the vehicle model by VIN or a photo of the part' }],
    features: ['Keys and wiring plug included', 'Steering column mounting bracket', 'Price and stock on request'],
    stock: 'Stock on request',
    leadTime: 'On request',
  },
  'engine-piston': {
    name: 'Engine piston',
    subtitle: 'Aluminium · pin bore intact',
    origin: 'On request',
    summary: 'Aluminium piston with a machined surface and an open pin bore; no rings and no maker packaging.',
    specs: [
      { label: 'Type', value: 'Engine piston' },
      { label: 'Material', value: 'Aluminium' },
      { label: 'Size', value: 'On request' },
      { label: 'Packaging', value: 'No carton' },
    ],
    compatibility: [{ model: 'Confirm by VIN', years: '—', notes: 'Confirm diameter and engine model' }],
    features: ['Machined surface', 'Pin bore intact', 'Price and stock on request'],
    stock: 'Stock on request',
    leadTime: 'On request',
  },
  'd22-screw-kit': {
    name: 'Screw and stud kit',
    subtitle: 'TAYOMEI · Taiwan',
    origin: 'Taiwan',
    summary: 'Cylinder-head screws and studs with knurled bases, supplied in the maker carton with its label.',
    specs: [
      { label: 'Type', value: 'Screw and stud kit' },
      { label: 'Origin', value: 'Taiwan' },
      { label: 'Packaging', value: 'Maker carton' },
    ],
    compatibility: [{ model: 'Confirm by VIN', years: '—', notes: 'Confirm quantity and application' }],
    features: ['Knurled base for press fit', 'Maker carton and label', 'Price and stock on request'],
    stock: 'Stock on request',
    leadTime: 'On request',
  },
  'power-window-motor-pickup': {
    name: 'Pickup power window motor',
    subtitle: 'Left and right · Taiwan',
    origin: 'Taiwan',
    summary: 'Power window motor for the left and right side of a pickup, made in Taiwan and supplied in the maker carton; the two sides are packed separately.',
    specs: [
      { label: 'Type', value: 'Power window motor' },
      { label: 'Side', value: 'Left and right' },
      { label: 'Origin', value: 'Taiwan' },
      { label: 'Packaging', value: 'Maker carton' },
    ],
    compatibility: [{ model: 'Pickup (confirm by VIN)', years: '—', notes: 'Confirm the pickup model' }],
    features: ['Left and right pair', 'Maker label', 'Price and stock on request'],
    stock: 'Stock on request',
    leadTime: 'On request',
  },
  'd22-distributor': {
    name: 'D22 distributor',
    subtitle: 'TAYOMEI · Taiwan',
    origin: 'Taiwan',
    summary: 'Distributor in the maker plastic wrapping; the label reads D22 DISTRIBUTOR.',
    specs: [
      { label: 'Type', value: 'Distributor' },
      { label: 'Label model', value: 'D22' },
      { label: 'Origin', value: 'Taiwan' },
      { label: 'Packaging', value: 'Maker plastic wrap' },
    ],
    compatibility: [{ model: 'Confirm by VIN', years: '—', notes: 'Confirm the engine model' }],
    features: ['Maker packaging', 'Complete assembly', 'Price and stock on request'],
    stock: 'Stock on request',
    leadTime: 'On request',
  },
  'grille-vertical-chrome': {
    name: 'Vertical chrome grille',
    subtitle: 'ABS with chrome finish · Taiwan',
    origin: 'Taiwan',
    summary: 'Chrome grille with vertical bars over a mesh backing; ABS base with a chrome finish, with a made-in-Taiwan label on the back.',
    specs: [
      { label: 'Type', value: 'Front grille' },
      { label: 'Material', value: 'ABS with chrome finish' },
      { label: 'Style', value: 'Vertical bars' },
      { label: 'Origin', value: 'Taiwan' },
    ],
    compatibility: [{ model: 'Confirm by VIN', years: '—', notes: 'Confirm the vehicle model' }],
    features: ['Polished chrome finish', 'Mounting tabs intact', 'Price and stock on request'],
    stock: 'Stock on request',
    leadTime: 'On request',
  },
  'grille-emblem-chrome': {
    name: 'Chrome grille with emblem frame',
    subtitle: 'Horizontal bars · centre frame',
    origin: 'On request',
    summary: 'Chrome grille with horizontal bars and a round emblem frame in the centre; supplied without the badge, ready to fit.',
    specs: [
      { label: 'Type', value: 'Front grille' },
      { label: 'Material', value: 'Chrome-finished plastic' },
      { label: 'Style', value: 'Horizontal bars with emblem frame' },
      { label: 'Packaging', value: 'Factory foam wrap' },
    ],
    compatibility: [{ model: 'Confirm by VIN', years: '—', notes: 'Confirm the vehicle model' }],
    features: ['Centre emblem frame', 'Factory foam wrap included', 'Price and stock on request'],
    stock: 'Stock on request',
    leadTime: 'On request',
  },
  'caliper-rear-maxima': {
    name: 'Maxima rear brake caliper',
    subtitle: 'TAYOMEI · Taiwan · sliding pin',
    origin: 'Taiwan',
    summary:
      'Sliding-type rear caliper with guide pins and rubber dust boots; cast body with a raw metal finish. Made by TAYOMEI in Taiwan, supplied with the maker carton and label.',
    specs: [
      { label: 'Type', value: 'Sliding caliper with guide pins' },
      { label: 'Axle', value: 'Rear' },
      { label: 'Maker', value: 'TAYOMEI' },
      { label: 'Origin', value: 'Taiwan' },
    ],
    compatibility: [{ model: 'Nissan Maxima / Cefiro', years: '—', notes: 'Rear axle · confirm final fitment by VIN' }],
    features: ['Guide pins with rubber dust boots', 'Maker label on the carton', 'Price and stock on request'],
    stock: 'Stock on request',
    leadTime: 'On request',
  },
  'fan-motor': {
    name: 'A/C fan motor',
    subtitle: 'TIY · Taiwan · connector fitted',
    origin: 'Taiwan',
    summary: 'A/C fan motor with a black metal housing and the electrical connector already fitted, in the original maker carton labelled FAN MOTOR.',
    specs: [
      { label: 'Type', value: 'A/C fan motor' },
      { label: 'Housing', value: 'Black metal' },
      { label: 'Origin', value: 'Taiwan' },
      { label: 'Packaging', value: 'Original maker carton' },
    ],
    compatibility: [{ model: 'Confirm by VIN', years: '—', notes: 'Confirm the vehicle model' }],
    features: ['Electrical connector fitted', 'Maker carton and label', 'Price and stock on request'],
    stock: 'Stock on request',
    leadTime: 'On request',
  },
  'universal-joint': {
    name: 'Universal joint (2000 classic)',
    subtitle: 'BWS · Taiwan',
    origin: 'Taiwan',
    summary: 'Universal joint in the BWS maker carton; the label reads GU-7280/4 and made in Taiwan.',
    specs: [
      { label: 'Type', value: 'Universal joint' },
      { label: 'Label fitment', value: '2000 classic' },
      { label: 'Maker', value: 'BWS' },
      { label: 'Origin', value: 'Taiwan' },
    ],
    compatibility: [{ model: 'Confirm by VIN', years: '—', notes: 'Confirm gearbox and half-shaft type' }],
    features: ['Original maker carton', 'Made in Taiwan', 'Price and stock on request'],
    stock: 'Stock on request',
    leadTime: 'On request',
  },
  'wheel-cylinder': {
    name: 'Brake wheel cylinder',
    subtitle: 'DURA BRAKE · Taiwan',
    origin: 'Taiwan',
    summary: 'Brake wheel cylinder with a metal body, two mounting holes and the internal piston; made by DURA BRAKE in Taiwan.',
    specs: [
      { label: 'Type', value: 'Brake wheel cylinder' },
      { label: 'Body', value: 'Metal' },
      { label: 'Maker', value: 'DURA BRAKE' },
      { label: 'Origin', value: 'Taiwan' },
    ],
    compatibility: [{ model: 'Confirm by VIN', years: '—', notes: 'Confirm axle and vehicle model' }],
    features: ['Metal body intact', 'Two mounting holes', 'Price and stock on request'],
    stock: 'Stock on request',
    leadTime: 'On request',
  },
  'rear-lamp': {
    name: 'Rear lamp',
    subtitle: 'YU TERNG · Taiwan · one-piece',
    origin: 'Taiwan',
    summary: 'One-piece rear lamp with a red lens and a white centre section; made by YU TERNG in Taiwan, in maker packaging.',
    specs: [
      { label: 'Type', value: 'Rear lamp' },
      { label: 'Lens', value: 'Red with white section' },
      { label: 'Maker', value: 'YU TERNG' },
      { label: 'Origin', value: 'Taiwan' },
    ],
    compatibility: [{ model: 'Confirm by VIN', years: '—', notes: 'Confirm left or right side' }],
    features: ['Lens and housing intact', 'Maker packaging', 'Price and stock on request'],
    stock: 'Stock on request',
    leadTime: 'On request',
  },
  'interior-door-handle': {
    name: 'Interior door handle',
    subtitle: 'Matte navy plastic',
    origin: 'On request',
    summary: 'Interior door handle in matte navy plastic with a central screw fixing and no cracks.',
    specs: [
      { label: 'Type', value: 'Interior door handle' },
      { label: 'Material', value: 'Matte plastic' },
      { label: 'Colour', value: 'Navy' },
      { label: 'Packaging', value: 'No carton' },
    ],
    compatibility: [{ model: 'Confirm by VIN', years: '—', notes: 'Confirm door side and vehicle model' }],
    features: ['Central screw fixing', 'No cracks', 'Price and stock on request'],
    stock: 'Stock on request',
    leadTime: 'On request',
  },
  'caliper-front-maxima': {
    name: 'Maxima front brake caliper',
    subtitle: 'TAYOMEI · Taiwan · sliding pin',
    origin: 'Taiwan',
    summary:
      'Sliding-type front caliper with guide pins and rubber dust boots; cast body with a raw metal finish. Made by TAYOMEI in Taiwan, supplied with the maker carton and label.',
    specs: [
      { label: 'Type', value: 'Sliding caliper with guide pins' },
      { label: 'Axle', value: 'Front' },
      { label: 'Maker', value: 'TAYOMEI' },
      { label: 'Origin', value: 'Taiwan' },
      { label: 'Packaging', value: 'Maker carton with label' },
    ],
    compatibility: [{ model: 'Nissan Maxima / Cefiro', years: '—', notes: 'Front axle · confirm final fitment by VIN' }],
    features: ['Guide pins with rubber dust boots', 'Maker label on the carton', 'Price and stock on request'],
    stock: 'Stock on request',
    leadTime: 'On request',
  },
  'blower-motor-pickup': {
    name: 'Pickup blower motor',
    subtitle: 'Nissan Frontier with A/C · 2001–2004',
    origin: 'Taiwan',
    summary:
      'Heater and A/C blower motor with a multi-vane plastic wheel, black metal housing and the electrical connector already fitted. Per the maker label it fits 2001–2004 Nissan pickups with air conditioning.',
    specs: [
      { label: 'Type', value: 'Blower (heater / A/C motor)' },
      { label: 'Wheel', value: 'Multi-vane plastic' },
      { label: 'Origin', value: 'Taiwan' },
      { label: 'Packaging', value: 'Original maker carton' },
    ],
    compatibility: [{ model: 'Nissan Frontier pickup (with A/C)', years: '2001 – 2004', notes: 'Fitment per the maker label' }],
    features: ['Plastic wheel and metal housing', 'Electrical connector fitted to the motor', 'Price and stock on request'],
    stock: 'Stock on request',
    leadTime: 'On request',
  },
  'ceramic-composite-brake-disc-380': {
    name: 'Ceramic Composite Brake Disc',
    subtitle: '380 × 34 mm · Drilled and slotted',
    origin: 'Germany',
    summary:
      'A carbon-ceramic composite disc for heavy-duty applications where fade resistance and reduced unsprung mass matter equally. The friction ring is cast around an aluminium hub, machined to a 0.02 mm runout tolerance and balanced before shipping.',
    specs: [
      { label: 'Diameter', value: '380 mm' },
      { label: 'Thickness', value: '34 mm (32 mm minimum)' },
      { label: 'Construction', value: 'Carbon-ceramic on an aluminium hub' },
      { label: 'Weight', value: '7.4 kg per disc' },
      { label: 'Operating temperature', value: 'Up to 900 °C' },
      { label: 'Standards', value: 'ECE R90, TÜV' },
      { label: 'Warranty', value: '36 months or 120,000 km' },
      { label: 'Origin', value: 'Stuttgart, Germany' },
    ],
    compatibility: [
      { model: 'Audi Q7 / SQ7 (4M)', years: '2016 – 2024', notes: 'Front axle, 380 mm variant' },
      { model: 'Porsche Cayenne (PO536)', years: '2018 – 2023', notes: 'Requires 20-inch wheels or larger' },
      { model: 'Volkswagen Touareg CR', years: '2018 – 2025', notes: 'Factory 380 mm brake cars' },
    ],
    features: [
      'No fade over 40 consecutive stops under high load',
      '47% less unsprung mass than the cast-iron version',
      'Ships with matched pads and mounting hardware',
    ],
    stock: 'In stock · 42 units',
    leadTime: 'Ships within 24 hours',
  },
  'monobloc-caliper-6-piston': {
    name: 'Monobloc Brake Caliper',
    subtitle: '6-piston · Radial mount',
    origin: 'Germany',
    summary:
      'Aerospace-grade aluminium monobloc caliper, forged as one piece. Piston diameters are staggered so pad wear stays even under sustained thermal load.',
    specs: [
      { label: 'Pistons', value: '6 · staggered 30/34/38 mm' },
      { label: 'Disc range', value: '365 – 390 mm' },
      { label: 'Construction', value: 'Forged one-piece aluminium' },
      { label: 'Weight', value: '3.9 kg' },
      { label: 'Finish', value: 'Graphite hard anodizing' },
      { label: 'Standards', value: 'ECE R90' },
      { label: 'Warranty', value: '24 months' },
      { label: 'Origin', value: 'Stuttgart, Germany' },
    ],
    compatibility: [
      { model: 'Audi A6 / A7 (C7, C8)', years: '2011 – present', notes: 'Requires 380 mm discs' },
      { model: 'Porsche Macan', years: '2014 – present', notes: 'Adapter kit included' },
      { model: 'Volkswagen Touareg CR', years: '2018 – present', notes: 'Factory mounting points' },
    ],
    features: [
      'Staggered pistons for even pad wear',
      'Stainless bleed screws and heat shields',
      'Rebuild kit stocked as a standard line item',
    ],
    stock: 'In stock · 18 units',
    leadTime: 'Ships within 24 hours',
  },
  'turbocharger-assembly-20-tdi': {
    name: 'Turbocharger Assembly',
    subtitle: '2.0 TDI · Variable geometry',
    origin: 'Germany',
    summary:
      'Complete variable-geometry turbocharger assembly, balanced on a Schenck machine and flow-tested across the full map before packing. Ships with the vacuum actuator, gaskets and oil lines.',
    specs: [
      { label: 'Application', value: '2.0 TDI EA288' },
      { label: 'Type', value: 'VGT, water-cooled' },
      { label: 'Boost', value: 'Up to 1.8 bar' },
      { label: 'Weight', value: '9.2 kg' },
      { label: 'Balance', value: 'Residual below 0.4 g·mm' },
      { label: 'Standards', value: 'IATF 16949' },
      { label: 'Warranty', value: '24 months' },
      { label: 'Origin', value: 'Bavaria, Germany' },
    ],
    compatibility: [
      { model: 'Volkswagen Passat B8 2.0 TDI', years: '2014 – 2020', notes: 'CUAA / DFCA engines' },
      { model: 'Škoda Superb III', years: '2015 – 2023', notes: 'Direct replacement' },
      { model: 'Audi A4 B9 2.0 TDI', years: '2015 – 2023', notes: 'Software matching required' },
    ],
    features: [
      'Vacuum actuator calibrated against the flow sheet',
      'Complete gasket and oil line kit included',
      'Core return program for fleet accounts',
    ],
    stock: 'In stock · 9 units',
    leadTime: 'Ships within 48 hours',
  },
  'timing-chain-kit-ea888': {
    name: 'Timing Chain Kit',
    subtitle: 'EA888 Gen 3 · Complete',
    origin: 'Germany',
    summary:
      'The full timing system — chain, tensioner, guides and sprockets — supplied as one matched set so every wear surface is renewed together. Each chain is pre-stretched and load-tested.',
    specs: [
      { label: 'Application', value: '1.8 / 2.0 TSI EA888 Gen 3' },
      { label: 'Kit contents', value: 'Chain, tensioner, 3 guides, 2 sprockets' },
      { label: 'Chain type', value: 'Simplex, pre-stretched' },
      { label: 'Tensile test', value: '18 kN' },
      { label: 'Standards', value: 'IATF 16949' },
      { label: 'Warranty', value: '24 months' },
      { label: 'Origin', value: 'Bavaria, Germany' },
    ],
    compatibility: [
      { model: 'Golf VII GTI', years: '2013 – 2020', notes: 'CHHB / DKFA' },
      { model: 'Audi S3 8V', years: '2013 – 2020', notes: 'CJXC / DJHA' },
      { model: 'SEAT Leon Cupra 5F', years: '2014 – 2020', notes: 'CJXC' },
    ],
    features: [
      'Wear surfaces replaced together as one set',
      'Updated-revision tensioner included',
      'Bolt torque card in six languages',
    ],
    stock: 'In stock · 64 kits',
    leadTime: 'Ships within 24 hours',
  },
  'coilover-suspension-kit-55': {
    name: 'Coilover Suspension Kit',
    subtitle: '55 mm · Height and damping adjustable',
    origin: 'Italy',
    summary:
      'Road-and-track coilover set with monotube damping, adjustable spring perches and validated damping curves. Corner weights and alignment target values come with every kit.',
    specs: [
      { label: 'Body', value: '55 mm monotube, galvanized' },
      { label: 'Adjustment', value: '16-position rebound' },
      { label: 'Spring rate', value: '70 N/mm front / 55 N/mm rear' },
      { label: 'Drop range', value: '25 – 70 mm' },
      { label: 'Weight', value: '21.4 kg (complete set)' },
      { label: 'Standards', value: 'TÜV component certification' },
      { label: 'Warranty', value: '24 months' },
      { label: 'Origin', value: 'Turin, Italy' },
    ],
    compatibility: [
      { model: 'BMW 3 Series G20', years: '2019 – present', notes: 'Excluding xDrive' },
      { model: 'BMW 4 Series G22', years: '2020 – present', notes: 'Excluding xDrive' },
      { model: 'Toyota Supra A90', years: '2019 – present', notes: 'Adapter kit required' },
    ],
    features: [
      'Damping curves dyno-validated for each axle',
      'Anodized aluminium spring perches',
      'Serviceable — dampers are rebuilt as a set',
    ],
    stock: 'In stock · 12 sets',
    leadTime: 'Ships within 72 hours',
  },
  'forged-control-arm-set': {
    name: 'Forged Control Arm Set',
    subtitle: 'Front axle · Reinforced bushings',
    origin: 'Italy',
    summary:
      'Forged aluminium control arms with reinforced bushings for higher-load fleets. Geometry matches the OE mounting points exactly — no modifications needed.',
    specs: [
      { label: 'Material', value: '6082-T6 forged aluminium' },
      { label: 'Set contents', value: '2 upper arms, 2 lower arms' },
      { label: 'Bushings', value: '75 Shore A polyurethane' },
      { label: 'Weight saving', value: '3.1 kg per axle' },
      { label: 'Standards', value: 'TÜV component certification' },
      { label: 'Warranty', value: '36 months' },
      { label: 'Origin', value: 'Turin, Italy' },
    ],
    compatibility: [
      { model: 'Mercedes Sprinter 907', years: '2018 – present', notes: 'All wheelbases' },
      { model: 'Volkswagen Crafter II', years: '2017 – present', notes: 'All wheelbases' },
      { model: 'MAN TGE', years: '2017 – present', notes: 'All wheelbases' },
    ],
    features: [
      'Direct fit, no geometry modifications',
      'Two-stage anti-corrosion coating',
      'Bushings available separately as service parts',
    ],
    stock: 'In stock · 26 sets',
    leadTime: 'Ships within 48 hours',
  },
  'common-rail-injector-set': {
    name: 'Common Rail Injector Set',
    subtitle: 'Set of 4 · Bench-matched',
    origin: 'Japan',
    summary:
      'Four common rail injectors with flow deviation under 1% across the entire operating range. Each unit is tested individually on the bench and carries its own calibration code.',
    specs: [
      { label: 'Quantity', value: '4 injectors' },
      { label: 'Flow deviation', value: '≤ 1% within the set' },
      { label: 'Rail pressure', value: 'Up to 2,200 bar' },
      { label: 'Test protocol', value: 'Full map bench test' },
      { label: 'Standards', value: 'IATF 16949' },
      { label: 'Warranty', value: '24 months' },
      { label: 'Origin', value: 'Nagoya, Japan' },
    ],
    compatibility: [
      { model: 'Toyota Hilux 2.4 D-4D', years: '2015 – present', notes: '1GD-FTV' },
      { model: 'Toyota Land Cruiser 2.8', years: '2015 – present', notes: '1GD-FTV' },
      { model: 'Hino 300 Series', years: '2016 – present', notes: 'N04C' },
    ],
    features: [
      'Dedicated calibration code per injector',
      'Seals and copper washers included',
      'Core return credit available',
    ],
    stock: 'In stock · 21 sets',
    leadTime: 'Ships within 24 hours',
  },
  'ecu-sensor-pack': {
    name: 'ECU Sensor Pack',
    subtitle: '8 channels · OE-calibrated',
    origin: 'Japan',
    summary:
      'An eight-sensor service pack covering the parts most often replaced in diagnostics: MAP, MAF, crankshaft, camshaft, knock, coolant, intake air and oxygen. Each unit is calibrated to the OE output curve.',
    specs: [
      { label: 'Contents', value: '8 sensors + wiring clips' },
      { label: 'Output tolerance', value: '± 1.5%' },
      { label: 'Connector', value: 'Waterproof, OEM-compatible' },
      { label: 'Operating range', value: '-40 to +150 °C' },
      { label: 'Standards', value: 'IATF 16949' },
      { label: 'Warranty', value: '24 months' },
      { label: 'Origin', value: 'Nagoya, Japan' },
    ],
    compatibility: [
      { model: 'VAG MQB platform', years: '2012 – present', notes: 'Petrol and diesel' },
      { model: 'Toyota TNGA platform', years: '2015 – present', notes: 'Petrol and hybrid' },
      { model: 'Hyundai / Kia GDI', years: '2011 – present', notes: 'Petrol' },
    ],
    features: [
      'Dedicated serial numbers for traceability',
      'Waterproof OE connectors, no adapters needed',
      'Workshop pack pricing from 5 units',
    ],
    stock: 'In stock · 88 packs',
    leadTime: 'Ships within 24 hours',
  },
  'aluminium-radiator-42': {
    name: 'Full-Aluminium Radiator',
    subtitle: '42 mm core · Brazed',
    origin: 'Germany',
    summary:
      'Brazed full-aluminium radiator with a 42 mm core for vehicles working under continuous load. Every unit is pressure-tested at 2.5 bar and flow-tested before packing.',
    specs: [
      { label: 'Core', value: '42 mm, double-row brazed' },
      { label: 'Tanks', value: 'Stamped aluminium' },
      { label: 'Test pressure', value: '2.5 bar' },
      { label: 'Weight', value: '8.6 kg' },
      { label: 'Coolant capacity', value: '6.4 L' },
      { label: 'Standards', value: 'ECE R90' },
      { label: 'Warranty', value: '36 months' },
      { label: 'Origin', value: 'Hamburg, Germany' },
    ],
    compatibility: [
      { model: 'Mercedes Sprinter 906', years: '2006 – 2018', notes: 'All engines' },
      { model: 'Volkswagen Crafter I', years: '2006 – 2016', notes: 'All engines' },
      { model: 'Iveco Daily VI', years: '2011 – 2019', notes: 'Adapter bracket included' },
    ],
    features: [
      'Pressure and flow tested on every unit',
      'Reinforced side channels against vibration',
      'OE mounting points fully retained',
    ],
    stock: 'In stock · 15 units',
    leadTime: 'Ships within 48 hours',
  },
  'bar-and-plate-intercooler': {
    name: 'Bar-and-Plate Intercooler',
    subtitle: '600 × 300 × 76 mm',
    origin: 'Germany',
    summary:
      'Bar-and-plate charge air cooler with a 76 mm core for tuned and heavy-load applications. Cast aluminium end tanks are TIG-welded and pressure-tested at 4 bar.',
    specs: [
      { label: 'Core dimensions', value: '600 × 300 × 76 mm' },
      { label: 'Construction', value: 'Bar-and-plate, TIG-welded' },
      { label: 'Test pressure', value: '4 bar' },
      { label: 'Pressure drop', value: 'Below 0.12 bar at 400 hp' },
      { label: 'Weight', value: '11.2 kg' },
      { label: 'Warranty', value: '24 months' },
      { label: 'Origin', value: 'Hamburg, Germany' },
    ],
    compatibility: [
      { model: 'Universal · 2.5-inch connections', years: '—', notes: 'Requires custom mounting' },
      { model: 'BMW N55 / B58', years: '2010 – present', notes: 'With the HK-IC-AD adapter kit' },
      { model: 'VAG EA888', years: '2008 – present', notes: 'With the HK-IC-VAG adapter kit' },
    ],
    features: [
      'Cast end tanks with smooth internal passages',
      '4 bar test, documented on a test sheet',
      'Optional install kits for common platforms',
    ],
    stock: 'In stock · 11 units',
    leadTime: 'Ships within 48 hours',
  },
  'cv-axle-assembly': {
    name: 'CV Axle Assembly',
    subtitle: 'Front left / right · Balanced',
    origin: 'Japan',
    summary:
      'Complete axle assembly with heat-treated joints, heat-resistant boots and a dynamically balanced shaft. Ready to install, with new clamps included.',
    specs: [
      { label: 'Shaft', value: '33 mm diameter, induction hardened' },
      { label: 'Joints', value: 'Heat-treated chrome steel' },
      { label: 'Boot material', value: 'Heat-resistant TPE' },
      { label: 'Balance', value: 'Residual below 8 g·cm' },
      { label: 'Standards', value: 'IATF 16949' },
      { label: 'Warranty', value: '36 months or 100,000 km' },
      { label: 'Origin', value: 'Osaka, Japan' },
    ],
    compatibility: [
      { model: 'Toyota Hilux VIII', years: '2015 – present', notes: 'Front axle, 4WD' },
      { model: 'Toyota Fortuner', years: '2015 – present', notes: 'Front axle, 4WD' },
      { model: 'Isuzu D-Max II', years: '2012 – 2020', notes: 'Front axle, 4WD' },
    ],
    features: [
      'Grease and clamps pre-installed',
      'Dynamically balanced at operating speed',
      'Batch traceability from forging to assembly',
    ],
    stock: 'In stock · 34 units',
    leadTime: 'Ships within 24 hours',
  },
  'dual-mass-flywheel': {
    name: 'Dual Mass Flywheel',
    subtitle: 'With clutch kit · Balanced',
    origin: 'Japan',
    summary:
      'A dual mass flywheel matched to a complete clutch kit and balanced as one assembly, so the drivetrain goes in as a validated unit. Suited to fleet overhaul programs.',
    specs: [
      { label: 'Diameter', value: '240 mm' },
      { label: 'Kit contents', value: 'Flywheel, clutch, release bearing' },
      { label: 'Balance', value: 'Residual below 6 g·cm' },
      { label: 'Torque capacity', value: '420 N·m' },
      { label: 'Standards', value: 'IATF 16949' },
      { label: 'Warranty', value: '36 months' },
      { label: 'Origin', value: 'Osaka, Japan' },
    ],
    compatibility: [
      { model: 'Mercedes Sprinter 907', years: '2018 – present', notes: '2.0 / 2.1 diesel' },
      { model: 'Volkswagen Crafter II', years: '2017 – present', notes: '2.0 TDI' },
      { model: 'MAN TGE', years: '2017 – present', notes: '2.0 TDI' },
    ],
    features: [
      'Balanced as a complete unit',
      'Alignment tool included',
      'Core credit toward your next order',
    ],
    stock: 'In stock · 19 kits',
    leadTime: 'Ships within 48 hours',
  },
  'fuel-strainer-nissan': {
    name: 'Nissan fuel strainer',
    subtitle: 'NISSAN GROUP · genuine · sealed bag',
    origin: 'On request',
    summary:
      'In-tank fuel strainer with a white plastic mesh and the connector that clips onto the pump, supplied in the maker sealed bag inside the original NISSAN GROUP carton.',
    specs: [
      { label: 'Type', value: 'In-tank fuel strainer' },
      { label: 'Maker', value: 'NISSAN GROUP (genuine)' },
      { label: 'Material', value: 'Fuel-resistant plastic' },
      { label: 'Packaging', value: 'Sealed bag + original carton' },
    ],
    compatibility: [
      { model: 'Nissan (confirm by VIN)', years: '—', notes: 'Per the maker label; confirm the final match by VIN' },
    ],
    features: ['Maker sealed bag', 'Original NISSAN GROUP carton and label', 'Price and stock on request'],
    stock: 'Stock on request',
    leadTime: 'On request',
  },
  'engine-mount-rbi': {
    name: 'Engine and transmission mount',
    subtitle: 'RBI · steel body with rubber bush',
    origin: 'On request',
    summary:
      'Engine and transmission mount with a steel body and pressed-in rubber bush, in the original RBI carton labelled ENGINE / TRANSMISSION MOUNT.',
    specs: [
      { label: 'Type', value: 'Engine and transmission mount' },
      { label: 'Maker', value: 'RBI' },
      { label: 'Material', value: 'Steel with rubber bush' },
      { label: 'Packaging', value: 'Original maker carton' },
    ],
    compatibility: [
      { model: 'Nissan (confirm by VIN)', years: '—', notes: 'Confirm the final match by VIN' },
    ],
    features: ['Pressed-in rubber bush', 'Original RBI carton and label', 'Price and stock on request'],
    stock: 'Stock on request',
    leadTime: 'On request',
  },
  'fuel-pump-module': {
    name: 'In-tank fuel pump',
    subtitle: 'With level sender and connector',
    origin: 'On request',
    summary:
      'In-tank fuel pump assembly with the pump body, fuel level sender, electrical connector and a two-outlet top flange, in the maker carton.',
    specs: [
      { label: 'Type', value: 'In-tank fuel pump assembly' },
      { label: 'Contents', value: 'Pump, sender, connector, top flange' },
      { label: 'Packaging', value: 'Maker carton' },
    ],
    compatibility: [
      { model: 'Confirm by VIN', years: '—', notes: 'Confirm the vehicle model and tank type' },
    ],
    features: ['Sender and connector included', 'Two-outlet top flange', 'Price and stock on request'],
    stock: 'Stock on request',
    leadTime: 'On request',
  },
  'cable-switch-maxima': {
    name: 'Maxima cable switch',
    subtitle: 'TA YOMEI · Taiwan · 2000–2005',
    origin: 'Taiwan',
    summary:
      'Cable switch with a plastic body and plug terminals, made by TA YOMEI in Taiwan, supplied with the maker carton and label for the 2000 to 2005 Nissan Maxima.',
    specs: [
      { label: 'Type', value: 'Cable switch' },
      { label: 'Maker', value: 'TA YOMEI' },
      { label: 'Origin', value: 'Taiwan' },
      { label: 'Packaging', value: 'Maker carton' },
    ],
    compatibility: [{ model: 'Nissan Maxima', years: '2000 – 2005', notes: 'Per the maker label: MODEL MAXIMA 00-05' }],
    features: ['Plastic body with plug terminals', 'Original carton and label', 'Price and stock on request'],
    stock: 'Stock on request',
    leadTime: 'On request',
  },
}

export const enBrands: Record<string, LocalizedBrand> = {
  'VERTEX PART': {
    country: 'China',
    focus: 'Brake pads and clutch fans',
    note: 'Exclusive agency in Iran; the full range of brake pads and clutch fans with guarantee and warranty.',
  },
  'Cherry Gasket': {
    country: 'China',
    focus: 'Engine gaskets and seals',
    note: 'Cylinder head gaskets and engine sealing kits; a staple brand for the Chinese and assembled-vehicle parts market.',
  },
  GMB: {
    country: 'Japan',
    focus: 'Water pumps and propeller shafts',
    note: 'Japanese-made water pumps, propeller shafts and bearings; a part that holds up in heavy-duty service.',
  },
  LKT: {
    country: 'China',
    focus: 'Engine parts',
    note: 'Engine parts with controlled tolerances for the Chinese and assembled vehicles in the Iranian market.',
  },
  SECO: {
    country: 'China',
    focus: 'Consumables and service parts',
    note: 'Consumables and scheduled service parts with steady supply volumes for the dealer network.',
  },
  IZUMI: {
    country: 'Japan',
    focus: 'Engine parts',
    note: 'Japanese-made engine parts in original packaging, traceable by shipment.',
  },
  RIK: {
    country: 'Japan',
    focus: 'Piston rings',
    note: 'Piston ring sets with heat-resistant coatings for full engine rebuilds.',
  },
  DAIKIN: {
    country: 'Japan',
    focus: 'Clutch kits',
    note: 'Clutch and disc kits with smooth engagement and durability in city traffic.',
  },
  Valeo: {
    country: 'France',
    focus: 'Clutches, wipers and lighting',
    note: 'Clutch assemblies, wipers and lighting systems; a supplier to global assembly lines.',
  },
  ART: {
    country: '—',
    focus: 'Gaskets and seals',
    note: 'Gaskets and sealing kits with controlled tolerances; among the fastest-moving engine service items.',
  },
  TEXTAR: {
    country: 'Germany',
    focus: 'Brake pads and discs',
    note: 'Brake pads and discs with tested friction formulas for dependable stops in city traffic.',
  },
  SKF: {
    country: 'Sweden',
    focus: 'Bearings and wheel hubs',
    note: 'Bearings, wheel hubs and idlers; among the first parts to wear out at high mileage.',
  },
  MITSUBISHI: {
    country: 'Japan',
    focus: 'Genuine parts and engine assemblies',
    note: 'Genuine parts and engine assemblies with clear technical codes, matched by VIN.',
  },
  NPR: {
    country: 'Japan',
    focus: 'Piston rings',
    note: 'Factory-tolerance piston rings; the standard choice for engine rebuilds.',
  },
  TAIHO: {
    country: 'Japan',
    focus: 'Engine bearings',
    note: 'Tri-metal alloy engine bearings for high loads and demanding lubrication.',
  },
  NDC: {
    country: 'Japan',
    focus: 'Engine bearings',
    note: 'Engine bearings and standard bushings for precise crankshaft rebuilds.',
  },
  'MK Kashiyama': {
    country: 'Japan',
    focus: 'Gaskets and cylinder head gaskets',
    note: 'Cylinder head gaskets and engine gaskets with durable sealing at high temperatures.',
  },
  Seiken: {
    country: 'Japan',
    focus: 'Oil seals and gaskets',
    note: 'Oil seals, O-rings and engine gaskets; the very parts where leaks start.',
  },
  NTN: {
    country: 'Japan',
    focus: 'Bearings and idlers',
    note: 'Endurance-tested bearings and idlers; a supplier to global assembly lines.',
  },
  Koyo: {
    country: 'Japan',
    focus: 'Bearings and wheel hubs',
    note: 'High-load Japanese bearings; a dependable choice for hub replacement.',
  },
  Nachi: {
    country: 'Japan',
    focus: 'Bearings and hydraulics',
    note: 'Factory-tolerance bearings and hydraulic assemblies for heavy-duty service.',
  },
  '555': {
    country: 'Japan',
    focus: 'Suspension and steering',
    note: 'Ball joints, control arms and steering parts; among the first items to wear on rough roads.',
  },
  'DAE Systems': {
    country: '—',
    focus: 'Engine and electrical parts',
    note: 'Engine and electrical assemblies at competitive prices for the workshop network.',
  },
  'TKD Parts': {
    country: '—',
    focus: 'Oil pumps and engine parts',
    note: 'Oil pumps and engine parts with quality control on every shipment.',
  },
  Mazda: {
    country: 'Japan',
    focus: 'Genuine parts',
    note: 'Genuine Mazda parts with clear technical codes, matched by VIN.',
  },
  Fownix: {
    country: 'China',
    focus: 'Body and engine parts',
    note: 'Parts for Fownix vehicles in the Iranian market; supplied directly from the production line.',
  },
  Cara: {
    country: '—',
    focus: 'Consumables',
    note: 'Consumables and scheduled service parts for Chinese and assembled vehicles.',
  },
  'Pars Khodro': {
    country: 'Iran',
    focus: 'Vehicles and genuine parts',
    note: 'Parts for Pars Khodro vehicles and their shared platforms.',
  },
  ZXAuto: {
    country: 'China',
    focus: 'Body and engine parts',
    note: 'Body and engine parts for ZXAuto vehicles; supplied straight from the factory line.',
  },
  Lamari: {
    country: 'Iran',
    focus: 'Genuine parts',
    note: 'Genuine Lamari parts and its shared platform with Chinese models in the Iranian market.',
  },
  Respect: {
    country: 'Iran',
    focus: 'Body and engine parts',
    note: 'Body, engine and service parts for Respect; imported from China with authenticity guaranteed.',
  },
  Bahman: {
    country: 'Iran',
    focus: 'Genuine parts',
    note: 'Genuine parts for Bahman vehicles and their shared platforms.',
  },
  'Great Wall': {
    country: 'China',
    focus: 'Pickups and SUVs',
    note: 'Great Wall parts for the pickups and SUVs of the Iranian market, with clear part codes.',
  },
  Dignity: {
    country: 'Iran',
    focus: 'Body and engine parts',
    note: 'Dignity parts; one of the first importers of this model in the Iranian market.',
  },
  Fidelity: {
    country: 'Iran',
    focus: 'Body and engine parts',
    note: 'Fidelity parts and its shared platform; supplied directly from China and kept in stock.',
  },
  Capra: {
    country: 'Iran',
    focus: 'Service parts',
    note: 'Capra parts, from routine service items to body panels.',
  },
  Changan: {
    country: 'China',
    focus: 'Engine and body parts',
    note: "Changan parts for the brand's sedans and SUVs in the Iranian market.",
  },
  Toyota: {
    country: 'Japan',
    focus: 'Engine and service parts',
    note: 'Toyota parts; the fast-moving service items for imported cars and fleets.',
  },
  Haima: {
    country: 'China',
    focus: 'Engine and body parts',
    note: 'Haima parts; engine, chassis and body items for the models sold in Iran.',
  },
  Chery: {
    country: 'China',
    focus: 'Engine and chassis parts',
    note: 'Chery parts; service and engine items for the Tiggo and Arrizo families.',
  },
  JAC: {
    country: 'China',
    focus: 'Engine and drivetrain parts',
    note: 'JAC parts; engine, gearbox and chassis items for pickups and SUVs.',
  },
  KMC: {
    country: 'Iran',
    focus: 'Assembled models and parts',
    note: 'Kerman Motor parts; scheduled service and body items for locally assembled models.',
  },
  Haval: {
    country: 'China',
    focus: 'SUV parts',
    note: 'Haval parts; engine and suspension items for the brand’s SUVs.',
  },
  'رستاپژوه': {
    country: 'Iran',
    focus: 'Parts supply and distribution',
    note: 'An Iranian parts supply and distribution brand; wear items and scheduled service parts.',
  },
}

export const enCompany = {
  name: 'Tazari Brothers',
  latin: 'TAZARI BROTHERS',
  legal: 'Tazari Brothers Co.',
  founded: '1974',
  phone: '+98 21 8844 2002',
  phoneHref: 'tel:+982188442002',
  email: 'info@tazari-trading.ir',
  address: 'Tehran, Mirdamad Blvd, Madar Square, Negin Tower, 6th floor, Unit 35',
  hours: 'Saturday to Wednesday · 9:00 – 18:00',
}

export const enBranches = [
  { name: 'Head Office', address: 'Amirkabir St, Kashani Arcade, 3rd floor, Unit 341' },
  { name: 'Branch 2', address: 'Amirkabir St, Sepehr Arcade, Unit F348' },
  { name: 'Branch 3', address: 'Amirkabir St, Sepehr Arcade, Unit F227' },
  { name: 'Branch 4', address: 'Amirkabir St, Sepehr Arcade, Unit F221' },
]

export const enCoverage = [
  'Mazda (sedans and pickups)',
  'Cara',
  'Capra (old and new)',
  'Wingle',
  'Pickup',
  'Maxima',
  'Fidelity (old and new)',
  'Dignity Prime',
  'Dignity Prestige',
  'Respect',
  'Lamari',
  'Klot',
]

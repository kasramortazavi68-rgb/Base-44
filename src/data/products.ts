import type { PartKind } from '../components/PartFigure'

export type Category = {
  slug: string
  name: string
  short: string
  tagline: string
  description: string
  count: string
  figure: PartKind
}

export type Spec = { label: string; value: string }

export type Product = {
  slug: string
  name: string
  subtitle: string
  category: string
  brand: string
  origin: string
  oem: string
  figure: PartKind
  summary: string
  specs: Spec[]
  compatibility: { model: string; years: string; notes: string }[]
  features: string[]
  stock: string
  leadTime: string
  featured?: boolean
  wide?: boolean
}

export const categories: Category[] = [
  {
    slug: 'braking',
    name: 'Braking Systems',
    short: 'Braking',
    tagline: 'Discs, calipers, pads, hydraulics',
    description:
      'Thermally matched discs, monobloc calipers and ceramic pad compounds rated for continuous heavy-duty duty cycles.',
    count: '2,480',
    figure: 'disc',
  },
  {
    slug: 'engine',
    name: 'Engine & Filtration',
    short: 'Engine',
    tagline: 'Turbo assemblies, timing kits, filtration',
    description:
      'OEM-equivalent rotating assemblies, timing systems and filtration engineered to manufacturer tolerances.',
    count: '3,120',
    figure: 'turbo',
  },
  {
    slug: 'suspension',
    name: 'Suspension & Steering',
    short: 'Suspension',
    tagline: 'Dampers, control arms, steering racks',
    description:
      'Forged and cast suspension components with validated spring rates, bushings and alignment geometry.',
    count: '2,860',
    figure: 'coilover',
  },
  {
    slug: 'electrical',
    name: 'Electrical & Sensors',
    short: 'Electrical',
    tagline: 'ECU sensors, injectors, ignition',
    description:
      'Calibrated sensors and injection hardware with bench-tested tolerances and full traceability.',
    count: '1,740',
    figure: 'sensor',
  },
  {
    slug: 'cooling',
    name: 'Cooling & Thermal',
    short: 'Cooling',
    tagline: 'Radiators, intercoolers, thermostats',
    description:
      'Aluminium cores and bar-and-plate intercoolers pressure-tested for sustained thermal load.',
    count: '1,260',
    figure: 'radiator',
  },
  {
    slug: 'drivetrain',
    name: 'Drivetrain',
    short: 'Drivetrain',
    tagline: 'Axles, flywheels, clutch assemblies',
    description:
      'Heat-treated driveline components balanced and run-in before dispatch.',
    count: '2,090',
    figure: 'axle',
  },
]

export const brands = [
  {
    name: 'Kessler Automotive',
    country: 'Germany',
    since: '1954',
    focus: 'Braking & chassis systems',
    note: 'TÜV-certified performance braking, supplied to OE assembly lines.',
    mark: 'K',
  },
  {
    name: 'Aurelio Meccanica',
    country: 'Italy',
    since: '1971',
    focus: 'Suspension & steering',
    note: 'Forged suspension architecture developed with motorsport partners.',
    mark: 'A',
  },
  {
    name: 'Nordwerk',
    country: 'Germany',
    since: '1988',
    focus: 'Engine & turbocharging',
    note: 'Turbo assemblies and timing systems for European diesel platforms.',
    mark: 'N',
  },
  {
    name: 'Valtronic',
    country: 'Japan',
    since: '1966',
    focus: 'Electronics & injection',
    note: 'Precision sensors and common-rail injection with 100% bench testing.',
    mark: 'V',
  },
  {
    name: 'Hansa Kinetik',
    country: 'Germany',
    since: '1993',
    focus: 'Thermal management',
    note: 'Aluminium radiators and charge-air coolers for heavy thermal loads.',
    mark: 'H',
  },
  {
    name: 'Tsuchiya Precision',
    country: 'Japan',
    since: '1949',
    focus: 'Drivetrain',
    note: 'Balanced axles and flywheels with documented metallurgy.',
    mark: 'T',
  },
  {
    name: 'Anadolu Parts',
    country: 'Türkiye',
    since: '2002',
    focus: 'Aftermarket consumables',
    note: 'High-volume filtration and service parts with European certification.',
    mark: 'AP',
  },
]

export const products: Product[] = [
  {
    slug: 'ceramic-composite-brake-disc-380',
    name: 'Ceramic Composite Brake Disc',
    subtitle: '380 × 34 mm · Vented, slotted',
    category: 'braking',
    brand: 'Kessler Automotive',
    origin: 'Germany',
    oem: 'KS-380-34-CM',
    figure: 'disc',
    summary:
      'A carbon-ceramic composite disc developed for heavy-duty applications where fade resistance and unsprung mass matter equally. The friction ring is cast around an aluminium bell, machined to a 0.02 mm run-out tolerance and balanced before dispatch.',
    specs: [
      { label: 'Diameter', value: '380 mm' },
      { label: 'Thickness', value: '34 mm (min. 32 mm)' },
      { label: 'Construction', value: 'Carbon-ceramic / aluminium bell' },
      { label: 'Weight', value: '7.4 kg per disc' },
      { label: 'Operating temp.', value: 'up to 900 °C' },
      { label: 'Certification', value: 'ECE R90, TÜV' },
      { label: 'Warranty', value: '36 months / 120,000 km' },
      { label: 'Origin', value: 'Stuttgart, Germany' },
    ],
    compatibility: [
      { model: 'Audi Q7 / SQ7 (4M)', years: '2016 — 2024', notes: 'Front axle, 380 mm option' },
      { model: 'Porsche Cayenne (PO536)', years: '2018 – 2023', notes: 'Requires 20" wheel minimum' },
      { model: 'VW Touareg CR', years: '2018 — 2025', notes: 'Vehicles with 380 mm OE fitment' },
    ],
    features: [
      'Fade-free performance across 40 consecutive high-load stops',
      '47% lower unsprung mass than the cast-iron equivalent',
      'Supplied with matched pad set and mounting hardware',
    ],
    stock: 'In stock · 42 units',
    leadTime: 'Ships in 24 hours',
    featured: true,
    wide: true,
  },
  {
    slug: 'monobloc-caliper-6-piston',
    name: 'Monobloc Brake Caliper',
    subtitle: '6-piston · radial mount',
    category: 'braking',
    brand: 'Kessler Automotive',
    origin: 'Germany',
    oem: 'KS-6P-340',
    figure: 'caliper',
    summary:
      'A single-piece forged caliper machined from aerospace-grade aluminium. Differential piston diameters are staggered to even pad wear under sustained thermal load.',
    specs: [
      { label: 'Pistons', value: '6 · staggered Ø 30/34/38 mm' },
      { label: 'Disc range', value: '365 – 390 mm' },
      { label: 'Construction', value: 'Forged monobloc aluminium' },
      { label: 'Weight', value: '3.9 kg' },
      { label: 'Finish', value: 'Hard-anodised graphite' },
      { label: 'Certification', value: 'ECE R90' },
      { label: 'Warranty', value: '24 months' },
      { label: 'Origin', value: 'Stuttgart, Germany' },
    ],
    compatibility: [
      { model: 'Audi A6 / A7 (C7, C8)', years: '2011 – present', notes: 'Requires 380 mm disc' },
      { model: 'Porsche Macan', years: '2014 – present', notes: 'Adapter kit included' },
      { model: 'VW Touareg CR', years: '2018 – present', notes: 'OE line fitment' },
    ],
    features: [
      'Staggered piston bores for uniform pad wear',
      'Stainless steel bleed screws and heat shields',
      'Rebuild kit available as a stocked line item',
    ],
    stock: 'In stock · 18 units',
    leadTime: 'Ships in 24 hours',
  },
  {
    slug: 'turbocharger-assembly-20-tdi',
    name: 'Turbocharger Assembly',
    subtitle: '2.0 TDI · Variable geometry',
    category: 'engine',
    brand: 'Nordwerk',
    origin: 'Germany',
    oem: 'NW-20T-VGT-04',
    figure: 'turbo',
    summary:
      'A complete variable-geometry turbocharger assembly, balanced on a Schenck rig and flow-tested across the full map before packaging. Supplied with actuator, gaskets and oil feed line.',
    specs: [
      { label: 'Application', value: '2.0 TDI EA288' },
      { label: 'Type', value: 'VGT, water-cooled' },
      { label: 'Boost', value: 'up to 1.8 bar' },
      { label: 'Weight', value: '9.2 kg' },
      { label: 'Balancing', value: '< 0.4 g·mm residual' },
      { label: 'Certification', value: 'IATF 16949' },
      { label: 'Warranty', value: '24 months' },
      { label: 'Origin', value: 'Bavaria, Germany' },
    ],
    compatibility: [
      { model: 'VW Passat B8 2.0 TDI', years: '2014 – 2020', notes: 'CUAA / DFCA engines' },
      { model: 'Škoda Superb III', years: '2015 – 2023', notes: 'Direct replacement' },
      { model: 'Audi A4 B9 2.0 TDI', years: '2015 – 2023', notes: 'Software adaptation required' },
    ],
    features: [
      'Actuator calibrated to the supplied flow sheet',
      'Complete gasket and oil-line kit included',
      'Core return programme available for fleet accounts',
    ],
    stock: 'In stock · 9 units',
    leadTime: 'Ships in 48 hours',
    featured: true,
  },
  {
    slug: 'timing-chain-kit-ea888',
    name: 'Timing Chain Kit',
    subtitle: 'EA888 Gen 3 · Complete',
    category: 'engine',
    brand: 'Nordwerk',
    origin: 'Germany',
    oem: 'NW-TCK-888-3',
    figure: 'chain',
    summary:
      'A complete timing system: chain, tensioner, guides and sprockets, matched as a set so wear surfaces are replaced together. Each chain is pre-stretched and load-tested.',
    specs: [
      { label: 'Application', value: '1.8 / 2.0 TSI EA888 Gen 3' },
      { label: 'Kit contents', value: 'Chain, tensioner, 3 guides, 2 sprockets' },
      { label: 'Chain type', value: 'Simplex, pre-stretched' },
      { label: 'Tensile test', value: '18 kN' },
      { label: 'Certification', value: 'IATF 16949' },
      { label: 'Warranty', value: '24 months' },
      { label: 'Origin', value: 'Bavaria, Germany' },
    ],
    compatibility: [
      { model: 'Golf VII GTI', years: '2013 – 2020', notes: 'CHHB / DKFA' },
      { model: 'Audi S3 8V', years: '2013 – 2020', notes: 'CJXC / DJHA' },
      { model: 'SEAT Leon Cupra 5F', years: '2014 – 2020', notes: 'CJXC' },
    ],
    features: [
      'Matched wear surfaces supplied as a set',
      'Updated tensioner revision included',
      'Torque specification card in six languages',
    ],
    stock: 'In stock · 64 kits',
    leadTime: 'Ships in 24 hours',
  },
  {
    slug: 'coilover-suspension-kit-55',
    name: 'Coilover Suspension Kit',
    subtitle: '55 mm · Height & damping adjustable',
    category: 'suspension',
    brand: 'Aurelio Meccanica',
    origin: 'Italy',
    oem: 'AU-CS-55-RS',
    figure: 'coilover',
    summary:
      'A road-and-track coilover set with monotube dampers, adjustable spring perches and validated damping curves. Corner weights and alignment targets are supplied with every kit.',
    specs: [
      { label: 'Body', value: '55 mm monotube, galvanised' },
      { label: 'Adjustment', value: '16-position rebound' },
      { label: 'Spring rate', value: '70 N/mm front / 55 N/mm rear' },
      { label: 'Drop range', value: '25 – 70 mm' },
      { label: 'Weight', value: '21.4 kg (set)' },
      { label: 'Certification', value: 'TÜV parts certificate' },
      { label: 'Warranty', value: '24 months' },
      { label: 'Origin', value: 'Turin, Italy' },
    ],
    compatibility: [
      { model: 'BMW 3 Series G20', years: '2019 – present', notes: 'Excludes xDrive' },
      { model: 'BMW 4 Series G22', years: '2020 – present', notes: 'Excludes xDrive' },
      { model: 'Toyota Supra A90', years: '2019 – present', notes: 'Adapter kit required' },
    ],
    features: [
      'Dyno-validated damping curve per axle',
      'Anodised aluminium spring perches',
      'Serviceable — dampers can be rebuilt in-house',
    ],
    stock: 'In stock · 12 sets',
    leadTime: 'Ships in 72 hours',
    featured: true,
  },
  {
    slug: 'forged-control-arm-set',
    name: 'Forged Control Arm Set',
    subtitle: 'Front axle · Uprated bushings',
    category: 'suspension',
    brand: 'Aurelio Meccanica',
    origin: 'Italy',
    oem: 'AU-CA-FRT-2',
    figure: 'controlarm',
    summary:
      'Forged aluminium control arms with uprated bushings for fleets running higher payloads. Geometry is validated against the original pickup points — no modification required.',
    specs: [
      { label: 'Material', value: 'Forged 6082-T6 aluminium' },
      { label: 'Set contents', value: '2 upper, 2 lower arms' },
      { label: 'Bushing', value: '75 Shore A polyurethane' },
      { label: 'Weight saving', value: '3.1 kg per axle' },
      { label: 'Certification', value: 'TÜV parts certificate' },
      { label: 'Warranty', value: '36 months' },
      { label: 'Origin', value: 'Turin, Italy' },
    ],
    compatibility: [
      { model: 'Mercedes Sprinter 907', years: '2018 – present', notes: 'All wheelbases' },
      { model: 'VW Crafter II', years: '2017 – present', notes: 'All wheelbases' },
      { model: 'MAN TGE', years: '2017 – present', notes: 'All wheelbases' },
    ],
    features: [
      'Drop-in fitment, no geometry correction needed',
      'Corrosion-protected with a two-stage coating',
      'Bushings available separately as service parts',
    ],
    stock: 'In stock · 26 sets',
    leadTime: 'Ships in 48 hours',
  },
  {
    slug: 'common-rail-injector-set',
    name: 'Common-Rail Injector Set',
    subtitle: 'Set of 4 · Bench-matched',
    category: 'electrical',
    brand: 'Valtronic',
    origin: 'Japan',
    oem: 'VT-CR-4-2200',
    figure: 'injector',
    summary:
      'Four common-rail injectors matched to within 1% flow variance across the operating range. Each unit is bench-tested and supplied with its own calibration code.',
    specs: [
      { label: 'Set size', value: '4 injectors' },
      { label: 'Flow variance', value: '≤ 1% within set' },
      { label: 'Rail pressure', value: 'up to 2,200 bar' },
      { label: 'Test protocol', value: 'Full-map bench test' },
      { label: 'Certification', value: 'IATF 16949' },
      { label: 'Warranty', value: '24 months' },
      { label: 'Origin', value: 'Nagoya, Japan' },
    ],
    compatibility: [
      { model: 'Toyota Hilux 2.4 D-4D', years: '2015 – present', notes: '1GD-FTV' },
      { model: 'Toyota Land Cruiser 2.8', years: '2015 – present', notes: '1GD-FTV' },
      { model: 'Hino 300 Series', years: '2016 – present', notes: 'N04C' },
    ],
    features: [
      'Individual calibration code supplied per injector',
      'Seals and copper washers included',
      'Core exchange credited on return',
    ],
    stock: 'In stock · 21 sets',
    leadTime: 'Ships in 24 hours',
  },
  {
    slug: 'ecu-sensor-pack',
    name: 'ECU Sensor Pack',
    subtitle: '8-channel · OE calibration',
    category: 'electrical',
    brand: 'Valtronic',
    origin: 'Japan',
    oem: 'VT-SP-8-OE',
    figure: 'sensor',
    summary:
      'A service pack of the eight sensors most frequently replaced during diagnostics: MAP, MAF, crank, cam, knock, coolant, intake air and oxygen. Each unit is calibrated to the original output curve.',
    specs: [
      { label: 'Contents', value: '8 sensors + harness clips' },
      { label: 'Output tolerance', value: '± 1.5%' },
      { label: 'Connector', value: 'OE-compatible sealed' },
      { label: 'Operating range', value: '-40 to +150 °C' },
      { label: 'Certification', value: 'IATF 16949' },
      { label: 'Warranty', value: '24 months' },
      { label: 'Origin', value: 'Nagoya, Japan' },
    ],
    compatibility: [
      { model: 'VAG MQB platforms', years: '2012 – present', notes: 'Petrol & diesel' },
      { model: 'Toyota TNGA platforms', years: '2015 – present', notes: 'Petrol & hybrid' },
      { model: 'Hyundai / Kia GDI', years: '2011 – present', notes: 'Petrol' },
    ],
    features: [
      'Individually serialised for traceability',
      'OE connector sealing, no adapter harness',
      'Workshop pack pricing from 5 units',
    ],
    stock: 'In stock · 88 packs',
    leadTime: 'Ships in 24 hours',
  },
  {
    slug: 'aluminium-radiator-42',
    name: 'Aluminium Radiator',
    subtitle: '42 mm core · Brazed',
    category: 'cooling',
    brand: 'Hansa Kinetik',
    origin: 'Germany',
    oem: 'HK-RAD-42-AL',
    figure: 'radiator',
    summary:
      'A full-aluminium brazed radiator with a 42 mm core for vehicles operating under sustained load. Every unit is pressure-tested at 2.5 bar and flow-tested before packing.',
    specs: [
      { label: 'Core', value: '42 mm, 2-row brazed' },
      { label: 'Tanks', value: 'Stamped aluminium' },
      { label: 'Test pressure', value: '2.5 bar' },
      { label: 'Weight', value: '8.6 kg' },
      { label: 'Coolant capacity', value: '6.4 L' },
      { label: 'Certification', value: 'ECE R90' },
      { label: 'Warranty', value: '36 months' },
      { label: 'Origin', value: 'Hamburg, Germany' },
    ],
    compatibility: [
      { model: 'Mercedes Sprinter 906', years: '2006 – 2018', notes: 'All engines' },
      { model: 'VW Crafter I', years: '2006 – 2016', notes: 'All engines' },
      { model: 'Iveco Daily VI', years: '2011 – 2019', notes: 'Adapter brackets included' },
    ],
    features: [
      'Pressure and flow tested per unit',
      'Reinforced side channels for vibration load',
      'OE mounting points retained',
    ],
    stock: 'In stock · 15 units',
    leadTime: 'Ships in 48 hours',
  },
  {
    slug: 'bar-and-plate-intercooler',
    name: 'Bar & Plate Intercooler',
    subtitle: '600 × 300 × 76 mm',
    category: 'cooling',
    brand: 'Hansa Kinetik',
    origin: 'Germany',
    oem: 'HK-IC-600-BP',
    figure: 'intercooler',
    summary:
      'A bar-and-plate charge-air cooler with a 76 mm core for tuned and heavy-load applications. Cast aluminium end tanks are TIG-welded and pressure-tested at 4 bar.',
    specs: [
      { label: 'Core size', value: '600 × 300 × 76 mm' },
      { label: 'Construction', value: 'Bar & plate, TIG-welded' },
      { label: 'Pressure test', value: '4 bar' },
      { label: 'Pressure drop', value: '< 0.12 bar at 400 hp' },
      { label: 'Weight', value: '11.2 kg' },
      { label: 'Warranty', value: '24 months' },
      { label: 'Origin', value: 'Hamburg, Germany' },
    ],
    compatibility: [
      { model: 'Universal · 2.5" connections', years: '—', notes: 'Fabrication required' },
      { model: 'BMW N55 / B58', years: '2010 – present', notes: 'With adapter kit HK-IC-AD' },
      { model: 'VAG EA888', years: '2008 – present', notes: 'With adapter kit HK-IC-VAG' },
    ],
    features: [
      'Cast end tanks with smooth internal transitions',
      'Tested to 4 bar with a documented test sheet',
      'Optional mounting kit for common platforms',
    ],
    stock: 'In stock · 11 units',
    leadTime: 'Ships in 48 hours',
  },
  {
    slug: 'cv-axle-assembly',
    name: 'CV Axle Assembly',
    subtitle: 'Front left / right · Balanced',
    category: 'drivetrain',
    brand: 'Tsuchiya Precision',
    origin: 'Japan',
    oem: 'TP-CV-3300-F',
    figure: 'axle',
    summary:
      'A complete constant-velocity axle assembly with heat-treated joints, high-temperature boots and a dynamically balanced shaft. Supplied ready to install with new hardware.',
    specs: [
      { label: 'Shaft', value: 'Ø 33 mm, induction hardened' },
      { label: 'Joints', value: 'Heat-treated chrome steel' },
      { label: 'Boot material', value: 'High-temp TPE' },
      { label: 'Balance', value: '< 8 g·cm residual' },
      { label: 'Certification', value: 'IATF 16949' },
      { label: 'Warranty', value: '36 months / 100,000 km' },
      { label: 'Origin', value: 'Osaka, Japan' },
    ],
    compatibility: [
      { model: 'Toyota Hilux VIII', years: '2015 – present', notes: '4WD front' },
      { model: 'Toyota Fortuner', years: '2015 – present', notes: '4WD front' },
      { model: 'Isuzu D-Max II', years: '2012 – 2020', notes: '4WD front' },
    ],
    features: [
      'Grease and clamps supplied pre-installed',
      'Dynamically balanced at operating speed',
      'Batch traceability from forging to assembly',
    ],
    stock: 'In stock · 34 units',
    leadTime: 'Ships in 24 hours',
  },
  {
    slug: 'dual-mass-flywheel',
    name: 'Dual-Mass Flywheel',
    subtitle: 'With clutch kit · Balanced',
    category: 'drivetrain',
    brand: 'Tsuchiya Precision',
    origin: 'Japan',
    oem: 'TP-DMF-240-K',
    figure: 'flywheel',
    summary:
      'A dual-mass flywheel matched to a complete clutch kit, balanced as an assembly so the driveline is installed as one validated unit. Ideal for fleet overhaul schedules.',
    specs: [
      { label: 'Diameter', value: '240 mm' },
      { label: 'Kit contents', value: 'Flywheel, clutch, release bearing' },
      { label: 'Balance', value: '< 6 g·cm residual' },
      { label: 'Torque capacity', value: '420 Nm' },
      { label: 'Certification', value: 'IATF 16949' },
      { label: 'Warranty', value: '36 months' },
      { label: 'Origin', value: 'Osaka, Japan' },
    ],
    compatibility: [
      { model: 'Mercedes Sprinter 907', years: '2018 – present', notes: '2.0 / 2.1 diesel' },
      { model: 'VW Crafter II', years: '2017 – present', notes: '2.0 TDI' },
      { model: 'MAN TGE', years: '2017 – present', notes: '2.0 TDI' },
    ],
    features: [
      'Assembly balanced as one unit',
      'Alignment tool included',
      'Core return credited against the next order',
    ],
    stock: 'In stock · 19 kits',
    leadTime: 'Ships in 48 hours',
  },
]

export const getProduct = (slug: string) => products.find((p) => p.slug === slug)

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug)

export const featuredProducts = products.filter((p) => p.featured)

export const stats = [
  { value: '12,000+', label: 'Part references in stock' },
  { value: '38', label: 'Countries served' },
  { value: '240+', label: 'Certified suppliers' },
  { value: '24 h', label: 'Dispatch on stocked lines' },
]

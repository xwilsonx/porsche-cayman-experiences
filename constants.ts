// Import local images
import conceptImg from './src/assets/images/concept.jpg';
import designImg from './src/assets/images/design.jpg';
import engineeringImg from './src/assets/images/engine-transparent-front.jpg';
import interiorImg from './src/assets/images/interior.jpg';
import safetyImg from './src/assets/images/safety.jpg';
import chasisImg from './src/assets/images/chasis.jpg';
import suspensionImg from './src/assets/images/suspension.jpg'
import historyImg from './src/assets/images/Cayman-history.jpg';

export interface CarSpec {
  feature: string;
  cayman: string;
  caymanS: string;
  caymanGT4: string;
}

export const SPECS: CarSpec[] = [
  { feature: 'Engine Layout', cayman: 'Mid-mounted Boxer', caymanS: 'Mid-mounted Boxer', caymanGT4: 'Mid-mounted Boxer' },
  { feature: 'Cylinders', cayman: '6', caymanS: '6', caymanGT4: '6' },
  { feature: 'Displacement', cayman: '2.7 liters', caymanS: '3.4 liters', caymanGT4: '3.8 liters' },
  { feature: 'Power', cayman: '202 kW (275 hp)', caymanS: '239 kW (325 hp)', caymanGT4: '283 kW (385 hp)' },
  { feature: '0-100 km/h (Manual)', cayman: '5.7 s', caymanS: '5.0 s', caymanGT4: '4.4 s' },
  { feature: 'Top Speed', cayman: '266 km/h', caymanS: '283 km/h', caymanGT4: '295 km/h' },
  { feature: 'Torque', cayman: '290 Nm @ 4,500 rpm', caymanS: '370 Nm @ 4,500 rpm', caymanGT4: '420 Nm @ 4,750 rpm' },
  { feature: 'Drag Coefficient', cayman: '0.30', caymanS: '0.30', caymanGT4: '0.32' },
  { feature: 'Weight (DIN)', cayman: '1,310 kg', caymanS: '1,320 kg', caymanGT4: '1,340 kg' },
];

export const SECTIONS = [
  {
    id: 'history',
    title: 'History',
    subtitle: 'The Rebel',
    content: "In 2015, Porsche announced the car the supercar community thought they would never build. It was the first time Porsche allowed its Porsche Motorsport division in Weissach to sprinkle some magic on a production Cayman. With components sourced from the 911 GT3 and a 3.8-litre flat-six engine, it represents the perfect mid-engine sports car for road and track.",
    imageUrl: historyImg,
    highlight: 'First Cayman from Porsche Motorsport.'
  },
  {
    id: 'concept',
    title: 'Concept',
    subtitle: 'The Code of the Curve',
    content: "The law of inertia: Never a dull moment. The new Cayman follows its own code. It challenges the limits of physics by interpreting the mid-engine concept more purposefully than ever. With a low center of gravity and weight distributed uniformly between axles, the Cayman offers an exhilarating, precise driving experience.",
    imageUrl: conceptImg,
    highlight: 'Mid-engine layout for perfect balance.'
  },
  {
    id: 'design',
    title: 'Design',
    subtitle: 'Forward Thinking',
    content: "Precise lines, sharp edges, and a silhouette that strives forward even when standing still. The GT4 adds aggression with a large vented front bumper, lower ride height, and a fixed rear wing for downforce. Larger side intakes feed the powerful engine behind the driver.",
    imageUrl: designImg,
    highlight: 'Fixed rear wing for maximum downforce.'
  },
  {
    id: 'engineering',
    title: 'Engineering',
    subtitle: 'Six Cylinders, One Heart',
    content: "Powered by up to a 3.8-liter flat-six engine (GT4) with Direct Fuel Injection (DFI). The GT4 features a 6-speed manual gearbox with dynamic mounts. The chassis is lightweight aluminium and steel, offering rigidity and agility, with the GT4 borrowing suspension components from the 911 GT3.",
    imageUrl: engineeringImg,
    highlight: '3.8-liter engine producing 385 hp.'
  },
  {
    id: 'interior',
    title: 'Interior',
    subtitle: 'Focused on the Driver',
    content: "An ascending center console places the gear lever close to the steering wheel for fast, ergonomic shifting. In the GT4, sport seats in leather and Alcantara provide support under hard cornering, while a compact steering wheel enhances feedback and precision.",
    imageUrl: interiorImg,
    highlight: 'Alcantara and leather sport interior.'
  },
  {
    id: 'ride-handling',
    title: 'Ride & Handling',
    subtitle: 'Precision Instruments',
    content: "Unencumbered by a rear-engine layout, the Cayman's mid-engine balance imparts nimble handling. The GT4 utilizes an uprated front axle from the 911 GT3 and an aero package to spread downforce. It strikes an impressive balance: stiff enough for the track, yet compliant enough for the road.",
    imageUrl: suspensionImg,
    highlight: 'GT3-derived front suspension.'
  },
  {
    id: 'safety',
    title: 'Safety',
    subtitle: 'Performance in Protection',
    content: "Outstanding acceleration requires outstanding deceleration. Fitted with 4-piston aluminium monobloc fixed calipers (Black on Cayman, Red on Cayman S). The Porsche Side Impact Protection System (POSIP) and an intelligent mix of aluminium and steel in the body ensure maximum safety.",
    imageUrl: safetyImg,
    highlight: 'Porsche Ceramic Composite Brake (PCCB) option.'
  }
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'history', label: 'History' },
  { id: 'concept', label: 'Concept' },
  { id: 'design', label: 'Design' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'interior', label: 'Interior' },
  { id: 'ride-handling', label: 'Handling' },
  { id: 'safety', label: 'Safety' },
  { id: 'specs', label: 'Specs' },
];

export interface PorscheColor {
  name: string;
  hex: string;
  description: string;
}

export const PORSCHE_COLORS: PorscheColor[] = [
  { name: 'Guards Red', hex: '#E4002B', description: 'Solid' },
  { name: 'Racing Yellow', hex: '#F9E300', description: 'Solid' },
  { name: 'Carrara White', hex: '#FFFFFF', description: 'Metallic' },
  { name: 'Jet Black', hex: '#000000', description: 'Metallic' },
  { name: 'Gentian Blue', hex: '#004C97', description: 'Metallic' },
  { name: 'Miami Blue', hex: '#00ABC1', description: 'Special' },
  { name: 'Lizard Green', hex: '#87B035', description: 'Special' },
];
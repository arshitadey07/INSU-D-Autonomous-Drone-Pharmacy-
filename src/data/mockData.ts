export interface Product {
  id: string;
  name: string;
  generic: string;
  category: string;
  price: number;
  originalPrice: number;
  speedMin: number;
  isRx: boolean;
  isCold: boolean;
  isSOS: boolean;
  rating: number;
  reviewsCount: number;
  manufacturer: string;
  image: string;
  imageAlt: string;
  composition: string;
  dosage: string;
  storage: string;
}

export interface Prescription {
  id: string;
  patientName: string;
  medication: string;
  doctorName: string;
  doctorReg: string;
  clinic: string;
  validThrough: string;
  refillsRemaining: number;
  isSOS: boolean;
  notes: string;
}

export interface OrderItem {
  id: string;
  flightMission: string;
  status: 'In-Flight' | 'Hovering' | 'Delivered';
  orderDate: string;
  items: { name: string; qty: number; price: number }[];
  total: number;
  tempRecord: string;
  flightTimeMin: number;
  landingBeacon: string;
  doctorApproved: string;
}

export const LOGO_URL = "https://lh3.googleusercontent.com/aida/AEtjO1VIdQlMF9WxdcDhLDj3rjnFBvE6hCyUinY5AK2BH7VfeH9vxGLm959Z2uSCq17XCY7nzPbFKhtV0Xj9GZIqPHx6fjjU6C9r3K6dntXLJqQU4m9N8ZUupBhxZiB4CzyOtCCO4LSDgk3As9s-oIkHUoghTd3uf3KEtiRp-I6hhU7XsYOYh5lAeq1o4JvBlDMnE4K1qR3Kp0e9XxGjazDXx46vDVeCJuL4blCTAOBVgRDIopLvZConj5gJe6_i";

export const DOCTOR_AVATAR_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuCqW6ddgRt9hWGVHEc6Xt_tEFkUmECfEGDsIvcVRrTY85WMmZJggKDdTpQleam26K4XYMAT8pwRslwyBZ_UYk4N7j35BiDVbF0Lv88I4aSbIoQeFp_RXoRYPTPMxir22tNFHWIPSKbnJD_IrLmr5ap6-RHdPnDPMnX0RcIUJouh6eo5DDhWQ5GXxzivUEqHXthhhIZ374PZQYCsXH9Q9t24fxNNOWldrbvSOxFwoNCtv3VBMCL0-DpI1w";

export const INSULIN_MODAL_IMAGE = "https://lh3.googleusercontent.com/aida-public/AB6AXuDKwxhSeFrK9sebUUtZoimj5T5nhcSwTgqEwpu3ZOF11rMUMZWoqVETwNQ9qzLDLgT8gXCmdNx77-0Jiw0iqfLIZFCUN7NQF_zPtQSrHeXRkyHJzVM6pgeURfFw2tx1bt7aYYLul8FOSeDLTCEICe_iZ0I3ExU3u2iWztgV42xdXz75_jbTWkUDw-9t8qWiyylzOgCEeqeoqOjSrJCzPF_CHohK4_SQq5uzT137LXgTh0klo5SFXD53qg";

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "med-1",
    name: "Lantus Solostar Insulin 100IU/ml",
    generic: "Insulin Glargine (rDNA origin)",
    category: "Cold-Chain Insulin",
    price: 38.50,
    originalPrice: 48.00,
    speedMin: 52,
    isRx: true,
    isCold: true,
    isSOS: false,
    rating: 4.9,
    reviewsCount: 1480,
    manufacturer: "Sanofi Pharma",
    image: INSULIN_MODAL_IMAGE,
    imageAlt: "Pharmaceutical pack of Lantus Solostar insulin pen cartridge in clean sterile medical cold box with digital temperature indicator glowing blue",
    composition: "Each ml contains Insulin Glargine recombinant DNA origin 100 Units. Subcutaneous injection cartridge.",
    dosage: "Inject subcutaneously once daily at the same time every day as prescribed by endocrinologist.",
    storage: "Active cold-chain required (2°C - 8°C). Do not freeze. Protect from light."
  },
  {
    id: "med-2",
    name: "Dolo-650 Paracetamol IP",
    generic: "Acetaminophen 650mg",
    category: "OTC & Pain Relief",
    price: 4.20,
    originalPrice: 6.00,
    speedMin: 44,
    isRx: false,
    isCold: false,
    isSOS: false,
    rating: 4.8,
    reviewsCount: 3200,
    manufacturer: "Micro Labs Ltd",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDKwxhSeFrK9sebUUtZoimj5T5nhcSwTgqEwpu3ZOF11rMUMZWoqVETwNQ9qzLDLgT8gXCmdNx77-0Jiw0iqfLIZFCUN7NQF_zPtQSrHeXRkyHJzVM6pgeURfFw2tx1bt7aYYLul8FOSeDLTCEICe_iZ0I3ExU3u2iWztgV42xdXz75_jbTWkUDw-9t8qWiyylzOgCEeqeoqOjSrJCzPF_CHohK4_SQq5uzT137LXgTh0klo5SFXD53qg",
    imageAlt: "Strip of Dolo 650 analgesic tablets displayed against a clean modern pharmacy counter with soft ambient light",
    composition: "Paracetamol 650mg indicated for rapid antipyretic fever relief and moderate pain management.",
    dosage: "One tablet every 4 to 6 hours as needed. Do not exceed 4 tablets in 24 hours.",
    storage: "Store in cool dry place below 30°C."
  },
  {
    id: "med-3",
    name: "Epinephrine Auto-Injector 0.3mg",
    generic: "Epinephrine USP (1:1000)",
    category: "Emergency & Trauma",
    price: 65.00,
    originalPrice: 85.00,
    speedMin: 35,
    isRx: true,
    isCold: true,
    isSOS: true,
    rating: 5.0,
    reviewsCount: 890,
    manufacturer: "Viatris Critical Care",
    image: INSULIN_MODAL_IMAGE,
    imageAlt: "Emergency auto-injector pen for anaphylactic shock in rugged bright yellow emergency casing on aerospace carbon fiber drone pod",
    composition: "0.3mg automated intra-muscular epinephrine delivery for acute severe allergic reactions.",
    dosage: "Emergency single use intramuscular injection into anterolateral aspect of thigh upon onset of anaphylaxis.",
    storage: "Store at 20°C to 25°C with excursions allowed between 15°C and 30°C. Do not freeze."
  },
  {
    id: "med-4",
    name: "Accu-Chek Instant Glucose Meter Kit",
    generic: "Blood Glucose Monitoring System",
    category: "Diagnostic Devices",
    price: 24.99,
    originalPrice: 32.00,
    speedMin: 55,
    isRx: false,
    isCold: false,
    isSOS: false,
    rating: 4.7,
    reviewsCount: 1120,
    manufacturer: "Roche Diagnostics",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDKwxhSeFrK9sebUUtZoimj5T5nhcSwTgqEwpu3ZOF11rMUMZWoqVETwNQ9qzLDLgT8gXCmdNx77-0Jiw0iqfLIZFCUN7NQF_zPtQSrHeXRkyHJzVM6pgeURfFw2tx1bt7aYYLul8FOSeDLTCEICe_iZ0I3ExU3u2iWztgV42xdXz75_jbTWkUDw-9t8qWiyylzOgCEeqeoqOjSrJCzPF_CHohK4_SQq5uzT137LXgTh0klo5SFXD53qg",
    imageAlt: "Handheld digital blood glucose monitor with test strips and lancing device on clean medical white surface",
    composition: "Includes Accu-Chek wireless Bluetooth glucose meter, 25 test strips, and Softclix lancing pen.",
    dosage: "Apply 0.6 µl capillary blood sample to test strip for 4-second instant reading.",
    storage: "Operating temp 4°C - 45°C. Keep test strips dry in original vial."
  },
  {
    id: "med-5",
    name: "Calci-Quick Vitamin D3 60,000 IU",
    generic: "Cholecalciferol Softgels",
    category: "Prescription Rx",
    price: 8.50,
    originalPrice: 12.00,
    speedMin: 58,
    isRx: true,
    isCold: false,
    isSOS: false,
    rating: 4.8,
    reviewsCount: 650,
    manufacturer: "Torrent Pharma",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDKwxhSeFrK9sebUUtZoimj5T5nhcSwTgqEwpu3ZOF11rMUMZWoqVETwNQ9qzLDLgT8gXCmdNx77-0Jiw0iqfLIZFCUN7NQF_zPtQSrHeXRkyHJzVM6pgeURfFw2tx1bt7aYYLul8FOSeDLTCEICe_iZ0I3ExU3u2iWztgV42xdXz75_jbTWkUDw-9t8qWiyylzOgCEeqeoqOjSrJCzPF_CHohK4_SQq5uzT137LXgTh0klo5SFXD53qg",
    imageAlt: "Clinical blister pack of golden translucent cholecalciferol Vitamin D3 soft gelatin capsules in clinical studio setting",
    composition: "Cholecalciferol 60,000 IU high potency weekly therapy for clinical bone density support.",
    dosage: "One capsule orally once weekly with main meal or as advised by physician.",
    storage: "Store protected from moisture at temperature not exceeding 25°C."
  },
  {
    id: "med-6",
    name: "Emergency Trauma & Hemostatic Gauze Kit",
    generic: "QuikClot Advanced Hemostatic Sponge",
    category: "Emergency & Trauma",
    price: 34.00,
    originalPrice: 42.00,
    speedMin: 38,
    isRx: false,
    isCold: false,
    isSOS: true,
    rating: 4.9,
    reviewsCount: 420,
    manufacturer: "Z-Medica Surgical",
    image: INSULIN_MODAL_IMAGE,
    imageAlt: "Sterile trauma first aid kit containing hemostatic gauze pressure tourniquet in high visibility tactical medical pouch",
    composition: "Kaolin-activated mineral dressing for ultra-rapid coagulant arrest during severe arterial bleeding.",
    dosage: "Pack directly into wound and apply firm continuous manual pressure for minimum 3 minutes.",
    storage: "Keep sterile packaging sealed until emergency use."
  }
];

export const INITIAL_PRESCRIPTIONS: Prescription[] = [
  {
    id: "RX-992140",
    patientName: "Alex Turner",
    medication: "Insulin Glargine 100IU/ml (Lantus)",
    doctorName: "Dr. Sarah Jenkins, MD",
    doctorReg: "GMC #7284910",
    clinic: "Metro Central Endocrinology Clinic",
    validThrough: "Dec 31, 2026",
    refillsRemaining: 5,
    isSOS: false,
    notes: "Continuous basal insulin therapy. 22 units daily subcutaneously."
  },
  {
    id: "RX-409182",
    patientName: "Alex Turner",
    medication: "EpiPen 0.3mg Auto-Injector",
    doctorName: "Dr. Marcus Vance, MD",
    doctorReg: "GMC #8491023",
    clinic: "Metro Allergy & Emergency Trauma Institute",
    validThrough: "Aug 14, 2026",
    refillsRemaining: 2,
    isSOS: true,
    notes: "Pre-authorized emergency bypass protocol for rapid anaphylactic dispatch."
  }
];

export const INITIAL_ORDERS: OrderItem[] = [
  {
    id: "ORD-8812",
    flightMission: "SOL-8812-DK",
    status: "Delivered",
    orderDate: "Today, 10:18 AM",
    items: [
      { name: "Lantus Solostar Insulin 100IU/ml", qty: 1, price: 38.50 }
    ],
    total: 38.50,
    tempRecord: "4.1°C Mean",
    flightTimeMin: 48,
    landingBeacon: "SkyPad Balcony #402",
    doctorApproved: "Dr. Sarah Jenkins, MD"
  }
];

export const NOTIFICATIONS_FEED = [
  {
    id: "notif-1",
    title: "SOLARIS-07 Dispatched",
    detail: "Hexacopter cleared Corridor 04 airspace at 85m AGL with cryo container active. ETA under 1 hour.",
    time: "Just now",
    type: "flight"
  },
  {
    id: "notif-2",
    title: "Cold-Chain Sealed",
    detail: "Payload vacuum sealed at 4.2°C. RFID thermal sensor initiated.",
    time: "2 min ago",
    type: "cryo"
  },
  {
    id: "notif-3",
    title: "Rx Validated",
    detail: "Dr. Sarah Jenkins digital signature validated by CDSCO server node.",
    time: "5 min ago",
    type: "rx"
  }
];

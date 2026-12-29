// Project snapshot published on kdsure.com (checked 29 Dec 2026).
// Prices, areas, possession and descriptions are reproduced from KD Sure's public listings.
// They are indicative, project-level figures; they are not unit availability or a quotation.
// Map pins are approximate sector positions; use mapUrl for the exact location.

export type KdProject = {
  id: number;
  slug: string;
  name: string;
  developer: string | null;
  sector: string;
  sectorSlug: string;
  location: string;
  fullLocation: string;
  publishedPrice: string;
  publishedArea: string;
  publishedConfig: string;
  publishedPossession: string;
  ratePerSqftMin: number | null;
  ratePerSqftMax: number | null;
  areaSqftMin: number | null;
  areaSqftMax: number | null;
  configs: string[];
  isReadyListed: boolean;
  images: string[];
  details: string[];
  brochureUrl: string | null;
  mapUrl: string;
  whatsappUrl: string;
  lat: number;
  lng: number;
  isApproximatePin: boolean;
  featuredOrder: number;
};

export const projects: KdProject[] = [
  {
    "id": 1,
    "slug": "ace-hanei",
    "name": "ACE HANEI",
    "developer": null,
    "sector": "Sector 12",
    "sectorSlug": "sector-12",
    "location": "Sector 12, Greater Noida West",
    "fullLocation": "Sector 12, Noida-Greater Noida Expressway, Noida to Sector -12, Greater Noida",
    "publishedPrice": "₹ 11k/sq.ft",
    "publishedArea": "2290-4190 sq.ft",
    "publishedConfig": "3/4 BHK",
    "publishedPossession": "Oct, 2028",
    "ratePerSqftMin": 11000,
    "ratePerSqftMax": 11000,
    "areaSqftMin": 2290,
    "areaSqftMax": 4190,
    "configs": [
      "3 BHK",
      "4 BHK"
    ],
    "isReadyListed": false,
    "images": [
      "/projects/1/cover.jpg",
      "/projects/1/g1.jpg",
      "/projects/1/g2.jpg",
      "/projects/1/g3.jpg",
      "/projects/1/g4.jpg"
    ],
    "details": [
      "ULTRA LUXURY LIVING : Massive decks & Wrap around balconies",
      "HIGH END SPECIFICATIONS : Italian marble, Modular kitchen, Wardrobe, ACu2019s",
      "TRIPLE HEIGHT LOBBIES : With Multiple high speed elevators & low waiting times",
      "SPRAWLING CLUB HOUSE : With State of the art amenities",
      "HEALTHY LIVING : Gym, Yoga, Pilates & an exclusive cycling track",
      "CURATED EXPERIENCES : Large banquets, Private dining rooms, Bar & Cafe"
    ],
    "brochureUrl": "https://kdsure.com/assets/AceHaneiBrochure-DQix_r-S.pdf",
    "mapUrl": "https://maps.app.goo.gl/iU9goQmoN7y1mtpv7",
    "whatsappUrl": "https://wa.link/z5k6pq",
    "lat": 28.6275,
    "lng": 77.45275,
    "isApproximatePin": true,
    "featuredOrder": 1
  },
  {
    "id": 2,
    "slug": "mahagun-20",
    "name": "MAHAGUN 2.0",
    "developer": null,
    "sector": "Sector 12",
    "sectorSlug": "sector-12",
    "location": "Sector 12, Greater Noida West",
    "fullLocation": "Near SKS World School, Sector 16B Noida Extension, Greater Noida",
    "publishedPrice": "₹ 7.64k/sq.ft",
    "publishedArea": "935-2190 sq.ft",
    "publishedConfig": "2/3/4 BHK",
    "publishedPossession": "N/A",
    "ratePerSqftMin": 7640,
    "ratePerSqftMax": 7640,
    "areaSqftMin": 935,
    "areaSqftMax": 2190,
    "configs": [
      "2 BHK",
      "3 BHK",
      "4 BHK"
    ],
    "isReadyListed": false,
    "images": [
      "/projects/2/cover.jpg",
      "/projects/2/g1.jpg",
      "/projects/2/g2.jpg",
      "/projects/2/g3.jpg",
      "/projects/2/g4.jpg"
    ],
    "details": [
      "Project designed by renowned architect Hafeez Contractor",
      "Conforms to pre-certified GOLD standards of IGBC",
      "Unique woodland plantation here offers adventure parks in the woods, an orchard, natural track, meditation areas, and adventure trails/parks",
      "Boasts of reflexology paths, Jacuzzi, tennis court, basketball court, skating rink, box cricket",
      "ABES Engineering College at a distance of 4 km",
      "Project is located at 2.3 km from Supertech Medicare, a multispecialty medical facility"
    ],
    "brochureUrl": "https://kdsure.com/assets/MahagunMywoodsPhaseBrochure-DN2SbplZ.pdf",
    "mapUrl": "https://maps.app.goo.gl/gL5CEj3zMMK24sj2A",
    "whatsappUrl": "https://wa.link/poia08",
    "lat": 28.626,
    "lng": 77.45575,
    "isApproximatePin": true,
    "featuredOrder": 99
  },
  {
    "id": 3,
    "slug": "eldeco-la-vida-bela",
    "name": "ELDECO LA VIDA BELA",
    "developer": null,
    "sector": "Sector 12",
    "sectorSlug": "sector-12",
    "location": "Sector 12, Greater Noida West",
    "fullLocation": "Near Rajesh Pilot Chowk, Sector 12 Noida Extension, Greater Noida",
    "publishedPrice": "₹ 11.46k/sq.ft",
    "publishedArea": "1905-3330 sq.ft",
    "publishedConfig": "3/4 BHK",
    "publishedPossession": "Jan, 2029",
    "ratePerSqftMin": 11460,
    "ratePerSqftMax": 11460,
    "areaSqftMin": 1905,
    "areaSqftMax": 3330,
    "configs": [
      "3 BHK",
      "4 BHK"
    ],
    "isReadyListed": false,
    "images": [
      "/projects/3/cover.jpg",
      "/projects/3/g1.jpg",
      "/projects/3/g2.jpg",
      "/projects/3/g3.jpg",
      "/projects/3/g4.jpg"
    ],
    "details": [
      "Project designed by renowned architect Hafeez Contractor",
      "Conforms to pre-certified GOLD standards of IGBC",
      "Unique woodland plantation here offers adventure parks in the woods, an orchard, natural track, meditation areas, and adventure trails/parks",
      "Boasts of reflexology paths, Jacuzzi, tennis court, basketball court, skating rink, box cricket",
      "ABES Engineering College at a distance of 4 km",
      "Project is located at 2.3 km from Supertech Medicare, a multispecialty medical facility"
    ],
    "brochureUrl": "https://kdsure.com/assets/EldecoLaVidaBellaBrochure-h9XiSQWp.pdf",
    "mapUrl": "https://maps.app.goo.gl/psCZ5uR4jfo9s2NaA",
    "whatsappUrl": "https://wa.link/2yeip0",
    "lat": 28.6245,
    "lng": 77.4505,
    "isApproximatePin": true,
    "featuredOrder": 4
  },
  {
    "id": 4,
    "slug": "brook-and-rivulet",
    "name": "BROOK & RIVULET",
    "developer": null,
    "sector": "Sector 12",
    "sectorSlug": "sector-12",
    "location": "Sector 12, Greater Noida West",
    "fullLocation": "Greater Noida West, Greater Noida",
    "publishedPrice": "₹ 12.1k/sq.ft",
    "publishedArea": "645-1075 sq.ft",
    "publishedConfig": "3/4 BHK",
    "publishedPossession": "June, 2029",
    "ratePerSqftMin": 12100,
    "ratePerSqftMax": 12100,
    "areaSqftMin": 645,
    "areaSqftMax": 1075,
    "configs": [
      "3 BHK",
      "4 BHK"
    ],
    "isReadyListed": false,
    "images": [
      "/projects/4/cover.jpg",
      "/projects/4/g1.jpg",
      "/projects/4/g2.jpg",
      "/projects/4/g3.jpg",
      "/projects/4/g4.jpg"
    ],
    "details": [
      "Three-side open plot having a combined face of 350 meters",
      "Triple height lobby at the entrance of the tower",
      "Mivan Shuttering(Aluminum Formwork) technology",
      "Design by Architect Hafeez Contractor",
      "Properties with 100% power backup available"
    ],
    "brochureUrl": "https://kdsure.com/assets/brook-DKLvBxo2.pdf",
    "mapUrl": "https://maps.app.goo.gl/KBhRAuvUgLRR7VnN6",
    "whatsappUrl": "https://wa.link/ciodxs",
    "lat": 28.623,
    "lng": 77.4535,
    "isApproximatePin": true,
    "featuredOrder": 99
  },
  {
    "id": 5,
    "slug": "spring-elmas",
    "name": "SPRING ELMAS",
    "developer": null,
    "sector": "Sector 12",
    "sectorSlug": "sector-12",
    "location": "Sector 12, Greater Noida West",
    "fullLocation": "Phase 2 Noida Extension, Greater Noida",
    "publishedPrice": "₹ 11k/sq.ft",
    "publishedArea": "1355-2450 sq.ft",
    "publishedConfig": "3/3.5/4 BHK",
    "publishedPossession": "Feb, 2029",
    "ratePerSqftMin": 11000,
    "ratePerSqftMax": 11000,
    "areaSqftMin": 1355,
    "areaSqftMax": 2450,
    "configs": [
      "3 BHK",
      "3.5 BHK",
      "4 BHK"
    ],
    "isReadyListed": false,
    "images": [
      "/projects/5/cover.jpg",
      "/projects/5/g1.jpg",
      "/projects/5/g2.jpg",
      "/projects/5/g3.jpg",
      "/projects/5/g4.jpg"
    ],
    "details": [
      "Convenient 10-minute drive to the FNG Expressway",
      "A 5 minute drive from the Yatharth Hospital",
      "Access to basic needs, such as 24-hour power backup and also continuous water supply",
      "Clubhouse, sports area with swimming pool, jogging track and basketball court within the gated community",
      "Round the clock 2 tier security systems."
    ],
    "brochureUrl": "https://kdsure.com/assets/SublimeSpringElmasBrochure-CKunly_R.pdf",
    "mapUrl": "https://maps.app.goo.gl/w3ctDuHs1jJwJzq29",
    "whatsappUrl": "https://wa.link/ksx60s",
    "lat": 28.6215,
    "lng": 77.4565,
    "isApproximatePin": true,
    "featuredOrder": 99
  },
  {
    "id": 6,
    "slug": "vvip",
    "name": "VVIP",
    "developer": null,
    "sector": "Sector 12",
    "sectorSlug": "sector-12",
    "location": "Sector 12, Greater Noida West",
    "fullLocation": "GH 3, Sector 16C, Noida Extension, Greater Noida",
    "publishedPrice": "₹ 6.97k/sq.ft",
    "publishedArea": "1060-2630 sq.ft",
    "publishedConfig": "2/2.5/3 BHK",
    "publishedPossession": "Ready to Move",
    "ratePerSqftMin": 6970,
    "ratePerSqftMax": 6970,
    "areaSqftMin": 1060,
    "areaSqftMax": 2630,
    "configs": [
      "2 BHK",
      "2.5 BHK",
      "3 BHK"
    ],
    "isReadyListed": true,
    "images": [
      "/projects/6/cover.jpg",
      "/projects/6/g1.jpg",
      "/projects/6/g2.jpg",
      "/projects/6/g3.jpg",
      "/projects/6/g4.jpg"
    ],
    "details": [
      "Pollution free enviornment for healthy life style",
      "3 open side properties, pollution free",
      "Pollution free enviornment for healthy living",
      "Club house, podium are some of the prominent amenities",
      "Commerical spaces."
    ],
    "brochureUrl": "https://kdsure.com/assets/VVIPHomesBrochure-B6bwryMi.pdf",
    "mapUrl": "https://maps.app.goo.gl/JziHjfAFyZHL8BWs6",
    "whatsappUrl": "https://wa.link/7ml3ww",
    "lat": 28.62825,
    "lng": 77.45125,
    "isApproximatePin": true,
    "featuredOrder": 5
  },
  {
    "id": 7,
    "slug": "civitech-strings",
    "name": "CIVITECH STRINGS",
    "developer": null,
    "sector": "Sector 12",
    "sectorSlug": "sector-12",
    "location": "Sector 12, Greater Noida West",
    "fullLocation": "Plot No. GH 02B, Sector 12 Noida Extension, Greater Noida",
    "publishedPrice": "₹ 10.5k/sq.ft",
    "publishedArea": "1090-1275 sq.ft",
    "publishedConfig": "2/3 BHK",
    "publishedPossession": "Sep, 2027",
    "ratePerSqftMin": 10500,
    "ratePerSqftMax": 10500,
    "areaSqftMin": 1090,
    "areaSqftMax": 1275,
    "configs": [
      "2 BHK",
      "3 BHK"
    ],
    "isReadyListed": false,
    "images": [
      "/projects/7/cover.jpg",
      "/projects/7/g1.jpg",
      "/projects/7/g2.jpg",
      "/projects/7/g3.jpg",
      "/projects/7/g4.jpg"
    ],
    "details": [
      "Earthquake Resistant Structure",
      "Amenities include library, cricket pitch, skating rink, basketball court, badminton court, cycling & jogging track.",
      "70% open green and creative spaces.",
      "Lakshmi Hospital and Trauma Centre, Dayawati Hospital within a 3.5 km radius.",
      "Podium-based structure for noise-free environment."
    ],
    "brochureUrl": "https://kdsure.com/assets/CivitechStringsBrochure-Bn9SRlvW.pdf",
    "mapUrl": "https://maps.app.goo.gl/N5umMuP9AnfSixKe7",
    "whatsappUrl": "https://wa.link/ebk54b",
    "lat": 28.62675,
    "lng": 77.45425,
    "isApproximatePin": true,
    "featuredOrder": 99
  },
  {
    "id": 8,
    "slug": "irish-platinum",
    "name": "IRISH PLATINUM",
    "developer": null,
    "sector": "Sector 10",
    "sectorSlug": "sector-10",
    "location": "Sector 10",
    "fullLocation": "C Block, Sector 10, Noida Extension, Noida",
    "publishedPrice": "₹ 9.52k/sq.ft",
    "publishedArea": "1925-2550 sq.ft",
    "publishedConfig": "3/4 BHK",
    "publishedPossession": "Jan, 2029",
    "ratePerSqftMin": 9520,
    "ratePerSqftMax": 9520,
    "areaSqftMin": 1925,
    "areaSqftMax": 2550,
    "configs": [
      "3 BHK",
      "4 BHK"
    ],
    "isReadyListed": false,
    "images": [
      "/projects/8/cover.jpg",
      "/projects/8/g1.jpg",
      "/projects/8/g2.jpg",
      "/projects/8/g3.jpg",
      "/projects/8/g4.jpg"
    ],
    "details": [
      "Irish Platinum is the legacy project of Irish Group, after the land mark delivery of Irish Pearls, which is a state of the art project, which has redefined the standard of luxury living with twin skyscrapers , shining bright in Noida Extension's sky line.",
      "Now Introducing 'Irish Platinum' , which is a step ahead of already defined luxury living.",
      "It's a project having a home which is like 'THE TREASURE CHEST OF LIVING'.",
      "So as this treasure chest opens it unveil an altogethers different level of living, which comprises of state of the art amenities, to mesmerise all of your senses, with a feeling of contentment, as one has really found a treasure."
    ],
    "brochureUrl": "https://kdsure.com/assets/IrishPlatinumBrochure-DVayPDKE.pdf",
    "mapUrl": "https://maps.app.goo.gl/cZkgiSR3Zviqd3q98",
    "whatsappUrl": "https://wa.link/sqa2kh",
    "lat": 28.61875,
    "lng": 77.44675,
    "isApproximatePin": true,
    "featuredOrder": 0
  },
  {
    "id": 9,
    "slug": "arihant-adobe",
    "name": "ARIHANT ADOBE",
    "developer": null,
    "sector": "Sector 10",
    "sectorSlug": "sector-10",
    "location": "Sector 10",
    "fullLocation": "Sector 10 Greater Noida West, Greater Noida",
    "publishedPrice": "₹ 11.11k/sq.ft",
    "publishedArea": "920-1270 sq.ft",
    "publishedConfig": "2/3/ BHK",
    "publishedPossession": "May, 2025",
    "ratePerSqftMin": 11110,
    "ratePerSqftMax": 11110,
    "areaSqftMin": 920,
    "areaSqftMax": 1270,
    "configs": [
      "2 BHK",
      "3 BHK"
    ],
    "isReadyListed": false,
    "images": [
      "/projects/9/cover.jpg",
      "/projects/9/g1.jpg",
      "/projects/9/g2.jpg",
      "/projects/9/g3.jpg",
      "/projects/9/g4.jpg"
    ],
    "details": [
      "Design for ample sunlight within the complex and in most of the units",
      "Each tower has four units per floor mostly with corner units",
      "Use of excel OWC composting machine to create a zero garbage society",
      "In close proximity to proposed metro station via 130 mtr. main road",
      "Double height entrance lobby for each tower",
      "Elevated club house spanning 3rd and 4th floor",
      "Elevated swimming pool and garden on 5th floor"
    ],
    "brochureUrl": "https://kdsure.com/assets/ArihantAbode-DHRKjm3Y.pdf",
    "mapUrl": "https://maps.app.goo.gl/zgEu3ywPJuhDbBzb6",
    "whatsappUrl": "https://wa.link/i464qb",
    "lat": 28.61725,
    "lng": 77.4415,
    "isApproximatePin": true,
    "featuredOrder": 99
  },
  {
    "id": 10,
    "slug": "crc-joyous",
    "name": "CRC JOYOUS",
    "developer": null,
    "sector": "Techzone 4",
    "sectorSlug": "techzone-4",
    "location": "Sector Techzone 4",
    "fullLocation": "Techzone 4, Greater Noida",
    "publishedPrice": "₹ 16.35k/sq.ft",
    "publishedArea": "637-1121 sq.ft",
    "publishedConfig": "2/3/4 BHK",
    "publishedPossession": "June, 2027",
    "ratePerSqftMin": 16350,
    "ratePerSqftMax": 16350,
    "areaSqftMin": 637,
    "areaSqftMax": 1121,
    "configs": [
      "2 BHK",
      "3 BHK",
      "4 BHK"
    ],
    "isReadyListed": false,
    "images": [
      "/projects/10/cover.jpg",
      "/projects/10/g1.jpg",
      "/projects/10/g2.jpg",
      "/projects/10/g3.jpg",
      "/projects/10/g4.jpg"
    ],
    "details": [
      "Architect Hafeez Contractor has designed the project.",
      "The project is constructed using MIVAN technology.",
      "Amenities include an amphitheater, salon, banquet hall, party hall, and indoor games.",
      "On-site offerings feature a tennis court, swimming pool, golf course, gymnasium, and basketball court.",
      "Ryan International School, Noida Extension is situated 2.8 km away",
      "Yatharth Super Speciality Hospital is located 3.4 km away."
    ],
    "brochureUrl": "https://kdsure.com/assets/CRCJoyousBrochure-BYvepUdu.pdf",
    "mapUrl": "https://maps.app.goo.gl/4BT8az3emrLdPAcx8",
    "whatsappUrl": "https://wa.link/wo7ijg",
    "lat": 28.58475,
    "lng": 77.4615,
    "isApproximatePin": true,
    "featuredOrder": 2
  },
  {
    "id": 11,
    "slug": "panchsheel-greens-2",
    "name": "PANCHSHEEL GREENS 2",
    "developer": null,
    "sector": "Sector 16B",
    "sectorSlug": "sector-16b",
    "location": "Sector 16B",
    "fullLocation": "Sector 16B, Noida Extension, Greater Noida",
    "publishedPrice": "₹ 16.35k/sq.ft",
    "publishedArea": "915-1105 sq.ft",
    "publishedConfig": "2 BHK",
    "publishedPossession": "Mar, 2022",
    "ratePerSqftMin": 16350,
    "ratePerSqftMax": 16350,
    "areaSqftMin": 915,
    "areaSqftMax": 1105,
    "configs": [
      "2 BHK"
    ],
    "isReadyListed": false,
    "images": [
      "/projects/11/cover.jpg",
      "/projects/11/g1.jpg",
      "/projects/11/g2.jpg",
      "/projects/11/g3.jpg",
      "/projects/11/g4.jpg"
    ],
    "details": [
      "2 state-of-the art 3 storied magnificent ac club of approx.23000sq.ft.(2136.77sq.mtr.) each",
      "BLS World School is 1.7 KM away",
      "Crossings Republik, NH is 24 2 KM away",
      "Gaur City Mall is 5 KM away",
      "4 Levels of Shopping Centre-Panchsheel Green Mart",
      "6 Banquet Halls for facilitating celebrations",
      "2 state-of-the-art Club Houses of 2.13K sq.m each"
    ],
    "brochureUrl": "https://kdsure.com/assets/PanchsheelGreens2Brochure-BPJhqVXq.pdf",
    "mapUrl": "https://maps.app.goo.gl/sxtnEXYViS255vbo6",
    "whatsappUrl": "https://wa.link/5rd0jv",
    "lat": 28.59625,
    "lng": 77.44825,
    "isApproximatePin": true,
    "featuredOrder": 99
  },
  {
    "id": 12,
    "slug": "rg-luxury",
    "name": "R.G. LUXURY",
    "developer": null,
    "sector": "Sector 16B",
    "sectorSlug": "sector-16b",
    "location": "Sector 16B",
    "fullLocation": "Sector 16B Noida Extension, Greater Noida",
    "publishedPrice": "₹ 10.5k/sq.ft",
    "publishedArea": "579-645 sq.ft",
    "publishedConfig": "2/3 BHK",
    "publishedPossession": "Mar, 2026",
    "ratePerSqftMin": 10500,
    "ratePerSqftMax": 10500,
    "areaSqftMin": 579,
    "areaSqftMax": 645,
    "configs": [
      "2 BHK",
      "3 BHK"
    ],
    "isReadyListed": false,
    "images": [
      "/projects/12/cover.jpg",
      "/projects/12/g1.jpg",
      "/projects/12/g2.jpg",
      "/projects/12/g3.jpg",
      "/projects/12/g4.jpg"
    ],
    "details": [
      "2 state-of-the art 3 storied magnificent ac club of approx.23000sq.ft.(2136.77sq.mtr.) each",
      "BLS World School is 1.7 KM away",
      "Crossings Republik, NH is 24 2 KM away",
      "Gaur City Mall is 5 KM away",
      "4 Levels of Shopping Centre-Panchsheel Green Mart",
      "6 Banquet Halls for facilitating celebrations",
      "2 state-of-the-art Club Houses of 2.13K sq.m each"
    ],
    "brochureUrl": "https://kdsure.com/assets/RGLuxuryBrochure-C95b_CwN.pdf",
    "mapUrl": "https://maps.app.goo.gl/mriXeUrKisCCBVte7",
    "whatsappUrl": "https://wa.link/6owcfd",
    "lat": 28.603,
    "lng": 77.45125,
    "isApproximatePin": true,
    "featuredOrder": 99
  },
  {
    "id": 13,
    "slug": "elite-x",
    "name": "ELITE X",
    "developer": null,
    "sector": "Sector 10",
    "sectorSlug": "sector-10",
    "location": "Sector 10",
    "fullLocation": "Sector 10 Noida Extension, Greater Noida",
    "publishedPrice": "₹10.65 K - 11.65 K/sq.ft",
    "publishedArea": "1800-2638 sq.ft",
    "publishedConfig": "3/4 BHK",
    "publishedPossession": "Dec, 2028",
    "ratePerSqftMin": 10650,
    "ratePerSqftMax": 11650,
    "areaSqftMin": 1800,
    "areaSqftMax": 2638,
    "configs": [
      "3 BHK",
      "4 BHK"
    ],
    "isReadyListed": false,
    "images": [
      "/projects/13/cover.jpg",
      "/projects/13/g1.jpg",
      "/projects/13/g2.jpg",
      "/projects/13/g3.jpg",
      "/projects/13/g4.jpg"
    ],
    "details": [
      "3/4 BHK Ultra Luxury Project",
      "RERA: UPRERAPRJ916631/02/2024",
      "Sector 10 Greater Noida West",
      "Full disclosure of built-up area.",
      "Approx 70% open area.",
      "Fully Paid-Up Land"
    ],
    "brochureUrl": "https://kdsure.com/assets/EliteXBrochure-B5GazVYK.pdf",
    "mapUrl": "https://maps.app.goo.gl/gjjbCfmVpMc2Wnmn8",
    "whatsappUrl": "https://wa.link/vhsenb",
    "lat": 28.6195,
    "lng": 77.44525,
    "isApproximatePin": true,
    "featuredOrder": 99
  },
  {
    "id": 14,
    "slug": "french-apartment",
    "name": "FRENCH APARTMENT",
    "developer": null,
    "sector": "Sector 16B",
    "sectorSlug": "sector-16b",
    "location": "Sector 16B",
    "fullLocation": "GH-07B, Sector 16B Noida Extension, Greater Noida",
    "publishedPrice": "7.92 K - ₹9.03 K/sq.ft",
    "publishedArea": "1100-1300 sq.ft",
    "publishedConfig": "2/2.5/3/4 BHK",
    "publishedPossession": "Ready to Move",
    "ratePerSqftMin": 7920,
    "ratePerSqftMax": 9030,
    "areaSqftMin": 1100,
    "areaSqftMax": 1300,
    "configs": [
      "2 BHK",
      "2.5 BHK",
      "3 BHK",
      "4 BHK"
    ],
    "isReadyListed": true,
    "images": [
      "/projects/14/cover.jpg",
      "/projects/14/g1.jpg",
      "/projects/14/g2.jpg",
      "/projects/14/g3.jpg",
      "/projects/14/g4.jpg"
    ],
    "details": [
      "Availability of 80% open space.",
      "Located 5 km from Samudaya Bhavan and Govt. primary school.",
      "Just a 10-minute drive from NH24.",
      "St Teresa School is just 4 km away.",
      "Amenities include a swimming pool, jogging track, skating rink."
    ],
    "brochureUrl": "https://kdsure.com/assets/AnthemFrenchApartmentsBrochure-CweCyhCP.pdf",
    "mapUrl": "https://maps.app.goo.gl/k2e8jKu73YfvoXrw9",
    "whatsappUrl": "https://wa.link/8ug2wu",
    "lat": 28.6,
    "lng": 77.449,
    "isApproximatePin": true,
    "featuredOrder": 99
  },
  {
    "id": 15,
    "slug": "fusion-homes",
    "name": "FUSION HOMES",
    "developer": null,
    "sector": "Techzone 4",
    "sectorSlug": "techzone-4",
    "location": "Sector Techzone 4",
    "fullLocation": "GH 05A, Tech Zone 4, Greater Noida",
    "publishedPrice": "₹ 7.42k/sq.ft",
    "publishedArea": "888-2175 sq.ft",
    "publishedConfig": "2/2.5/3/4/4.5 BHK",
    "publishedPossession": "Ready to Move",
    "ratePerSqftMin": 7420,
    "ratePerSqftMax": 7420,
    "areaSqftMin": 888,
    "areaSqftMax": 2175,
    "configs": [
      "2 BHK",
      "2.5 BHK",
      "3 BHK",
      "4 BHK",
      "4.5 BHK"
    ],
    "isReadyListed": true,
    "images": [
      "/projects/15/cover.jpg",
      "/projects/15/g1.jpg",
      "/projects/15/g2.jpg",
      "/projects/15/g3.jpg",
      "/projects/15/g4.jpg"
    ],
    "details": [
      "Anand Hospital is just 4.3 kms away.",
      "Mount Shivalik Public School is only 2.46 kms away",
      "Eco-friendly surroundings, luxurious properties",
      "Vastu compliant and eco-friendly with solar energy utilization",
      "Green home design and construction with platinum rating target",
      "High street shopping arcade within the complex",
      "Three sides open with a green view in most units",
      "Five-star hotels and sports stadium in the vicinity"
    ],
    "brochureUrl": "https://kdsure.com/assets/FusionHomesBrochure-DLNdbiA8.pdf",
    "mapUrl": "https://maps.app.goo.gl/T84kL77LUicpL72X9",
    "whatsappUrl": "https://wa.link/bv6pm0",
    "lat": 28.5855,
    "lng": 77.46,
    "isApproximatePin": true,
    "featuredOrder": 99
  },
  {
    "id": 16,
    "slug": "panchsheel-greens",
    "name": "PANCHSHEEL GREENS",
    "developer": null,
    "sector": "Sector 16B",
    "sectorSlug": "sector-16b",
    "location": "Sector 16B",
    "fullLocation": "Plot No. GH-01, Sector 16B, Noida Extension, Greater Noida, Uttar Pradesh 201301",
    "publishedPrice": "10.23 K - ₹19.95 K/sq.ft",
    "publishedArea": "775-2350 sq.ft",
    "publishedConfig": "3/4/5 BHK",
    "publishedPossession": "May, 2018",
    "ratePerSqftMin": 10230,
    "ratePerSqftMax": 19950,
    "areaSqftMin": 775,
    "areaSqftMax": 2350,
    "configs": [
      "3 BHK",
      "4 BHK",
      "5 BHK"
    ],
    "isReadyListed": false,
    "images": [
      "/projects/16/cover.jpg",
      "/projects/16/g1.jpg",
      "/projects/16/g2.jpg",
      "/projects/16/g3.jpg",
      "/projects/16/g4.jpg"
    ],
    "details": [
      "2 KM from Crossings Republik, NH-24.",
      "4 KM from Noida, Sec-121",
      "80% Green Area with Beautiful Landscaped Garden",
      "24 Hours Water Supply in bathroom and Kitchen",
      "It also Provide Jogging Track and Badminton Court like Amenities",
      "Home Loan Available From Leading Banks",
      "Foyer Place at the Entry of the Apartment"
    ],
    "brochureUrl": "https://kdsure.com/assets/PanchsheelGreensBrochure-MVALHWzM.pdf",
    "mapUrl": "https://maps.app.goo.gl/dSV2rKXbnaMdkspY8",
    "whatsappUrl": "https://wa.link/set9wv",
    "lat": 28.597,
    "lng": 77.455,
    "isApproximatePin": true,
    "featuredOrder": 99
  },
  {
    "id": 17,
    "slug": "nirala-aspire",
    "name": "NIRALA ASPIRE",
    "developer": null,
    "sector": "Sector 16B",
    "sectorSlug": "sector-16b",
    "location": "Sector 16B",
    "fullLocation": "GH-03, Sector 16 Noida Extension, Greater Noida",
    "publishedPrice": "6.81 K - ₹9.15 K/sq.ft",
    "publishedArea": "890-2480 sq.ft",
    "publishedConfig": "2/3 BHK",
    "publishedPossession": "Ready to Move",
    "ratePerSqftMin": 6810,
    "ratePerSqftMax": 9150,
    "areaSqftMin": 890,
    "areaSqftMax": 2480,
    "configs": [
      "2 BHK",
      "3 BHK"
    ],
    "isReadyListed": true,
    "images": [
      "/projects/17/cover.jpg",
      "/projects/17/g1.jpg",
      "/projects/17/g2.jpg",
      "/projects/17/g3.jpg",
      "/projects/17/g4.jpg"
    ],
    "details": [
      "Beautifully theme Based Landscape Park/Garden with water, fountain, and jogging track",
      "Modern decorative elevators connecting each floor",
      "Low rise property"
    ],
    "brochureUrl": "https://kdsure.com/assets/NiralaAspireBrochure-lpevX0tA.pdf",
    "mapUrl": "https://maps.app.goo.gl/RWb83Jb2AbcVD13F9",
    "whatsappUrl": "https://wa.link/f3h4qv",
    "lat": 28.60375,
    "lng": 77.44975,
    "isApproximatePin": true,
    "featuredOrder": 99
  },
  {
    "id": 18,
    "slug": "ace-city",
    "name": "ACE CITY",
    "developer": null,
    "sector": "Sector 1",
    "sectorSlug": "sector-1",
    "location": "Sector 1",
    "fullLocation": "Plot No 1, Sector 1 Noida Extension, Greater Noida",
    "publishedPrice": "₹7.57 K - 8.17 K/sq.ft",
    "publishedArea": "1080-1530 sq.ft",
    "publishedConfig": "2/3 BHK",
    "publishedPossession": "Ready to Move",
    "ratePerSqftMin": 7570,
    "ratePerSqftMax": 8170,
    "areaSqftMin": 1080,
    "areaSqftMax": 1530,
    "configs": [
      "2 BHK",
      "3 BHK"
    ],
    "isReadyListed": true,
    "images": [
      "/projects/18/cover.jpg",
      "/projects/18/g1.jpg",
      "/projects/18/g2.jpg",
      "/projects/18/g3.jpg",
      "/projects/18/g4.jpg"
    ],
    "details": [
      "Nearby hospitals include- Swastha Rekha(1.0 km), Yatharth Super speciality Hospital (1.9 km) and Arogya Hospital (3.9 km)",
      "DRS Public School is located at a distance of 1.5 km",
      "Ace City Square Mall is within walking distance of 3 minutes",
      "In close proximity to Master Shri Tejpal Singh Nagar Park (1.1 km)",
      "Greater Noida W Rd 15 minutes away",
      "1.7 acres widespread greenery and 3 level security system. Also has a skating rink, a toddler pool and a party lawn"
    ],
    "brochureUrl": "https://kdsure.com/assets/ACEGroupCityBrochure-C7SgpfVw.pdf",
    "mapUrl": "https://maps.app.goo.gl/GenTCjA2ZKek7zma7",
    "whatsappUrl": "https://wa.link/db911e",
    "lat": 28.62725,
    "lng": 77.42375,
    "isApproximatePin": true,
    "featuredOrder": 99
  },
  {
    "id": 19,
    "slug": "royal-court",
    "name": "ROYAL COURT",
    "developer": null,
    "sector": "Sector 16B",
    "sectorSlug": "sector-16b",
    "location": "Sector 16B",
    "fullLocation": "GH 4C, Sector 16 Noida Extension, Greater Noida",
    "publishedPrice": "6.81 K - ₹9.15 K/sq.ft",
    "publishedArea": "1230-1855 sq.ft",
    "publishedConfig": "2/3 BHK",
    "publishedPossession": "Ready to Move",
    "ratePerSqftMin": 6810,
    "ratePerSqftMax": 9150,
    "areaSqftMin": 1230,
    "areaSqftMax": 1855,
    "configs": [
      "2 BHK",
      "3 BHK"
    ],
    "isReadyListed": true,
    "images": [
      "/projects/19/cover.jpg",
      "/projects/19/g1.jpg",
      "/projects/19/g2.jpg",
      "/projects/19/g3.jpg",
      "/projects/19/g4.jpg"
    ],
    "details": [
      "Innovative design, luxurious properties",
      "Conviniently located near schools",
      "It also has amenities like badmintion court, basketball court, jogging track and ,swimming pool",
      "Swimming pool, landscape garden, children play area, rainwater harvesting",
      "Designed by gian p mathur and associates architects",
      "Amenities like gymnasium"
    ],
    "brochureUrl": "https://kdsure.com/assets/StrategicRoyalCourtBrochure-BzxKlE7Y.pdf",
    "mapUrl": "https://maps.app.goo.gl/rgKKwQDEgdxBNQ4U6",
    "whatsappUrl": "https://wa.link/xyu1c6",
    "lat": 28.60075,
    "lng": 77.45575,
    "isApproximatePin": true,
    "featuredOrder": 99
  },
  {
    "id": 20,
    "slug": "cherry-county",
    "name": "CHERRY COUNTY",
    "developer": null,
    "sector": "Techzone 4",
    "sectorSlug": "techzone-4",
    "location": "Sector 16 Techzone 4",
    "fullLocation": "GH 05A, Sector Techzone 4, Greater Noida",
    "publishedPrice": "₹8.53K/sq.ft",
    "publishedArea": "891-2232 sq.ft",
    "publishedConfig": "2/3/4 BHK",
    "publishedPossession": "Ready to Move",
    "ratePerSqftMin": 8530,
    "ratePerSqftMax": 8530,
    "areaSqftMin": 891,
    "areaSqftMax": 2232,
    "configs": [
      "2 BHK",
      "3 BHK",
      "4 BHK"
    ],
    "isReadyListed": true,
    "images": [
      "/projects/20/cover.jpg",
      "/projects/20/g1.jpg",
      "/projects/20/g2.jpg",
      "/projects/20/g3.jpg",
      "/projects/20/g4.jpg"
    ],
    "details": [
      "Only 25% covered area and 75% open space",
      "Arogaya Hospital a 5 Min drive away (2.7Km)",
      "Surrounded by multiple malls within a radius of 3 km- The Mart Mall (1.3Km), Sky Plaza(1.3 Km), London Mart (1 Km) and Central Plaza Noida Extension (1.8Km)",
      "Saviour greenarch park just a stroll away (800m)",
      "Ek Murti bus stop at a walking distance of just 500m"
    ],
    "brochureUrl": "https://kdsure.com/assets/ABACherryCountyBrochure-PNDbnYUO.pdf",
    "mapUrl": "https://maps.app.goo.gl/kXyZBdqhJsy4b6yS8",
    "whatsappUrl": "https://wa.link/bw6zhk",
    "lat": 28.58625,
    "lng": 77.4585,
    "isApproximatePin": true,
    "featuredOrder": 99
  },
  {
    "id": 21,
    "slug": "ska-green-arch",
    "name": "S.K.A GREEN ARCH",
    "developer": null,
    "sector": "Sector 16B",
    "sectorSlug": "sector-16b",
    "location": "Sector 16B",
    "fullLocation": "GH-10A, Sector - Techzone IV, Greater Noida, Uttar Pradesh 201301",
    "publishedPrice": "₹10K/sq.ft",
    "publishedArea": "1009-1600 sq.ft",
    "publishedConfig": "2/3 BHK",
    "publishedPossession": "Ready to Move",
    "ratePerSqftMin": 10000,
    "ratePerSqftMax": 10000,
    "areaSqftMin": 1009,
    "areaSqftMax": 1600,
    "configs": [
      "2 BHK",
      "3 BHK"
    ],
    "isReadyListed": true,
    "images": [
      "/projects/21/cover.jpg",
      "/projects/21/g1.jpg",
      "/projects/21/g2.jpg",
      "/projects/21/g3.jpg",
      "/projects/21/g4.jpg"
    ],
    "details": [
      "Innovative design, luxurious properties",
      "Natural pond, sea facing",
      "12 acres of green area",
      "Three side open, well ventilated plot",
      "Fully functional 35000 sqft 5 star club with state of the art amenities",
      "Low dense society"
    ],
    "brochureUrl": "https://kdsure.com/assets/SaviourGreenArchBrochure-BrM3VXLc.pdf",
    "mapUrl": "https://maps.app.goo.gl/L6Lz2xpVK4Gg6YxN9",
    "whatsappUrl": "https://wa.link/gtgukg",
    "lat": 28.59775,
    "lng": 77.4535,
    "isApproximatePin": true,
    "featuredOrder": 99
  },
  {
    "id": 22,
    "slug": "ska-divya",
    "name": "S.K.A DIVYA",
    "developer": null,
    "sector": "Sector 16B",
    "sectorSlug": "sector-16b",
    "location": "Sector 16B",
    "fullLocation": "Sector 16B",
    "publishedPrice": "₹11K/sq.ft",
    "publishedArea": "1260-1775 sq.ft",
    "publishedConfig": "2/3 BHK",
    "publishedPossession": "N/A",
    "ratePerSqftMin": 11000,
    "ratePerSqftMax": 11000,
    "areaSqftMin": 1260,
    "areaSqftMax": 1775,
    "configs": [
      "2 BHK",
      "3 BHK"
    ],
    "isReadyListed": false,
    "images": [
      "/projects/22/cover.jpg"
    ],
    "details": [
      "Innovative design, luxurious properties",
      "Natural pond, sea facing",
      "12 acres of green area",
      "Three side open, well ventilated plot",
      "Fully functional 35000 sqft 5 star club with state of the art amenities",
      "Low dense society"
    ],
    "brochureUrl": "https://kdsure.com/assets/SaviourGreenArchBrochure-BrM3VXLc.pdf",
    "mapUrl": "https://maps.app.goo.gl/rtQGamar3d84osRh9",
    "whatsappUrl": "https://wa.link/hxpgq0",
    "lat": 28.59625,
    "lng": 77.44825,
    "isApproximatePin": true,
    "featuredOrder": 99
  },
  {
    "id": 23,
    "slug": "amrapali-leisure-park",
    "name": "AMRAPALI LEISURE PARK",
    "developer": null,
    "sector": "Techzone 4",
    "sectorSlug": "techzone-4",
    "location": "Techzone 4",
    "fullLocation": "Techzone 4, Greater Noida",
    "publishedPrice": "₹ 6.09k/sq.ft",
    "publishedArea": "845-1730 sq.ft",
    "publishedConfig": "2/2.5/3 BHK",
    "publishedPossession": "Ready to Move",
    "ratePerSqftMin": 6090,
    "ratePerSqftMax": 6090,
    "areaSqftMin": 845,
    "areaSqftMax": 1730,
    "configs": [
      "2 BHK",
      "2.5 BHK",
      "3 BHK"
    ],
    "isReadyListed": true,
    "images": [
      "/projects/23/cover.jpg",
      "/projects/23/g1.jpg",
      "/projects/23/g2.jpg",
      "/projects/23/g3.jpg",
      "/projects/23/g4.jpg"
    ],
    "details": [
      "Located 1.3 km from Ryan International School, Noida Extention, Noida - CBSE",
      "The project is approximately 3.5 km from Sai Mandir and 4 km from Fortis Hospital.",
      "Approximately 5 km from the City Center Metro Station.",
      "The project is located around 7 km from the popular shopping destination, DLF Mall of India.",
      "Enjoy daily exercise with our on-site cycling and jogging tracks."
    ],
    "brochureUrl": "https://kdsure.com/assets/AmrapaliLeisureParkBrochure-BYthFBA6.pdf",
    "mapUrl": "https://maps.app.goo.gl/RUZu9w4MVFo3bbEJ8",
    "whatsappUrl": "https://wa.link/rux4we",
    "lat": 28.59,
    "lng": 77.45925,
    "isApproximatePin": true,
    "featuredOrder": 99
  },
  {
    "id": 24,
    "slug": "amrapali-river-view",
    "name": "AMRAPALI RIVER VIEW",
    "developer": null,
    "sector": "Techzone 4",
    "sectorSlug": "techzone-4",
    "location": "Techzone 4",
    "fullLocation": "GH 01, Sector-2, Techzone 4, Greater Noida",
    "publishedPrice": "₹ 10.6k/sq.ft",
    "publishedArea": "845-1145 sq.ft",
    "publishedConfig": "2/2.5/3 BHK",
    "publishedPossession": "Ready to Move",
    "ratePerSqftMin": 10600,
    "ratePerSqftMax": 10600,
    "areaSqftMin": 845,
    "areaSqftMax": 1145,
    "configs": [
      "2 BHK",
      "2.5 BHK",
      "3 BHK"
    ],
    "isReadyListed": true,
    "images": [
      "/projects/24/cover.jpg",
      "/projects/24/g1.jpg",
      "/projects/24/g2.jpg",
      "/projects/24/g3.jpg",
      "/projects/24/g4.jpg"
    ],
    "details": [
      "Positioned 1.2 km from Ryan International School, Noida Extention, Noida - CBSE.",
      "Amenities include swimming pool, medical center and sauna.",
      "Features a multipurpose hall, shopping center and meditation center.",
      "Equipped with green features like rainwater harvesting, water softener plants and energy-efficient building design.",
      "Just a 10 min drive from NH-8; 6. St Teresa School is just 5-6 km away."
    ],
    "brochureUrl": "https://kdsure.com/assets/AmrapaliRiverviewBrochure-CVksZbqy.pdf",
    "mapUrl": "https://maps.app.goo.gl/oZC5ioYH3YDtJGr46",
    "whatsappUrl": "https://wa.link/252xg4",
    "lat": 28.5885,
    "lng": 77.46225,
    "isApproximatePin": true,
    "featuredOrder": 99
  },
  {
    "id": 25,
    "slug": "amrapali-golf-homes",
    "name": "AMRAPALI GOLF HOMES",
    "developer": null,
    "sector": "Sector 4",
    "sectorSlug": "sector-4",
    "location": "Sector 4",
    "fullLocation": "Opposite Wipro Sector Delta 1, Sector- PI, PI, Greater Noida",
    "publishedPrice": "₹ 3.75k/sq.ft",
    "publishedArea": "1157-2018 sq.ft",
    "publishedConfig": "2/3 BHK",
    "publishedPossession": "June, 2018",
    "ratePerSqftMin": 3750,
    "ratePerSqftMax": 3750,
    "areaSqftMin": 1157,
    "areaSqftMax": 2018,
    "configs": [
      "2 BHK",
      "3 BHK"
    ],
    "isReadyListed": false,
    "images": [
      "/projects/25/cover.jpg"
    ],
    "details": [
      "Amrapali Group has lauched Amrapali Golf Suits in PI Greater Noida, Greater Noida. ",
      "It offers Ready to Move units. Popular configurations include 2 BHK, 3 BHK units.",
      "As per the area plan, units are in the size range of 1157.0 - 2018.0 sq.ft..",
      "The possession date of Amrapali Golf Suits is Jun, 2018. The address of Amrapali Golf Suits is Opposite Wipro Sector Delta 1, Sector- PI, PI."
    ],
    "brochureUrl": "https://kdsure.com/assets/SaviourGreenArchBrochure-BrM3VXLc.pdf",
    "mapUrl": "https://maps.app.goo.gl/zBrRoXmPtGitKEMT8",
    "whatsappUrl": "https://wa.link/ji3hbs",
    "lat": 28.61,
    "lng": 77.425,
    "isApproximatePin": true,
    "featuredOrder": 99
  },
  {
    "id": 26,
    "slug": "amrapali-centuriyan-park-o2-valley",
    "name": "AMRAPALI CENTURIYAN PARK O2 VALLEY",
    "developer": null,
    "sector": "Techzone 4",
    "sectorSlug": "techzone-4",
    "location": "Techzone 4",
    "fullLocation": "GH 05, Techzone-4, Greater Noida",
    "publishedPrice": "₹ 6.07k/sq.ft",
    "publishedArea": "1690-2950 sq.ft",
    "publishedConfig": "2/2.5/3 BHK",
    "publishedPossession": "Ready to Move",
    "ratePerSqftMin": 6070,
    "ratePerSqftMax": 6070,
    "areaSqftMin": 1690,
    "areaSqftMax": 2950,
    "configs": [
      "2 BHK",
      "2.5 BHK",
      "3 BHK"
    ],
    "isReadyListed": true,
    "images": [
      "/projects/26/cover.jpg",
      "/projects/26/g1.jpg",
      "/projects/26/g2.jpg",
      "/projects/26/g3.jpg",
      "/projects/26/g4.jpg"
    ],
    "details": [
      "3 open side properties, luxurious properties",
      "20 min drive from dnd flyway,15 min drive from sec-18, 4.5 km from fortis hospital"
    ],
    "brochureUrl": "https://kdsure.com/assets/NBCCAspireO2ValleyBrochure-CcmZMsiL.pdf",
    "mapUrl": "https://maps.app.goo.gl/VaU2f5G9o9Yz8XzV8",
    "whatsappUrl": "https://wa.link/y3qlqt",
    "lat": 28.5855,
    "lng": 77.46,
    "isApproximatePin": true,
    "featuredOrder": 99
  },
  {
    "id": 27,
    "slug": "amrapali-centuriyan-park-low-rise",
    "name": "AMRAPALI CENTURIYAN PARK LOW RISE",
    "developer": null,
    "sector": "Techzone 4",
    "sectorSlug": "techzone-4",
    "location": "Techzone 4",
    "fullLocation": "GH 05, Techzone-4, Greater Noida",
    "publishedPrice": "₹ 7.56k/sq.ft",
    "publishedArea": "1055-1675 sq.ft",
    "publishedConfig": "2/3 BHK",
    "publishedPossession": "Ready to Move",
    "ratePerSqftMin": 7560,
    "ratePerSqftMax": 7560,
    "areaSqftMin": 1055,
    "areaSqftMax": 1675,
    "configs": [
      "2 BHK",
      "3 BHK"
    ],
    "isReadyListed": true,
    "images": [
      "/projects/27/cover.jpg",
      "/projects/27/g1.jpg",
      "/projects/27/g2.jpg"
    ],
    "details": [
      "Ryan International School, Noida Extention is just 300 m away.",
      "The Hope Clinic is just 1.5 km away for any healthcare purposes.",
      "Galaxy Blue Sapphire Plaza is just 1.3 km away for any shopping related purposes.",
      "PKS Town Central cinema hall is just 1000 m away.",
      "Eco Village bus station is just 1.7 km away for easy commute.",
      "Foster sustainable living with rainwater harvesting and other water-saving techniques."
    ],
    "brochureUrl": "https://kdsure.com/assets/AmrapaliParkLowRiseBrochure-Bx5XTDOX.pdf",
    "mapUrl": "https://maps.app.goo.gl/BT5Y36xgk12beiKm7",
    "whatsappUrl": "https://wa.link/6uycyq",
    "lat": 28.584,
    "lng": 77.463,
    "isApproximatePin": true,
    "featuredOrder": 99
  },
  {
    "id": 28,
    "slug": "amrapali-centuriyan-park-terrace-homes",
    "name": "AMRAPALI CENTURIYAN PARK TERRACE HOMES",
    "developer": null,
    "sector": "Techzone 4",
    "sectorSlug": "techzone-4",
    "location": "Techzone 4",
    "fullLocation": "Plot No. GH-05, Techzone- 4, Greater Noida",
    "publishedPrice": "₹ 5.97k/sq.ft",
    "publishedArea": "885-2070 sq.ft",
    "publishedConfig": "2/2.5/3/3.5/4 BHK",
    "publishedPossession": "Ready to Move",
    "ratePerSqftMin": 5970,
    "ratePerSqftMax": 5970,
    "areaSqftMin": 885,
    "areaSqftMax": 2070,
    "configs": [
      "2 BHK",
      "2.5 BHK",
      "3 BHK",
      "3.5 BHK",
      "4 BHK"
    ],
    "isReadyListed": true,
    "images": [
      "/projects/28/cover.jpg",
      "/projects/28/g1.jpg",
      "/projects/28/g2.jpg",
      "/projects/28/g3.jpg",
      "/projects/28/g4.jpg"
    ],
    "details": [
      "7 Km from Fortis Hospital.",
      "20 minutes drive from DND Flyway."
    ],
    "brochureUrl": "https://kdsure.com/assets/TerraceHomesBrochure-uL5S_1jT.pdf",
    "mapUrl": "https://maps.app.goo.gl/oL63u3CZta9763F9A",
    "whatsappUrl": "https://wa.link/ve6fz3",
    "lat": 28.59075,
    "lng": 77.45775,
    "isApproximatePin": true,
    "featuredOrder": 99
  },
  {
    "id": 29,
    "slug": "amrapali-dream-valley",
    "name": "AMRAPALI DREAM VALLEY",
    "developer": null,
    "sector": "Techzone 4",
    "sectorSlug": "techzone-4",
    "location": "Techzone 4",
    "fullLocation": "Unit No 2, Plot No 21, Techzone 4, Greater Noida",
    "publishedPrice": "₹ 9.78k/sq.ft",
    "publishedArea": "1690-2950 sq.ft",
    "publishedConfig": "3/4/5 BHK",
    "publishedPossession": "Dec, 2022",
    "ratePerSqftMin": 9780,
    "ratePerSqftMax": 9780,
    "areaSqftMin": 1690,
    "areaSqftMax": 2950,
    "configs": [
      "3 BHK",
      "4 BHK",
      "5 BHK"
    ],
    "isReadyListed": false,
    "images": [
      "/projects/29/cover.jpg",
      "/projects/29/g1.jpg",
      "/projects/29/g2.jpg",
      "/projects/29/g3.jpg",
      "/projects/29/g4.jpg"
    ],
    "details": [
      "Ryan International School, Noida Extention is just 800 m away.",
      "The Hope Clinic is just 1.4 km away.",
      "Eco Village bus stop is just 2.1 km away.",
      "FADU - Food And Drinks United is just 200 m away for any dining purposes.",
      "Panchsheel Green Mart is just 1.3 km away for any shopping related purposes.",
      "Equipped with Jogging Track, amphitheater and yoga area for well-being and relaxation."
    ],
    "brochureUrl": "https://kdsure.com/assets/AmrapaliDreamValleyVillaBrochure-DhkIRAZ6.pdf",
    "mapUrl": "https://maps.app.goo.gl/8eQu34yemB455zGY7",
    "whatsappUrl": "https://wa.link/ohewl8",
    "lat": 28.58925,
    "lng": 77.46075,
    "isApproximatePin": true,
    "featuredOrder": 99
  },
  {
    "id": 30,
    "slug": "crc-maesta",
    "name": "CRC MAESTA",
    "developer": null,
    "sector": "Sector 1",
    "sectorSlug": "sector-1",
    "location": "Sector 1, Bisrakh Jalalpur, Greater Noida",
    "fullLocation": "Sector 1, Extension, Bisrakh Jalalpur, Noida, Greater Noida, Uttar Pradesh 201306",
    "publishedPrice": "₹ 13.36k/sq.ft",
    "publishedArea": "1720-2295 sq.ft",
    "publishedConfig": "3/3.5 BHK",
    "publishedPossession": "May, 2029",
    "ratePerSqftMin": 13360,
    "ratePerSqftMax": 13360,
    "areaSqftMin": 1720,
    "areaSqftMax": 2295,
    "configs": [
      "3 BHK",
      "3.5 BHK"
    ],
    "isReadyListed": false,
    "images": [
      "/projects/30/cover.jpg",
      "/projects/30/g1.jpg",
      "/projects/30/g2.jpg",
      "/projects/30/g3.jpg",
      "/projects/30/g4.jpg"
    ],
    "details": [
      "High Rise Story Building",
      "Mivan construction",
      "40000 Sq.ft Club"
    ],
    "brochureUrl": "https://kdsure.com/assets/CRC_Maesta_Brochure-BhitqGSy.pdf",
    "mapUrl": "https://maps.app.goo.gl/UUkHqjSAEYRqwi3e7",
    "whatsappUrl": "https://wa.link/sn4vxi",
    "lat": 28.62575,
    "lng": 77.42675,
    "isApproximatePin": true,
    "featuredOrder": 3
  },
  {
    "id": 31,
    "slug": "future-estate",
    "name": "Future Estate",
    "developer": null,
    "sector": "Sector 1",
    "sectorSlug": "sector-1",
    "location": "Sector 1, Greater Noida West",
    "fullLocation": "Plot No. GH16E, Sector-01, Greater Noida West, UP, Near Gaur mulbury mansion",
    "publishedPrice": "₹ 7.2k/sq.ft",
    "publishedArea": "1110-1500 sq.ft",
    "publishedConfig": "2/3 BHK",
    "publishedPossession": "End of 2025",
    "ratePerSqftMin": 7200,
    "ratePerSqftMax": 7200,
    "areaSqftMin": 1110,
    "areaSqftMax": 1500,
    "configs": [
      "2 BHK",
      "3 BHK"
    ],
    "isReadyListed": false,
    "images": [
      "/projects/31/cover.jpg",
      "/projects/31/g1.jpg",
      "/projects/31/g2.jpg",
      "/projects/31/g3.jpg",
      "/projects/31/g4.jpg"
    ],
    "details": [
      "Designer main entrance door",
      "Vitrified tiles in drawing, dining and bedrooms",
      "External doors and windows made of aluminium/UPVC, internal hardwood frames with flush doors",
      "Kitchen with granite Platform, single'double bowl stainless steel sink and ceramic glazed tiles upto 2 feet height above platform",
      "Toilet with ceramic tiles upto 7 feet height",
      "Inside wall finish with Plastic Paints in soothing shades"
    ],
    "brochureUrl": "https://kdsure.com/assets/FWBrochure-CM3UMuSO.pdf",
    "mapUrl": "https://maps.app.goo.gl/kHe7F8BA1GWWYxTS8?g_st=iw",
    "whatsappUrl": "https://wa.link/4lleet",
    "lat": 28.62425,
    "lng": 77.4215,
    "isApproximatePin": true,
    "featuredOrder": 99
  }
];

export const sectors = Array.from(new Set(projects.map((p) => p.sector))).sort((a, b) =>
  a.localeCompare(b),
);

export const featuredProjects = [...projects]
  .filter((p) => p.featuredOrder < 99)
  .sort((a, b) => a.featuredOrder - b.featuredOrder);

export function getProject(slug: string): KdProject | undefined {
  return projects.find((p) => p.slug === slug);
}

export function sectorSlugToName(slug: string): string | undefined {
  return sectors.find((s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-") === slug);
}

export function indicativeTicket(p: KdProject): { min: number; max: number } | null {
  if (!p.areaSqftMin || !p.areaSqftMax || !p.ratePerSqftMin || !p.ratePerSqftMax) return null;
  return { min: p.areaSqftMin * p.ratePerSqftMin, max: p.areaSqftMax * p.ratePerSqftMax };
}

export function formatInrShort(value: number): string {
  if (value >= 1_00_00_000) return `₹${(value / 1_00_00_000).toFixed(2)} Cr`;
  if (value >= 1_00_000) return `₹${(value / 1_00_000).toFixed(2)} L`;
  return `₹${Math.round(value).toLocaleString("en-IN")}`;
}

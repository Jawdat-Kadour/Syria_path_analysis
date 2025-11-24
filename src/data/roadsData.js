// Sample data for Syrian international roads
export const roadsData = [
  {
    id: 1,
    name: "M4 Highway (Aleppo-Latakia)",
    length: 120, // km
    status: "operational",
    type: "international",
    coordinates: [
      [36.1911, 37.1612], // Aleppo
      [36.2011, 37.1712],
      [36.2111, 37.1812],
      [35.5311, 35.7811], // Latakia
    ],
    historicalSignificance:
      "Major coastal highway connecting Aleppo to the Mediterranean port of Latakia. Critical for trade and transportation.",
    currentStatus:
      "Fully operational with regular maintenance. High traffic volume.",
    trafficData: {
      averageDailyTraffic: 15000,
      peakHours: "08:00-10:00, 17:00-19:00",
      congestionLevel: "moderate",
    },
  },
  {
    id: 2,
    name: "M5 Highway (Damascus-Aleppo)",
    length: 355, // km
    status: "operational",
    type: "international",
    coordinates: [
      [33.5138, 36.2765], // Damascus
      [34.5138, 36.5765],
      [35.5138, 36.8765],
      [36.1911, 37.1612], // Aleppo
    ],
    historicalSignificance:
      "The most important north-south highway in Syria, connecting the capital to the largest city. Part of the historic trade route.",
    currentStatus:
      "Operational with some sections requiring maintenance. Essential for inter-city travel.",
    trafficData: {
      averageDailyTraffic: 25000,
      peakHours: "06:00-09:00, 16:00-20:00",
      congestionLevel: "high",
    },
  },
  {
    id: 3,
    name: "M1 Highway (Damascus-Beirut)",
    length: 105, // km
    status: "partially_operational",
    type: "international",
    coordinates: [
      [33.5138, 36.2765], // Damascus
      [33.6138, 36.1765],
      [33.7138, 35.8765],
      [33.8938, 35.5014], // Border area
    ],
    historicalSignificance:
      "Historic route connecting Syria to Lebanon. Part of ancient trade networks.",
    currentStatus:
      "Partially operational. Border crossings may have restrictions.",
    trafficData: {
      averageDailyTraffic: 8000,
      peakHours: "09:00-12:00, 14:00-17:00",
      congestionLevel: "low",
    },
  },
  {
    id: 4,
    name: "M2 Highway (Damascus-Amman)",
    length: 180, // km
    status: "operational",
    type: "international",
    coordinates: [
      [33.5138, 36.2765], // Damascus
      [33.2138, 36.1765],
      [32.9138, 36.0765],
      [32.5556, 35.85], // Border area
    ],
    historicalSignificance:
      "Key route to Jordan, part of the ancient King's Highway. Important for regional trade.",
    currentStatus: "Operational. Regular border crossings.",
    trafficData: {
      averageDailyTraffic: 12000,
      peakHours: "08:00-11:00, 15:00-18:00",
      congestionLevel: "moderate",
    },
  },
  {
    id: 5,
    name: "M20 Highway (Aleppo-Turkey Border)",
    length: 95, // km
    status: "operational",
    type: "international",
    coordinates: [
      [36.1911, 37.1612], // Aleppo
      [36.3911, 37.3612],
      [36.5911, 37.5612],
      [36.7, 37.8], // Border area
    ],
    historicalSignificance:
      "Northern gateway to Turkey. Important for cross-border trade and regional connectivity.",
    currentStatus: "Operational with active border crossings.",
    trafficData: {
      averageDailyTraffic: 10000,
      peakHours: "07:00-10:00, 16:00-19:00",
      congestionLevel: "moderate",
    },
  },
  {
    id: 6,
    name: "M42 Highway (Homs-Palmyra)",
    length: 160, // km
    status: "operational",
    type: "national",
    coordinates: [
      [34.7264, 36.7234], // Homs
      [34.8264, 37.0234],
      [34.9264, 37.3234],
      [34.5581, 38.2739], // Palmyra
    ],
    historicalSignificance:
      "Route to the ancient city of Palmyra, a UNESCO World Heritage site. Important for tourism and archaeology.",
    currentStatus:
      "Operational. Security measures in place due to historical significance.",
    trafficData: {
      averageDailyTraffic: 5000,
      peakHours: "09:00-12:00, 15:00-17:00",
      congestionLevel: "low",
    },
  },
  {
    id: 7,
    name: "M45 Highway (Deir ez-Zor-Baghdad Route)",
    length: 220, // km
    status: "partially_operational",
    type: "international",
    coordinates: [
      [35.3354, 40.1408], // Deir ez-Zor
      [35.1354, 40.3408],
      [34.9354, 40.5408],
      [34.5, 40.8], // Border area
    ],
    historicalSignificance:
      "Eastern route connecting to Iraq. Part of ancient trade routes to Mesopotamia.",
    currentStatus:
      "Partially operational. Some sections may require reconstruction.",
    trafficData: {
      averageDailyTraffic: 6000,
      peakHours: "08:00-11:00, 14:00-17:00",
      congestionLevel: "low",
    },
  },
  {
    id: 8,
    name: "Coastal Highway (Tartus-Latakia)",
    length: 85, // km
    status: "operational",
    type: "national",
    coordinates: [
      [34.8886, 35.8864], // Tartus
      [35.0886, 35.9864],
      [35.2886, 36.0864],
      [35.5311, 35.7811], // Latakia
    ],
    historicalSignificance:
      "Scenic coastal route connecting major Mediterranean ports. Important for tourism and trade.",
    currentStatus: "Fully operational. Well-maintained coastal road.",
    trafficData: {
      averageDailyTraffic: 18000,
      peakHours: "10:00-13:00, 18:00-21:00",
      congestionLevel: "moderate",
    },
  },
];

export const roadStatusColors = {
  operational: "#22c55e",
  partially_operational: "#f59e0b",
  under_construction: "#3b82f6",
  closed: "#ef4444",
};

export const roadTypeColors = {
  international: "#8b5cf6",
  national: "#06b6d4",
};

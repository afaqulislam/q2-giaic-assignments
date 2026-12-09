import type { Student } from "./types";

/**
 * Single source of truth for the registry.
 * The first entry reproduces the official GIAIC card exactly.
 * Add, remove or edit students here — the UI adapts automatically.
 */
export const students: Student[] = [
  {
    id: "afaq",
    name: "Afaq Ul Islam",
    age: 17,
    rollNumber: "00267197",
    distanceLearning: "No",
    city: "Karachi",
    center: "Governer House Karachi",
    campus: "Main",
    daysTime: "Sunday - 06:00 PM - 09:00 PM",
    batch: "1",
    track: "Web 3.0 & Metaverse",
  },
  {
    id: "ausaf",
    name: "Ausaf",
    age: 16,
    rollNumber: "00492664",
    distanceLearning: "No",
    city: "Karachi",
    center: "Governer House Karachi",
    campus: "Main",
    daysTime: "Sunday - 06:00 PM - 09:00 PM",
    batch: "1",
    track: "Web 3.0 & Metaverse",
  },
  {
    id: "imad",
    name: "Imad",
    age: 18,
    rollNumber: "00266960",
    distanceLearning: "No",
    city: "Karachi",
    center: "Governer House Karachi",
    campus: "Main",
    daysTime: "Sunday - 06:00 PM - 09:00 PM",
    batch: "1",
    track: "Web 3.0 & Metaverse",
  },
  // Demo entries. Edit or delete freely.
  {
    id: "hamza",
    name: "Hamza Khan",
    age: 19,
    rollNumber: "00271450",
    distanceLearning: "No",
    city: "Karachi",
    center: "Governer House Karachi",
    campus: "Main",
    daysTime: "Saturday - 02:00 PM - 05:00 PM",
    batch: "2",
    track: "Agentic AI",
  },
  {
    id: "zainab",
    name: "Zainab Ali",
    age: 18,
    rollNumber: "00271502",
    distanceLearning: "Yes",
    city: "Hyderabad",
    center: "Governer House Karachi",
    campus: "Online",
    daysTime: "Sunday - 09:00 AM - 12:00 PM",
    batch: "2",
    track: "Agentic AI",
  },
  {
    id: "bilal",
    name: "Bilal Ahmed",
    age: 20,
    rollNumber: "00267318",
    distanceLearning: "No",
    city: "Karachi",
    center: "Governer House Karachi",
    campus: "Main",
    daysTime: "Sunday - 06:00 PM - 09:00 PM",
    batch: "1",
    track: "Web 3.0 & Metaverse",
  },
];

export const tracks = Array.from(new Set(students.map((s) => s.track))).sort();

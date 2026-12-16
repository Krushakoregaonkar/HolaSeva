export const SERVICES = [
  "Tractor operations", "Land preparation", "Sowing", "Spraying",
  "Harvesting", "Post-harvest", "Drone services",
];

// Sample data for demonstration
export const PROVIDERS = [
  { id: "p1", name: "Provider A", equipment: "Tractor + Rotavator", services: ["Tractor operations", "Land preparation"], distance: 3, rating: 4.7, price: 900, unit: "hour", available: true },
  { id: "p2", name: "Provider B", equipment: "Combine Harvester", services: ["Harvesting"], distance: 8, rating: 4.5, price: 2400, unit: "hour", available: false },
  { id: "p3", name: "Provider C", equipment: "Agri Drone", services: ["Drone services", "Spraying"], distance: 12, rating: 4.8, price: 500, unit: "acre", available: true },
  { id: "p4", name: "Provider D", equipment: "Tractor + Seed Drill", services: ["Sowing", "Tractor operations"], distance: 5, rating: 4.3, price: 850, unit: "hour", available: false },
  { id: "p5", name: "Provider E", equipment: "Power Sprayer", services: ["Spraying"], distance: 4, rating: 4.2, price: 350, unit: "acre", available: true },
  { id: "p6", name: "Provider F", equipment: "Thresher + Baler", services: ["Post-harvest"], distance: 9, rating: 4.4, price: 1200, unit: "hour", available: true },
];

export const GROUPS = [
  { id: "g1", title: "Paddy Harvesting", village: "Village 1", pooled: 14, target: 20 },
  { id: "g2", title: "Drone Spraying", village: "Village 2", pooled: 9, target: 25 },
];

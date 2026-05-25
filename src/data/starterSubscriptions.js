export const starterSubscriptions = [
  {
    id: "netflix",
    name: "Netflix",
    category: "Entertainment",
    monthlyCost: 649,
    usage: "weekly",
  },
  {
    id: "spotify",
    name: "Spotify",
    category: "Music",
    monthlyCost: 119,
    usage: "daily",
  },
  {
    id: "gym",
    name: "Gym Membership",
    category: "Health",
    monthlyCost: 1500,
    usage: "rarely",
  },
];

export const usageOptions = [
  { value: "daily", label: "Daily", wasteRate: 0 },
  { value: "weekly", label: "Weekly", wasteRate: 0.25 },
  { value: "monthly", label: "Monthly", wasteRate: 0.55 },
  { value: "rarely", label: "Rarely", wasteRate: 0.85 },
  { value: "never", label: "Never", wasteRate: 1 },
];

export const categories = [
  "Entertainment",
  "Music",
  "Productivity",
  "Health",
  "Learning",
  "Cloud Storage",
  "Shopping",
  "Other",
];

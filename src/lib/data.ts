export type ReportStatus = "Pending" | "In Progress" | "Resolved";

export type WasteReport = {
  id: string;
  title: string;
  category: string;
  location: string;
  coords: string;
  status: ReportStatus;
  time: string;
  reporter: string;
  description: string;
  confidence: number;
  crew?: string;
};

export const reports: WasteReport[] = [
  {
    id: "EW-4092",
    title: "Overflowing Market Bin",
    category: "Overflowing Bin",
    location: "Marché Central, Akwa, Douala",
    coords: "4.0511° N, 9.7679° E",
    status: "In Progress",
    time: "8 min ago",
    reporter: "Amina N.",
    description: "Bin is overflowing onto the walkway near the market entrance. Strong odor and pedestrians are stepping around trash.",
    confidence: 94,
    crew: "Hysacam Crew #14",
  },
  {
    id: "EW-4091",
    title: "Illegal Dumping on Rue Joffre",
    category: "Illegal Dumping",
    location: "Rue Joffre, Bonanjo, Douala",
    coords: "4.0435° N, 9.6872° E",
    status: "Pending",
    time: "25 min ago",
    reporter: "Jean P.",
    description: "Pile of construction debris and plastic bags dumped on the roadside overnight.",
    confidence: 91,
  },
  {
    id: "EW-4088",
    title: "Blocked Drainage Canal",
    category: "Blocked Drain",
    location: "Carrefour Elf, Bassa, Douala",
    coords: "4.0612° N, 9.7431° E",
    status: "In Progress",
    time: "1 hr ago",
    reporter: "Marie L.",
    description: "Drain is clogged with plastic bottles causing stagnant water.",
    confidence: 88,
    crew: "Hysacam Crew #7",
  },
  {
    id: "EW-4085",
    title: "Plastic Pile near School",
    category: "Illegal Dumping",
    location: "Rue de la Joie, Akwa North, Douala",
    coords: "4.0558° N, 9.7210° E",
    status: "Resolved",
    time: "3 hrs ago",
    reporter: "Samuel K.",
    description: "Plastic waste pile cleared by crew. Area sanitized.",
    confidence: 96,
    crew: "Hysacam Crew #14",
  },
  {
    id: "EW-4079",
    title: "Street Litter after Market Day",
    category: "Overflowing Bin",
    location: "Marché Mboppi, Douala",
    coords: "4.0482° N, 9.7355° E",
    status: "Resolved",
    time: "Yesterday",
    reporter: "Claudine T.",
    description: "Post-market litter accumulation. Pickup completed and verified.",
    confidence: 89,
    crew: "Hysacam Crew #3",
  },
];

export const notifications = [
  { id: "n1", title: "Urgent: Market Bin Overflow (#EW-4092)", body: "Overflowing bin reported at Marché Central, Akwa. AI confidence 94%. Crew dispatch recommended.", time: "4 min ago", kind: "urgent" as const, unread: true, reportId: "EW-4092" },
  { id: "n2", title: "Citizen Reply on #EW-4088", body: "\"The water is rising, please hurry.\" — Marie L.", time: "19 min ago", kind: "reply" as const, unread: true, reportId: "EW-4088" },
  { id: "n3", title: "Cleanup Verified (#EW-4079)", body: "Hysacam Crew #3 marked the cleanup as resolved. Photo verification attached.", time: "1 hr ago", kind: "resolved" as const, unread: false, reportId: "EW-4079" },
  { id: "n4", title: "New Report: Illegal Dumping (#EW-4091)", body: "Construction debris reported on Rue Joffre, Bonanjo. Awaiting dispatch.", time: "25 min ago", kind: "new" as const, unread: true, reportId: "EW-4091" },
  { id: "n5", title: "Crew #7 En Route (#EW-4088)", body: "Crew accepted dispatch and is heading to Carrefour Elf, Bassa.", time: "45 min ago", kind: "info" as const, unread: false, reportId: "EW-4088" },
];

export const cities = [
  { city: "Douala", citizens: 18420, open: 86, crews: 14, resolved: 89.2 },
  { city: "Yaoundé", citizens: 15910, open: 72, crews: 12, resolved: 86.7 },
  { city: "Bafoussam", citizens: 5640, open: 24, crews: 5, resolved: 91.5 },
  { city: "Bamenda", citizens: 4320, open: 19, crews: 4, resolved: 84.1 },
  { city: "Limbe", citizens: 4100, open: 13, crews: 3, resolved: 93.0 },
];

export const statusTone: Record<ReportStatus, string> = {
  "Pending": "pill-orange",
  "In Progress": "pill-green",
  "Resolved": "pill-gray",
};

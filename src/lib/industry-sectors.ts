type Leaf = [label: string, industrySlug: string];

export type Sector = {
  id: string; label: string; slug: string; side: "left" | "right"; color: string; children: Leaf[];
  summary: string; challenges: string[]; measures: string[]; questions: string[]; example: string; care: string;
  /** How much each measure in `measureColumns` usually matters: 2 core, 1 useful, 0 rarely. */
  fit: number[];
};

export const measureColumns = ["Footfall", "Queues", "Occupancy", "Zone dwell", "Staff filtering", "Alerts"];

const all = (slug: string, names: string[]) => names.map((name): Leaf => [name, slug]);

export const sectors: Sector[] = [
  {
    id: "logistics", label: "Warehouses & Logistics", slug: "warehouses-logistics", side: "left", color: "#0a3d29",
    children: all("warehouses-logistics", ["Warehouses", "Distribution centres", "Trucking companies", "Logistics hubs", "Shipping terminals", "Cold storage facilities"]),
    summary: "Know how people move through docks, aisles and staging areas, and notice when an area that should be quiet is not.",
    challenges: ["Loading bays crowd at shift change", "Restricted aisles are hard to watch", "Many cameras, few people watching them"],
    measures: ["People entering each bay or aisle", "Occupancy of configured areas", "Time spent in loading zones", "Camera health across the site"],
    questions: ["When do the docks get busiest?", "Is anyone in an area that should be empty?", "Which entrance takes the most traffic?"],
    example: "A bay passes its occupancy limit as two trucks arrive together, and the shift lead is told while there is time to stagger unloading.",
    care: "It does not replace safety procedures or certified access control.",
    fit: [1, 0, 2, 1, 0, 2],
  },
  {
    id: "manufacturing", label: "Manufacturing & Factories", slug: "manufacturing", side: "left", color: "#14613f",
    children: all("manufacturing", ["Production floors", "Loading areas", "Restricted zones"]),
    summary: "See how busy each configured area of the floor is, and raise a flag when a restricted zone is entered.",
    challenges: ["Restricted zones rely on people noticing", "Congestion slows material movement", "Incidents are reviewed only after the fact"],
    measures: ["Entries into restricted zones", "People in each work area", "Activity by shift and hour", "Blocked or offline cameras"],
    questions: ["Who is busiest, which line or which area?", "How often is a restricted zone entered?", "How does activity differ between shifts?"],
    example: "Movement is seen in a marked zone during a break, and the supervisor receives an alert with the camera and time.",
    care: "Agree what is monitored with staff and their representatives, and follow local workplace law.",
    fit: [1, 0, 2, 1, 0, 2],
  },
  {
    id: "healthcare", label: "Healthcare", slug: "healthcare", side: "left", color: "#047857",
    children: all("healthcare", ["Hospital waiting areas", "Clinic receptions", "Pharmacies"]),
    summary: "Keep an eye on how crowded waiting areas and reception queues are, using totals and no patient identities.",
    challenges: ["Waiting rooms fill without warning", "Reception queues are judged by eye", "Busy hours shift through the week"],
    measures: ["Occupancy of waiting areas", "Queue length at desks", "Arrivals by hour and day", "Unattended counters"],
    questions: ["Is the waiting area nearing its limit?", "When should another desk open?", "Which days need more cover?"],
    example: "The pharmacy queue passes its limit after clinics finish, and a second counter is opened.",
    care: "Health settings are sensitive. Keep cameras away from treatment areas and take privacy advice first.",
    fit: [1, 2, 2, 0, 1, 2],
  },
  {
    id: "education", label: "Education", slug: "education", side: "left", color: "#3f6212",
    children: all("education", ["Campus entrances", "Libraries", "Canteens"]),
    summary: "Plan services around real use of entrances, libraries and canteens.",
    challenges: ["Canteen rushes are hard to plan for", "Library use is estimated by hand", "Entrances crowd between classes"],
    measures: ["Entries by hour", "Library seats area occupancy", "Canteen queue length", "Peak periods across the week"],
    questions: ["When is the canteen busiest?", "Is the library used in the evenings?", "Which gate needs staff?"],
    example: "Lunch queues peak at the same ten minutes each day, so break times are staggered.",
    care: "Extra care applies where children are filmed. Check consent, notices and law before switching anything on.",
    fit: [2, 2, 1, 1, 0, 1],
  },
  {
    id: "property", label: "Commercial & Real Estate", slug: "real-estate", side: "right", color: "#0f5f52",
    children: [["Smart buildings", "smart-buildings"], ["Sales galleries", "real-estate"], ["Office cafeterias", "office-cafeterias"], ["Banks", "banks"], ["Hotels", "hotels"]],
    summary: "Understand how lobbies, galleries, cafeterias and branches are actually used.",
    challenges: ["Space is leased and planned on guesses", "Visitors to sales galleries go uncounted", "Lobby and branch queues build unseen"],
    measures: ["Visitor counts by entrance", "Area occupancy", "Time spent at displays or models", "Queue length at desks"],
    questions: ["How full is each floor?", "How many visitors came after the launch?", "Which areas are underused?"],
    example: "A sales gallery compares weekend visits with the dates its adverts ran.",
    care: "Tenants, guests and staff should be told what is measured.",
    fit: [2, 2, 2, 1, 1, 1],
  },
  {
    id: "transport", label: "Transportation & Public Infrastructure", slug: "transportation", side: "right", color: "#1f7a4d",
    children: [["Airports", "airports"], ["Stations and terminals", "transportation"], ["Gas stations", "gas-stations"], ["Libraries & museums", "libraries-museums"], ["Worship spaces", "temples"]],
    summary: "Follow flow and crowding in places where many people arrive at once.",
    challenges: ["Crowding builds faster than staff can see", "Queues form at a few pinch points", "Peaks follow timetables and events"],
    measures: ["Flow through gates and doors", "Queue length at counters", "Occupancy against your limit", "Busy windows by hour"],
    questions: ["Where is the pressure right now?", "Which gate should open next?", "How did the festival day compare?"],
    example: "A concourse nears its limit before a departure, and staff redirect people to a second entrance.",
    care: "Occupancy is an estimate from camera views and not a legal or safety head count.",
    fit: [2, 2, 2, 1, 0, 2],
  },
  {
    id: "retail", label: "Retail & Shopping", slug: "retail-stores", side: "right", color: "#15803d",
    children: [["Retail stores", "retail-stores"], ["Supermarkets", "supermarkets"], ["Shopping malls", "shopping-malls"], ["Car showrooms", "car-showrooms"], ["Telecom stores", "telecom"], ["Duty-free", "duty-free"]],
    summary: "Connect the door, the floor and the till: who came in, where they paused and how long they waited.",
    challenges: ["Visits are not measured", "Staff trips inflate the count", "Queues are noticed late"],
    measures: ["Entries and exits", "Zone dwell and paths", "Queue length at billing", "Conversion where POS is connected"],
    questions: ["When are we busiest?", "Which displays stop people?", "How many visitors buy?"],
    example: "Traffic rises on Saturday afternoon but bills stay flat, so more trained staff are put on the floor.",
    care: "Conversion needs a compatible sales source and is an estimate.",
    fit: [2, 2, 1, 2, 2, 2],
  },
];

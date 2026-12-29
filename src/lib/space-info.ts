import {
  Anchor, Armchair, Banknote, BedDouble, BookOpen, Building2, Car, Church, Coffee, Container, Cross, Factory,
  Fuel, GraduationCap, HardHat, Hospital, KeyRound, Landmark, Library, PackageOpen, Pill, Plane, Route,
  School, ShoppingBag, ShoppingBasket, ShoppingCart, ShieldAlert, Smartphone, Snowflake, Stethoscope,
  TrainFront, Truck, Utensils, Warehouse, type LucideIcon,
} from "lucide-react";

export const sectorIcons: Record<string, LucideIcon> = {
  logistics: Warehouse, manufacturing: Factory, healthcare: Cross, education: GraduationCap,
  property: Building2, transport: TrainFront, retail: ShoppingBag,
};

/** Icon and one-line detail for each space on the wheel, keyed by its name. */
export const spaceInfo: Record<string, [LucideIcon, string]> = {
  "Warehouses": [Warehouse, "Movement through aisles and staging areas, with alerts for areas that should be empty."],
  "Distribution centres": [PackageOpen, "Busy bays and sorting areas by hour, so shifts can be planned."],
  "Trucking companies": [Truck, "Activity around yards and loading doors as vehicles arrive."],
  "Logistics hubs": [Route, "Which entrances and zones carry the most foot traffic."],
  "Shipping terminals": [Anchor, "People in marked work areas and near restricted edges."],
  "Cold storage facilities": [Snowflake, "Entries into cold rooms and how long areas stay occupied."],
  "Production floors": [HardHat, "People in each work area, compared across shifts."],
  "Loading areas": [Container, "Crowding at loading points before it slows material movement."],
  "Restricted zones": [ShieldAlert, "An alert with camera and time when someone enters a marked zone."],
  "Hospital waiting areas": [Hospital, "How full waiting areas are against your own limit, as totals only."],
  "Clinic receptions": [Stethoscope, "Queue length at the desk and arrivals by hour."],
  "Pharmacies": [Pill, "Counter queues, so a second window can open in time."],
  "Campus entrances": [School, "Entries by hour and which gate needs staff."],
  "Libraries": [BookOpen, "How much seating areas are used, including evenings."],
  "Canteens": [Utensils, "Lunch rush length and timing, to plan counters and breaks."],
  "Smart buildings": [Building2, "Floor and lobby occupancy to guide space planning."],
  "Sales galleries": [KeyRound, "Visitor counts and time spent at models and displays."],
  "Office cafeterias": [Coffee, "Peak meal times and counter queues."],
  "Banks": [Landmark, "Branch queues and waiting area occupancy."],
  "Hotels": [BedDouble, "Lobby and reception crowding through check-in peaks."],
  "Airports": [Plane, "Queues and flow at counters, gates and concourses."],
  "Stations and terminals": [TrainFront, "Crowding around timetable peaks and pinch points."],
  "Gas stations": [Fuel, "Visits to the shop and forecourt by hour."],
  "Libraries & museums": [Library, "Visitor totals and which rooms draw the longest stops."],
  "Worship spaces": [Church, "Occupancy and entry flow on festival and service days."],
  "Retail stores": [ShoppingBag, "Footfall, dwell by zone and billing queues."],
  "Supermarkets": [ShoppingCart, "Aisle traffic and checkout queues."],
  "Shopping malls": [ShoppingBasket, "Entrance counts and which wings get the visits."],
  "Car showrooms": [Car, "Walk-ins and time spent around each display car."],
  "Telecom stores": [Smartphone, "Waiting customers at counters and demo tables."],
  "Duty-free": [Banknote, "Passing traffic against those who step in and pause."],
};

export const fallbackIcon: LucideIcon = Armchair;

import {
  ArrowLeftRight, BadgeCheck, BellRing, Cable, CalendarRange, CalendarClock, ChartLine, ClipboardList,
  Clock, DoorOpen, FileText, Flame, Footprints, Gauge, GitFork, Hourglass, LayoutGrid, LineChart,
  MapPin, Megaphone, MonitorPlay, Route, Scale, Receipt, RefreshCw, Repeat, ShieldCheck,
  ShoppingBag, Signpost, Sparkles, Store, Target, Timer, TrendingUp, UserMinus,
  UserRound, Users, Percent, Activity, Map,
  type LucideIcon,
} from "lucide-react";

export type CapabilityNote = {
  /** Light, middle and dark shade of the capability's own colour. */
  shades: [string, string, string];
  /** Input, processing and output: a name and what happens there. */
  stages: [[string, string], [string, string], [string, string]];
  /** One card for each of the capability's four points, in the same order. */
  points: [LucideIcon, string][];
};

export const capabilityNotes: CapabilityNote[] = [
  { shades: ["#e4f6ec", "#8fd3ae", "#14603f"],
    stages: [["Entrance camera", "A view over the doorway from your existing CCTV."], ["Person detection and line crossing", "People are detected and counted as they cross a line you agree on."], ["Entry and exit counts", "Totals arrive by hour and day for each entrance."]],
    points: [[ArrowLeftRight, "Arrivals and departures are kept apart, so you can see flow in each direction."], [LineChart, "See how a morning differs from an evening, and a weekday from a weekend."], [UserMinus, "Where the view allows, staff trips are left out of the visitor count."], [Store, "Put locations side by side using the same counting rules."]] },
  { shades: ["#e1f3f1", "#86cbc3", "#0f5f58"],
    stages: [["Floor cameras", "Views that cover aisles, displays and departments."], ["Zone tracking", "Movement is followed between zones you draw, without identifying anyone."], ["Dwell heatmap", "Busy and quiet areas are shaded on your floor view."]],
    points: [[Flame, "Spot where visitors gather and which corners they miss."], [Timer, "Understand how long people stay before moving on."], [Footprints, "Follow the general direction of travel across the floor."], [BadgeCheck, "A view is checked on site before its insights are relied on."]] },
  { shades: ["#eef2ee", "#b4c2b8", "#3c4f44"],
    stages: [["RTSP / NVR streams", "Feeds from the cameras and recorders you already run."], ["Health checks", "Each stream is watched for dropouts and blocked views."], ["Status and alerts", "Your team hears about a problem and where it is."]],
    points: [[MonitorPlay, "Open any connected store from one screen."], [Activity, "See at a glance which cameras are online, degraded or offline."], [Cable, "Connects through standard stream and recorder setups where compatible."], [BellRing, "Alerts go to the people who can act on them."]] },
  { shades: ["#e8f1ea", "#9dc3a8", "#1f4d3a"],
    stages: [["Counts and POS export", "Visitor counts joined with sales records you provide."], ["Matched by store and hour", "Both sources are lined up on the same place and time."], ["Conversion estimate", "A clearer link between who came in and who bought."]],
    points: [[Receipt, "Compare traffic with bills to see where interest does not become a sale."], [Percent, "An estimate of the share of visits that end in a purchase."], [CalendarClock, "Summaries reach your team on the schedule you choose."], [Scale, "Judge stores fairly by looking at sales against their traffic."]] },
  { shades: ["#e6f7e9", "#97dca4", "#17692f"],
    stages: [["Overlapping views", "Cameras that together cover the route through the space."], ["Anonymous path tracking", "Movement is joined into routes, with no names or profiles."], ["Route map", "Common journeys are drawn on your floor plan."]],
    points: [[DoorOpen, "See how journeys begin at the door and where they finish."], [Route, "Find the routes most visitors choose, and the ones they skip."], [GitFork, "Learn which area people tend to go to next."], [ShieldCheck, "Journeys are summarised as totals, not tied to a person."]] },
  { shades: ["#f0f4de", "#c3d28a", "#4d5f1c"],
    stages: [["Zone drawing", "Mark displays, tables and departments on the camera view."], ["Dwell measurement", "Time spent inside each marked area is measured."], ["Display comparison", "Zones are compared so you can rearrange with evidence."]],
    points: [[Clock, "Know which zones hold attention and which are walked past."], [Sparkles, "See whether a new display makes people stop."], [Map, "Read the floor as warm and cool areas."], [ShoppingBag, "Where sales data is connected, set interest beside purchases."]] },
  { shades: ["#e2f4ea", "#7fc9a0", "#0a3d29"],
    stages: [["Billing camera", "A view of the counter and the space where people wait."], ["Queue area count", "People standing in the marked queue area are counted."], ["Threshold alert", "Staff are told when the line passes your limit."]],
    points: [[Users, "See how many are waiting without walking to the counter."], [Hourglass, "Learn when waiting tends to build through the week."], [BellRing, "You set the limit that should trigger a message."], [Target, "Decide where an extra counter or colleague helps most."]] },
  { shades: ["#e9f5f2", "#a7d5ca", "#2b6a5c"],
    stages: [["Entrance camera", "A clear view of how visitors arrive."], ["Group and category model", "People arriving together and broad categories are estimated where supported."], ["Aggregate mix only", "You see overall patterns, never a named individual."]],
    points: [[Users, "Count a family or group as a single visit where that suits you."], [UserRound, "Separate adults and children where the view and mode allow."], [ChartLine, "Look at broad trends over time, only where validated."], [ShieldCheck, "No visitor is named or given a profile."]] },
  { shades: ["#eaf4e2", "#aacf8a", "#2f5a1e"],
    stages: [["All detections", "Everyone the camera sees on the floor."], ["Staff filter", "Staff movement is set apart using an agreed method."], ["Clean visitor count", "Figures that better reflect real customers."]],
    points: [[UserMinus, "Keep colleagues from inflating your footfall."], [Repeat, "Repeat visits are filtered only where your privacy review approves it."], [CalendarRange, "Plan rotas around the hours that are really busy."], [ClipboardList, "Give managers a practical cue for the day's plan."]] },
  { shades: ["#e3f1ec", "#8cc4b0", "#104e43"],
    stages: [["Door counts", "Every entrance and exit that serves the space."], ["Entries matched with exits", "The difference estimates how many are inside."], ["Occupancy against capacity", "A live view set beside the limit you choose."]],
    points: [[Gauge, "Know how full a space is as the day goes on."], [Scale, "Set your own limit and see when you approach it."], [MapPin, "Check several sites without phoning round."], [Signpost, "Feed a door sign where compatible hardware is available."]] },
  { shades: ["#edf6ef", "#b9dcc4", "#35704f"],
    stages: [["Store counts", "Traffic already being measured at each location."], ["Campaign date range", "You mark when a promotion or local advert ran."], ["Before and during view", "Visits in the campaign period are set beside earlier ones."]],
    points: [[TrendingUp, "See how traffic moves at each store."], [CalendarRange, "Compare a campaign week with a normal one."], [MapPin, "Find which areas responded and which did not."], [Megaphone, "Use what you learn to plan the next campaign."]] },
  { shades: ["#eef1f0", "#aebbb6", "#24352f"],
    stages: [["Every connected store", "Locations reporting into the same platform."], ["Same definitions", "Counting rules and periods are kept consistent."], ["Ranked comparison", "Stores are ordered so good practice can be shared."]],
    points: [[Store, "Set any location beside the rest of the estate."], [RefreshCw, "Notice repeating busy periods and plan ahead for them."], [LayoutGrid, "Read every store through the same screens."], [FileText, "Summaries arrive without anyone assembling them."]] },
];


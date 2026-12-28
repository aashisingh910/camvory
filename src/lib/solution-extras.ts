export type SolutionExtra = {
  overview: string[];
  questions: string[];
  kpis: { label: string; note: string }[];
  steps: { title: string; text: string }[];
  considerations: string[];
};

export const generic = (what: string) => [
  { title: "Review your camera views", text: `We check which existing CCTV views suit ${what}, such as entrances, aisles, counters or queue areas.` },
  { title: "Configure zones and lines", text: "Counting lines, zones and queue areas are drawn on the views you already have. No new hardware is required." },
  { title: "Validate on site", text: "Counts are compared with a manual check on your premises before your team relies on them." },
  { title: "Go live and review", text: "Dashboards, alerts and scheduled summaries start running, and settings are tuned as you learn." },
];

const k = (label: string, note: string) => ({ label, note });

export const solutionExtras: Record<string, SolutionExtra> = {
  /* ------------------------------- use cases ------------------------------- */
  "footfall-analytics": {
    overview: [
      "Footfall is the starting point for almost every retail decision, yet many sites still rely on a manual tally or a door counter that covers a single entrance. CAMVORY AI counts people from the CCTV views you already have, so each entrance can be measured without new devices.",
      "Counts are anonymous. The system works with movement across a line or zone, and it does not need to identify who a person is.",
    ],
    questions: ["When are we busiest, hour by hour and day by day?", "How many people enter compared with last week?", "Which entrance carries the most traffic?", "Are staffing levels matched to arrivals?"],
    kpis: [k("Entries and exits", "Per entrance, per hour"), k("Peak period", "Busiest hour and day"), k("Week-on-week change", "Compared with the previous period"), k("Entrance share", "Traffic split between doors")],
    steps: generic("counting"),
    considerations: ["Accuracy depends on camera angle, lighting and crowding, which is why we validate on site.", "Staff can be filtered out where the camera view allows it.", "Entrances with several doors may need more than one view."],
  },
  "heatmaps-dwell": {
    overview: [
      "A heatmap shows where people spend time on the floor, and dwell shows how long they stay in a zone. Together they separate areas that draw attention from areas people simply walk through.",
      "Teams use this to judge display changes, promotions and layout moves with evidence instead of instinct, then compare before and after.",
    ],
    questions: ["Which zones hold attention and which are passed by?", "Did the new display change how long people stay?", "What route do most visitors take through the floor?", "Where does traffic drop off?"],
    kpis: [k("Zone activity", "Relative time spent per zone"), k("Average dwell", "Time spent in a zone"), k("Path share", "Most common routes"), k("Before / after", "Change around a layout move")],
    steps: generic("heatmaps and dwell"),
    considerations: ["Behaviour insights such as heatmaps and dwell are shown where camera views support them.", "Overhead or high-angle views give the clearest zone data.", "Zones are configured with your team so they match how you think about the floor."],
  },
  "queue-occupancy": {
    overview: [
      "Long waits cost sales and goodwill, and crowding becomes a safety question. CAMVORY AI watches queue areas and spaces you configure, then raises a flag when a threshold you set is crossed.",
      "The aim is to give teams time to act while the busy period is still happening, such as opening another lane or redirecting staff.",
    ],
    questions: ["How long is the queue right now?", "Is a configured area close to its occupancy limit?", "When do waits usually build?", "How quickly did we respond to the last peak?"],
    kpis: [k("Queue length", "People in a configured queue area"), k("Occupancy", "People in a space against a limit"), k("Threshold alerts", "When a limit is crossed"), k("Peak windows", "When pressure usually builds")],
    steps: generic("queue and occupancy"),
    considerations: ["Queue areas must be configured and kept clear of unrelated foot traffic.", "Alert thresholds are set by you and can be changed any time.", "Occupancy figures are estimates from the camera view, not a legal head count."],
  },
  "multi-store-view": {
    overview: [
      "Running several locations means comparing sites that differ in size, layout and opening hours. CAMVORY AI brings every location into one platform so you can see them side by side.",
      "It also shows camera health centrally, so a site with a blocked or offline camera is noticed quickly instead of at month-end.",
    ],
    questions: ["Which stores perform above and below the average?", "Are peak periods the same across locations?", "Which cameras are offline?", "What did the best store do differently?"],
    kpis: [k("Store ranking", "Footfall and dwell by location"), k("Peak alignment", "Busy periods across sites"), k("Camera status", "Online, offline or degraded"), k("Report schedule", "Summaries sent to owners")],
    steps: generic("a multi-store rollout"),
    considerations: ["Stores are compared fairly only when counting is validated at each site.", "A pilot at one or two stores is a sensible way to start.", "Scheduled summaries can go to leaders without a dashboard login."],
  },
  "traffic-index": {
    overview: [
      "A quiet week can be your store's problem or something every location is feeling. The traffic index reads each connected site against the average of your own sites, so the two are easier to tell apart.",
      "It compares only the locations you have connected. It is not a market or industry benchmark, and it cannot tell you how other businesses are doing.",
    ],
    questions: ["Is this store down, or are all of them?", "Which sites are above or below your own average?", "Which site changed most since last week?", "Where should someone look first?"],
    kpis: [k("Site index", "Each site against your average"), k("Week on week", "Movement since last week"), k("Outliers", "Sites far from the rest"), k("Estate trend", "All sites together")],
    steps: generic("a traffic index"),
    considerations: ["At least a few connected sites are needed for the average to mean much.", "Counting should be validated at each site before sites are compared.", "Opening hours, holidays and closures affect the index and should be noted."],
  },
  "gender-age-recognition": {
    overview: ["Knowing who visits helps with range, staffing and campaigns. CAMVORY AI can estimate age band and gender as totals, where camera views support it and results are validated.", "No one is identified and no named profile is built."],
    questions: ["What is the visitor mix by hour?", "Does it differ between stores?", "Did a campaign change who came?", "Which entrance draws which mix?"],
    kpis: [k("Age-band share", "Estimated, in totals"), k("Gender mix", "Estimated, in totals"), k("Mix by hour", "How it shifts"), k("Campaign change", "Before and during")],
    steps: generic("visitor mix"),
    considerations: ["Check local law and post notices before switching this on.", "Estimates are not suitable for decisions about individuals.", "Views and lighting affect quality, so validate on site."],
  },
  "storefront-analytics": {
    overview: ["A window is meant to turn passers-by into visitors, yet most teams never measure it. With a view of the frontage, CAMVORY AI compares people passing, stopping and entering.", "That makes a display change something you can test."],
    questions: ["How many people pass?", "How many stop?", "How many come in?", "Did the new window help?"],
    kpis: [k("Passers-by", "Along the frontage"), k("Window stops", "Pauses at the display"), k("Capture rate", "Entries from passers-by"), k("Change", "Before and after")],
    steps: generic("storefront measurement"),
    considerations: ["The camera must see the frontage and doorway.", "Weather and street events affect traffic.", "Check rules for filming public space."],
  },
  "real-time-occupancy": {
    overview: ["Knowing how full a space is helps with comfort, safety and staffing. CAMVORY AI keeps a running count from your entrance views and warns as you near your own limit.", "Teams can check it from a phone, tablet or laptop."],
    questions: ["How many are inside now?", "Are we near our limit?", "When are we fullest?", "Which site is busiest?"],
    kpis: [k("Inside now", "Entries minus exits"), k("Limit alerts", "Approaching your threshold"), k("Peak occupancy", "Highest of the day"), k("Areas", "By space")],
    steps: generic("occupancy"),
    considerations: ["Every entrance and exit needs to be covered.", "The figure is an estimate, not a legal head count.", "Reset and validate regularly."],
  },
  "staff-exclusion": {
    overview: ["Your team crosses the entrance all day. If each trip counts as a customer, footfall looks higher and conversion looks lower than it is.", "CAMVORY AI filters staff where the camera view and setup allow, and the result should be checked on site."],
    questions: ["How much of our count is staff?", "What is customer footfall?", "How does conversion change without staff?", "Is the filtering holding up?"],
    kpis: [k("Raw entries", "Everyone counted"), k("Staff trips", "Filtered where possible"), k("Customer entries", "What remains"), k("Filtered share", "Watch for jumps")],
    steps: generic("staff filtering"),
    considerations: ["Filtering is not perfect and depends on the view.", "Validate with manual checks.", "Tell staff what is measured."],
  },
  "sales-context": {
    overview: [
      "Footfall alone tells you how many people arrived. Put it next to sales and you can estimate how many of them bought, which is the number that links the store to revenue.",
      "Where a compatible POS or sales source is available, CAMVORY AI lines the two up by period, so campaigns and layout changes can be judged on outcomes.",
    ],
    questions: ["What share of visitors buy?", "Did the campaign lift footfall, sales, or both?", "Which hours have traffic but weak sales?", "How does conversion compare across stores?"],
    kpis: [k("Footfall vs sales", "Side by side by period"), k("Conversion estimate", "Transactions per visitor"), k("Campaign change", "Before and after a promotion"), k("Gap hours", "High traffic, low sales")],
    steps: generic("sales context"),
    considerations: ["Requires a compatible POS or sales data source.", "Conversion is an estimate and depends on how transactions map to visitors.", "Group visits and staff can affect the ratio, so definitions are agreed up front."],
  },

  /* --------------------------------- roles --------------------------------- */
  operations: {
    overview: ["Operations teams carry the daily pressure of staffing, queues and cover across shifts. They need to see demand as it happens, not in a report a week later.", "CAMVORY AI gives them peak-hour and occupancy views for rosters and live queue thresholds for the shop floor."],
    questions: ["Do rosters follow real demand?", "Where are waits building right now?", "Which store needs help today?", "Are all cameras working?"],
    kpis: [k("Hourly demand", "Arrivals by hour"), k("Queue alerts", "Threshold crossings"), k("Occupancy", "Against a set limit"), k("Camera health", "Across locations")],
    steps: generic("operations"),
    considerations: ["Rostering views improve as more weeks of data build up.", "Alert thresholds are tuned with store managers."],
  },
  merchandising: {
    overview: ["Merchandising decisions are often made on instinct because it is hard to see what customers do on the floor. Zone views make it visible.", "Heatmaps, dwell comparisons and paths show how a display or layout change affects behaviour."],
    questions: ["Which displays stop people?", "Did the new layout change the route?", "Which zones are underused?", "Where should a promotion go?"],
    kpis: [k("Zone dwell", "Time by display area"), k("Path share", "Routes through the floor"), k("Before / after", "Around a change"), k("Cold zones", "Areas with low activity")],
    steps: generic("merchandising"),
    considerations: ["Compare like periods, such as the same weekday, when judging a change.", "Display-level insight depends on the camera view."],
  },
  "marketing-growth": {
    overview: ["Marketing can count clicks and impressions online, but local campaigns often end at the shop door. Footfall closes that gap.", "With a connected sales source, teams can also see how visits turn into transactions."],
    questions: ["Did the campaign bring more people in?", "Is conversion improving?", "Which stores respond best?", "When should offers run?"],
    kpis: [k("Campaign footfall", "Visits around a campaign"), k("Conversion estimate", "Where POS is connected"), k("Store comparison", "Results by location"), k("Best hours", "When visitors arrive")],
    steps: generic("marketing"),
    considerations: ["Attribution is indicative. Footfall shows that people came, not why.", "Conversion needs a compatible sales source."],
  },
  "owners-leaders": {
    overview: ["Owners and leaders want a clear picture across the estate without joining every store call. They also want to know the camera investment is working for them.", "CAMVORY AI reuses existing CCTV and delivers scheduled summaries and a store comparison in one place."],
    questions: ["How are all our sites doing?", "Where should we invest or intervene?", "Are we using the cameras we already own?", "What changed this month?"],
    kpis: [k("Estate overview", "Footfall across sites"), k("Store comparison", "Ranked by activity"), k("Scheduled summaries", "Weekly or monthly"), k("Rollout status", "Cameras live per site")],
    steps: generic("an estate-wide view"),
    considerations: ["No rip-and-replace is needed, which keeps the starting cost low.", "Start with a pilot, then expand."],
  },

  /* ------------------------------- industries ------------------------------ */
  fashion: {
    overview: ["Fashion stores win or lose on display, fitting rooms and checkout. Customers browse racks, queue for fitting rooms, then decide at the till.", "Zone dwell and queue awareness help teams see which racks pull people in and where waiting loses them."],
    questions: ["Which racks and tables stop people?", "When do fitting rooms back up?", "Is the entrance traffic matched by staff?", "Did the new window change walk-ins?"],
    kpis: [k("Rack dwell", "Time at key displays"), k("Fitting queue", "People waiting"), k("Entrance counts", "By hour"), k("Window effect", "Walk-ins around changes")],
    steps: generic("a fashion store"),
    considerations: ["Fitting rooms are not filmed. Queue areas outside them are measured.", "Seasonal sales and launches create peaks worth planning for."],
  },
  jewellery: {
    overview: ["Jewellery is a considered purchase, so attention and assistance matter more than volume. A visitor who waits at a counter with nobody to help may simply leave.", "Counter dwell and staff cover show which counters hold attention and whether someone is there to serve."],
    questions: ["Which counters hold attention?", "Are counters left uncovered at peak?", "When do visitors arrive?", "How long do people stay?"],
    kpis: [k("Counter dwell", "Time at each counter"), k("Peak hours", "Busiest periods"), k("Staff cover", "Assistants against demand"), k("Visit length", "Time in store")],
    steps: generic("a jewellery showroom"),
    considerations: ["Analytics are anonymous and do not identify customers.", "Counter views need a clear camera angle."],
  },
  furniture: {
    overview: ["Furniture showrooms are large, with room scenes that visitors wander between. It is hard to tell which scenes draw people and which are skipped.", "Path and browse-time views reveal the routes people take and where they linger."],
    questions: ["Which room scenes attract visitors?", "How long do people browse?", "Where do visitors turn back?", "Is the entrance busy when staff are away?"],
    kpis: [k("Zone paths", "Routes through the floor"), k("Browse time", "Time per scene"), k("Footfall", "Arrivals by hour"), k("Quiet zones", "Scenes passed by")],
    steps: generic("a furniture showroom"),
    considerations: ["Large floors may need several camera views.", "Visits are longer, so dwell figures are higher than in a grocery setting."],
  },
  supermarkets: {
    overview: ["Supermarkets have high volumes and thin patience at checkout. Queues form fast, and the aisles feeding them are hard to read.", "Aisle-flow and queue views help teams open lanes and move staff before waits build."],
    questions: ["Which aisles are busiest?", "When do queues build?", "How many lanes do we need open?", "How do weekends differ from weekdays?"],
    kpis: [k("Aisle flow", "Traffic by aisle"), k("Queue length", "At checkout"), k("Peak hours", "By day"), k("Entrance counts", "Arrivals")],
    steps: generic("a supermarket"),
    considerations: ["Queue areas must be defined clearly at each checkout bank.", "Busy trolleys and crowding can reduce accuracy, which is why we validate."],
  },
  "shopping-malls": {
    overview: ["Malls have many entrances, several floors and tenants who all want to know how many people pass. Counting at that scale by hand is not practical.", "Entrance, floor-flow and occupancy views give management and tenants a shared picture."],
    questions: ["Which entrances carry the most traffic?", "How does flow move between floors?", "When is the mall at capacity?", "Where should events and promotions go?"],
    kpis: [k("Entrance counts", "By door"), k("Floor flow", "Between levels"), k("Occupancy", "Against capacity"), k("Peak windows", "Day and hour")],
    steps: generic("a shopping mall"),
    considerations: ["Large footprints are best rolled out in phases.", "Shared data with tenants should follow your agreements."],
  },
  exhibitions: {
    overview: ["Exhibitions concentrate thousands of visitors into a few days. Organisers and exhibitors both want to know which halls and stands drew people.", "Hall-flow and stand-dwell views show crowding as it happens and interest after the event."],
    questions: ["Which halls are busiest?", "Which stands hold attention?", "When does crowding peak?", "How should we plan the next event?"],
    kpis: [k("Hall flow", "Movement between halls"), k("Stand dwell", "Time at stands"), k("Crowding", "Against capacity"), k("Entry peaks", "By time")],
    steps: generic("an exhibition"),
    considerations: ["Temporary venues may need temporary cameras or existing venue CCTV.", "Set-up time is short, so plan before the event."],
  },
  temples: {
    overview: ["Temples see sharp peaks on festivals and weekends, with queues that are difficult to judge by eye. Safety and calm flow matter.", "Anonymous occupancy and queue-flow views help teams manage entry and spot crowding early."],
    questions: ["How full is the premises right now?", "How long is the queue?", "When do festival peaks start?", "Is entry flowing evenly?"],
    kpis: [k("Occupancy", "Against a set limit"), k("Queue flow", "Movement along the line"), k("Entry peaks", "By time"), k("Alerts", "When limits are crossed")],
    steps: generic("a temple"),
    considerations: ["Analytics are anonymous and do not identify worshippers.", "Occupancy figures are estimates and do not replace official crowd-safety measures."],
  },
};

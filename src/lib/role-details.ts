export type RoleDetail = {
  stats: { label: string; value: number; suffix?: string; step?: number }[];
  features: { title: string; text: string }[];
  day: { when: string; see: string; act: string }[];
  playbook: { situation: string; signal: string; action: string }[];
};

export const roleDetails: Record<string, RoleDetail> = {
  operations: {
    stats: [{ label: "Inside now", value: 94, step: 2 }, { label: "Queue at billing", value: 4, step: 1 }, { label: "Cameras live", value: 22 }, { label: "Visitors today", value: 1284, step: 3 }],
    features: [
      { title: "Peak-hour planning", text: "See arrivals by hour and day so rosters follow demand instead of habit." },
      { title: "Queue thresholds", text: "Set a limit for each counter and hear when it is passed, while there is still time to open another." },
      { title: "Occupancy watch", text: "Know how full a space is against the limit you set." },
      { title: "Unattended counters", text: "Spot visitors waiting where nobody is available to help." },
      { title: "Camera health", text: "Find offline, blocked or moved cameras before their numbers mislead you." },
      { title: "Multi-site view", text: "Check every branch from one screen and help the one that needs it first." },
    ],
    day: [
      { when: "Opening", see: "Camera status and yesterday's peaks", act: "Fix any dark feed and confirm the roster for busy hours." },
      { when: "Midday", see: "Live occupancy and queue length", act: "Move a colleague to billing before the lunch rush builds." },
      { when: "Evening", see: "Queue alerts and counter cover", act: "Open an extra lane and delay restocking until the floor is calm." },
      { when: "Weekly", see: "Hourly demand against staffing", act: "Shift hours from quiet slots to busy ones." },
    ],
    playbook: [
      { situation: "The queue is growing", signal: "A queue area passes its threshold.", action: "Open another counter or move a trained colleague to billing." },
      { situation: "The floor feels crowded", signal: "Occupancy approaches your limit.", action: "Put staff at the entrance and clear narrow aisles." },
      { situation: "A count looks wrong", signal: "One camera reports far below its usual level.", action: "Check the view for a blocked or moved camera, then recount by hand." },
    ],
  },
  merchandising: {
    stats: [{ label: "Zones tracked", value: 18 }, { label: "Avg dwell (sec)", value: 312, step: 4 }, { label: "Stops at new display", value: 146, step: 2 }, { label: "Cold zones", value: 3 }],
    features: [
      { title: "Zone heatmaps", text: "See which parts of the floor draw people and which are passed by." },
      { title: "Dwell comparisons", text: "Compare the time spent at displays, counters and racks." },
      { title: "Journey paths", text: "Follow anonymous routes to understand the order people explore the floor." },
      { title: "Before and after", text: "Measure the same days either side of a layout change." },
      { title: "Window effect", text: "Compare people passing with people entering after a window change." },
      { title: "Store comparison", text: "Find the layout that works in one branch and try it in another." },
    ],
    day: [
      { when: "Plan", see: "Cold zones and popular routes", act: "Choose one display to move and write down what you expect." },
      { when: "Set", see: "A baseline for the zone", act: "Change one thing only, keeping price and staffing steady." },
      { when: "Watch", see: "Dwell and visits after the change", act: "Note weather, offers or events that could distort the result." },
      { when: "Decide", see: "Like-for-like comparison", act: "Keep it, roll it out or put it back." },
    ],
    playbook: [
      { situation: "A display is ignored", signal: "Traffic passes it with very little dwell.", action: "Move it to a busier route or change its height and lighting." },
      { situation: "People stop but do not buy", signal: "High dwell with weak sales for that section.", action: "Check stock, pricing labels and whether help is nearby." },
      { situation: "One side of the floor is quiet", signal: "Paths turn away early.", action: "Place a destination product at the far end and recheck the route." },
    ],
  },
  "marketing-growth": {
    stats: [{ label: "Campaign visits", value: 3842, step: 6 }, { label: "Passers-by", value: 9820, step: 11 }, { label: "Entry rate", value: 31, suffix: "%" }, { label: "Best hour", value: 18, suffix: ":00" }],
    features: [
      { title: "Campaign footfall", text: "Compare visits before, during and after a campaign on the same weekdays." },
      { title: "Storefront capture", text: "See how many passers-by stop and enter." },
      { title: "Conversion context", text: "Where a compatible sales source is connected, compare visits with transactions." },
      { title: "Visitor mix", text: "Aggregate age-band and gender estimates where views support them. No one is identified." },
      { title: "Best time to run offers", text: "Time promotions for the hours when people are already nearby." },
      { title: "Store-by-store results", text: "See which locations respond to the same campaign." },
    ],
    day: [
      { when: "Before", see: "Baseline visits and entry rate", act: "Pick comparison weeks and note known events." },
      { when: "Launch", see: "Live arrivals by hour", act: "Make sure stores are staffed for the response." },
      { when: "During", see: "Differences between locations", act: "Shift effort towards the stores responding best." },
      { when: "After", see: "Visits and conversion against baseline", act: "Report what moved, and what may have been coincidence." },
    ],
    playbook: [
      { situation: "Footfall rose but sales did not", signal: "More visits with flat transactions.", action: "Check offer clarity, stock and staffing on the floor." },
      { situation: "The window is not pulling people in", signal: "Many pass, few enter.", action: "Simplify the message and compare the entry rate for two weeks." },
      { situation: "Only some stores responded", signal: "Uneven lift across locations.", action: "Compare local timing, signage and how teams presented the offer." },
    ],
  },
  "owners-leaders": {
    stats: [{ label: "Sites in view", value: 12 }, { label: "Visitors this week", value: 48210, step: 14 }, { label: "Cameras live", value: 134 }, { label: "Sites needing help", value: 2 }],
    features: [
      { title: "Estate overview", text: "One picture of footfall and activity across every location." },
      { title: "Store comparison", text: "Read each site against your own average, not just raw totals." },
      { title: "Scheduled summaries", text: "Receive a weekly or monthly picture without asking each store." },
      { title: "Existing cameras reused", text: "Get more from the CCTV you already paid for." },
      { title: "Rollout status", text: "See which sites are connected and which cameras are live." },
      { title: "From anywhere", text: "Review on a phone, tablet or laptop without visiting the store." },
    ],
    day: [
      { when: "Monday", see: "Last week across all sites", act: "Choose the two stores that need a conversation." },
      { when: "Midweek", see: "Alerts that keep repeating", act: "Fix the cause, such as cover at one counter or one hour." },
      { when: "Month end", see: "Trends and comparisons", act: "Decide where to invest, train or change layout." },
      { when: "Quarter", see: "What the pilot changed", act: "Expand to the next group of sites or adjust the plan." },
    ],
    playbook: [
      { situation: "One store is falling behind", signal: "Its conversion drops while footfall holds.", action: "Ask what changed there: staffing, stock or layout." },
      { situation: "Deciding where to expand", signal: "Sites differ widely in demand by hour.", action: "Start with the locations where better timing has most to give." },
      { situation: "Is the investment working?", signal: "Alerts, queue waits and conversion over time.", action: "Agree the measures up front and review them monthly." },
    ],
  },
  "traffic-index": {
    stats: [{ label: "Sites compared", value: 5 }, { label: "Your average", value: 100 }, { label: "Visitors this week", value: 18460, step: 9 }],
    features: [
      { title: "Own-estate index", text: "Each connected site is scored against the average of your sites, where 100 is average." },
      { title: "Site ranking", text: "See which locations sit above and below the rest without comparing raw totals by eye." },
      { title: "Week-on-week movement", text: "Spot the site that changed, even if its total still looks healthy." },
      { title: "Outlier flags", text: "A site far from the others is marked for a closer look." },
      { title: "Trend view", text: "Follow a site's index over weeks to separate a blip from a drift." },
      { title: "Camera check", text: "Rule out an offline or blocked camera before reading a drop as lost visitors." },
    ],
    day: [
      { when: "Monday", see: "Last week's index for every site", act: "Pick the one or two sites that moved most." },
      { when: "Check", see: "Camera status and opening hours", act: "Rule out closures and dark feeds first." },
      { when: "Discuss", see: "The site against its own history", act: "Ask the manager what changed locally." },
      { when: "Month end", see: "Index trend across the estate", act: "Decide where support or investment goes." },
    ],
    playbook: [
      { situation: "One site drops alone", signal: "Its index falls while the others hold.", action: "Check cameras, then look for local causes such as works or a new neighbour." },
      { situation: "Every site is down", signal: "Totals fall but index values barely move.", action: "Treat it as estate-wide and look at season, weather or campaign timing." },
      { situation: "One site pulls ahead", signal: "Its index rises for several weeks.", action: "Find out what it does differently and try that at one other site." },
    ],
  },
  "sales-context": {
    stats: [{ label: "Visitors today", value: 1284, step: 3 }, { label: "Bills today", value: 242, step: 1 }, { label: "Conversion (est.)", value: 19, suffix: "%" }],
    features: [
      { title: "Footfall vs sales", text: "Line up visitors and transactions for the same hours and days." },
      { title: "Conversion estimate", text: "See roughly what share of visits end in a bill." },
      { title: "Gap hours", text: "Find busy hours where sales do not follow the traffic." },
      { title: "Campaign before and after", text: "Check whether an offer changed visits, sales or both." },
      { title: "Store comparison", text: "Compare conversion across sites that use the same definitions." },
      { title: "Cleaner counts", text: "Filter staff movement where camera views allow, so the ratio is closer to real visitors." },
    ],
    day: [
      { when: "Morning", see: "Yesterday's visitors and bills", act: "Note the hours with the widest gap." },
      { when: "Peak", see: "Traffic building against cover", act: "Keep trained staff on the floor, not only at billing." },
      { when: "Weekly", see: "Conversion by day and hour", act: "Adjust rosters or offers for weak slots." },
      { when: "Campaign", see: "The same days before and during", act: "Judge the offer on visits and sales together." },
    ],
    playbook: [
      { situation: "Busy but not selling", signal: "Visitors rise while bills stay flat.", action: "Check staff availability, stock and queue length in those hours." },
      { situation: "Fewer visitors, same sales", signal: "Footfall falls but conversion rises.", action: "Look at how to bring people in; the floor is converting well." },
      { situation: "The ratio looks odd", signal: "Conversion jumps or exceeds what is plausible.", action: "Confirm the sales feed is complete and the entrance camera is working." },
    ],
  },
  "footfall-analytics": {
    stats: [{"label": "Visitors today", "value": 1284, "step": 3}, {"label": "Entrances", "value": 3}, {"label": "Busiest hour", "value": 18, "suffix": ":00"}],
    features: [{"title": "Entrance counting", "text": "Count entries and exits on lines drawn over your existing camera views."}, {"title": "Peak hours", "text": "See arrivals by hour and by day."}, {"title": "Entrance share", "text": "Know which door carries the most traffic."}, {"title": "Week on week", "text": "Compare like days without keeping manual tallies."}, {"title": "Staff filtering", "text": "Reduce staff movement in the count where the view allows."}, {"title": "Anonymous counts", "text": "Movement is counted; nobody needs to be identified."}],
    day: [{"when": "Opening", "see": "Yesterday's totals and camera status", "act": "Fix any dark entrance view before the day builds."}, {"when": "Midday", "see": "Arrivals against the usual level", "act": "Adjust floor cover for the next hours."}, {"when": "Closing", "see": "The day's peak and total", "act": "Note anything unusual, such as weather or events."}, {"when": "Weekly", "see": "Hours and days compared", "act": "Plan rosters and deliveries around real arrivals."}],
    playbook: [{"situation": "Arrivals are far below usual", "signal": "An entrance counts much less than the same day last week.", "action": "Check the camera view first, then look for local causes."}, {"situation": "One door dominates", "signal": "Entrance share leans heavily to one side.", "action": "Put welcome cover and key displays near that door."}, {"situation": "The peak has moved", "signal": "The busiest hour shifts over several weeks.", "action": "Change breaks and replenishment to match."}],
  },
  "heatmaps-dwell": {
    stats: [{"label": "Zones tracked", "value": 18}, {"label": "Avg dwell (sec)", "value": 312, "step": 4}, {"label": "Cold zones", "value": 3}],
    features: [{"title": "Zone heatmaps", "text": "See where visitors spend time and where they pass through."}, {"title": "Dwell comparisons", "text": "Compare time spent across displays and areas."}, {"title": "Path mapping", "text": "Understand the common order of routes through the floor."}, {"title": "Before and after", "text": "Measure like periods around a layout change."}, {"title": "Custom zones", "text": "Draw zones to match how your team talks about the floor."}, {"title": "Anonymous by design", "text": "Activity is aggregated, not tied to a person."}],
    day: [{"when": "Plan", "see": "Cold zones and busy routes", "act": "Pick one change to test."}, {"when": "Set", "see": "A baseline for that zone", "act": "Change one thing and note the date."}, {"when": "Watch", "see": "Dwell after the change", "act": "Record offers or events that could skew it."}, {"when": "Decide", "see": "Like-for-like comparison", "act": "Keep, roll out or reverse."}],
    playbook: [{"situation": "A zone is passed by", "signal": "Low dwell despite nearby traffic.", "action": "Try a new position, sightline or lighting."}, {"situation": "Crowding in one aisle", "signal": "One zone is much busier than its neighbours.", "action": "Widen the space or spread popular lines."}, {"situation": "A change had no effect", "signal": "Dwell looks the same before and after.", "action": "Run longer, or test a bigger change."}],
  },
  "queue-occupancy": {
    stats: [{"label": "In queue now", "value": 9, "step": 1}, {"label": "Counters watched", "value": 4}, {"label": "Alerts today", "value": 6}],
    features: [{"title": "Queue thresholds", "text": "Set a limit on each configured queue area."}, {"title": "Occupancy view", "text": "See how full a space is against your limit."}, {"title": "Alerts", "text": "Hear when a limit is crossed, while it can still be fixed."}, {"title": "Peak windows", "text": "Learn when waits usually build."}, {"title": "Unattended counters", "text": "Notice people waiting with nobody available."}, {"title": "Response review", "text": "Look back at how quickly peaks were handled."}],
    day: [{"when": "Opening", "see": "Yesterday's alert times", "act": "Confirm cover for those hours."}, {"when": "Midday", "see": "Queue length by counter", "act": "Open a lane before the line spills over."}, {"when": "Evening", "see": "Occupancy and waits together", "act": "Hold restocking until the floor is calm."}, {"when": "Weekly", "see": "Repeat alert windows", "act": "Change rosters where alerts cluster."}],
    playbook: [{"situation": "A queue passes its limit", "signal": "A counter shows more people than you allow.", "action": "Open another counter or move a trained colleague."}, {"situation": "Alerts fire too often", "signal": "The same area alerts many times with short waits.", "action": "Review the threshold and the area drawn."}, {"situation": "A space is nearly full", "signal": "Occupancy approaches your limit.", "action": "Manage the entrance and clear pinch points."}],
  },
  "multi-store-view": {
    stats: [{"label": "Sites connected", "value": 5}, {"label": "Cameras online", "value": 46}, {"label": "Visitors this week", "value": 18460, "step": 9}],
    features: [{"title": "One screen", "text": "See every connected location together."}, {"title": "Store benchmarking", "text": "Compare footfall and dwell across sites."}, {"title": "Camera status", "text": "Spot offline or blocked feeds centrally."}, {"title": "Scheduled reports", "text": "Send summaries to owners and area managers."}, {"title": "Consistent rules", "text": "Count the same way at each site so comparisons hold."}, {"title": "Shared practice", "text": "Try what works in one store at another."}],
    day: [{"when": "Morning", "see": "Status of all sites", "act": "Deal with offline cameras first."}, {"when": "Midday", "see": "Which stores are busy", "act": "Offer help where it is needed."}, {"when": "Weekly", "see": "Ranking and movement", "act": "Pick one site to discuss."}, {"when": "Month end", "see": "Estate trends", "act": "Decide where to invest."}],
    playbook: [{"situation": "A site falls behind", "signal": "It ranks lower for several weeks.", "action": "Check cameras and hours, then visit."}, {"situation": "A camera goes offline", "signal": "A feed stops sending.", "action": "Ask the site to restore it and note the gap."}, {"situation": "One store does better", "signal": "It beats similar sites consistently.", "action": "Find the practice and trial it elsewhere."}],
  },
  "gender-age-recognition": {
    stats: [{"label": "Visitors today", "value": 1284, "step": 3}, {"label": "Age bands", "value": 5}, {"label": "Views in use", "value": 3}],
    features: [{"title": "Age-band trends", "text": "Estimated age bands shown as totals."}, {"title": "Gender mix", "text": "An aggregate estimate where views support it."}, {"title": "By hour", "text": "See how the mix changes through the day."}, {"title": "By entrance", "text": "Compare the mix between doors."}, {"title": "Campaign comparison", "text": "Check the mix before and during a campaign."}, {"title": "No named profiles", "text": "Nobody is identified or followed by name."}],
    day: [{"when": "Plan", "see": "Usual mix by day and hour", "act": "Match range and messaging to who visits."}, {"when": "Campaign", "see": "Mix before and during", "act": "See whether the intended group came."}, {"when": "Review", "see": "Differences between stores", "act": "Adjust local assortment."}, {"when": "Audit", "see": "Notices and access", "act": "Confirm signs are posted and access is limited."}],
    playbook: [{"situation": "The mix differs by store", "signal": "One site skews to a different age band.", "action": "Tune local range and displays."}, {"situation": "A campaign misses", "signal": "The intended group did not rise.", "action": "Review channel and timing."}, {"situation": "Estimates look wrong", "signal": "Results do not match what staff observe.", "action": "Check the view and validate before using the figures."}],
  },
  "storefront-analytics": {
    stats: [{"label": "Passed by today", "value": 9820, "step": 11}, {"label": "Stopped", "value": 1460, "step": 3}, {"label": "Entry rate", "value": 31, "suffix": "%"}],
    features: [{"title": "Passer-by count", "text": "Measure traffic along your frontage."}, {"title": "Window stops", "text": "See how many pause at the display."}, {"title": "Capture rate", "text": "Compare people passing with people entering."}, {"title": "Before and after", "text": "Judge a new window on like days."}, {"title": "Best hours", "text": "Know when the pavement is busiest."}, {"title": "Site comparison", "text": "Compare frontages across your stores."}],
    day: [{"when": "Plan", "see": "Passing traffic by hour", "act": "Choose when a new window should go live."}, {"when": "Launch", "see": "Baseline stops and entries", "act": "Record what changed and when."}, {"when": "Watch", "see": "Stops and entry rate", "act": "Note weather and street events."}, {"when": "Decide", "see": "Like-for-like result", "act": "Reuse what worked."}],
    playbook: [{"situation": "People pass without looking", "signal": "Few stops despite heavy traffic.", "action": "Simplify the display and light the focal item."}, {"situation": "They stop but do not enter", "signal": "Stops rise, entry rate does not.", "action": "Check the doorway, offer and visibility inside."}, {"situation": "Traffic falls", "signal": "Passers-by drop across days.", "action": "Treat it as a street change before blaming the window."}],
  },
  "real-time-occupancy": {
    stats: [{"label": "Inside now", "value": 94, "step": 2}, {"label": "Your limit", "value": 150}, {"label": "Areas watched", "value": 4}],
    features: [{"title": "Live count", "text": "Entries minus exits, updated through the day."}, {"title": "Limit alerts", "text": "A warning as you approach your own limit."}, {"title": "Area view", "text": "See separate spaces where views allow."}, {"title": "Remote access", "text": "Check from a phone, tablet or laptop."}, {"title": "Daily pattern", "text": "Learn when the space is usually fullest."}, {"title": "Multi-site", "text": "Watch several locations together."}],
    day: [{"when": "Opening", "see": "Count reset and camera status", "act": "Confirm every door is covered."}, {"when": "Busy period", "see": "Live count against limit", "act": "Position staff at the entrance early."}, {"when": "Closing", "see": "People still inside", "act": "Check areas before locking up."}, {"when": "Weekly", "see": "Peak occupancy", "act": "Plan cover for the fullest hours."}],
    playbook: [{"situation": "Nearing the limit", "signal": "The count approaches your threshold.", "action": "Slow entry and open more space."}, {"situation": "Count drifts", "signal": "Staff can see it does not match the room.", "action": "Check uncovered doors, then reset and validate."}, {"situation": "Always quiet", "signal": "Occupancy stays low in one area.", "action": "Reassign staff or reuse the space."}],
  },
  "staff-exclusion": {
    stats: [{"label": "Raw entries", "value": 412, "step": 3}, {"label": "Staff trips", "value": 58, "step": 1}, {"label": "Customer entries", "value": 354, "step": 2}],
    features: [{"title": "Staff filtering", "text": "Remove staff movement where view and setup allow."}, {"title": "Cleaner footfall", "text": "Get closer to a count of real customers."}, {"title": "Better conversion", "text": "Divide sales by a more honest visitor figure."}, {"title": "Manual checks", "text": "Compare filtered counts with a tally on site."}, {"title": "Visible adjustment", "text": "Keep raw and filtered figures side by side."}, {"title": "Small-store benefit", "text": "Staff trips distort small counts the most."}],
    day: [{"when": "Setup", "see": "Views and staff routes", "act": "Agree how staff are recognised in the view."}, {"when": "Check", "see": "Raw against filtered counts", "act": "Tally a busy period by hand."}, {"when": "Weekly", "see": "Share of entries removed", "act": "Question sudden changes."}, {"when": "Review", "see": "Conversion with cleaner counts", "act": "Judge the store on the better figure."}],
    playbook: [{"situation": "Too little is filtered", "signal": "Filtered count still looks high.", "action": "Check staff routes and uncovered doors."}, {"situation": "Too much is filtered", "signal": "Customers appear to be removed.", "action": "Review the setup and validate again."}, {"situation": "Uniforms change", "signal": "Filtering quality drops.", "action": "Tell us and revalidate."}],
  },
};

export const roleMore: Record<string, { action: string; feed: string[]; faqs: { q: string; a: string }[] }> = {
  operations: {
    action: "Open a counter",
    feed: ["Counter 2 passed its queue limit", "Entrance arrivals are climbing", "Fitting area has visitors and no colleague", "Stock room camera stopped sending", "Ground floor is nearing its occupancy limit"],
    faqs: [
      { q: "Who receives a queue alert?", a: "You decide during setup, for example the shift lead or store manager. Agree who acts, so an alert is never everyone's job and therefore nobody's." },
      { q: "Can limits differ between stores?", a: "Yes. A small branch and a large one need different queue and occupancy limits. Start with a sensible figure and tune it with the store manager." },
      { q: "Does this replace a floor manager?", a: "No. It tells the team where to look. People still decide what to do and check that the picture matches the floor." },
    ],
  },
  merchandising: {
    action: "Test a display move",
    feed: ["Display zone dwell is up on this morning", "Back wall has had few visitors this hour", "Window stops rose after the new setup", "Denim path is now a common first turn", "Sale rail is busy near closing"],
    faqs: [
      { q: "How long should a layout test run?", a: "Long enough to cover the same weekdays before and after, usually at least two weeks each. Avoid holidays and large promotions if you can." },
      { q: "Can it see which product was picked up?", a: "Zone views show where people stop and for how long. Product-level detail depends heavily on the camera view and should not be assumed." },
      { q: "What if my cameras miss an aisle?", a: "Then that aisle is not measured. A site check shows the gaps before you rely on any comparison." },
    ],
  },
  "marketing-growth": {
    action: "Compare campaign weeks",
    feed: ["Arrivals are above the same hour last week", "Entry rate rose after the window change", "One site is responding more than the others", "Evening is the strongest hour today", "Sales data matched for yesterday"],
    faqs: [
      { q: "Can it prove a campaign caused the rise?", a: "No. It shows that visits changed around the campaign. Weather, events and season can also move footfall, so compare like periods." },
      { q: "Do we need POS data?", a: "Not for footfall. You do need a compatible sales source to estimate conversion." },
      { q: "Is anyone identified for targeting?", a: "No. Counts and visitor mix are aggregate, with no named profiles. Check local rules and post notices where required." },
    ],
  },
  "owners-leaders": {
    action: "Review two sites",
    feed: ["Weekly summary is ready to read", "Two sites are below your own average", "A pilot site has all cameras connected", "Queue alerts repeat at one branch on weekends", "Visitor total is up on last week"],
    faqs: [
      { q: "What is the smallest way to start?", a: "One site and one question, such as how many real visitors arrive each hour. Expand once the figures pass a manual check." },
      { q: "Are sites compared fairly?", a: "Only if they use the same counting rules. Compare each site with its own history as well as with the others." },
      { q: "Do we need new cameras?", a: "Usually not. Suitable existing views are reused; a few areas may need a repositioned or extra camera." },
    ],
  },
  "traffic-index": {
    action: "Visit the outlier",
    feed: ["Site C is below your own average this week", "Weekly index has been updated", "Site B has risen for three weeks", "A camera at Site E needs checking", "All sites are quieter than last week"],
    faqs: [
      { q: "Is this a market benchmark?", a: "No. It compares your own connected sites with each other. It says nothing about competitors or the wider market." },
      { q: "What does 100 mean?", a: "The average of your connected sites for the period. A site at 90 is about ten percent below that average." },
      { q: "Is it fair to compare a large store with a small one?", a: "Be careful. Read each site against its own history too, since size, location and opening hours all differ." },
    ],
  },
  "sales-context": {
    action: "Cover the gap hour",
    feed: ["Sales data matched for yesterday", "Traffic is high and sales are flat this hour", "Conversion is above last week's same day", "Campaign days now have a comparison", "The sales feed for one till is late"],
    faqs: [
      { q: "What do we need to connect?", a: "A compatible POS or sales source. Without one you still get footfall, but not a conversion estimate." },
      { q: "Why is conversion only an estimate?", a: "A group may make one purchase, one person may make two, and counts have some error. Agree the definition and keep it the same." },
      { q: "Are individual shoppers linked to bills?", a: "No. Totals are compared by time period. A visit is not tied to a named person or transaction." },
    ],
  },
  "footfall-analytics": {
    action: "Adjust the roster",
    feed: ["Main door arrivals are climbing", "Side door is quieter than usual", "Today's peak so far is early evening", "Weekly totals are ready", "One entrance view needs checking"],
    faqs: [{"q": "How accurate is it?", "a": "It depends on camera angle, lighting and crowding. Compare the count with a manual tally on your own site before relying on it."}, {"q": "Do we need new sensors?", "a": "Usually not, if existing cameras see the entrance clearly. Some doors may need a repositioned camera."}, {"q": "Are people identified?", "a": "No. The count uses movement across a line and builds no personal profile."}],
  },
  "heatmaps-dwell": {
    action: "Move a display",
    feed: ["Window zone dwell is rising", "Back wall has been quiet this hour", "Most paths turn left at the entrance", "Sale rail is busy", "A zone comparison is ready"],
    faqs: [{"q": "Which camera angle works best?", "a": "Overhead or high views give the clearest zone data. Low or blocked views limit what can be measured."}, {"q": "Can it tell which product was touched?", "a": "Do not assume so. Zone views show where people stop and for how long."}, {"q": "How long should we compare?", "a": "Usually at least two similar weeks before and after a change."}],
  },
  "queue-occupancy": {
    action: "Open a counter",
    feed: ["Counter 2 passed its limit", "Lunch-time queue is building", "Fitting area is nearly full", "All queues are short now", "An alert was raised at the till"],
    faqs: [{"q": "Who gets the alert?", "a": "You decide during setup. Name one person per shift so it is acted on."}, {"q": "Can it measure exact waiting time?", "a": "Queue length is the dependable measure from a camera view. Treat time estimates with care."}, {"q": "Is occupancy a legal head count?", "a": "No. It is an estimate and does not replace fire or safety procedures."}],
  },
  "multi-store-view": {
    action: "Support a site",
    feed: ["Site B is busier than usual", "A camera at Site D is offline", "Weekly summary has been sent", "Site A leads this week", "Peaks match across most sites"],
    faqs: [{"q": "Can stores of different sizes be compared?", "a": "Yes, with care. Read each store against its own history as well."}, {"q": "Do all sites need the same cameras?", "a": "No, but each site's counting should be checked before comparing."}, {"q": "Can we start with two stores?", "a": "Yes. A small pilot is a sensible way to begin."}],
  },
  "gender-age-recognition": {
    action: "Tune the range",
    feed: ["Aggregate mix has been updated", "Evening visitors skew younger in this sample", "Campaign comparison is ready", "One view is too dim to estimate", "Weekend mix differs from weekdays"],
    faqs: [{"q": "Does it recognise faces or identify people?", "a": "It does not identify anyone or build named profiles. It gives estimates as totals."}, {"q": "How reliable are the estimates?", "a": "They are estimates that vary with view and lighting. Validate on site and do not use them for decisions about individuals."}, {"q": "Is it allowed where we operate?", "a": "Rules differ by place. Take advice, post notices and switch it on only where lawful."}],
  },
  "storefront-analytics": {
    action: "Refresh the window",
    feed: ["Pavement traffic is climbing", "Window stops are up after the change", "Entry rate is steady", "Evening passers-by are highest", "A frontage comparison is ready"],
    faqs: [{"q": "What camera view is needed?", "a": "One that covers the frontage and doorway. An indoor entrance camera usually cannot see the pavement."}, {"q": "Are passers-by recorded as individuals?", "a": "No. They are counted in totals. Check local rules for filming public areas."}, {"q": "Can weather affect results?", "a": "Yes. Compare similar days and note conditions."}],
  },
  "real-time-occupancy": {
    action: "Manage the door",
    feed: ["Ground floor is nearing its limit", "Occupancy has eased", "A second entrance is busy", "First floor is quiet", "Today's peak has been recorded"],
    faqs: [{"q": "Why might the count drift?", "a": "Entries minus exits depends on every door being covered. A missed exit adds up, so validate and reset daily."}, {"q": "Can it be used for fire safety?", "a": "Use it as a guide only. It does not replace your safety procedures."}, {"q": "Who can see the count?", "a": "People you give access to. Keep that list short."}],
  },
  "staff-exclusion": {
    action: "Recheck the count",
    feed: ["Staff trips were filtered this hour", "Raw and filtered counts are updated", "A manual check is due", "Filtered share is steady", "Delivery movement was noted"],
    faqs: [{"q": "Is every staff member removed?", "a": "No guarantee. It depends on the view and setup, so validate and keep the raw figure visible."}, {"q": "Do staff need to be identified by name?", "a": "No. The aim is to leave staff movement out of the count, not to track individuals."}, {"q": "Should staff be told?", "a": "Yes. Tell your team what is measured and check local rules."}],
  },
};

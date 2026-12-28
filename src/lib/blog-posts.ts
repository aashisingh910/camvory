import type { MarketingStorySection } from "@/lib/marketing-story-page";

export type BlogPostData = {
  slug: string;
  category: string;
  title: string;
  introduction: string;
  image: string;
  imageAlt: string;
  caption: string;
  closing: string;
  sections: MarketingStorySection[];
};

export const blogPosts: BlogPostData[] = [
  {
    "slug": "staff-exclusion-conversion",
    "category": "Conversion",
    "title": "Your team walks in and out all day. Your report should not.",
    "introduction": "When staff are counted as visitors, a store can look worse at selling than it really is.",
    "image": "/photos/staff-filtering.webp",
    "imageAlt": "Store entrance where a staff member is left out of the count",
    "caption": "Store entrance where a staff member is left out of the count. Illustrative image.",
    "closing": "Ask us to check whether your entrance view can support staff filtering.",
    "sections": [
      {
        "heading": "Why one extra trip matters",
        "paragraphs": [
          "Conversion is sales divided by real customers. If staff stepping out for stock, a delivery or a break are counted again on the way back, the bottom number grows and the result falls. Nothing about the selling has changed, yet the report says it has.",
          "The effect is strongest in small stores. A handful of people making repeated trips can form a noticeable share of all entries, especially on quiet weekdays."
        ]
      },
      {
        "heading": "Where the error hides",
        "paragraphs": [
          "It rarely looks like an error. The count is steady, the trend is smooth and the figure is simply lower than it should be. Comparing two branches makes it worse, because one may have a stock room by the door and the other may not."
        ],
        "bullets": [
          "Cleaners and security staff crossing the entrance",
          "Staff using the front door for deliveries",
          "Promoters standing at the threshold"
        ]
      },
      {
        "heading": "How filtering is checked",
        "paragraphs": [
          "Staff filtering depends on the camera view and the setup, so treat it as something to test rather than assume. Count a sample period by hand, noting staff separately, then compare for both busy and quiet hours.",
          "Repeat the check when uniforms, door layouts or camera positions change."
        ]
      },
      {
        "heading": "What to tell your team",
        "paragraphs": [
          "Explain what is measured and why. The aim is a fair conversion figure, which also protects store teams from being judged on a number that includes their own footsteps."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose a shop records 100 entries and 20 bills in a day, which reads as 20 per cent conversion. If 20 of those entries were the team walking back in, there were really 80 customers, and conversion was 25 per cent. The selling was the same all along. A manager judged on the first figure might be asked to fix a problem that does not exist, while a real weak hour elsewhere goes unnoticed."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "The first mistake is assuming the filter works because it is switched on. The second is subtracting a fixed number of staff trips every day, which is wrong on both busy and quiet days. A third is changing the filtering midway through a quarter and then comparing the two halves as if nothing happened. Note the date of any change on your reports."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Pick one entrance and one ordinary day. Ask a colleague to tally staff crossings for two separate hours. Compare the tally with what the system excluded. Write down the gap and the likely reasons, such as a team member out of uniform or two people crossing together. Repeat after any adjustment, and keep both sheets on file."
        ]
      }
    ]
  },
  {
    "slug": "conversion-basics",
    "category": "Conversion",
    "title": "Conversion rate for physical stores, explained plainly",
    "introduction": "One formula, several traps. Here is how to read it with confidence.",
    "image": "/photos/entrance-counting.webp",
    "imageAlt": "Visitors crossing a counting line at a store entrance",
    "caption": "Visitors crossing a counting line at a store entrance. Illustrative image.",
    "closing": "Connect sales and footfall for one store first, then compare.",
    "sections": [
      {
        "heading": "The formula",
        "paragraphs": [
          "Divide the number of bills in a period by the number of real customers who entered in the same period. A store with fewer visitors and more bills per visitor may be performing better than a busier neighbour."
        ]
      },
      {
        "heading": "Choose your period with care",
        "paragraphs": [
          "Daily figures swing with weather and events. Hourly figures show where the floor struggles. Weekly figures are steadier for management reviews. Use the same period every time you compare."
        ]
      },
      {
        "heading": "Common traps",
        "paragraphs": [],
        "bullets": [
          "Counting staff and delivery people as customers",
          "Treating a family of four as four buying decisions",
          "Mixing online pick-ups with walk-in sales",
          "Comparing stores with very different formats"
        ]
      },
      {
        "heading": "Turn the number into action",
        "paragraphs": [
          "Look for hours where visits are high and conversion is low. Check staffing, queue length and stock on those hours before blaming the sales team. A sales source that can be connected to footfall makes this much easier."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Imagine two branches. The first has 1,000 visitors and 150 bills in a week, the second 400 visitors and 100 bills. The first sells more, yet converts 15 per cent against 25. The useful question is not which manager is better, but what differs: parking, passing trade, range, queue length or the time staff spend with each shopper. The figures start the conversation and the visit to the floor finishes it."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "Do not set one target for every branch. A store beside a food court will attract browsers that a destination store never sees. Avoid chasing the ratio by turning away footfall or splitting bills. Read conversion together with basket value, because discounting can raise one while lowering the other. A single strong or weak day is rarely worth a decision."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Export last week's bills by hour from one store and place them beside the entry counts for the same hours. Circle the three hours with the most visitors and the lowest conversion. Stand on the floor during one of them next week. Write down what you see before proposing any change."
        ]
      }
    ]
  },
  {
    "slug": "who-visits-your-store",
    "category": "Visitor mix",
    "title": "Footfall tells you how many. Visitor mix helps you ask who.",
    "introduction": "Aggregate age and gender estimates can inform range and campaigns, if they are used with care.",
    "image": "/photos/live-visitor-mix.webp",
    "imageAlt": "A shopper counted on entry with an estimated gender and age band",
    "caption": "A shopper counted on entry with an estimated gender and age band. Illustrative image.",
    "closing": "Talk to us about whether visitor-mix analytics suits your site and your local rules.",
    "sections": [
      {
        "heading": "Questions it can help with",
        "paragraphs": [
          "Which age groups visit each store? Did an offer aimed at a particular audience change the mix, and not only the total? Does the mix differ by entrance or time of day?"
        ]
      },
      {
        "heading": "Planning range and space",
        "paragraphs": [
          "If one branch draws an older weekday crowd and another draws young families at weekends, the same window and the same shelf plan may not suit both. Mix trends give buyers a reason to adjust, then check the result."
        ]
      },
      {
        "heading": "Estimates, not facts",
        "paragraphs": [
          "These are estimates made from camera images, so they can be wrong for individuals. Lighting, angle and clothing all matter. Read them as trends across many visits and validate them on site."
        ]
      },
      {
        "heading": "Use it responsibly",
        "paragraphs": [
          "Analysing faces or bodies to estimate age or gender is regulated in some places. Check the law where you operate, post clear notices, collect no more than you need and never use the estimate to treat one person differently."
        ],
        "bullets": [
          "Ask what decision the data will change",
          "Set a retention period",
          "Review access regularly"
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose a fashion chain runs a campaign aimed at younger shoppers. Total entries rise slightly, which looks modest. The mix trend, however, shows a larger share of younger age bands on the campaign weekends than on ordinary ones. That suggests the message reached its audience, even if the total barely moved. The next check is whether those visitors bought, which needs billing data and not camera estimates alone."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "Never treat an estimate about one person as fact, and never let staff greet or serve someone differently because of it. Avoid slicing data so finely that a small group could be recognised. Do not collect demographics simply because it is possible. If no decision will change, the safest and cheapest choice is not to collect it at all."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Write down one decision that visitor mix would inform, such as the timing of a window change. Ask your legal adviser what notices and consent rules apply where the store is. Only then ask whether your entrance view is good enough, and agree how you will validate the estimates before anyone relies on them."
        ]
      }
    ]
  },
  {
    "slug": "queues-cost-sales",
    "category": "Queues",
    "title": "The queue you did not see is the sale you did not make.",
    "introduction": "Act on waiting while the customer is still in the line.",
    "image": "/photos/checkout-queue.webp",
    "imageAlt": "Supermarket checkout queue with a wait-time alert",
    "caption": "Supermarket checkout queue with a wait-time alert. Illustrative image.",
    "closing": "Start with one checkout or changing-room area and agree what should trigger an alert.",
    "sections": [
      {
        "heading": "Why queues are easy to miss",
        "paragraphs": [
          "A manager on the floor sees one queue at a time. Someone in head office sees none. By the time sales figures show a soft hour, the shopper has already left."
        ]
      },
      {
        "heading": "Pick a clear trigger",
        "paragraphs": [
          "Define the queue area on the camera view and choose a threshold your team can act on, such as opening another counter or sending help to the changing rooms. A trigger nobody can act on only creates noise."
        ]
      },
      {
        "heading": "Agree the response",
        "paragraphs": [],
        "bullets": [
          "Name who receives the alert",
          "Say what they should do first",
          "Decide when the alert should escalate",
          "Review missed alerts weekly"
        ]
      },
      {
        "heading": "Then look for the pattern",
        "paragraphs": [
          "Repeated alerts at the same hour point to a rota or layout question. Compare a few weeks before changing staffing, so one unusual day does not drive the decision."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose your threshold is four people waiting. The alert reaches the floor lead, who moves one colleague from restocking to the second till, and sends them back when the line clears. Restocking pauses for ten minutes and nobody leaves the queue. Over a few weeks you may find the alert fires mostly on two evenings, which is a rota question you can solve in advance."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "A threshold set too low will fire all day and be ignored. One set too high arrives after people have gone. Counting heads alone can mislead, since two shoppers with full baskets take longer than five with one item. Check that families waiting together are not treated as four separate customers without thought."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Choose one queue. Draw on a floor plan where it forms and where it bends. Ask cashiers when it usually builds and what they wish would happen then. Agree one trigger and one response, run it for a week, and hold a short review of what worked."
        ]
      }
    ]
  },
  {
    "slug": "old-cctv-new-questions",
    "category": "Getting started",
    "title": "What can your existing CCTV answer?",
    "introduction": "Many questions need a suitable view, not a new camera. A site check shows which.",
    "image": "/photos/monitoring-room.webp",
    "imageAlt": "Back-office screens showing live store camera views",
    "caption": "Back-office screens showing live store camera views. Illustrative image.",
    "closing": "Send us your camera list and we will arrange a site check.",
    "sections": [
      {
        "heading": "Start from the question",
        "paragraphs": [
          "Write down what you want to know: how many come in, where they pause, or when queues build. Each question needs a particular view."
        ]
      },
      {
        "heading": "What makes a view usable",
        "paragraphs": [
          "An entrance count needs a clear line that people cross fully. Zone activity needs a high angle with little blocking. Queue views need to see the whole waiting area, including where the line bends."
        ]
      },
      {
        "heading": "What can get in the way",
        "paragraphs": [],
        "bullets": [
          "Glare from doors and windows",
          "Very low frame quality",
          "Displays or signs blocking the view",
          "Recorders that cannot provide a usable stream"
        ]
      },
      {
        "heading": "Check before you buy",
        "paragraphs": [
          "Older cameras may work if the recorder can provide a stream and the picture is clear enough. Some views will need adjusting or replacing. It is better to learn that from a site check than from a disappointing report."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "A store may have eight cameras put up for security. One looks straight down on the entrance and is ideal for counting. Two watch tills at an angle that may support queue views. Three point at shelves where people block one another, and two cover a stock room that answers no customer question. A site check sorts cameras this way, so money goes only where a view falls short."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "Image quality is not the only test. A sharp picture from the wrong angle is less useful than a modest one from the right place. Do not move security cameras without checking what protection is lost. Ask who controls the recorder and its passwords, since access problems delay more projects than pixels do."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Make a simple list: camera name, what it sees, the recorder it connects to and its approximate age. Take one still image from each at a busy time. Add the question you most want answered. That single page lets any supplier give you a far more honest first view."
        ]
      }
    ]
  },
  {
    "slug": "footfall-pilot-plan",
    "category": "Getting started",
    "title": "How to run a footfall pilot that proves something",
    "introduction": "A pilot should end with a decision, not just a dashboard.",
    "image": "/photos/expo-entrance.webp",
    "imageAlt": "Visitors crossing a counting line at a store entrance",
    "caption": "Visitors crossing a counting line at a store entrance. Illustrative image.",
    "closing": "Pick one store and two questions, then book a site check.",
    "sections": [
      {
        "heading": "Define success before you start",
        "paragraphs": [
          "Agree the questions, the measures and the accuracy you need. Write them down. Without this, every result can be argued either way."
        ]
      },
      {
        "heading": "Choose a representative store",
        "paragraphs": [
          "The easiest store gives flattering results. The hardest store may hide the value. A typical branch with normal traffic is the honest test."
        ]
      },
      {
        "heading": "Validate by hand",
        "paragraphs": [],
        "bullets": [
          "Count sample periods manually at each entrance",
          "Include a busy hour and a quiet hour",
          "Note groups, children and staff",
          "Record differences and likely causes"
        ]
      },
      {
        "heading": "Decide",
        "paragraphs": [
          "At the end, list what worked, what needs a camera change and what you will not measure yet. Then decide whether to expand, adjust or stop."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose the agreed test is that entrance counts should be close enough to manual counts to compare weeks with confidence, and that managers receive queue alerts they act on. After four weeks the counts hold up in daylight but drift after dark, and alerts are useful at one till only. That is a successful pilot: it shows what to fix and what not to pay for yet."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "Avoid starting during a festival or sale, when nothing is normal. Do not keep changing settings without noting when. Include the store manager from the first day, because a pilot run only by head office is often abandoned at branch level. Decide in advance who will do the manual counts and when."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Name one owner for the pilot. Choose the store, the two questions and the end date. Book the manual count slots in staff diaries now. Write a half-page note to the store team explaining what is being tested, what is recorded and how they can raise concerns."
        ]
      }
    ]
  },
  {
    "slug": "counting-accuracy-checks",
    "category": "Accuracy",
    "title": "Five checks that tell you whether your people count can be trusted",
    "introduction": "Accuracy belongs to a site, not to a brochure.",
    "image": "/photos/terminal-concourse.webp",
    "imageAlt": "Visitors crossing a counting line at a store entrance",
    "caption": "Visitors crossing a counting line at a store entrance. Illustrative image.",
    "closing": "Ask for a validation sheet for your own entrance.",
    "sections": [
      {
        "heading": "Why published figures are not enough",
        "paragraphs": [
          "A figure measured in one doorway says little about yours. Crowding, camera height and light all change the result."
        ]
      },
      {
        "heading": "The five checks",
        "paragraphs": [],
        "bullets": [
          "Manual count against system count in a busy hour",
          "The same in a quiet hour",
          "A check after dark or in strong sunlight",
          "A check with groups and children entering together",
          "A recheck after any layout or camera change"
        ]
      },
      {
        "heading": "Reading the difference",
        "paragraphs": [
          "Small, steady differences are less harmful than large, random ones if you mainly watch trends. For conversion, both matter because the count sits in the calculation."
        ]
      },
      {
        "heading": "Keep a record",
        "paragraphs": [
          "Note the date, conditions and result of each check. It gives your team a reason to trust the figures, and a way to notice drift."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose a manual count records 200 entries in an hour and the system records 188. The difference is 12, or six per cent under. If the quiet hour shows almost no difference, crowding is a likely cause: people entering shoulder to shoulder are being merged. A higher or more central view may help. Without the two checks you would know only that the total felt a little low."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "Do not count from memory or from a glance at the recording. Two people counting the same clip will often disagree slightly, which tells you how precise any check can be. Avoid averaging entries over-counted at one door with entries missed at another, because the total may look fine while both doors are wrong."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Record one busy hour and one quiet hour at your main door, subject to your footage rules. Count them by hand with a tally sheet, noting groups and staff. Set the results beside the system figures and agree what difference you can accept for the decisions you plan to make."
        ]
      }
    ]
  },
  {
    "slug": "camera-placement-counting",
    "category": "Accuracy",
    "title": "Where should an entrance camera point?",
    "introduction": "Small changes in angle can make a large difference to a count.",
    "image": "/photos/store-staff-filtered.webp",
    "imageAlt": "Store entrance where a staff member is left out of the count",
    "caption": "Store entrance where a staff member is left out of the count. Illustrative image.",
    "closing": "Share a still image from your entrance camera for an initial view.",
    "sections": [
      {
        "heading": "Overhead is usually easier",
        "paragraphs": [
          "A view looking down on the doorway separates people walking side by side. A low, head-on view makes them overlap."
        ]
      },
      {
        "heading": "Show the whole crossing",
        "paragraphs": [
          "People should be visible before and after the counting line. If the line sits at the edge of the frame, entries can be missed."
        ]
      },
      {
        "heading": "Watch the light",
        "paragraphs": [
          "Glass doors, reflections and late sun can hide movement. Check the view at several times of day."
        ]
      },
      {
        "heading": "Avoid moving clutter",
        "paragraphs": [],
        "bullets": [
          "Automatic doors swinging across the view",
          "Hanging banners",
          "Trolley bays beside the entrance",
          "Queues that spill over the counting line"
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "A doorway camera mounted behind the till may show faces well and crossings badly, because shoppers hide one another as they walk toward it. Moving the counting view above the door separates them. The original camera can stay where it is for security. One added or repositioned view is often a smaller job than replacing a whole system."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "Installers are used to placing cameras for identification, which is a different goal. Tell them you want clear separation at a line. Check the view with the doors open and closed, and in the evening when inside and outside light reverse. After cleaning or ceiling work, confirm that nothing has been knocked out of position."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Save a still from your entrance view and draw the line where you think people cross. Watch ten minutes of busy footage and note every time someone is hidden, only half visible or lingering on the line. Those notes show an installer exactly what needs to change."
        ]
      }
    ]
  },
  {
    "slug": "heatmaps-first-guide",
    "category": "Store layout",
    "title": "Reading a store heatmap without fooling yourself",
    "introduction": "Bright does not always mean good, and dark does not always mean bad.",
    "image": "/photos/floor-heatmap.webp",
    "imageAlt": "Store floor with an activity zone around a denim display",
    "caption": "Store floor with an activity zone around a denim display. Illustrative image.",
    "closing": "Try a before-and-after test on one display.",
    "sections": [
      {
        "heading": "What a heatmap shows",
        "paragraphs": [
          "It shows where people spend time on the floor as seen by a camera. It does not show why, or whether they bought anything."
        ]
      },
      {
        "heading": "Hot spots can be problems",
        "paragraphs": [
          "A crowded patch may be an attractive display, a narrow aisle or a queue. Look at the footage and ask the floor team before celebrating."
        ]
      },
      {
        "heading": "Cold spots can be chances",
        "paragraphs": [
          "A quiet corner may hold the wrong products, poor lighting or no clear path. Change one thing at a time."
        ]
      },
      {
        "heading": "A simple test",
        "paragraphs": [],
        "bullets": [
          "Record a normal week",
          "Move or change one display",
          "Record a comparable week",
          "Compare traffic, dwell and sales together"
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose the hottest spot in a store is just inside the door. It may look like a triumph for the front display, but footage shows shoppers pausing to get their bearings and fold umbrellas. Moving the best offer a few steps further in, past that settling area, could give it more genuine attention. Only a before-and-after test would show whether it did."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "Colours are relative, so a quiet week and a busy week can look alike. Check the scale before comparing. A camera that sees only part of the floor will make unseen areas look cold. Staff restocking can create heat that is not customer interest. Remember that a plan view built from an angled camera is an approximation."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Print the floor plan and ask two colleagues to shade where they expect people to linger. Compare their guesses with the heatmap. The places where they disagree are the most useful ones to walk, watch and discuss, and they make a good first test."
        ]
      }
    ]
  },
  {
    "slug": "dwell-time-meaning",
    "category": "Store layout",
    "title": "What dwell time can and cannot tell you",
    "introduction": "Long pauses can mean interest or confusion.",
    "image": "/photos/aisle-paths.webp",
    "imageAlt": "Store floor with an activity zone around a denim display",
    "caption": "Store floor with an activity zone around a denim display. Illustrative image.",
    "closing": "Choose three zones and track dwell alongside sales.",
    "sections": [
      {
        "heading": "Interest or difficulty",
        "paragraphs": [
          "A shopper who lingers may love the range or may be unable to find a size. Dwell alone cannot separate the two."
        ]
      },
      {
        "heading": "Pair it with something else",
        "paragraphs": [
          "Compare dwell with units sold from the same area, with staff presence and with stock gaps. The combination is far more useful than the single number."
        ]
      },
      {
        "heading": "Zones should match decisions",
        "paragraphs": [
          "Draw zones around things you can change, such as a fixture, a counter or a trial area. A zone covering half the store explains nothing."
        ]
      },
      {
        "heading": "Watch the trend",
        "paragraphs": [
          "One day proves little. Look for a change that lasts beyond a promotion or a holiday."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose dwell at a skincare bay doubles after new testers are placed there, while units sold stay flat. Shoppers are trying and leaving. Perhaps prices are hard to find, or nobody is free to advise. Adding clear price cards one week and an adviser the next would separate the two explanations without any guesswork."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "An average can hide two very different groups, those who glance for five seconds and those who stay ten minutes. Look at the spread if you can. Exclude staff where possible, as restocking creates long stays. Do not reward teams for raising dwell, which is easy to inflate and not the point of a shop."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Select one bay with a clear commercial aim. Write what you expect a longer or shorter stay to mean before looking at any data. Collect a week of dwell and sales, then check your expectation honestly. If it was wrong, that is the learning."
        ]
      }
    ]
  },
  {
    "slug": "window-display-test",
    "category": "Storefront",
    "title": "Is your window display doing its job?",
    "introduction": "Count who passes, who stops and who walks in.",
    "image": "/photos/supermarket-entrance.webp",
    "imageAlt": "Store entrance where a staff member is left out of the count",
    "caption": "Store entrance where a staff member is left out of the count. Illustrative image.",
    "closing": "Ask whether your frontage camera can see the pavement.",
    "sections": [
      {
        "heading": "Three numbers",
        "paragraphs": [
          "Passers-by show the opportunity. Stops show attention. Entries show the result. Together they separate a quiet street from a weak window."
        ]
      },
      {
        "heading": "Test one change at a time",
        "paragraphs": [
          "Swap a window and keep prices, hours and staffing as steady as possible. Compare similar days of the week."
        ]
      },
      {
        "heading": "Mind the outside factors",
        "paragraphs": [],
        "bullets": [
          "Weather",
          "Local events and holidays",
          "Road or pavement works",
          "A neighbour's sale"
        ]
      },
      {
        "heading": "Respect the pavement",
        "paragraphs": [
          "A camera covering public space can raise privacy duties. Check local rules and frame the view no wider than you need."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose 500 people pass on Monday to Thursday with the old window, and 40 come in. With the new window, 520 pass and 57 come in. Entry rate moves from 8 to about 11 per cent while the street stayed similar. That is encouraging. Running the old window again for a week would show whether the gain belongs to the display."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "People counted as passing may include the same person walking back and forth, and staff from neighbouring shops. Reflections in glass can confuse a view from inside. A stop is not the same as interest, since someone may be waiting for a lift. Judge trends over several days rather than a single afternoon."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Stand outside at two different times and watch for ten minutes. Note where eyes go and where people stop. Check whether any camera you have can see that stretch lawfully. Then plan two windows to compare, keeping everything else as steady as you can."
        ]
      }
    ]
  },
  {
    "slug": "staff-to-demand",
    "category": "Operations",
    "title": "Staff to the hour, not to the habit",
    "introduction": "Rotas copied from last month often miss when customers really arrive.",
    "image": "/photos/checkout-lane.webp",
    "imageAlt": "Supermarket checkout queue with a wait-time alert",
    "caption": "Supermarket checkout queue with a wait-time alert. Illustrative image.",
    "closing": "Compare one month of arrivals with your current rota.",
    "sections": [
      {
        "heading": "Start with arrivals by hour",
        "paragraphs": [
          "Lay footfall by hour beside the number of people on the floor. Gaps and overlaps become visible quickly."
        ]
      },
      {
        "heading": "Look at weekdays separately",
        "paragraphs": [
          "Saturday and Tuesday are different shops. Averages across the week hide both."
        ]
      },
      {
        "heading": "Do not cut blindly",
        "paragraphs": [
          "Quiet hours are when stock is filled and staff are trained. The goal is to move effort, not simply remove it."
        ]
      },
      {
        "heading": "Close the loop",
        "paragraphs": [],
        "bullets": [
          "Change one shift pattern",
          "Watch queues and unattended zones",
          "Ask the team how it felt",
          "Keep or reverse the change"
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose the rota puts six people on from opening and four in the early evening, while arrivals peak after six. Moving one start time later by three hours adds cover where it is needed at no extra payroll. The morning still has enough hands for filling shelves. The change is small, reversible and easy to judge after a fortnight."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "Arrivals are not the whole workload. Deliveries, price changes and click-and-collect also need people. Employment rules, breaks and fair notice apply to any rota change. Using data to cut hours suddenly will cost you trust and probably good staff. Share the pattern with the team and ask for their ideas first."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Draw two lines for one typical week, visitors by hour and staff on the floor by hour. Mark the largest gap and the largest overlap. Discuss both with the store manager and agree one shift to try, with a date to review it."
        ]
      }
    ]
  },
  {
    "slug": "opening-closing-checks",
    "category": "Operations",
    "title": "Opening and closing checks that do not rely on memory",
    "introduction": "A short, visible routine protects stock and standards.",
    "image": "/pages/63.png",
    "imageAlt": "A phone held in a store",
    "caption": "A phone held in a store. Illustrative image.",
    "closing": "List the five checks that matter most and see which a camera can support.",
    "sections": [
      {
        "heading": "Why routines slip",
        "paragraphs": [
          "Checklists are ticked from habit. Head office rarely knows whether the door opened on time."
        ]
      },
      {
        "heading": "What a camera view can support",
        "paragraphs": [
          "It may show when the shutter opened, when the first customer entered and whether a counter was staffed. It cannot judge everything, such as the tone of a greeting."
        ]
      },
      {
        "heading": "Keep it fair",
        "paragraphs": [
          "Tell staff what is checked and why. Use results to fix problems such as late key holders, not to watch individuals all day."
        ]
      },
      {
        "heading": "Review weekly",
        "paragraphs": [
          "A weekly summary is usually enough. Constant alerts for small delays soon get ignored."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose a weekly summary shows one branch opening its shutter late on three mornings. A call reveals that the only key holder depends on a bus that was rerouted. A second key holder fixes it. No one needed to be blamed, and without the record the pattern may have continued for months unnoticed by head office."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "Do not try to check everything. Each rule needs setting up and review, and too many will be ignored. A camera cannot tell whether a float was counted correctly or a greeting was warm. Keep exceptions in proportion, and allow for holidays, stock takes and agreed late openings."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Ask two store managers which opening or closing task most often goes wrong. Choose the one that is visible from an existing view. Define what on time means, including a grace period. Tell the team, run it for two weeks and review the results together."
        ]
      }
    ]
  },
  {
    "slug": "unattended-counters",
    "category": "Operations",
    "title": "The empty counter problem",
    "introduction": "A ready buyer with nobody to ask often leaves quietly.",
    "image": "/photos/store-overview.webp",
    "imageAlt": "Clothing store floor with anonymous visitor outlines and a dwell zone",
    "caption": "Clothing store floor with anonymous visitor outlines and a dwell zone. Illustrative image.",
    "closing": "Start with your highest value counter.",
    "sections": [
      {
        "heading": "Where it happens",
        "paragraphs": [
          "Jewellery trays, electronics demos, cosmetics and fitting areas all depend on someone being there."
        ]
      },
      {
        "heading": "Set a sensible threshold",
        "paragraphs": [
          "A counter empty for thirty seconds is normal. Choose a length of time that would worry a good manager, and alert only on that."
        ]
      },
      {
        "heading": "Fix the cause",
        "paragraphs": [
          "Repeated gaps often come from breaks that overlap, stock runs or one person covering two areas."
        ]
      },
      {
        "heading": "Measure the result",
        "paragraphs": [
          "Compare the number of gaps and the area's sales before and after the rota change."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose a jewellery counter is empty for more than three minutes several times every lunchtime. The rota shows that both counter staff take breaks at the same hour. Staggering them by thirty minutes removes most of the gap. The sales figures for that hour over the following weeks tell you whether the change was worth it."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "A person can be present and still unavailable, busy with a phone or another task. Zones drawn too tightly will report a counter as empty when someone is one step away. Alerts that name individuals feel like surveillance. Report gaps by area and time, and discuss causes before assuming anyone was careless."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Choose the counter where a missed customer costs most. Agree what counts as attended and how long a gap is acceptable. Ask the team when they find it hardest to cover. Track for one week before changing anything, so you have a fair starting point."
        ]
      }
    ]
  },
  {
    "slug": "changing-room-queues",
    "category": "Queues",
    "title": "Changing rooms: the queue nobody reports",
    "introduction": "Shoppers ready to try something on are close to buying.",
    "image": "/photos/fitting-rooms.webp",
    "imageAlt": "Visitors waiting outside fitting rooms with queue overlays",
    "caption": "Visitors waiting outside fitting rooms with queue overlays. Illustrative image.",
    "closing": "Point us to your trial area and we will check what a view can support.",
    "sections": [
      {
        "heading": "A hidden bottleneck",
        "paragraphs": [
          "Billing queues get attention. Fitting rooms often do not, although a long wait there can end the visit."
        ]
      },
      {
        "heading": "Privacy comes first",
        "paragraphs": [
          "No camera belongs inside a changing room. Only the waiting area outside can be considered, and only where signs and local rules allow it."
        ]
      },
      {
        "heading": "What to do with the signal",
        "paragraphs": [],
        "bullets": [
          "Send an attendant to manage the line",
          "Return unwanted items quickly",
          "Open unused cubicles",
          "Hold a size for the waiting shopper"
        ]
      },
      {
        "heading": "Plan for peaks",
        "paragraphs": [
          "If the same hours fill up every weekend, roster an attendant in advance."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose the waiting area outside the fitting rooms fills every Saturday afternoon. One attendant is added for those hours to manage turns, clear discarded items and fetch sizes. Cubicles free up faster and fewer garments pile up. Comparing returns to the rail and sales in those hours shows whether the attendant pays for themselves."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "Positioning matters. A camera that can see into a cubicle, even partly or through a mirror, must not be used. Check reflections carefully and have someone else confirm the view. Display notices near the area. If a lawful and comfortable view is not possible, a simple manual tally is the right answer."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Ask fitting room staff when the wait is worst and why. Tally waiting shoppers every fifteen minutes on one busy day. That alone may justify a rota change. Consider a camera only if the outer waiting area can be seen with no view into any private space."
        ]
      }
    ]
  },
  {
    "slug": "checkout-design",
    "category": "Queues",
    "title": "Design the checkout before you add more tills",
    "introduction": "Layout often causes waiting that extra staff cannot fix.",
    "image": "/photos/service-counter.webp",
    "imageAlt": "Supermarket checkout queue with a wait-time alert",
    "caption": "Supermarket checkout queue with a wait-time alert. Illustrative image.",
    "closing": "Watch a busy hour at your checkout and note where the line breaks.",
    "sections": [
      {
        "heading": "Watch the line, not the till",
        "paragraphs": [
          "See where people join, where they leave and where the line blocks other shoppers."
        ]
      },
      {
        "heading": "Small changes",
        "paragraphs": [
          "A clear single queue, a marked start point and a separate returns desk can shorten confusion without new hardware."
        ]
      },
      {
        "heading": "Card and cash",
        "paragraphs": [
          "Slow payment methods can be the true cause. Ask cashiers what takes longest."
        ]
      },
      {
        "heading": "Measure again",
        "paragraphs": [
          "Compare queue length at the same hours before and after. Keep the change only if it helps."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose shoppers join two short lines that merge untidily beside the doorway. Some think it is longer than it is and leave. A single marked queue with a visible start, and a small return desk moved aside, makes the wait feel orderly. Till count stays the same. Before-and-after observation shows whether walk-aways fall."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "Do not judge a layout on one calm day. Consider wheelchair access, pushchairs and trolleys, and keep emergency routes clear. Impulse stock along the line can help or obstruct. Faster is not always better if it means errors at the till or a customer who feels hurried away."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Sketch the checkout area and watch it for thirty busy minutes. Mark where the line starts, bends and breaks, and count how many look and turn away. Ask cashiers for one change they would make. Try the cheapest idea first and watch again."
        ]
      }
    ]
  },
  {
    "slug": "multi-store-comparison-fair",
    "category": "Multi-store",
    "title": "Compare stores fairly or not at all",
    "introduction": "Raw totals reward location, not effort.",
    "image": "/photos/regional-ops.webp",
    "imageAlt": "Back-office screens showing live store camera views",
    "caption": "Back-office screens showing live store camera views. Illustrative image.",
    "closing": "Group your stores by format before your next review.",
    "sections": [
      {
        "heading": "The problem with league tables",
        "paragraphs": [
          "A mall store will usually out-count a high street store. Ranking totals tells teams little they can act on."
        ]
      },
      {
        "heading": "Compare like with like",
        "paragraphs": [
          "Group by format, size and catchment. Then look at conversion, queue length and change over time."
        ]
      },
      {
        "heading": "Index against yourself",
        "paragraphs": [
          "Each store against its own recent average shows movement. Each store against its group shows outliers."
        ]
      },
      {
        "heading": "Share what works",
        "paragraphs": [
          "When one branch improves, ask what changed and test it in a second branch before rolling it out."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose a mall branch has twice the visitors of a neighbourhood branch but has slipped against its own last eight weeks, while the smaller one has improved steadily. A raw ranking praises the first. An index against each store's own history shows where attention is really needed and which team has something worth sharing."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "Groups that are too small make one odd week look like a trend. New stores lack a fair history. Refits, road works and camera changes break comparisons, so mark them. Never publish a league table without the context, because teams at the bottom will dispute the data instead of improving the floor."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "List your stores with format, size and location type. Form three or four sensible groups. For each store note anything that changed in the last quarter. Choose two measures and review them as change over time, not just as totals."
        ]
      }
    ]
  },
  {
    "slug": "remote-leadership-view",
    "category": "Multi-store",
    "title": "Leading stores you cannot visit",
    "introduction": "A live view helps head office ask better questions.",
    "image": "/photos/ops-briefing.webp",
    "imageAlt": "Back-office screens showing live store camera views",
    "caption": "Back-office screens showing live store camera views. Illustrative image.",
    "closing": "Decide which three signals leadership should see daily.",
    "sections": [
      {
        "heading": "Distance creates delay",
        "paragraphs": [
          "Reports arrive after the busy day is over. Visits are rare and often announced."
        ]
      },
      {
        "heading": "Choose few signals",
        "paragraphs": [
          "Footfall, conversion, queues and camera health usually say more than a wall of charts."
        ]
      },
      {
        "heading": "Ask, do not accuse",
        "paragraphs": [
          "A dip is a question for the store manager, who may know about road works or a power cut."
        ]
      },
      {
        "heading": "Protect access",
        "paragraphs": [
          "Give each role only the views it needs, and review who has access when people change jobs."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose head office sees one store's conversion fall for three days. Instead of sending a warning, the regional lead asks what is happening. The manager explains that half the billing counters lost network service. The fix belongs to IT, not to the sales team. A shared view gave both people the same starting point."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "More screens do not mean better leadership. Watching live video all day is tiring, intrusive and rarely useful. Time zones make late alerts easy to miss. Local managers should see at least what head office sees, otherwise the data feels like a tool used against them."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Write down three questions leadership asks most about stores. Match each to one measure and one person who acts on it. Set a weekly slot to review them together with store managers, and drop any chart nobody has used after a month."
        ]
      }
    ]
  },
  {
    "slug": "camera-health",
    "category": "Getting started",
    "title": "A broken camera counts nobody",
    "introduction": "Gaps in data often come from the simplest fault.",
    "image": "/photos/store-occupancy.webp",
    "imageAlt": "Back-office screens showing live store camera views",
    "caption": "Back-office screens showing live store camera views. Illustrative image.",
    "closing": "Add a weekly camera status check to someone's duties.",
    "sections": [
      {
        "heading": "Silent failures",
        "paragraphs": [
          "A camera can be moved by a ladder, covered by a new sign or lose its connection without anyone noticing."
        ]
      },
      {
        "heading": "What to monitor",
        "paragraphs": [],
        "bullets": [
          "Stream online or offline",
          "Picture blocked or blurred",
          "View moved from its set position",
          "Clock on the recorder"
        ]
      },
      {
        "heading": "Why it matters for reports",
        "paragraphs": [
          "A quiet day and a dead feed look similar on a chart. Mark gaps clearly so nobody draws the wrong conclusion."
        ]
      },
      {
        "heading": "Assign ownership",
        "paragraphs": [
          "Someone should receive the alert and have a route to get it fixed."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose an entrance count drops to near zero on a Tuesday. A manager might suspect a disaster in trading. In fact a new seasonal sign is hanging in front of the lens. A status check that flags blocked or moved views would raise it the same morning, and the report would show a gap instead of a false collapse."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "A camera can be online and still useless. Dust, cobwebs, condensation and changes to the display all degrade the picture slowly. Recorder clocks drift and put events in the wrong hour. Do not fill missing periods with estimates without labelling them, and do not include them in comparisons."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Make a list of every camera that feeds a report, with a reference image of its correct view. Once a week, compare each live view with its reference. Note who to call for cabling, recorder and network faults, so a problem does not wait for someone to ask who owns it."
        ]
      }
    ]
  },
  {
    "slug": "campaign-measurement",
    "category": "Marketing",
    "title": "Did the campaign bring people in?",
    "introduction": "Footfall gives marketing a result to check, with care.",
    "image": "/pages/57.png",
    "imageAlt": "A mall seen from above",
    "caption": "A mall seen from above. Illustrative image.",
    "closing": "Set a baseline before your next local campaign.",
    "sections": [
      {
        "heading": "Set a baseline",
        "paragraphs": [
          "Record ordinary weeks before the campaign. Without them, any number can look like success."
        ]
      },
      {
        "heading": "Use a comparison store",
        "paragraphs": [
          "A similar branch without the campaign helps separate your effect from the season."
        ]
      },
      {
        "heading": "Look beyond entries",
        "paragraphs": [
          "Did visitor numbers rise, did dwell change in the promoted zone and did bills follow?"
        ]
      },
      {
        "heading": "Be honest about causes",
        "paragraphs": [
          "Holidays, weather and pay days move footfall too. Say so when you report the result."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose entries at a store rise by 12 per cent during a leaflet week. A similar store with no leaflets rises by 8 per cent in the same week. The part that might reasonably be linked to the campaign is nearer the difference of four points. Even that is an indication rather than proof, and repeating the test makes it stronger."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "Do not choose the baseline after seeing the results. Avoid running two offers at once if you want to know which one worked. A campaign can bring visitors who do not buy, so pair entries with bills. Online advertising may shift when people visit without increasing how many do."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Before the next campaign, record the dates, the message, the stores included and a comparison store. Save four ordinary weeks of footfall and bills as the baseline. Decide now what result would make you run it again, and what would make you stop."
        ]
      }
    ]
  },
  {
    "slug": "sales-context-pos",
    "category": "Conversion",
    "title": "Joining footfall with POS data",
    "introduction": "Traffic and bills together explain more than either alone.",
    "image": "/camvory-retail-store.webp",
    "imageAlt": "Shoppers and displays in a fashion store",
    "caption": "Shoppers and displays in a fashion store. Illustrative image.",
    "closing": "Check what your billing system can export.",
    "sections": [
      {
        "heading": "What you need",
        "paragraphs": [
          "Time-stamped bills from each store, and footfall for the same periods. Clocks on both systems should agree."
        ]
      },
      {
        "heading": "What becomes visible",
        "paragraphs": [
          "Conversion by hour, basket size on busy days and hours where people arrive but do not buy."
        ]
      },
      {
        "heading": "Watch for mismatches",
        "paragraphs": [],
        "bullets": [
          "Returns recorded as sales",
          "Bills entered later in a batch",
          "One till shared by two counters",
          "Online orders collected in store"
        ]
      },
      {
        "heading": "Start simple",
        "paragraphs": [
          "A daily export is enough to begin. Automate once the figures make sense."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose footfall peaks between five and seven while bills peak an hour later. Shoppers may be browsing and queuing before paying, so the hour labelled weak is really the hour of choosing. Looking at a slightly wider window, or at queue data, prevents the wrong conclusion that the evening team is not selling."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "Check how your billing system records voids, exchanges and split payments. A single family purchase can appear as several bills. Restrict access to sales data to those who need it. Customer details are not required to compare traffic with transactions, so leave them out of the export."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Ask your POS provider for a sample export with store, date, time and bill number only. Compare the till clock with the recorder clock. Line up one day of bills with one day of entries by hand. Problems found now are far cheaper than problems found after automation."
        ]
      }
    ]
  },
  {
    "slug": "privacy-by-design-retail",
    "category": "Privacy",
    "title": "Privacy is a design choice, not a footnote",
    "introduction": "Collect what answers the question and no more.",
    "image": "/pages/55.png",
    "imageAlt": "A person reviewing camera feeds",
    "caption": "A person reviewing camera feeds. Illustrative image.",
    "closing": "Ask us what is stored, where and for how long.",
    "sections": [
      {
        "heading": "Count, do not identify",
        "paragraphs": [
          "Most store questions need numbers and patterns, not names or faces matched to identities."
        ]
      },
      {
        "heading": "Tell people",
        "paragraphs": [
          "Clear signs at entrances explain that cameras and analytics are in use and who to contact."
        ]
      },
      {
        "heading": "Questions to settle",
        "paragraphs": [],
        "bullets": [
          "What is stored",
          "Who can see it",
          "How long it is kept",
          "How someone can raise a concern"
        ]
      },
      {
        "heading": "Check the law",
        "paragraphs": [
          "Rules differ between countries and states. Take legal advice before adding new kinds of analysis."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose a team wants to know how busy the store is by hour. A count answers this, so no images need to be kept for that purpose. Security footage may still be retained under its own policy. Keeping the two purposes separate makes each easier to explain to customers, staff and a regulator."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "Privacy promises must match the system as it is actually configured. Do not say nothing is stored if recordings are kept. New features change the picture, so review notices when you add them. A supplier's assurance does not remove your duties as the business that runs the cameras."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Write one page: what each camera is for, what is derived from it, who sees it and when it is deleted. Show it to someone outside the project and ask what worries them. Fix unclear answers before customers or staff have to ask."
        ]
      }
    ]
  },
  {
    "slug": "staff-trust-cameras",
    "category": "Privacy",
    "title": "Earning your team's trust around analytics",
    "introduction": "People accept measurement more readily when they understand it.",
    "image": "/pages/55.png",
    "imageAlt": "A person reviewing camera feeds",
    "caption": "A person reviewing camera feeds. Illustrative image.",
    "closing": "Brief your store team before anything goes live.",
    "sections": [
      {
        "heading": "Say what it is for",
        "paragraphs": [
          "Explain the questions being asked, such as when queues form, and what the data will not be used for."
        ]
      },
      {
        "heading": "Involve the floor",
        "paragraphs": [
          "Staff know why a counter is empty. Their explanations make the data useful."
        ]
      },
      {
        "heading": "Avoid constant policing",
        "paragraphs": [
          "Alerts should help people act. A stream of minor warnings damages morale and gets ignored."
        ]
      },
      {
        "heading": "Review together",
        "paragraphs": [
          "Share improvements the team made. Credit matters."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose a team hears that new analytics are coming and assumes they will be timed on every break. At a short briefing the manager explains that alerts cover empty counters and long queues, names who sees them and says they will not feed individual appraisals. Staff suggest a better zone for the billing area. The project starts with their help."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "Only promise what you will keep. If data might later be used for performance matters, say so and follow employment law and consultation duties. Do not introduce monitoring quietly, since discovery destroys trust. Give people a named person to raise concerns with, and answer them in reasonable time."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Draft five plain sentences: what is measured, why, who sees it, how long it is kept and what it is not used for. Read them to the team and invite questions. Record the questions you cannot answer yet and return with answers before launch."
        ]
      }
    ]
  },
  {
    "slug": "supermarket-aisles",
    "category": "Industries",
    "title": "Supermarkets: aisle flow and lane pressure together",
    "introduction": "Busy aisles today become billing queues a little later.",
    "image": "/photos/checkout-sale.webp",
    "imageAlt": "Supermarket checkout queue with a wait-time alert",
    "caption": "Supermarket checkout queue with a wait-time alert. Illustrative image.",
    "closing": "Begin with the entrance and the checkout lanes.",
    "sections": [
      {
        "heading": "Watch both ends",
        "paragraphs": [
          "Entrance counts warn of demand. Lane queues show whether the response was quick enough."
        ]
      },
      {
        "heading": "Fresh sections",
        "paragraphs": [
          "Gaps in fresh produce cost trust. A view can support restock checks where it sees the shelf clearly."
        ]
      },
      {
        "heading": "Peak planning",
        "paragraphs": [],
        "bullets": [
          "Evenings and weekends",
          "Pay days",
          "Festival weeks",
          "Weather changes"
        ]
      },
      {
        "heading": "Act early",
        "paragraphs": [
          "Open a lane when arrivals surge, not when the line reaches the aisles."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose entries jump in the half hour after offices close. The floor lead receives the signal and opens a third lane before the first two back up. Ten minutes later the basket-heavy shoppers reach the tills and the line stays short. The same pattern on most weekdays becomes a standing rota change."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "Trolleys and tall shelves hide people, so validate any aisle measure with care. Staff filling shelves can look like shoppers. A shelf view can suggest an empty space but may miss stock pushed to the back. Keep alerts few, or they will be lost among the noise of a busy shop."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Note the times lanes are opened today and who decides. Compare them with entry counts for the same days. Agree a simple rule for opening another lane, test it on two evenings and ask cashiers whether it came early enough."
        ]
      }
    ]
  },
  {
    "slug": "fashion-fitting-demand",
    "category": "Industries",
    "title": "Fashion stores: follow the path to the fitting room",
    "introduction": "Browsing, trying and buying are three different moments.",
    "image": "/photos/promo-table.webp",
    "imageAlt": "Visitors waiting outside fitting rooms with queue overlays",
    "caption": "Visitors waiting outside fitting rooms with queue overlays. Illustrative image.",
    "closing": "Choose one fixture and one fitting area to study.",
    "sections": [
      {
        "heading": "Three moments",
        "paragraphs": [
          "Which fixtures stop people, how many wait to try and how many buy each need their own view or data."
        ]
      },
      {
        "heading": "Layout tests",
        "paragraphs": [
          "Move a slow collection to a busier path and compare a similar week."
        ]
      },
      {
        "heading": "Help at the right time",
        "paragraphs": [
          "A stylist who arrives when a shopper lingers helps. One who follows them does not."
        ]
      },
      {
        "heading": "Peaks",
        "paragraphs": [
          "Weekend fitting demand often needs its own attendant."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose a jacket fixture draws many long pauses but few pieces reach the fitting room. Sizes on the floor turn out to be incomplete. Restocking and a clear size sign change the pattern. Without looking at each moment separately, the team might have concluded that the jackets were simply unpopular and marked them down."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "No analysis should look inside a fitting room, and local rules may limit views near it. Weekend behaviour differs from weekdays, so compare like with like. Mirrors and mannequins can confuse counting. Treat small samples cautiously, especially in boutiques where a few visitors swing every figure."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Pick one collection with a concern. Note its position, stock depth and sales. Ask staff to tally how many items from it are tried on for a week. Combine that with any lawful dwell view, change one thing and compare."
        ]
      }
    ]
  },
  {
    "slug": "mall-operations",
    "category": "Industries",
    "title": "Shopping malls: see entrances, floors and crowds",
    "introduction": "Large spaces need a shared picture.",
    "image": "/photos/promo-endcap.webp",
    "imageAlt": "Store floor with an activity zone around a denim display",
    "caption": "Store floor with an activity zone around a denim display. Illustrative image.",
    "closing": "Map your entrances before choosing views.",
    "sections": [
      {
        "heading": "Entrances differ",
        "paragraphs": [
          "One gate may feed the food court and another the anchor store. Counts by entrance guide signage and leasing talks."
        ]
      },
      {
        "heading": "Floors and corners",
        "paragraphs": [
          "Quiet zones may need events, better signs or a different tenant mix."
        ]
      },
      {
        "heading": "Crowd safety",
        "paragraphs": [
          "Set occupancy limits with your safety team and agree who acts when they are approached."
        ]
      },
      {
        "heading": "Talking to tenants",
        "paragraphs": [
          "Share aggregate traffic, with clear notes on how it was measured."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose counts show that a side entrance near parking is busy at weekends while signs there point away from the upper floor shops. New wayfinding sends some of that flow upstairs. Comparing upper floor traffic before and after, against other entrances, shows whether the signs made a difference."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "Large spaces need many views, and gaps between them mean the same person may be counted more than once. Be clear whether a figure is entries or unique visitors. Agree with tenants what you share. Crowd limits should come from fire and safety requirements, not from what a dashboard happens to show."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "List every public entrance and the camera that covers it. Mark the gaps. Choose the two entrances that matter most for leasing or safety and validate those first, then expand with the same method so the figures remain comparable."
        ]
      }
    ]
  },
  {
    "slug": "temple-festival-crowds",
    "category": "Industries",
    "title": "Places of worship: calmer festival days",
    "introduction": "Good crowd information supports the volunteers on the ground.",
    "image": "/camvory-mall-analytics.webp",
    "imageAlt": "Visitors in a mall atrium",
    "caption": "Visitors in a mall atrium. Illustrative image.",
    "closing": "Plan views and volunteer roles before the festival season.",
    "sections": [
      {
        "heading": "Know the pinch points",
        "paragraphs": [
          "Gates, stairs, shoe stands and darshan lines are where crowding builds."
        ]
      },
      {
        "heading": "Agree actions in advance",
        "paragraphs": [
          "Decide when to slow entry, open another route or add volunteers."
        ]
      },
      {
        "heading": "Technology is one layer",
        "paragraphs": [
          "Cameras and counts support, and never replace, trained stewards and an emergency plan."
        ]
      },
      {
        "heading": "Respect",
        "paragraphs": [
          "Explain signage in local languages and keep cameras away from private areas."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose volunteers see that the line from the shoe stand is backing into the main gate. A second stand opens and entry is slowed for a few minutes while the space clears. A count of people entering and leaving helps the control room judge when to resume. Trained people on the ground still make the decision."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "Festival crowds are dense, and camera counts are less accurate when people are packed closely. Never rely on a single number as a safety limit. Plan for power and network failure. Keep a public address system and clear manual signals ready, and follow the advice of local authorities."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Walk the visitor route with trustees and volunteer leads. Mark narrow points and decide who watches each. Write down the action for each warning level and rehearse it once before the festival. Then check which existing cameras can see those points."
        ]
      }
    ]
  },
  {
    "slug": "airport-passenger-flow",
    "category": "Industries",
    "title": "Airports: queues that arrive in waves",
    "introduction": "Flight schedules create sharp peaks.",
    "image": "/camvory-public-space-counting.webp",
    "imageAlt": "Visitors at a venue entrance",
    "caption": "Visitors at a venue entrance. Illustrative image.",
    "closing": "Start with one queue area that regularly backs up.",
    "sections": [
      {
        "heading": "Peaks are predictable, partly",
        "paragraphs": [
          "Schedules hint at demand, while delays upset it. Live queue views fill the gap."
        ]
      },
      {
        "heading": "Where to look",
        "paragraphs": [],
        "bullets": [
          "Check-in halls",
          "Security lanes",
          "Boarding areas",
          "Food and duty-free counters"
        ]
      },
      {
        "heading": "Act on it",
        "paragraphs": [
          "Open lanes, move staff and update signs."
        ]
      },
      {
        "heading": "Approvals",
        "paragraphs": [
          "Airports have strict security and data rules. Involve the operator's teams from the start."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose three departures fall close together and the security queue grows past its usual line. A live view lets the duty lead open another lane early and ask airline staff to guide passengers. Afterwards the flight schedule and queue record are compared, so similar clusters can be staffed in advance."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "Waiting time is not the same as queue length, since lanes move at different speeds. Barrier layouts change, which can break a configured zone. Operators usually have formal rules on who may access video and where it may be processed. Build approval time into any project plan."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Pick the area with the most complaints. Record how it is staffed, when it backs up and which cameras see it. Agree with the duty team what they would do with five more minutes of warning. That answer defines whether an alert is worth building."
        ]
      }
    ]
  },
  {
    "slug": "restaurant-waiting",
    "category": "Industries",
    "title": "Restaurants: the guests who leave before sitting",
    "introduction": "Waiting areas tell you about lost covers.",
    "image": "/camvory-fashion-journey.webp",
    "imageAlt": "A fashion store floor",
    "caption": "A fashion store floor. Illustrative image.",
    "closing": "Track the door and the waiting area for a few weekends.",
    "sections": [
      {
        "heading": "The walk-away",
        "paragraphs": [
          "A family that looks in, sees a crowd and leaves never appears in billing."
        ]
      },
      {
        "heading": "Signals to watch",
        "paragraphs": [
          "Waiting area length, tables needing clearing and arrivals by hour."
        ]
      },
      {
        "heading": "Simple fixes",
        "paragraphs": [
          "A clear waiting list, faster clearing and prep that matches the rush."
        ]
      },
      {
        "heading": "Kitchens and staff",
        "paragraphs": [
          "Tell the team what is being observed and why."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose the waiting area fills around eight on Saturdays while two tables stand uncleared for several minutes. Assigning one person to clearing during that hour seats parties sooner. Over a month the owner compares covers served and people leaving the queue, then decides whether the extra role is worth its cost."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "Do not put cameras where guests expect privacy, and be careful with audio, which is separately regulated in many places. Large groups arriving together can distort an average. Faster turnover should not mean rushing diners. Kitchen delays can look like front-of-house problems, so check both."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Have the host note for two weekends how many parties leave without being seated and at what time. Note which tables were waiting to be cleared. That simple record shows whether the problem is capacity, clearing or the kitchen, and where a camera view would help."
        ]
      }
    ]
  },
  {
    "slug": "warehouse-dock-visibility",
    "category": "Industries",
    "title": "Warehouses: what is happening at the dock?",
    "introduction": "Idle and crowded bays both cost time.",
    "image": "/camvory-mall-analytics.webp",
    "imageAlt": "Visitors in a mall atrium",
    "caption": "Visitors in a mall atrium. Illustrative image.",
    "closing": "List your bays and which cameras see them.",
    "sections": [
      {
        "heading": "Dock rhythm",
        "paragraphs": [
          "Knowing when bays are busy helps schedule arrivals and labour."
        ]
      },
      {
        "heading": "Restricted areas",
        "paragraphs": [
          "Set zones where entry should raise an alert, especially after hours."
        ]
      },
      {
        "heading": "Safety",
        "paragraphs": [
          "Views can support reviews of walkways and blocked exits. They do not replace training or floor supervision."
        ]
      },
      {
        "heading": "Multi-site",
        "paragraphs": [
          "Compare patterns between sites with similar volumes."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose two bays stand idle all morning and all four are full by mid-afternoon, with vehicles waiting outside. Seeing the pattern, the planner asks carriers to spread arrivals. Labour is moved to match. The record of bay use over the following weeks shows whether the schedule change held."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "Forklifts and stacked pallets block views, and layouts change often. A camera view is not a substitute for physical barriers, lock-out procedures or training. Worker monitoring is regulated in many places, so consult staff and their representatives. Keep safety reports focused on fixing conditions rather than blaming individuals."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Draw the dock and mark which camera sees each bay and walkway. Ask supervisors when congestion happens and what it delays. Log bay use by hour for a week, even by hand. Use that to decide which views and alerts would change a decision."
        ]
      }
    ]
  },
  {
    "slug": "showroom-attention",
    "category": "Industries",
    "title": "Car and furniture showrooms: notice the visitor",
    "introduction": "Fewer visitors make each one matter.",
    "image": "/photos/live-showroom.webp",
    "imageAlt": "Counting zone overlaid on a furniture showroom",
    "caption": "Counting zone overlaid on a furniture showroom. Illustrative image.",
    "closing": "Set an unattended-visitor alert for one display zone.",
    "sections": [
      {
        "heading": "Long visits",
        "paragraphs": [
          "People may stay a long while and still leave without speaking to anyone."
        ]
      },
      {
        "heading": "Where attention goes",
        "paragraphs": [
          "Dwell around particular models or room sets shows what draws interest."
        ]
      },
      {
        "heading": "Gentle help",
        "paragraphs": [
          "Offer assistance after a sensible pause."
        ]
      },
      {
        "heading": "Follow up",
        "paragraphs": [
          "Compare visits with enquiries and test drives recorded by your team."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose a visitor spends several minutes beside one model while both advisers are at their desks. A discreet alert lets one walk over, offer help and answer a question about delivery. Over time the showroom compares assisted visits with enquiries to see whether timing matters."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "Approaching too quickly can drive people away, so agree a comfortable delay. Couples and families browse differently from single visitors. Do not count an adviser standing near a display as a customer. A visit that ends without a sale today may return later, which short-term figures will miss."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Choose the display that matters most this month. Ask advisers to note visitors they missed and why. Agree how long a visitor may browse before someone offers help, try it for two weeks and ask the team how it felt on the floor."
        ]
      }
    ]
  },
  {
    "slug": "bank-branch-queues",
    "category": "Industries",
    "title": "Bank branches: shorter waits at the counter",
    "introduction": "Branch demand shifts through the month.",
    "image": "/camvory-fashion-journey.webp",
    "imageAlt": "A fashion store floor",
    "caption": "A fashion store floor. Illustrative image.",
    "closing": "Review counter cover for salary week.",
    "sections": [
      {
        "heading": "Monthly patterns",
        "paragraphs": [
          "Salary dates and due dates crowd counters and machines."
        ]
      },
      {
        "heading": "Separate the queues",
        "paragraphs": [
          "Cash, service desk and ATM lines need different responses."
        ]
      },
      {
        "heading": "Security first",
        "paragraphs": [
          "Branch camera access is sensitive. Agree permissions and data handling with your security team."
        ]
      },
      {
        "heading": "Improve",
        "paragraphs": [
          "Move routine requests to a help desk during peaks."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose the cash line doubles on the first three working days of the month while the service desk is quiet. Cross-trained staff move to a second cash window for those days, and a greeter directs deposit customers to machines. Waiting falls where it was worst without adding permanent posts."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "Banking halls hold sensitive activity, so views of keypads, documents and screens must be avoided. Data access should be tightly logged. Elderly or first-time customers may need more time, and a queue target must not push staff to hurry them. Security procedures always take priority over convenience."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "List the dates of salary and bill peaks for one branch. Ask tellers which transactions take longest. Plan cover for the next peak in advance, note how long lines got and review with the branch manager and security officer afterwards."
        ]
      }
    ]
  },
  {
    "slug": "real-time-vs-reports",
    "category": "Operations",
    "title": "Real time or weekly report? You need both",
    "introduction": "Some problems expire in minutes.",
    "image": "/pages/61.png",
    "imageAlt": "A staff member watching the shop floor",
    "caption": "A staff member watching the shop floor. Illustrative image.",
    "closing": "Sort your alerts into act now and review later.",
    "sections": [
      {
        "heading": "Act now",
        "paragraphs": [
          "Queues, crowding, unattended counters and camera faults cannot wait for a meeting."
        ]
      },
      {
        "heading": "Review later",
        "paragraphs": [
          "Layout, rotas and campaigns are better judged over weeks."
        ]
      },
      {
        "heading": "Avoid alert fatigue",
        "paragraphs": [
          "Every alert should have an owner and an action. Remove those that do not."
        ]
      },
      {
        "heading": "A useful rhythm",
        "paragraphs": [],
        "bullets": [
          "Live alerts for the floor",
          "A daily summary for managers",
          "A weekly review for operations",
          "A monthly view for leadership"
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose an empty counter alert arrives in a weekly report. It is accurate and useless, because the customer left days ago. The same fact, sent in two minutes, lets someone step over. A weekly view of how often it happened then shows whether the rota needs changing. Each timing answers a different question."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "Sending everything live exhausts people, and sending everything weekly hides emergencies. Decide who is off duty and who covers. A report that nobody reads should be shortened or stopped. Check that live figures and weekly totals are calculated the same way, or arguments will start over which is right."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "List every alert and report you receive today. Beside each, write the action it has caused in the past month. Remove or merge those with none. For what remains, set an owner, a response time and a date to review the list again."
        ]
      }
    ]
  },
  {
    "slug": "footfall-seasonality",
    "category": "Accuracy",
    "title": "Holidays, weather and pay days: reading footfall in context",
    "introduction": "A dip is not always a problem.",
    "image": "/photos/temple-courtyard.webp",
    "imageAlt": "Visitors crossing a counting line at a store entrance",
    "caption": "Visitors crossing a counting line at a store entrance. Illustrative image.",
    "closing": "Start an events diary beside your footfall data.",
    "sections": [
      {
        "heading": "Compare the right days",
        "paragraphs": [
          "Festival weeks should be compared with last year's festival, not last month."
        ]
      },
      {
        "heading": "Keep a diary",
        "paragraphs": [
          "Note rain, heat, road works, outages and local events."
        ]
      },
      {
        "heading": "Watch several stores",
        "paragraphs": [
          "If all branches fall together, look outside the store. If one falls, look inside."
        ]
      },
      {
        "heading": "Be patient",
        "paragraphs": [
          "A few weeks of data can mislead. Confidence grows with time."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose footfall is down 18 per cent on last week. The diary shows two days of heavy rain and a festival the week before. Against the same festival-to-normal pattern last year, the fall looks ordinary. No action is needed, and the team avoids a rushed discount that would have cost margin for nothing."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "Festival dates move in the calendar, so match by event rather than date. A refit or camera change can create a step that looks seasonal. Do not explain every dip after the fact with whatever is convenient. If several causes are possible, say that you do not yet know."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Create a shared sheet with date, weather, local events, outages and promotions. Fill in the past month from memory and messages, then keep it daily. In three months you will read changes with far more confidence than any chart alone allows."
        ]
      }
    ]
  },
  {
    "slug": "questions-before-buying",
    "category": "Getting started",
    "title": "Twelve questions to ask before buying video analytics",
    "introduction": "Good answers are specific to your site.",
    "image": "/pages/55.png",
    "imageAlt": "Camera feeds on a wall of screens",
    "caption": "Camera feeds on a wall of screens. Illustrative image.",
    "closing": "Send us these questions. We will answer them for your stores.",
    "sections": [
      {
        "heading": "About your cameras",
        "paragraphs": [],
        "bullets": [
          "Which of my cameras can be used as they are?",
          "What needs moving or replacing?",
          "How is the recorder connected?",
          "What happens if the internet drops?"
        ]
      },
      {
        "heading": "About the results",
        "paragraphs": [],
        "bullets": [
          "How will accuracy be checked here?",
          "Which measures are estimates?",
          "How are staff handled?",
          "Can I export my data?"
        ]
      },
      {
        "heading": "About trust",
        "paragraphs": [],
        "bullets": [
          "What is stored and where?",
          "Who can access it?",
          "How long is it kept?",
          "What happens to data if we stop?"
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose two suppliers both say their counting is accurate. One offers to validate at your door with a manual count and to list which of your cameras are unsuitable. The other quotes a percentage and asks for an order. The questions make the difference visible. Choose the answer you can test, not the number that sounds highest."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "Ask for answers in writing. Check what the price includes: setup, support, extra cameras, storage and data export. Clarify what happens when a camera is moved. Ask to see a sample report from a pilot process, and treat demonstrations on ideal footage as demonstrations rather than evidence about your store."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Gather your camera list, a floor plan and your three most important questions. Send the same pack to each supplier so answers can be compared. Score replies on clarity, how results will be validated and what happens to your data."
        ]
      }
    ]
  },
  {
    "slug": "floor-instructions",
    "category": "Operations",
    "title": "Turn data into one clear instruction",
    "introduction": "Floor teams need the next step, not a chart.",
    "image": "/photos/supermarket-produce.webp",
    "imageAlt": "Clothing store floor with anonymous visitor outlines and a dwell zone",
    "caption": "Clothing store floor with anonymous visitor outlines and a dwell zone. Illustrative image.",
    "closing": "Write the response for your three most common alerts.",
    "sections": [
      {
        "heading": "Charts are for planning",
        "paragraphs": [
          "During a rush, nobody studies a graph. A short message with a place and an action works."
        ]
      },
      {
        "heading": "Good instructions",
        "paragraphs": [
          "Open counter two. Help needed at fitting rooms. Aisle three is unattended."
        ]
      },
      {
        "heading": "Train for them",
        "paragraphs": [
          "Agree who responds first and who covers."
        ]
      },
      {
        "heading": "Learn from misses",
        "paragraphs": [
          "If an instruction is ignored often, it may be badly timed, unclear or unhelpful. Change it."
        ]
      },
      {
        "heading": "A worked example",
        "paragraphs": [
          "Suppose an alert reads \"occupancy threshold exceeded in zone 4\". A new colleague may not know where zone four is or what to do. \"Help at fitting rooms, more than five waiting\" is understood at a glance. The same data produces a better result simply because the words name a place and a task."
        ]
      },
      {
        "heading": "Mistakes to avoid",
        "paragraphs": [
          "Messages sent to everyone are often answered by no one. Do not attach blame, such as naming who left a counter. Consider noisy floors and staff without phones in hand. Test wording with the people who receive it, in their preferred language where possible."
        ]
      },
      {
        "heading": "What to do this week",
        "paragraphs": [
          "Take your three most common alerts and rewrite each as place, problem and next step, in under ten words. Name the first responder and the backup. Try them for a week and ask the team which message was unclear or arrived too late."
        ]
      }
    ]
  }
];

/* All trip content that the hub computes with: paths, decisions, cost inputs, itinerary, districts.
   Edit here; index.html and one-pager.html both read this file. Prices are US dollars unless noted.
   Sources, in research_notes/China trip spring 2027/:
     [dates]  digests/dates_entry_flights.md     [stay] digests/stay_and_get_around.md
     [sights] digests/sights_and_guides.md       [health] health_safety_law_insurance.md, section 5
     [paths]  paths_reports_shanghai.md           [fhr] first_hand_reports.md (tallies as of 2 Dec 2026)
   Fares and hotel rates were read on 2 December 2026 for 9-18 April 2027 (9-24 April for the two). */
window.TRIP = {
  meta: { draft: "Decision draft from checked research", updated: "2 December 2026" },

  group: { short: 4, long: 2, shortLabel: "The four", longLabel: "The two staying on" },

  /* Trip shapes [paths; fhr; sights section 4]. Nights must match cost.nights below. */
  paths: [
    {
      id: "A", line: "l1", name: "Beijing together, then Shanghai for two", pick: true, tag: "",
      blurb: "All six land in Beijing 北京 on Saturday night and stay eight nights in one hotel, with one sight around midday and an afternoon in a district each day. The four fly home on the second Sunday; the two take the fast train to Shanghai 上海 for six more nights.",
      short: [{ city: "Beijing", zh: "北京", nights: 8 }],
      long: [{ city: "Beijing", zh: "北京", nights: 8 }, { move: "train" }, { city: "Shanghai", zh: "上海", nights: 6 }],
      pros: [
        "One hotel and no travel day for the four.",
        "Time for the Great Wall, the Forbidden City and five more sights at one a day, with room to swap days if wind or rain spoils one.",
        "The cheapest shape: a round trip for the four, and the two's ticket home from Shanghai costs $50 more."
      ],
      cons: [
        "The four never see Shanghai, the stronger city for fashion and shopping.",
        "Planners give a first visit to Beijing four or five nights, so some days here are shopping days."
      ]
    },
    {
      id: "B", line: "l2", name: "Both cities for everyone", pick: false, tag: "Needs a ninth night",
      blurb: "Five nights in Beijing, then the train to Shanghai: four nights there for the four, who fly home on a Monday after nine nights, and nine for the two. The trip-shape research rates this the best match for a group that puts shopping first.",
      short: [{ city: "Beijing", zh: "北京", nights: 5 }, { move: "train" }, { city: "Shanghai", zh: "上海", nights: 4 }],
      long: [{ city: "Beijing", zh: "北京", nights: 5 }, { move: "train" }, { city: "Shanghai", zh: "上海", nights: 9 }],
      pros: [
        "Everyone sees both cities, and Shanghai is the easier city and the stronger one for fashion, tailoring and boutiques.",
        "Matches the planners' advice (Beijing four or five nights, Shanghai three or four); 19 of 25 recent travelers' routes combined the two cities.",
        "A ticket into Beijing and home from Shanghai cost the same as a round trip from Chicago for 18 April."
      ],
      cons: [
        "The four need a ninth night and an eleventh day away, flying home on a Monday; from Chicago that ticket was the same $1,016 on 2 December.",
        "A packing day, a 4.5-hour train and a second hotel for everyone.",
        "Nine nights in Shanghai is long for the two without day trips to Suzhou 苏州 or Hangzhou 杭州."
      ]
    },
    {
      id: "C", line: "l4", name: "Shanghai for the four, Beijing after for the two", pick: false, tag: "No Great Wall for the four",
      blurb: "All six land in Shanghai 上海 and stay eight nights, with day trips to Suzhou 苏州 or Hangzhou 杭州. The four fly home from there; the two take the train to Beijing 北京 for six nights.",
      short: [{ city: "Shanghai", zh: "上海", nights: 8 }],
      long: [{ city: "Shanghai", zh: "上海", nights: 8 }, { move: "train" }, { city: "Beijing", zh: "北京", nights: 6 }],
      pros: [
        "The easiest city for a first visit: more English, a compact centre and a simple metro.",
        "The most shopping, with Suzhou and Hangzhou 25 to 60 minutes away by train."
      ],
      cons: [
        "No Great Wall or Forbidden City for the four, on what may be their only trip to China.",
        "The two end the trip in Beijing, the more tiring city.",
        "Eight nights is long for Shanghai: one recent traveler found seven too many."
      ]
    },
    {
      id: "D", line: "l5", name: "Both cities in eight nights", pick: false, tag: "Tight",
      blurb: "Four nights in Beijing, then the train to Shanghai for four more, all inside the same Friday-to-Sunday dates; the two stay on in Shanghai for ten nights.",
      short: [{ city: "Beijing", zh: "北京", nights: 4 }, { move: "train" }, { city: "Shanghai", zh: "上海", nights: 4 }],
      long: [{ city: "Beijing", zh: "北京", nights: 4 }, { move: "train" }, { city: "Shanghai", zh: "上海", nights: 10 }],
      pros: [
        "Both cities without an extra day off.",
        "Beijing's three big days still fit: the Temple of Heaven, the Great Wall on Monday and the Forbidden City on Tuesday."
      ],
      cons: [
        "Only three full days in Beijing after a late Saturday arrival, with no slack if wind or rain spoils one.",
        "A packing day and a 4.5-hour train in the middle of a short trip.",
        "Ten nights in Shanghai is a long second week for the two."
      ]
    }
  ],

  /* The seven decisions. "rec" marks our pick; app.js shows "why" as "Why it matters" and "by" as "Decide by". */
  decisions: [
    {
      id: "dates", title: "When to go", ask: "Which window works for all six?", by: "Mid-December 2026",
      why: "The window sets the fares, the weather and the crowds, and when visas can be filed, since applications open 90 days before arrival.",
      more: "#ready", moreLabel: "Season and holidays",
      options: [
        { id: "mar", title: "Late March: 19 to 28 March", short: "Late March",
          note: "Low crowds and Shanghai's cherry blossom, but highs of 13°C (55°F) in Beijing, a high dust risk and Two Sessions dates still unknown. Chicago fares are $168 more each for a similar connection, and hotels about 10% less. Visa applications open about 20 December, before the $140 fee's stated end." },
        { id: "apr", title: "Mid-April: 9 to 18 April", short: "Mid-April, 9 to 18 April", rec: true,
          note: "Highs of 21°C (70°F) in both cities, but catkin fluff and dust in Beijing, and the two reach Shanghai on Formula 1 race day (18 April), so book their room early. Our pick: Chicago seats cost $121 less than in mid-May for the same connection, and mild days suit a midday sight and an afternoon on foot." },
        { id: "may", title: "Mid-May: 7 to 16 May", short: "Mid-May",
          note: "The warmest, with highs of 27°C (81°F), past the Labour Day 劳动节 crowds and the catkin peak, with no events in Shanghai. Chicago fares are $121 more each for the same connection (the same price only with a 15-hour layover), and Saturday 8 May is a working day in China." }
      ]
    },
    {
      id: "path", title: "The shape of the trip", ask: "One city for the four, or two?", by: "Mid-December 2026",
      why: "It decides which tickets to buy (a round trip, or into Beijing and home from Shanghai), how many hotel moves and train days there are, and whether the four see Shanghai.",
      more: "#shanghai", moreLabel: "Shanghai for the two",
      options: [
        { id: "A", title: "A: Beijing together, Shanghai for two", short: "A: Beijing, then Shanghai for two", rec: true,
          note: "Eight nights in Beijing 北京 for all six; the two then take the train to Shanghai 上海 for six. Our pick: it keeps the four to ten days door to door, with one hotel, one sight a day and no train day, though the four miss Shanghai. If the four can take an eleventh day, B adds Shanghai for about $1,550 more for the group." },
        { id: "B", title: "B: Both cities for everyone", short: "B: both cities, nine nights",
          note: "Beijing five nights, then Shanghai four for the four (home on a Monday) and nine for the two. The trip-shape research rates it the best fit for a shopping-first group if the four have nine nights; their Monday ticket home from Shanghai was the same $1,016 from Chicago, but they pay for a ninth night, a train and a second hotel." },
        { id: "C", title: "C: Shanghai for the four", short: "C: Shanghai for the four",
          note: "Eight nights in Shanghai, the easier city with the most shopping; the two go on to Beijing for six. The four miss the Great Wall and the Forbidden City, and the two end in the harder city." },
        { id: "D", title: "D: Both cities in eight nights", short: "D: both cities in eight nights",
          note: "Beijing four nights and Shanghai four inside the same eight nights; the two stay on in Shanghai. Both cities with no extra day off, but only three full Beijing days and a train day in the middle." }
      ]
    },
    {
      id: "cabin", title: "How to fly", ask: "Which cabin? Every priced fare has one stop.", by: "Mid-December 2026",
      why: "Flights are the largest single cost for each traveler, and there is no nonstop from Chicago; Google rated mid-April fares from Chicago as low on 2 December.",
      more: "#ready", moreLabel: "Flights and bags",
      options: [
        { id: "economy", title: "Economy, one stop", short: "Economy via Seoul", rec: true,
          note: "Korean Air via Seoul: $1,016 round trip from Chicago and $993 from New York with 2- to 3-hour connections, and $1,066 for the two flying home from Shanghai. Our pick: the cheapest from both cities, and six seats on one booking held the same price." },
        { id: "premium", title: "Premium economy", short: "Premium economy",
          note: "About $2,500 from Chicago (EVA via Taipei 台北), roughly 2.5 times economy. Google flags 11 of 12 Chicago-Beijing results as partly economy on the way out; unmixed fares with normal connections exist only to Shanghai." },
        { id: "business", title: "Business class", short: "Business",
          note: "$6,653 from Chicago with a normal connection ($5,084 only with an 11-hour layover in Tokyo) and $5,699 from New York: five to seven times economy." }
      ]
    },
    {
      id: "entry", title: "Visa or visa-free transit", ask: "Does everyone get a tourist visa?", by: "Mid-December 2026",
      why: "A US passport needs a tourist visa or the 240-hour visa-free transit, and transit only works on tickets that arrive from one country and leave for another, so this choice changes the flight booking.",
      more: "#ready", moreLabel: "Visa steps",
      options: [
        { id: "visa", title: "Tourist visa for all six", short: "Visas for all six", rec: true,
          note: "$185 each (the reduced $140 is confirmed only to 31 December 2026), filed online and handed in at the Chicago consulate from about 10 January for mid-April; ready in about four business days. Our pick: it costs about the same as a transit routing, keeps everyone on the cheapest tickets and removes the check-in risk." },
        { id: "mixed", title: "Visa-free transit for the four", short: "Transit for the four",
          note: "The four enter without a visa for up to 10 days, flying in via Seoul and home via Amman or Hong Kong 香港 on separate tickets: $179 more from Chicago and $194 from New York, with 26 to 37 hours home. Airlines have refused boarding over separate onward tickets; the two still need visas." }
      ]
    },
    {
      id: "hotel", title: "Comfort level", ask: "How much to spend on hotels and day-to-day?", by: "January 2027",
      why: "Hotels are the second-largest cost, and this level also sets the day budget for food, tickets and getting around, and the class of the Shanghai train.",
      more: "#beijing", moreLabel: "Where to stay",
      options: [
        { id: "value", title: "Good value", short: "Good value",
          note: "About $100 a twin room a night in Beijing, often at Chongwenmen 崇文门 (Xinqiao, New World) or in Wangfujing (Sunworld, Peace Hotel), and $105 in Shanghai; $50 a day each for food, tickets and getting around; second-class train. Some are dated, and the cheapest Xinqiao room has only an indoor window." },
        { id: "mid", title: "Comfortable", short: "Comfortable", rec: true,
          note: "About $150 a twin room in Wangfujing 王府井 (Manxin, Sunworld Dynasty, Prime, Regent) and $175 in Shanghai; $80 a day each; first-class train. Our pick: modern hotels with lifts and car access in the base area the research favours, about 15 minutes' walk from the Forbidden City." },
        { id: "splurge", title: "Splurge", short: "Splurge",
          note: "About $490 a room in Beijing (The PuXuan, Waldorf Astoria, Rosewood, The Peninsula) and $355 in Shanghai (Bellagio, Fairmont Peace Hotel); $180 a day each; business-class train. Deposits of $225 to $300 (CNY 1,500 to 2,000) a night or a room are usual." }
      ]
    },
    {
      id: "rooms", title: "Rooms", ask: "Who shares?", by: "January 2027",
      why: "Hotels charge by the room, not the person, so sharing halves each person's hotel bill; every passport is scanned at check-in, and each room carries its own deposit.",
      options: [
        { id: "three", title: "Three twin rooms", short: "Three twin rooms", rec: true,
          note: "Two to a room: three rooms in Beijing and one in Shanghai for the two. Our pick: it halves everyone's hotel bill, and a search for six adults in three rooms priced each at the normal room rate; ask for two beds, since many rooms have one king." },
        { id: "four", title: "Four rooms", short: "Four rooms",
          note: "Two twin rooms for the four, and a room each for the two who stay on, so the traveler in their 60s has a room alone. Hotels cost about a third more in Beijing, and twice as much for the two in Shanghai." },
        { id: "six", title: "A room each", short: "Six rooms",
          note: "The most privacy, at twice the hotel cost of sharing, and six deposits or card holds at check-in." }
      ]
    },
    {
      id: "guide", title: "Guide and driver", ask: "How much hand-holding do we want?", by: "Late March 2027",
      why: "Six people plus a guide do not fit a seven-seat car, so any guided day needs a van. Companies want passports and a 20 to 30% deposit about two weeks ahead, and none has quoted for six yet, so these are list prices.",
      more: "#guide", moreLabel: "How guides work",
      options: [
        { id: "none", title: "On our own", short: "No guide",
          note: "Subway, DiDi in two cars and an airport van, plus a van with driver for the Great Wall day ($170 for six) or the official bus at $12 (CNY 80) each. Of 35 recent travelers who said how they got around, 15 used no help and 2 hired only a driver for the Wall." },
        { id: "hybrid", title: "A few guided days", short: "A few guided days", rec: true,
          note: "A guided Great Wall day and a guided Forbidden City day, about $1,100 for six with tickets and tips; on our own the other days and in Shanghai. Our pick: a guide helps most where tickets, security lines and the vehicle matter, and every recent traveler who judged paid help spoke well of it." },
        { id: "full", title: "Guide and van every day", short: "Guide every day",
          note: "A guide and a 15-seat van every Beijing day at about $385 a day with tips, airport runs included, and the same in Shanghai for the two. Nothing to arrange, but the van sits idle on shopping afternoons." }
      ]
    }
  ],

  cost: {
    fx: 6.662,                                          // yuan per US dollar, X-Rates 2 Dec 2026 [stay]
    nights: {
      A: { short: { bj: 8, sh: 0 }, long: { bj: 8, sh: 6 } },
      B: { short: { bj: 5, sh: 4 }, long: { bj: 5, sh: 9 } },
      C: { short: { bj: 0, sh: 8 }, long: { bj: 6, sh: 8 } },
      D: { short: { bj: 4, sh: 4 }, long: { bj: 4, sh: 10 } }
    },
    flights: {
      /* Round trip per person, taxes in, cheapest fare with a connection under about 5 hours [dates section 4].
         beijing and shanghai: 9-18 April. openjaw: into Beijing 9 April, home from Shanghai 24 April (the two).
         openjawShort: the same ticket home on 18 April, priced in economy only (the four on paths B and D).
         Path C's two fly into Shanghai and home from Beijing, which was not priced: the open jaw stands in. */
      chicago: {
        economy: { beijing: 1016, openjaw: 1066, openjawShort: 1016, shanghai: 1016 },   // Korean Air via Seoul [dates]
        premium: { beijing: 2528, openjaw: 2568, shanghai: 2568 },                       // EVA; mostly partly economy [dates]
        business: { beijing: 6653, openjaw: 6488, shanghai: 5145 }                       // normal connections [dates]
      },
      nyc: {
        economy: { beijing: 993, openjaw: 1067, openjawShort: 1017, shanghai: 1017 },    // Korean Air; JFK 2:00 AM [dates]
        premium: { beijing: 2023, openjaw: 4985, shanghai: 2439 },                       // thin result lists [dates]
        business: { beijing: 5699, openjaw: 7451, shanghai: 5699 }                       // ANA [dates]
      },
      /* Change from mid-April for each origin, like-for-like economy; applied to every cabin because premium
         and business were checked only in April [dates]. */
      dateAdj: { chicago: { mar: 168, apr: 0, may: 121 }, nyc: { mar: 24, apr: 0, may: 24 } },
      /* Extra fare for a routing that qualifies the four for visa-free transit (two one-way tickets) [dates]. */
      transitPremium: { chicago: 179, nyc: 194 }
    },
    /* Share of a room each person pays: 0.5 = two to a twin room, 1 = a room alone. "four" gives the two who
       stay on a room each; the traveler in their 60s is one of the two [stay; coordinator, 2 Dec 2026]. */
    rooms: { three: { short: 0.5, long: 0.5 }, four: { short: 0.5, long: 1 }, six: { short: 1, long: 1 } },
    hotel: {                                            // per twin room per night, all-in (taxes and fees) [stay]
      bj: { value: 100, mid: 150, splurge: 490 },       // medians, 10-17 April, Wangfujing and nearby [stay]
      sh: { value: 105, mid: 175, splurge: 355 },       // central medians, 18-24 April [stay]
      dateFactor: { mar: 0.9, apr: 1, may: 1 }          // March is an estimate: Beijing 6-13 March ran 0.86 [stay]
    },
    daily: { value: 50, mid: 80, splurge: 180 },        // per person per night: food, local transport, tickets, coffee [stay]
    /* Guide and driver, whole-group dollars [sights section 5]. fixed = set pieces; perDay = each further full day
       in the city; pairShare = the share of the group price the two pay when only they are in that city.
       hybrid's 1,100 includes about 230-290 of Wall and palace tickets. full includes every airport and station run. */
    guide: {
      none: { bj: { fixed: 170, perDay: 0, pairShare: 0.8 }, sh: { fixed: 0, perDay: 0, pairShare: 0.8 }, transfersIncluded: false },
      hybrid: { bj: { fixed: 1100, perDay: 0, pairShare: 0.53 }, sh: { fixed: 0, perDay: 0, pairShare: 1 }, transfersIncluded: false },
      full: { bj: { fixed: 285, perDay: 385, pairShare: 0.85 }, sh: { fixed: 165, perDay: 385, pairShare: 0.85 }, transfersIncluded: true }
    },
    train: { value: 100, mid: 160, splurge: 300 },      // Beijing South to Shanghai Hongqiao, one way, second, first or business class, with booking fee [stay]
    airportRun: 15,                                     // per person each way: pre-booked 15-seat van from Capital, $90 for six [stay]
    visa: 185,                                          // standard fee; the reduced $140 is confirmed only to 31 Dec 2026 [dates]
    /* Comprehensive plan ($100,000-150,000 medical) on a USD 5,000 trip, MoneyGeek averages: $156 at ages 20-50,
       $298 at 65. The two: the average of one traveler under 50 and one at 65 [health; MoneyGeek page, checked 2 Dec 2026]. */
    insurance: { short: 156, long: 227 },
    phone: { short: 35, long: 45 },                     // unlimited-data eSIM, 10 days or 15 days [stay]
    caveat: "Fares and hotel rates were read on 2 December 2026 and will move. Insurance is comprehensive cover priced on a $5,000 trip, less for a cheaper trip or medical-only cover; cover for pre-existing conditions or cancel-for-any-reason must be bought within 14 to 21 days of the first trip payment. Guide prices are list prices, not quotes.",

    /* Where each cost input comes from, for the Budget page. line = a TripModel.LINES key, or "fx".
       value matches the number above; dir is the saved copy, relative to the project folder. */
    basis: [
      { line: "fx", what: "Exchange rate", value: "6.662 yuan to the dollar",
        how: "Mid-market rate on X-Rates; every yuan price on the site is converted at this rate.", seen: "2 Dec 2026",
        url: "https://www.x-rates.com/calculator/?from=USD&to=CNY&amount=1",
        dir: "archive/snapshots/x-rates.com/calculator-from-usd-to-cny-amount-1-939a29c3/20261202T193955Z" },
      { line: "flights", what: "Economy round trip from Chicago, 9-18 April 2027", value: "Beijing $1,016; Shanghai $1,016; into Beijing, home from Shanghai $1,066 on 24 April ($1,016 on 18 April)",
        how: "Cheapest fare with a connection under about 5 hours on Google Flights (Korean Air via Seoul), one adult, taxes in; six seats on one booking priced the same as one. Into Beijing on 9 April and home from Shanghai on Monday 19 April (path B for the four) was also $1,016.", seen: "2 Dec 2026",
        url: "https://www.google.com/travel/flights?q=Flights%20to%20Beijing%20from%20Chicago%20on%202027-04-09%20through%202027-04-18&curr=USD&hl=en&gl=us",
        dir: "archive/snapshots/google.com/travel-flights-q-flights-20to-20beijing-20from-20chicago-20on-202027-0-e1f75051/20261202T191644Z" },
      { line: "flights", what: "Premium economy round trip from Chicago, 9-18 April 2027", value: "Beijing $2,528; Shanghai $2,568; open jaw $2,568",
        how: "Cheapest premium economy fares on Google Flights (EVA via Taipei); most are flagged as partly economy on the way out, and the only unmixed Beijing fare was $2,990 with a 12-hour layover.", seen: "2 Dec 2026",
        url: "https://www.google.com/travel/flights/search?tfs=GiESCjIwMjctMDQtMDlqBRIDT1JEcgUSA1BFS3IFEgNQS1gaIRIKMjAyNy0wNC0xOGoFEgNQRUtqBRIDUEtYcgUSA09SREABSAKYAQE&curr=USD&hl=en&gl=us",
        dir: "archive/snapshots/google.com/travel-flights-search-tfs-giescjiwmjctmdqtmdlqbridt1jecgusa1bfs3ifegnq-7c889c5d/20261202T201555Z" },
      { line: "flights", what: "Business round trip from Chicago, 9-18 April 2027", value: "Beijing $6,653; Shanghai $5,145; open jaw $6,488",
        how: "Cheapest business fares with a normal connection (Philippine to Beijing, ANA to Shanghai, EVA open jaw); $5,084 to Beijing only with an 11h40 layover.", seen: "2 Dec 2026",
        url: "https://www.google.com/travel/flights/search?tfs=GiESCjIwMjctMDQtMDlqBRIDT1JEcgUSA1BFS3IFEgNQS1gaIRIKMjAyNy0wNC0xOGoFEgNQRUtqBRIDUEtYcgUSA09SREABSAOYAQE&curr=USD&hl=en&gl=us",
        dir: "archive/snapshots/google.com/travel-flights-search-tfs-giescjiwmjctmdqtmdlqbridt1jecgusa1bfs3ifegnq-d1f65755/20261202T201641Z" },
      { line: "flights", what: "Economy round trip from New York, 9-18 April 2027", value: "Beijing $993; Shanghai $1,017; open jaw $1,067 on 24 April ($1,017 on 18 April)",
        how: "Cheapest fare on Google Flights (Korean Air via Seoul, leaving JFK at 2:00 AM); the 1:20 PM flight that lands with the Chicago group is $1,017.", seen: "2 Dec 2026",
        url: "https://www.google.com/travel/flights?q=Flights%20to%20Beijing%20from%20New%20York%20on%202027-04-09%20through%202027-04-18&curr=USD&hl=en&gl=us",
        dir: "archive/snapshots/google.com/travel-flights-q-flights-20to-20beijing-20from-20new-20york-20on-20202-99b50a02/20261202T193056Z" },
      { line: "flights", what: "Premium economy round trip from New York, 9-18 April 2027", value: "Beijing $2,023; Shanghai $2,439; open jaw $4,985",
        how: "Cheapest premium economy fares on Google Flights; every result was flagged partly economy, and the open jaw showed only six results.", seen: "2 Dec 2026",
        url: "https://www.google.com/travel/flights/search?tfs=GigSCjIwMjctMDQtMDlqBRIDSkZLagUSA0VXUnIFEgNQRUtyBRIDUEtYGigSCjIwMjctMDQtMThqBRIDUEVLagUSA1BLWHIFEgNKRktyBRIDRVdSQAFIApgBAQ&curr=USD&hl=en&gl=us",
        dir: "archive/snapshots/google.com/travel-flights-search-tfs-gigscjiwmjctmdqtmdlqbridskzlagusa0vxunifegnq-0d6ffd57/20261202T201711Z" },
      { line: "flights", what: "Business round trip from New York, 9-18 April 2027", value: "Beijing $5,699; Shanghai $5,699; open jaw $7,451",
        how: "Cheapest business fares with a normal connection on Google Flights (ANA via Tokyo).", seen: "2 Dec 2026",
        url: "https://www.google.com/travel/flights/search?tfs=GigSCjIwMjctMDQtMDlqBRIDSkZLagUSA0VXUnIFEgNQRUtyBRIDUEtYGigSCjIwMjctMDQtMThqBRIDUEVLagUSA1BLWHIFEgNKRktyBRIDRVdSQAFIA5gBAQ&curr=USD&hl=en&gl=us",
        dir: "archive/snapshots/google.com/travel-flights-search-tfs-gigscjiwmjctmdqtmdlqbridskzlagusa0vxunifegnq-499eb7ee/20261202T202132Z" },
      { line: "flights", what: "Other dates, from Chicago", value: "Late March +$168; mid-May +$121 a person",
        how: "Cheapest economy fares with a short connection for 19-28 March ($1,184 via Hong Kong) and 7-16 May ($1,137 via Seoul) against $1,016 in mid-April; applied to every cabin, since premium and business were checked only in April.", seen: "2 Dec 2026",
        url: "https://www.google.com/travel/flights?q=Flights%20to%20Beijing%20from%20Chicago%20on%202027-05-07%20through%202027-05-16&curr=USD&hl=en&gl=us",
        dir: "archive/snapshots/google.com/travel-flights-q-flights-20to-20beijing-20from-20chicago-20on-202027-0-928f0086/20261202T192909Z" },
      { line: "flights", what: "Other dates, from New York", value: "Late March +$24; mid-May +$24",
        how: "Cheapest economy fare was $1,017 for both 19-28 March and 7-16 May, against $993 in mid-April.", seen: "2 Dec 2026",
        url: "https://www.google.com/travel/flights?q=Flights%20to%20Beijing%20from%20New%20York%20on%202027-05-07%20through%202027-05-16&curr=USD&hl=en&gl=us",
        dir: "archive/snapshots/google.com/travel-flights-q-flights-20to-20beijing-20from-20new-20york-20on-20202-f5c6e009/20261202T193301Z" },
      { line: "flights", what: "Extra fare for visa-free transit (the four)", value: "+$179 from Chicago; +$194 from New York",
        how: "The cheapest qualifying pair of one-way tickets, in via Seoul and home via Amman ($578 + $617 from Chicago) or Hong Kong ($549 + $638 from New York), against the cheapest round trip.", seen: "2 Dec 2026",
        url: "https://www.google.com/travel/flights/search?tfs=GiESCjIwMjctMDQtMDlqBRIDT1JEcgUSA1BFS3IFEgNQS1hCAQFIAZgBAg&hl=en&gl=us&curr=USD",
        dir: "archive/snapshots/google.com/travel-flights-search-tfs-giescjiwmjctmdqtmdlqbridt1jecgusa1bfs3ifegnq-75bb9fbf/20261202T194140Z" },
      { line: "hotels", what: "Beijing, good value twin room, 10-17 April", value: "$100 a room a night",
        how: "Median all-in rate of 46 value twin rooms on Trip.com (middle half $77 to $109), taxes and fees in.", seen: "2 Dec 2026",
        url: "https://us.trip.com/hotels/list?city=1&checkin=2027/04/10&checkout=2027/04/17&adult=2&children=0&crn=1&curr=CNY&locale=en-US&listFilters=8~31*8*31*2%2C16~4*16*4*2%2C4~2*4*2*2",
        dir: "archive/snapshots/us.trip.com/hotels-list-city-1-checkin-2027-04-10-checkout-2027-04-17-adult-2-chil-1533f8cc/20261202T192738Z" },
      { line: "hotels", what: "Beijing, comfortable twin room, 10-17 April", value: "$150 a room a night",
        how: "Median all-in rate of 31 mid and upscale twin rooms on Trip.com ($146; middle half $138 to $175), such as Sunworld Dynasty, Prime and Regent in Wangfujing.", seen: "2 Dec 2026",
        url: "https://us.trip.com/hotels/list?city=1&checkin=2027/04/10&checkout=2027/04/17&adult=2&children=0&crn=1&curr=CNY&locale=en-US&listFilters=8~31*8*31*2%2C16~5*16*5*2%2C4~2*4*2*2",
        dir: "archive/snapshots/us.trip.com/hotels-list-city-1-checkin-2027-04-10-checkout-2027-04-17-adult-2-chil-5ba2db83/20261202T192738Z" },
      { line: "hotels", what: "Beijing, splurge room, 10-17 April", value: "$490 a room a night",
        how: "Median of The PuXuan ($428), Waldorf Astoria ($451), Rosewood ($525) and The Peninsula ($543) on Trip.com, all-in.", seen: "2 Dec 2026",
        url: "https://us.trip.com/hotels/list?city=1&checkin=2027/04/10&checkout=2027/04/17&adult=2&children=0&crn=1&curr=CNY&locale=en-US&listFilters=8~31*8*31*2%2C16~5*16*5*2",
        dir: "archive/snapshots/us.trip.com/hotels-list-city-1-checkin-2027-04-10-checkout-2027-04-17-adult-2-chil-2aec4063/20261202T192346Z" },
      { line: "hotels", what: "Shanghai, good value twin room, 18-24 April", value: "$105 a room a night",
        how: "Median all-in rate of 26 central value twin rooms on Trip.com ($104), Hongqiao left out.", seen: "2 Dec 2026",
        url: "https://us.trip.com/hotels/list?city=2&checkin=2027/04/18&checkout=2027/04/24&adult=2&children=0&crn=1&curr=CNY&locale=en-US&listFilters=8~14*8*14*2%2C16~5*16*5*2",
        dir: "archive/snapshots/us.trip.com/hotels-list-city-2-checkin-2027-04-18-checkout-2027-04-24-adult-2-chil-1fa1cdd1/20261202T195452Z" },
      { line: "hotels", what: "Shanghai, comfortable twin room, 18-24 April", value: "$175 a room a night",
        how: "Median all-in rate of 33 central upscale twin rooms on Trip.com ($173), such as Crowne Plaza Nanjing Road and Mövenpick People's Square.", seen: "2 Dec 2026",
        url: "https://us.trip.com/hotels/list?city=2&checkin=2027/04/18&checkout=2027/04/24&adult=2&children=0&crn=1&curr=CNY&locale=en-US&listFilters=8~28*8*28*2%2C16~5*16*5*2",
        dir: "archive/snapshots/us.trip.com/hotels-list-city-2-checkin-2027-04-18-checkout-2027-04-24-adult-2-chil-93f592ae/20261202T195452Z" },
      { line: "hotels", what: "Shanghai, splurge room, 18-24 April", value: "$355 a room a night",
        how: "Median of Pudong Shangri-La, Bellagio, Fairmont Peace Hotel, Mandarin Oriental Pudong and The Sukhothai on Trip.com, all-in.", seen: "2 Dec 2026",
        url: "https://us.trip.com/hotels/list?city=2&checkin=2027/04/18&checkout=2027/04/24&adult=2&children=0&crn=1&curr=CNY&locale=en-US&listFilters=8~118*8*118*2%2C16~5*16*5*2",
        dir: "archive/snapshots/us.trip.com/hotels-list-city-2-checkin-2027-04-18-checkout-2027-04-24-adult-2-chil-c9e0e085/20261202T195452Z" },
      { line: "hotels", what: "Hotel rates in other windows", value: "Late March 0.9 of mid-April (estimate); mid-May the same",
        how: "The same hotels' median against mid-April: 0.86 in Beijing for 6-13 March (late March was not sampled) and 1.00 in both cities in mid-May.", seen: "2 Dec 2026",
        url: "", dir: "data/prices/beijing_neighborhoods_hotels.csv" },
      { line: "daily", what: "Day budget, good value", value: "$50 a person a day",
        how: "Food $25, local transport $5 and tickets $15 from the budget benchmarks, plus about $5 for coffee, water and snacks.", seen: "2 Dec 2026",
        url: "https://www.budgetyourtrip.com/china/beijing",
        dir: "archive/snapshots/budgetyourtrip.com/china-beijing-3590dd7b/20261202T194012Z" },
      { line: "daily", what: "Day budget, comfortable", value: "$80 a person a day",
        how: "Food $45, local transport $10 and tickets $20 from the budget benchmarks, plus about $5 for coffee, water and snacks.", seen: "2 Dec 2026",
        url: "https://www.budgetyourtrip.com/china/beijing",
        dir: "archive/snapshots/budgetyourtrip.com/china-beijing-3590dd7b/20261202T194012Z" },
      { line: "daily", what: "Day budget, splurge", value: "$180 a person a day",
        how: "Food $110, transport $15 and tickets and experiences $50 from the budget benchmarks, plus about $5; a five-star hotel breakfast alone is CNY 258 to 331.", seen: "2 Dec 2026",
        url: "https://www.budgetyourtrip.com/china/beijing",
        dir: "archive/snapshots/budgetyourtrip.com/china-beijing-3590dd7b/20261202T194012Z" },
      { line: "ground", what: "High-speed train, Beijing South to Shanghai Hongqiao, one way", value: "Second $100; first $160; business $300",
        how: "Published fares of about CNY 620, 1,035 and 2,000 for the three classes, plus about CNY 30 for booking through Trip.com; fares have floated since May 2026.", seen: "2 Dec 2026",
        url: "https://www.travelchinaguide.com/china-trains/beijing-shanghai-highspeed.htm",
        dir: "archive/snapshots/travelchinaguide.com/china-trains-beijing-shanghai-highspeed-htm-073bfa28/20261202T192035Z" },
      { line: "ground", what: "Airport run, each way", value: "$15 a person",
        how: "A pre-booked 15-seat van from Capital Airport for six and their bags is $90; two metered taxis would be about $8 each. Left out when a guide option already includes the runs.", seen: "2 Dec 2026",
        url: "https://www.tour-beijing.com/airport/",
        dir: "archive/snapshots/tour-beijing.com/airport-76d05db1/20261202T192134Z" },
      { line: "entry", what: "Tourist (L) visa", value: "$185 a person ($140 through 2026)",
        how: "The Chicago consulate's standard fee for US citizens; the reduced $140 is confirmed only until 31 December 2026, and no 2027 fee has been announced.", seen: "3 Dec 2026",
        url: "https://chicago.china-consulate.gov.cn/eng/lsfw/qzsq/202510/t20251022_11738230.htm",
        dir: "archive/snapshots/chicago.china-consulate.gov.cn/eng-lsfw-qzsq-202510-t20251022-11738230-htm-75a04120/20261203T013007Z" },
      { line: "entry", what: "Travel insurance (provisional)", value: "$156 each for the four; $227 each for the two",
        how: "Provisional: MoneyGeek's average for a comprehensive plan ($100,000 to $150,000 medical, evacuation cover) on a $5,000 trip is $156 at ages 20 to 50 and $298 at 65; the two pay the average of the two ages. Averages across all plan levels are higher ($201 at 30, $394 at 65). Not a quote for China; a cheaper trip costs less to insure.", seen: "3 Dec 2026",
        url: "https://www.moneygeek.com/insurance/travel/how-much-does-travel-insurance-cost/",
        dir: "archive/snapshots/moneygeek.com/insurance-travel-how-much-does-travel-insurance-cost-843151ed/20261203T005404Z" },
      { line: "entry", what: "Phone data", value: "$35 for the four; $45 for the two",
        how: "Unlimited-data travel eSIM that keeps Google and WhatsApp working: 10 days $33 to $37.50, 15 days $39 to $51.50 (Nomad, Airalo, Holafly).", seen: "2 Dec 2026",
        url: "https://www.getnomad.app/china-esim",
        dir: "archive/snapshots/getnomad.app/china-esim-17e98d1b/20261202T195330Z" },
      { line: "guide", what: "On our own: van with driver for the Great Wall day", value: "$170 for the group",
        how: "An eight-hour Buick GL8 with driver from a downtown hotel to Mutianyu; the official bus would be CNY 80 a person return. Other days by subway and DiDi.", seen: "2 Dec 2026",
        url: "https://www.tour-beijing.com/car_rental/",
        dir: "archive/snapshots/tour-beijing.com/car-rental-5853cbe5/20261202T192134Z" },
      { line: "guide", what: "A few guided days: Great Wall and Forbidden City", value: "$1,100 for the group",
        how: "A private guided Mutianyu day ($432 to $776 for six) and a guided Forbidden City day ($262 to $516) with tickets and tips; Catherine Lu's all-in Wall day is $110 a person.", seen: "2 Dec 2026",
        url: "https://www.catherinelutours.com/beijing-tours/cl-g-01.html",
        dir: "archive/snapshots/catherinelutours.com/beijing-tours-cl-g-01-html-8763e603/20261202T193001Z" },
      { line: "guide", what: "Guide and van every day", value: "Beijing $285 plus $385 a day; Shanghai $165 plus $385 a day, the two paying 85%",
        how: "A guide at CNY 800 to 1,000 a day per group, a van for six plus the guide at $150 to $237 a day and CNY 300 to 450 in tips; the fixed part covers airport and station runs. Shanghai uses Beijing prices; no company has quoted for six.", seen: "2 Dec 2026",
        url: "https://www.travelofchina.com/china-tour-guide-cost/",
        dir: "archive/snapshots/travelofchina.com/china-tour-guide-cost-43fbd319/20261202T192007Z" }
    ]
  },

  scenarios: [
    { name: "Lean", note: "Value hotels and day budget and no guide; the other picks as suggested.", picks: { hotel: "value", guide: "none" } },
    { name: "Suggested", note: "Our pick at every step.", picks: {} },
    { name: "Comfort", note: "Splurge hotels, a room each for the two, a guide and van every day, and premium economy (often partly economy on the way out).", picks: { hotel: "splurge", guide: "full", rooms: "four", cabin: "premium" } }
  ],

  brief: {
    title: "China, spring 2027: what we need to decide",
    summary: "Six of us: five flying from Chicago and one from New York; four stay eight nights and two stay fourteen. We suggest mid-April; all six in Beijing 北京, with the two going on to Shanghai 上海; economy via Seoul; tourist visas for everyone; comfortable hotels in Wangfujing 王府井, two to a room; and a guide for the Great Wall and Forbidden City days.",
    timeline: [
      { when: "Mid-December", what: "Settle dates, trip shape, cabin and visas, then book flights; six economy seats held one price on 2 December." },
      { when: "Late December", what: "Check the visa fee notices: $140 is confirmed only to 31 December 2026, and we budget $185." },
      { when: "By early January", what: "Buy travel insurance; cover for pre-existing conditions or cancel-for-any-reason must be bought within 14 to 21 days of the first trip payment." },
      { when: "From 10 January", what: "File visas: the online form opens 90 days before arrival, then passports go to the Chicago consulate for about four business days." },
      { when: "January", what: "Book hotels (most cancel free), the two's Shanghai room first; ask guide companies to quote for six." },
      { when: "Late March", what: "Book the Great Wall van or guide (deposit about two weeks ahead); Mutianyu tickets open 15 to 30 days ahead." },
      { when: "From 3 April", what: "Train tickets to Shanghai go on sale; Forbidden City tickets open seven days ahead at 07:00 Chicago time." },
      { when: "Before flying", what: "Set up Alipay and WeChat Pay with a US card, an eSIM and DiDi on three phones; fill in the arrival card online (free)." }
    ],
    open: [
      "The 2027 visa fee, and whether fingerprints stay waived after 2026.",
      "No guide company has quoted for six for spring 2027; guide costs are list prices.",
      "Which fare type, and so how many free bags, the cheapest Korean Air tickets carry.",
      "Whether the four could take a ninth night (path B), and whether the New York traveler is one of the four, as the estimate assumes."
    ]
  },

  /* Draft eight-night Beijing plan [sights section 4]. The Wall goes on the Monday, when the Forbidden City,
     the National Museum, the Temple of Heaven halls, the Confucius Temple and the Drum Tower close.
     anchor, wander, eat and note are inserted as HTML. */
  days: [
    { n: "1", when: "Sat", title: "Arrive in Beijing", chips: [["Book the airport van", "warn"]],
      anchor: "Land at Capital Airport 首都机场 at about 9:30 PM and allow about 1.5 hours to the kerb. A pre-booked 15-seat van takes all six and the bags to the hotel ($90 for six).",
      wander: "A short walk near the hotel, or straight to bed.", eat: "",
      note: "Hotels scan every passport at check-in, so all six go to the desk together." },
    { n: "2", when: "Sun", title: "Temple of Heaven, then Qianmen", chips: [["Easy walking", "ok"], ["Show: book days ahead", "warn"]],
      anchor: "Temple of Heaven 天坛 early, while locals do tai chi; coach groups arrive from 10:00 to 14:00. About 2 hours on a flat axis with ramps; $5 (CNY 34) at the gate with a passport.",
      wander: "Hongqiao Pearl Market 红桥市场 by the East Gate (bargain), then Qianmen 前门 and Dashilan 大栅栏. Red Theatre 红剧场 acrobatics at 16:10 or 17:40, $42 to $132 (CNY 280 to 880).", eat: "",
      note: "Book the show a day or more ahead on Trip.com or an agency site." },
    { n: "3", when: "Mon", title: "The Great Wall at Mutianyu", chips: [["Long day", "warn"], ["Book two weeks ahead", "warn"]],
      anchor: "Mutianyu 慕田峪, out from about 7:00 to 15:30. All six ride the chairlift up; five toboggan down and the traveler in their 60s rides the chairlift back down. With entry and shuttle, about $30 (CNY 200) each.",
      wander: "Rest. Monday is the day to be out of town, since the Forbidden City, the National Museum and the Temple of Heaven halls are closed.", eat: "",
      note: "Book the van or guided day two weeks or more ahead; Wall tickets are sold in each traveler's name 15 to 30 days ahead, and April weekends sell out. One traveler over 65 was refused the toboggan in March 2025, and queues of about two hours have been reported on busy days." },
    { n: "4", when: "Tue", title: "Forbidden City and the lakes", chips: [["Tickets 7 days ahead", "warn"], ["About 3.5 km on foot", ""]],
      anchor: "Forbidden City 故宫, entering by Donghuamen 东华门 to skip Tiananmen's double security check: $9 (CNY 60), 3 to 4 hours, about 3.5 km on level ground.",
      wander: "Jingshan 景山 for the view over the palace roofs (2 minutes from the north exit), then Shichahai 什刹海 and the Drum Tower 鼓楼; Houhai 后海 at sunset.", eat: "",
      note: "Tickets only on the museum's own site, with passport numbers, from 20:00 Beijing time seven days ahead (07:00 Chicago time the Tuesday before). Nothing is sold on the day." },
    { n: "5", when: "Wed", title: "Summer Palace", chips: [["Nothing to book", "ok"]],
      anchor: "Summer Palace 颐和园, entering by the North Palace Gate (Line 4) for a downhill route: $4.50 (CNY 30), 3.5 to 4 hours. The lakeside path is nearly flat, and a six-seat electric boat is $30 (CNY 200) an hour.",
      wander: "Olympic Park 奥林匹克公园 at dusk, or a rest. Universal Beijing 北京环球度假区 can take this day instead.", eat: "",
      note: "" },
    { n: "6", when: "Thu", title: "Tiananmen and the National Museum", chips: [["Museum: book 7 days ahead", "warn"]],
      anchor: "Tiananmen Square 天安门广场 (free; the hotel desk can book it 1 to 7 days ahead) and the National Museum 中国国家博物馆 (free, about 3 hours, with a priority lane for 60 and over).",
      wander: "Wangfujing 王府井 or Dongsi 东四 for shopping.",
      eat: "Lost Plate hutong food tour at 18:30, $75 each, or Peking opera at the Liyuan Theatre 梨园剧场 at 19:30, $42 to $87 (CNY 280 to 580).",
      note: "Museum tickets open at 17:00 Beijing time seven days ahead (04:00 Chicago), five per booking and one booking per account a week, so two of us book. Decline strangers offering tea ceremonies or art shows." },
    { n: "7", when: "Fri", title: "Lama Temple and Wudaoying", chips: [["Book within 7 days", "warn"]],
      anchor: "Lama Temple 雍和宫, $3.75 (CNY 25), then the Confucius Temple 孔庙 and Imperial College 国子监, $4.50 (CNY 30), ten minutes away.",
      wander: "Guozijian Street and Wudaoying Hutong 五道营胡同 for cafes and small shops.",
      eat: "The Hutong 胡同 cooking class near Beixinqiao: $53 (CNY 350), 2.5 hours, three dishes and a meal.",
      note: "Lama Temple tickets on WeChat or Trip.com, up to 7 days ahead from April to October." },
    { n: "8", when: "Sat", title: "798 and Sanlitun", chips: [["Shopping day", "ok"]],
      anchor: "798 Art District 798艺术区: galleries, design shops and cafes in old factories; free, half a day.",
      wander: "Sanlitun 三里屯 and Taikoo Li 太古里 for shopping, then a farewell dinner.", eat: "",
      note: "" },
    { n: "9", when: "Sun", title: "Home, or on to Shanghai", chips: [["Travel day", ""]],
      anchor: "The four fly home from Capital Airport. The two take a fast train from Beijing South 北京南站 to Shanghai Hongqiao 上海虹桥, about 4.5 hours.",
      wander: "Packing and a last walk; on a morning train the two can be in Shanghai by mid-afternoon.", eat: "",
      note: "Train tickets go on sale 15 days ahead; Trip.com takes pre-orders earlier for about CNY 30 a ticket." }
  ],

  /* Map points [stay section 4]. x and y are the research grid: x 0 = longitude 116.25 E and 100 = 116.51 E;
     y 0 = latitude 40.01 N and 100 = 39.86 N. kind: base (where to stay), shop (wander and shop), sight. */
  districts: [
    { n: 1, name: "Wangfujing", zh: "王府井", x: 61.5, y: 64.7, kind: "base",
      text: "Our suggested base: a shopping street, malls and big hotels in every tier, about 15 minutes on foot to the Forbidden City. Lines 1, 5 and 8 reach the hutongs, Qianmen, the Temple of Heaven and the Lama Temple without a change." },
    { n: 2, name: "Dongsi and Dengshikou", zh: "东四 / 灯市口", x: 64.6, y: 60.0, kind: "base",
      text: "The quieter north end of the base area, with hutongs close by, for a little less convenience." },
    { n: 3, name: "Chongwenmen and Dongdan", zh: "崇文门 / 东单", x: 64.6, y: 70.7, kind: "base",
      text: "The value base: quiet, with stations at the hotel doors and Line 5 to the Temple of Heaven and the Lama Temple; little street life at night." },
    { n: 4, name: "Qianmen, Dashilar and Liulichang", zh: "前门 / 大栅栏 / 琉璃厂", x: 55.4, y: 76.0, kind: "shop",
      text: "Old-brand shops, crafts and food streets, busy in the evening. Many lanes are closed to cars." },
    { n: 5, name: "Sanlitun", zh: "三里屯", x: 78.5, y: 50.7, kind: "shop",
      text: "For evenings: Taikoo Li shopping, restaurants and bars, 30 to 40 minutes from the old centre. Two taxis across town cost about $5 to $17 (CNY 30 to 110) each." },
    { n: 6, name: "Guomao and the CBD", zh: "国贸", x: 80.8, y: 67.3, kind: "shop",
      text: "Big malls and skyline dining among business hotels." },
    { n: 7, name: "Houhai, Gulou and Nanluoguxiang", zh: "后海 / 鼓楼 / 南锣鼓巷", x: 56.9, y: 48.7, kind: "shop",
      text: "Lakes, hutongs, bars and the Drum Tower; walk here after the Forbidden City, and leave Nanluoguxiang's crowds after 200 m." },
    { n: 8, name: "Forbidden City and Jingshan", zh: "故宫 / 景山", x: 56.5, y: 62.7, kind: "sight",
      text: "The anchor sight, with the view over the palace roofs from Jingshan hill." },
    { n: 9, name: "Lama Temple and Wudaoying", zh: "雍和宫 / 五道营", x: 63.5, y: 42.0, kind: "sight",
      text: "A working temple, then a hutong of cafes and small shops; the Guijie 簋街 food street is nearby." },
    { n: 10, name: "Temple of Heaven", zh: "天坛", x: 61.5, y: 85.3, kind: "sight",
      text: "Anchor sight and park; Hongqiao Pearl Market 红桥市场 is by the East Gate." },
    { n: 11, name: "Silk Street", zh: "秀水街", x: 76.2, y: 68.7, kind: "shop",
      text: "A bargaining market for clothes and tailoring." },
    { n: 12, name: "Panjiayuan", zh: "潘家园", x: 80.0, y: 92.0, kind: "shop",
      text: "Antiques and curios market. Sources disagree on its opening hours, so check before going." },
    { n: 13, name: "798 Art District", zh: "798艺术区", x: 94.2, y: 17.3, kind: "shop",
      text: "Galleries, studios and independent shops in old factories." },
    { n: 14, name: "Summer Palace", zh: "颐和园", x: 9.6, y: 7.3, kind: "sight",
      text: "Lake and imperial gardens in the far northwest; half a day." }
  ]
};

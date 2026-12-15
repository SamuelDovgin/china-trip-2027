/* All trip content that the hub computes with: paths, decisions, cost inputs, itinerary, districts.
   Edit here; index.html and one-pager.html both read this file. Prices are US dollars unless noted.
   Sources, in research_notes/China trip spring 2027/:
     [dates]  digests/dates_entry_flights.md     [stay] digests/stay_and_get_around.md
     [sights] digests/sights_and_guides.md       [health] health_safety_law_insurance.md, section 5
     [paths]  paths_reports_shanghai.md           [fhr] first_hand_reports.md (tallies as of 2 Dec 2026)
     [flights] flights_and_budget_benchmarks.md, section "6 December 2026 re-check"
   Fares and hotel rates were read on 2 December 2026 for 9-18 April 2027 (9-24 April for the two); economy and
   premium economy fares were checked again on 6 December 2026. */
window.TRIP = {
  meta: { draft: "Decision draft from checked research", updated: "12 December 2026" },

  group: { short: 4, long: 2, shortLabel: "The four", longLabel: "The two staying on" },

  /* Trip shapes [paths; fhr; sights section 4]. Nights must match cost.nights below. */
  paths: [
    {
      id: "A", line: "l1", name: "Beijing together, then Shanghai for two", pick: false, tag: "",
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
        "The four need a ninth night and an eleventh day away, flying home at 1:05 AM on a Monday; from Chicago that ticket was $1,016 on 6 December, $71 less than the Sunday one.",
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
      id: "D", line: "l5", name: "Both cities in eight nights", pick: true, tag: "Tight",
      blurb: "Four nights in Beijing 北京, then the train to Shanghai 上海 for four more. The four check out on Sunday, have the day in the city and fly home late that night, landing in Chicago on Monday morning. The two keep a room one more night in Shanghai, where all six can wait until the four leave, then fly on to Chengdu 成都 at midday on Monday for five nights and fly home late on Friday night.",
      short: [{ city: "Beijing", zh: "北京", nights: 4 }, { move: "train" }, { city: "Shanghai", zh: "上海", nights: 4 }],
      long: [{ city: "Beijing", zh: "北京", nights: 4 }, { move: "train" }, { city: "Shanghai", zh: "上海", nights: 5 }, { move: "flight" }, { city: "Chengdu", zh: "成都", nights: 5 }],
      pros: [
        "Both cities, with four full days in Shanghai: the last is the Sunday, after checking out at noon, so it needs no hotel night.",
        "The two get a third city, Chengdu 成都: tea houses, hot pot, big shopping streets and the pandas.",
        "Beijing's three big days still fit: the Forbidden City on Sunday, the Lama Temple on Monday, and the Great Wall with the Summer Palace on Tuesday, the day before the train."
      ],
      cons: [
        "Only three full days in Beijing after a late Saturday arrival, with no slack if wind or rain spoils one.",
        "A packing day and a 4.5-hour train in the middle of a short trip.",
        "The four take Monday off as well as Friday: their flight leaves Pudong at 1:05 AM on Monday and lands at O'Hare at 9:40 AM.",
        "The two add a flight and a third hotel, and fly home at 12:10 AM."
      ]
    },
    {
      id: "E", line: "l6", name: "Hong Kong together, then Beijing for two", pick: false, tag: "The four never enter the mainland",
      blurb: "All six land in Hong Kong 香港 on Saturday and stay seven nights in one hotel, with one planned thing around midday and a shopping district each afternoon. The four fly home from there on the second Saturday; the two take the fast train to Beijing 北京 for seven more nights and fly home from Beijing.",
      short: [{ city: "Hong Kong", zh: "香港", nights: 7 }],
      long: [{ city: "Hong Kong", zh: "香港", nights: 7 }, { move: "train or fly" }, { city: "Beijing", zh: "北京", nights: 7 }],
      pros: [
        "The four need only a US passport, with no visa or arrival card, and a contactless Visa or Mastercard pays for the metro and most shops.",
        "English is an official language, and the big shopping districts, night markets and harbour views are a few metro stops apart.",
        "The two can still see Beijing without a visa, on visa-free transit, if their flight home does not connect in Hong Kong."
      ],
      cons: [
        "No Great Wall, Forbidden City or mainland China for the four.",
        "Dearer flights: $1,311 from Chicago for a well-timed connection, against $1,016 to Beijing.",
        "The Hong Kong Sevens rugby fills the city on the arrival weekend in mid-April, and the two lose most of a day getting to Beijing (8 hours 11 minutes on the one daytime train)."
      ]
    }
  ],

  /* The seven decisions. "rec" marks our pick; app.js shows "why" as "Why it matters" and "by" as "Decide by".
     A date window's "land" is the Saturday the group lands; the city pages and the planner count days from it. */
  decisions: [
    {
      id: "dates", title: "When to go", ask: "Which window works for all six?", by: "Mid-December 2026",
      why: "The window sets the fares, the weather and the crowds, and when visas can be filed, since applications open 90 days before arrival. The four's flights are booked for mid-April (9 to 19 April), and the two's to 24 April.",
      more: "#ready", moreLabel: "Season and holidays",
      options: [
        { id: "mar", land: "2027-03-20", title: "Late March: 19 to 29 March", short: "Late March",
          note: "Low crowds and Shanghai's cherry blossom, but highs of 13°C (55°F) in Beijing, a high dust risk and Two Sessions dates still unknown. Chicago fares are $168 more each for a similar connection, and hotels about 10% less. Visa applications open about 20 December. On path E the Hong Kong week meets Art Basel (23 to 27 March) and Easter (26 to 29 March)." },
        { id: "apr", land: "2027-04-10", title: "Mid-April: 9 to 19 April", short: "Mid-April, 9 to 19 April", rec: true,
          note: "Highs of 21°C (70°F) in both cities, but catkin fluff and dust in Beijing, and the Shanghai Formula 1 weekend ends on 18 April, so book early if your stay overlaps. Our pick: Chicago seats cost $121 less than in mid-May for the same connection, and mild days suit a midday sight and an afternoon on foot. On path E, Hong Kong is warmer (highs of 26°C, 78°F) and the Hong Kong Sevens rugby fills the city on 9 to 11 April." },
        { id: "may", land: "2027-05-08", title: "Mid-May: 7 to 17 May", short: "Mid-May",
          note: "The warmest, with highs of 27°C (81°F), past the Labour Day 劳动节 crowds and the catkin peak, with no events in Shanghai. Chicago fares are $121 more each for the same connection (the same price only with a 15-hour layover), and Saturday 8 May is a working day in China. On path E, Hong Kong is hot and wet by May (highs of 29°C, 84°F, and nearly twice April's rain), though its hotels are 13% cheaper and the fare from Chicago only $39 more." }
      ]
    },
    {
      id: "path", title: "The shape of the trip", ask: "One city for the four, or two?", by: "Mid-December 2026",
      why: "It decides which tickets to buy (a round trip, or into one city and home from another), how many hotel moves and train days there are, and which cities the four see. The four's tickets, booked on 10 December, fly into Beijing and home from Shanghai, which fits paths B and D; the two's, booked on 13 December, come home from Chengdu, which fits path D.",
      more: "#shanghai", moreLabel: "Shanghai details",
      options: [
        { id: "A", title: "A: Beijing together, Shanghai for two", short: "A: Beijing, then Shanghai for two",
          note: "Eight nights in Beijing 北京 for all six; the two then take the train to Shanghai 上海 for six. It keeps the four to ten days door to door, with one hotel, one sight a day and no train day, though the four miss Shanghai. If the four can take an eleventh day, B adds Shanghai for about $1,550 more for the group." },
        { id: "B", title: "B: Both cities for everyone", short: "B: both cities, nine nights",
          note: "Beijing five nights, then Shanghai four for the four (home on a Monday) and nine for the two. The trip-shape research rates it the best fit for a shopping-first group if the four have nine nights; their Monday ticket home from Shanghai was $1,016 from Chicago on 6 December, $71 less than the Sunday one, but they pay for a ninth night, a train and a second hotel." },
        { id: "C", title: "C: Shanghai for the four", short: "C: Shanghai for the four",
          note: "Eight nights in Shanghai, the easier city with the most shopping; the two go on to Beijing for six. The four miss the Great Wall and the Forbidden City, and the two end in the harder city." },
        { id: "D", title: "D: Both cities in eight nights", short: "D: both cities in eight nights", rec: true,
          note: "Beijing four nights and Shanghai four; the four check out on Sunday, have the day in Shanghai and fly home at 1:05 AM on Monday, landing that morning, so they take Monday off as well as Friday. The two keep a room one more night in Shanghai, where all six can wait until the four leave, fly on to Chengdu 成都 at midday on Monday for five nights, and fly home from there late on Friday night. Four full Shanghai days, but only three in Beijing and a train day in the middle." },
        { id: "E", title: "E: Hong Kong together, Beijing for two", short: "E: Hong Kong first",
          note: "Seven nights in Hong Kong 香港 for all six; the four fly home from there and the two take the fast train to Beijing 北京 for seven more. The four need no visa and stay in the easiest city for English and cards, but never see the mainland. With the other picks as suggested the group pays about $750 more than A: the four about the same (their dearer flight is offset by no visa and a night fewer), the two about $550 more." }
      ]
    },
    {
      id: "cabin", title: "How to fly", ask: "Which cabin? Every priced fare has one stop.", by: "Mid-December 2026",
      why: "Flights are the largest single cost for each traveler, and there is no nonstop from Chicago; Google rated mid-April fares from Chicago as low on 2 December. The four booked economy on 10 December and the two on 13 December.",
      more: "#ready-flights", moreLabel: "Proposed flights",
      options: [
        { id: "economy", title: "Economy, one stop", short: "Economy via Seoul", rec: true,
          note: "Korean Air via Seoul, with 2- to 3-hour connections: $1,087 round trip from Chicago with the 1 AM flight home that lands the same morning ($1,016 with 13 to 23 hours in Seoul), $1,017 from New York, and $1,137 for the two flying home from Chengdu on 24 April, as booked on 13 December. Our pick: the cheapest from both cities, and on 2 December six seats on one booking held the same price. To Hong Kong (path E): $1,311 from Chicago via Taipei and $1,073 from New York via Seoul." },
        { id: "premium", title: "Premium economy", short: "Premium economy",
          note: "$2,371 to $2,409 from Chicago on 6 December (EVA via Taipei 台北), about $1,300 more than economy, on a flight that leaves O'Hare at 12:30 AM, apart from the group. Into Beijing the Taipei-Beijing flight is economy. Korean Air's extra-legroom seats cost about $264 a person instead. To Hong Kong: $2,448 via Los Angeles, also partly economy, or $3,292 on Cathay Pacific's nonstop." },
        { id: "business", title: "Business class", short: "Business",
          note: "$6,653 from Chicago with a normal connection ($5,084 only with an 11-hour layover in Tokyo) and $5,699 from New York: five to seven times economy. To Hong Kong: $6,614 from Chicago via Seattle, or $6,902 on Cathay Pacific's nonstop." }
      ]
    },
    {
      id: "entry", title: "Visa or visa-free transit", ask: "Does everyone get a tourist visa?", by: "Mid-December 2026",
      why: "A US passport needs a tourist visa or the 240-hour visa-free transit, and transit only works on tickets that arrive from one country and leave for another, so this choice changes the flight booking. The four's tickets (booked 10 December) and the two's (13 December) connect in Seoul both ways, so all six need visas.",
      more: "#ready", moreLabel: "Visa steps",
      options: [
        { id: "visa", title: "Tourist visa for all six", short: "Visas for all six", rec: true,
          note: "$140 each (the reduced fee was extended through 2027), filed online and handed in at the Chicago consulate from about 10 January for mid-April; ready in about four business days. Our pick: it costs less than a transit routing, keeps everyone on the cheapest tickets and removes the check-in risk. On path E only the two need one, and visas let them take Cathay Pacific's $1,222 ticket with the Chicago nonstop." },
        { id: "mixed", title: "Visa-free transit for the four", short: "Transit for the four",
          mainlandNote: "The four could apply for up to 10 days of visa-free transit on a qualifying onward itinerary. The Chicago routing via Seoul and Amman cost $179 more than the round trip when checked. Separate onward tickets can cause check-in problems. The two still need tourist visas for the longer stay.",
          note: "The four enter without a visa for up to 10 days, flying in via Seoul and home via Amman or Hong Kong 香港 on separate tickets: $179 more from Chicago and $194 from New York, with 26 to 37 hours home. Airlines have refused boarding over separate onward tickets; the two still need visas. On path E it is the two who use transit, entering Beijing from Hong Kong on their normal tickets, as long as the flight home does not connect in Hong Kong; the four need nothing." }
      ]
    },
    {
      id: "hotel", title: "Comfort level", ask: "How much to spend on hotels and day-to-day?", by: "January 2027",
      why: "Hotels are the second-largest cost, and this level also sets the day budget for food, tickets and getting around, and the class of the train between cities.",
      more: "#hotels", moreLabel: "Hotels",
      options: [
        { id: "value", title: "Good value", short: "Good value",
          mainlandNote: "About $100 a twin room a night in Beijing and $105 in Shanghai, with $50 a day each for food, tickets and transport. The estimate uses second-class train seats.",
          note: "About $100 a twin room a night in Beijing, often at Chongwenmen 崇文门 (Xinqiao, New World) or in Wangfujing (Sunworld, Peace Hotel), and $105 in Shanghai, $104 in Hong Kong; $50 a day each for food, tickets and getting around ($55 in Hong Kong); second-class train. Some are dated, and the cheapest Xinqiao room has only an indoor window." },
        { id: "mid", title: "Comfortable", short: "Comfortable", rec: true,
          mainlandNote: "About $150 a twin room in Wangfujing 王府井 and $175 in Shanghai, with $80 a day each for food, tickets and transport. The estimate uses first-class train seats.",
          note: "About $150 a twin room in Wangfujing 王府井 (Manxin, Sunworld Dynasty, Prime, Regent) and $175 in Shanghai; $165 for a four-star in Hong Kong; $80 a day each ($100 in Hong Kong); first-class train. Our pick: modern hotels with lifts and car access in the base area the research favours, about 15 minutes' walk from the Forbidden City." },
        { id: "splurge", title: "Splurge", short: "Splurge",
          mainlandNote: "About $490 a room in Beijing and $355 in Shanghai, with $180 a day each for food, tickets and transport. The estimate uses business-class train seats. Usual deposits are $225 to $300 (CNY 1,500 to 2,000).",
          note: "About $490 a room in Beijing (The PuXuan, Waldorf Astoria, Rosewood, The Peninsula) and $355 in Shanghai (Bellagio, Fairmont Peace Hotel), $272 in Hong Kong (Kowloon Shangri-La, The Langham); $180 a day each ($225 in Hong Kong); business-class train. Deposits of $225 to $300 (CNY 1,500 to 2,000) a night or a room are usual." }
      ]
    },
    {
      id: "rooms", title: "Rooms", ask: "Who shares?", by: "January 2027",
      why: "Hotels charge by the room, not the person, so sharing halves each person's hotel bill; every passport is scanned at check-in, and each room carries its own deposit.",
      options: [
        { id: "three", title: "Three twin rooms", short: "Three twin rooms", rec: true,
          note: "Two to a room: three rooms while all six are together, then one room for the two. Our pick: it halves everyone's hotel bill, and a search for six adults in three rooms priced each at the normal room rate; ask for two beds, since many rooms have one king." },
        { id: "four", title: "Four rooms", short: "Four rooms",
          note: "Two twin rooms for the four, and a room each for the two who stay on. Hotels cost about a third more in Beijing, and twice as much for the two in Shanghai." },
        { id: "six", title: "A room each", short: "Six rooms",
          note: "The most privacy, at twice the hotel cost of sharing, and six deposits or card holds at check-in." }
      ]
    },
    {
      id: "guide", title: "Guide and driver", ask: "How much hand-holding do we want?", by: "Early March 2027",
      why: "Six people plus a guide do not fit a seven-seat car, so any guided day needs a van. Companies want passports and a 20 to 30% deposit about two weeks ahead, and none has quoted for six yet, so these are list prices.",
      more: "#guide", moreLabel: "How guides work",
      options: [
        { id: "none", title: "On our own", short: "No guide",
          note: "Subway, DiDi in two cars and an airport van, plus a six-seat van with driver for the Great Wall day ($164) or the official bus at $12 (CNY 80) each. Of 35 recent travelers who said how they got around, 15 used no help and 2 hired only a driver for the Wall." },
        { id: "hybrid", title: "A few guided days", short: "A few guided days", rec: true,
          note: "A guided Great Wall day, with the Summer Palace after lunch, and a guided Forbidden City day, about $1,280 for six with tickets and tips; on our own the other days and in Shanghai. Our pick: a guide helps most where tickets, security lines and the vehicle matter, and every recent traveler who judged paid help spoke well of it." },
        { id: "full", title: "Guide and van every day", short: "Guide every day",
          note: "A guide and a 15-seat van every Beijing day at about $385 a day with tips, airport runs included, and the same in Shanghai for the two. Nothing to arrange, but the van sits idle on shopping afternoons." }
      ]
    }
  ],

  cost: {
    fx: 6.662,                                          // yuan per US dollar, X-Rates 2 Dec 2026 [stay]
    /* Hotel nights per path. dayOut: a day in the last city after the last night, checking out at 12:00 and flying
       home late that night with no room booked for it. Path D's four have one since 8 December 2026: out of the hotel
       on Sunday 18 April, home at 1:05 AM on Monday 19 [flights: "8 December 2026: the four fly home on Monday"]. It
       counts for day money and for the four's ticket home (openjawNine below), not for hotels; the other paths keep
       the room until a late flight, so their last night is a hotel night. Since 12 December 2026 path D's two go on
       to Chengdu (before that, from 10 December, Chongqing). The organizer's final plan, 13 December 2026: they stay
       one more night in Shanghai, fly on at midday on Monday 19 April and keep the Chengdu room until Saturday 24,
       though they leave for the 12:10 AM flight late on Friday night, so five Shanghai nights, five in Chengdu and no
       day out. Until then they had a day out on Friday 23, after checking out at noon. */
    nights: {
      A: { short: { bj: 8, sh: 0 }, long: { bj: 8, sh: 6 } },
      B: { short: { bj: 5, sh: 4 }, long: { bj: 5, sh: 9 } },
      C: { short: { bj: 0, sh: 8 }, long: { bj: 6, sh: 8 } },
      D: { short: { bj: 4, sh: 4, dayOut: 1 }, long: { bj: 4, sh: 5, cd: 5 } },
      E: { short: { hk: 7 }, long: { hk: 7, bj: 7 } }
    },
    flights: {
      /* Round trip per person, taxes in [dates section 4; flights]. Economy and premium economy from Chicago and
         New York are the tickets under Proposed flights on the Flights page (flightPlan below), as priced on
         6 December 2026 with the flight home that lands the same day (it leaves around 1 AM): change both together.
         Business is from 2 December: the cheapest fare with a connection under about 5 hours.
         beijing and shanghai: 9-18 April. openjaw: into Beijing 9 April, home from Shanghai 24 April (the two).
         openjawCd: into Beijing 9 April, home from Chengdu 24 April (path D's two, since 12 December 2026; Korean Air
         only, economy only; booked on 13 December 2026, each ticket's total: $1,136.79 from Chicago and $1,137.79 from
         New York; the ticket home from Shanghai stands in for the other cabins).
         openjawShort: the four's open jaw home on Sunday 18 April, late on the Saturday night (path D until
         8 December 2026). openjawNine: home on Monday 19 April, late on the Sunday night (paths B and D). Where a
         cabin has neither, the open jaw stands in.
         Path C's two fly into Shanghai and home from Beijing. From Chicago that ticket cost the same as the open
         jaw in economy and premium economy on 6 December, so the open jaw stands in.
         hongkong: round trip 9-16 April (path E, the four). hkbj: into Hong Kong 9 April, home from Beijing 24 April
         (path E, the two), on fares whose return does not connect in Hong Kong [hk: hong_kong_entry_flights_routing.md]. */
      chicago: {
        economy: { beijing: 1087, openjaw: 1066, openjawShort: 1087, openjawNine: 1016, openjawCd: 1137, shanghai: 1087,
                   hongkong: 1311, hkbj: 1267 },      // Korean Air via Seoul [flights]. EVA via Taipei; Korean Air via Seoul both ways [hk]
        premium: { beijing: 2371, openjaw: 2409, openjawShort: 2409, openjawNine: 2371, shanghai: 2371,
                   hongkong: 2448, hkbj: 2538 },      // EVA via Taipei, partly economy into Beijing [flights]. United via LA; EVA [hk]
        business: { beijing: 6653, openjaw: 6488, shanghai: 5145,
                    hongkong: 6614, hkbj: 6403 }      // normal connections [dates]. Cathay via Seattle; EVA [hk]
      },
      nyc: {
        economy: { beijing: 1017, openjaw: 1067, openjawShort: 1017, openjawNine: 1017, openjawCd: 1138, shanghai: 1017,
                   hongkong: 1073, hkbj: 1129 },      // Korean Air, the 1:20 PM flight from JFK [flights]. Korean Air via Seoul [hk]
        premium: { beijing: 1505, openjaw: 2659, openjawShort: 2708, openjawNine: 2509, shanghai: 1352,
                   hongkong: 2310, hkbj: 3993 },      // Air China; American and JAL via Tokyo [flights]. United via LA; EVA, two results [hk]
        business: { beijing: 5699, openjaw: 7451, shanghai: 5699,
                    hongkong: 5574, hkbj: 7852 }      // ANA [dates]. Philippine via Manila; Korean Air [hk]
      },
      /* Change from mid-April for each origin, like-for-like economy; applied to every cabin because premium
         and business were checked only in April [dates]. Hong Kong tickets have their own table [hk]. */
      dateAdj: { chicago: { mar: 168, apr: 0, may: 121 }, nyc: { mar: 24, apr: 0, may: 24 } },
      dateAdjHk: { chicago: { mar: 39, apr: 0, may: 39 }, nyc: { mar: 95, apr: 0, may: 20 } },
      hkbjNote: "visa-free transit needs a flight home that does not connect in Hong Kong, which rules out Cathay Pacific's fares unless the two hold visas",
      /* Extra fare for a routing that qualifies the four for visa-free transit (two one-way tickets) [dates]. */
      transitPremium: { chicago: 179, nyc: 194 }
    },
    /* Share of a room each person pays: 0.5 = two to a twin room, 1 = a room alone. "four" gives the two who
       stay on a room each [stay; coordinator, 2 Dec 2026]. */
    rooms: { three: { short: 0.5, long: 0.5 }, four: { short: 0.5, long: 1 }, six: { short: 1, long: 1 } },
    hotel: {                                            // per twin room per night, all-in (taxes and fees) [stay]
      bj: { value: 100, mid: 150, splurge: 490 },       // medians, 10-17 April, Wangfujing and nearby [stay]
      sh: { value: 105, mid: 175, splurge: 355 },       // central medians, 18-24 April [stay]
      cd: { value: 76, mid: 110, splurge: 170 },        // two beds, 19-22 April: Hyatt Place Pebble Walk, the Heritage Hotel with breakfast, the Ritz-Carlton [chengdu_flights_hotels.md]
      hk: { value: 104, mid: 165, splurge: 272 },       // three-, four- and five-star medians, 9-16 April [hk: hong_kong_areas_hotels.md]
      dateFactor: { mar: 0.9, apr: 1, may: 1 },         // March is an estimate: Beijing 6-13 March ran 0.86 [stay]
      dateFactorHk: { mar: 1, apr: 1, may: 0.87 }       // the same Hong Kong hotels in 7-14 May; late March overlaps Art Basel, so no discount [hk]
    },
    daily: { value: 50, mid: 80, splurge: 180 },        // per person per night: food, local transport, tickets, coffee [stay]
    dailyHk: { value: 55, mid: 100, splurge: 225 },     // the same in Hong Kong, from 2026 meal and transport prices [hk]
    /* Guide and driver, whole-group dollars [sights section 5]. fixed = set pieces; perDay = each further full day
       in the city; pairShare = the share of the group price the two pay when only they are in that city.
       hybrid's 1,280 (13 December 2026) is Leo's Private Tour's six-person price on Trip.com for the Wall and Summer Palace day (760, tickets
       and the cable car in), the palace ferry (36), Beijing Hikers' Forbidden City tour (383, tickets in) and about 100 in tips
       [wall_palace_tour_apr13.md]. full includes every airport and station run. */
    guide: {
      none: { bj: { fixed: 164, perDay: 0, pairShare: 0.8 }, sh: { fixed: 0, perDay: 0, pairShare: 0.8 }, transfersIncluded: false },
      hybrid: { bj: { fixed: 1280, perDay: 0, pairShare: 0.53 }, sh: { fixed: 0, perDay: 0, pairShare: 1 }, transfersIncluded: false },
      full: { bj: { fixed: 285, perDay: 385, pairShare: 0.85 }, sh: { fixed: 165, perDay: 385, pairShare: 0.85 }, transfersIncluded: true }
    },
    train: { value: 100, mid: 160, splurge: 300 },      // Beijing South to Shanghai Hongqiao, one way, second, first or business class, with booking fee [stay]
    flightCd: 208.6,                      // path D's two, Shanghai Hongqiao to Chengdu Tianfu on Spring Airlines 9C 6747 at 12:45 PM on Monday 19 April, booked 14 December 2026 on Spring's own site: SpringPlus with a 20 kg checked bag, $417.20 for both ($202.50 each and a $12.20 payment fee) [chengdu: "14 December 2026: the flight to Chengdu booked"]
    flightCdLabel: "Flight from Shanghai to Chengdu, booked, with a checked bag",
    airportRun: 15,                                     // per person each way, rounded: Klook's 13-seat van from Capital, $86.09 for six; the four's car to Pudong, $46.95 for four, or $78.30 in two cars; 13 Dec 2026 [getting_around_money_connectivity.md]
    airportRunHk: 15,                                   // per person each way: Airport Express group ticket or a share of two taxis [hk]
    /* Hong Kong West Kowloon to Beijing West by fast train, one way: second, first or business class [hk]. */
    hkMove: { value: 187, mid: 275, splurge: 531 },
    hkMoveLabel: "Fast train from Hong Kong West Kowloon to Beijing West",
    visa: 140,                                          // reduced fee, extended to 31 Dec 2027 (missions' notices of 10 Dec 2026) [dates]
    /* Comprehensive plan ($100,000-150,000 medical) on a USD 5,000 trip, MoneyGeek averages: $156 at ages 20-50,
       $298 at 65. The two: the average of one traveler under 50 and one at 65 [health; MoneyGeek page, checked 2 Dec 2026]. */
    insurance: { short: 156, long: 227 },
    phone: { short: 35, long: 45 },                     // unlimited-data eSIM, 10 days or 15 days [stay]
    caveat: "Fares and hotel rates were read from 2 to 12 December 2026 and will move. Insurance is comprehensive cover priced on a $5,000 trip, less for a cheaper trip or medical-only cover; cover for pre-existing conditions or cancel-for-any-reason must be bought within 14 to 21 days of the first trip payment. Guide prices are list prices, not quotes.",

    /* Where each cost input comes from, for the Budget page. line = a TripModel.LINES key, or "fx".
       value matches the number above; dir is the saved copy, relative to the project folder. */
    basis: [
      { line: "fx", what: "Exchange rate", value: "6.662 yuan to the dollar",
        how: "Mid-market rate on X-Rates; every yuan price on the site is converted at this rate.", seen: "2 Dec 2026",
        url: "https://www.x-rates.com/calculator/?from=USD&to=CNY&amount=1",
        dir: "archive/snapshots/x-rates.com/calculator-from-usd-to-cny-amount-1-939a29c3/20261202T193955Z" },
      { line: "flights", what: "Economy from Chicago, out 9 April 2027", value: "Beijing $1,087; Shanghai $1,087; into Beijing, home from Shanghai $1,087 on 18 April, $1,016 on 19 April, $1,066 on 24 April",
        how: "Korean Air via Seoul on Google Flights, one adult, taxes in, with the flight home that leaves around 1 AM and lands in Chicago the same morning; the $1,016 shown first on the 18 April tickets comes with 13 to 23 hours in Seoul. On 2 December six seats on one booking priced the same as one.", seen: "6 Dec 2026",
        url: "https://www.google.com/travel/flights/search?tfs=CBwQAhpoEgoyMDI3LTA0LTA5Ih4KA09SRBIKMjAyNy0wNC0wORoDSUNOKgJLRTICMzgiHwoDSUNOEgoyMDI3LTA0LTEwGgNQRUsqAktFMgM4NjNqBwgBEgNPUkRyBwgBEgNQRUtyBwgBEgNQS1gaJxIKMjAyNy0wNC0xOGoHCAESA1BFS2oHCAESA1BLWHIHCAESA09SREABSAFwAYIBCwj___________8BmAEB&tfu=CnRDalJJV2t0c1RXRmZXbFZ5VFZsQlVVWkxWV2RDUnkwdExTMHRMVzlyY1dreU9DMXVNa0ZCUVVGQlIzTldha0Z6U2xGb1FsVkJFZ3BMUlRNNGZFdEZPRFl6R2dzSXk1a0dFQUlhQTFWVFJEZ2NjTXVaQmc9PRICCAAiAxIBMA&hl=en&gl=us&curr=USD",
        dir: "archive/snapshots/google.com/travel-flights-search-tfs-cbwqahpoegoymdi3lta0lta5ih4ka09srbikmjayny0w-cd04360b/20261206T163458Z" },
      { line: "flights", what: "Premium economy from Chicago, out 9 April 2027", value: "Beijing $2,371; Shanghai $2,371; into Beijing, home from Shanghai $2,409 on 18 or 24 April, $2,371 on 19 April",
        how: "Cheapest premium economy on Google Flights: EVA via Taipei, leaving O'Hare at 12:30 AM; into Beijing the Taipei-Beijing flight is economy. Times home were not checked.", seen: "6 Dec 2026",
        url: "https://www.google.com/travel/flights/search?tfs=GiESCjIwMjctMDQtMDlqBRIDT1JEcgUSA1BFS3IFEgNQS1gaIRIKMjAyNy0wNC0xOGoFEgNQRUtqBRIDUEtYcgUSA09SREABSAKYAQE&curr=USD&hl=en&gl=us",
        dir: "archive/snapshots/google.com/travel-flights-search-tfs-giescjiwmjctmdqtmdlqbridt1jecgusa1bfs3ifegnq-7c889c5d/20261206T163456Z" },
      { line: "flights", what: "Business round trip from Chicago, 9-18 April 2027", value: "Beijing $6,653; Shanghai $5,145; open jaw $6,488",
        how: "Cheapest business fares with a normal connection (Philippine to Beijing, ANA to Shanghai, EVA open jaw); $5,084 to Beijing only with an 11h40 layover.", seen: "2 Dec 2026",
        url: "https://www.google.com/travel/flights/search?tfs=GiESCjIwMjctMDQtMDlqBRIDT1JEcgUSA1BFS3IFEgNQS1gaIRIKMjAyNy0wNC0xOGoFEgNQRUtqBRIDUEtYcgUSA09SREABSAOYAQE&curr=USD&hl=en&gl=us",
        dir: "archive/snapshots/google.com/travel-flights-search-tfs-giescjiwmjctmdqtmdlqbridt1jecgusa1bfs3ifegnq-d1f65755/20261202T201641Z" },
      { line: "flights", what: "Economy from New York, out 9 April 2027", value: "Beijing $1,017; Shanghai $1,017; into Beijing, home from Shanghai $1,067 on 24 April ($1,017 on 18 or 19 April)",
        how: "Korean Air via Seoul on the 1:20 PM flight from JFK, which meets the Chicago group's flight in Seoul; the $993 fares change airports in Seoul. The flight home was not chosen, so the price with the 1 AM flight may be higher.", seen: "6 Dec 2026",
        url: "https://www.google.com/travel/flights/search?tfs=GigSCjIwMjctMDQtMDlqBRIDSkZLagUSA0VXUnIFEgNQRUtyBRIDUEtYGigSCjIwMjctMDQtMThqBRIDUEVLagUSA1BLWHIFEgNKRktyBRIDRVdSQAFIAZgBAQ&curr=USD&hl=en&gl=us",
        dir: "archive/snapshots/google.com/travel-flights-search-tfs-gigscjiwmjctmdqtmdlqbridskzlagusa0vxunifegnq-51daca9e/20261206T163455Z" },
      { line: "flights", what: "Premium economy from New York, out 9 April 2027", value: "Beijing $1,505; Shanghai $1,352; into Beijing, home from Shanghai $2,708 on 18 April, $2,509 on 19 April, $2,659 on 24 April",
        how: "Cheapest with no more than one stop and no long wait: Air China nonstop to Beijing; Air China via Beijing to Shanghai, partly economy; American and JAL via Tokyo on the open jaws, partly economy. Times home were not checked.", seen: "6 Dec 2026",
        url: "https://www.google.com/travel/flights/search?tfs=GigSCjIwMjctMDQtMDlqBRIDSkZLagUSA0VXUnIFEgNQRUtyBRIDUEtYGigSCjIwMjctMDQtMThqBRIDUEVLagUSA1BLWHIFEgNKRktyBRIDRVdSQAFIApgBAQ&curr=USD&hl=en&gl=us",
        dir: "archive/snapshots/google.com/travel-flights-search-tfs-gigscjiwmjctmdqtmdlqbridskzlagusa0vxunifegnq-0d6ffd57/20261206T163456Z" },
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
      { line: "flights", what: "Path E: economy to Hong Kong, 9-16 April 2027", value: "Round trip: Chicago $1,311, New York $1,073. The two, home from Beijing on 24 April: Chicago $1,267, New York $1,129",
        how: "Cheapest fare with a connection under about 5 hours that lands by Saturday night: EVA via Taipei from Chicago (Air Canada's $1,021 waits 6.5 hours in Vancouver and lands on Sunday; Cathay Pacific's nonstop is $1,587) and Korean Air via Seoul from New York. The two's open jaw is Korean Air via Seoul both ways, so their flight home does not touch Hong Kong.", seen: "3 Dec 2026",
        url: "https://www.google.com/travel/flights/search?tfs=GhoSCjIwMjctMDQtMDlqBRIDT1JEcgUSA0hLRxoaEgoyMDI3LTA0LTE2agUSA0hLR3IFEgNPUkRAAUgBmAEB&curr=USD&hl=en&gl=us",
        dir: "archive/snapshots/google.com/travel-flights-search-tfs-ghoscjiwmjctmdqtmdlqbridt1jecgusa0hlrxoaegoy-650089ff/20261203T041805Z" },
      { line: "flights", what: "Path E: the two's open jaw, and why not Cathay Pacific", value: "Korean Air $1,267 from Chicago; Cathay $1,222 only with visas",
        how: "Visa-free transit needs a flight out of the mainland to a different place from the one the traveler arrived from, and a connection counts. Every Cathay Pacific flight from Beijing to Chicago connects in Hong Kong, so Cathay's $1,222 multi-city ticket (with the nonstop out of Chicago and the Hong Kong-Beijing flight included) and its $1,276 open jaw work only if the two hold visas.", seen: "3 Dec 2026",
        url: "https://www.google.com/travel/flights/search?tfs=GhoSCjIwMjctMDQtMDlqBRIDT1JEcgUSA0hLRxohEgoyMDI3LTA0LTI0agUSA1BFS2oFEgNQS1hyBRIDT1JEQAFIAZgBAw&curr=USD&hl=en&gl=us",
        dir: "archive/snapshots/google.com/travel-flights-search-tfs-ghoscjiwmjctmdqtmdlqbridt1jecgusa0hlrxohegoy-d9e49cc0/20261203T042139Z" },
      { line: "flights", what: "Path E: premium economy to Hong Kong", value: "Round trip: Chicago $2,448, New York $2,310. Open jaw: Chicago $2,538, New York $3,993",
        how: "Cheapest premium economy fares with a normal connection: United via Los Angeles for the round trips and EVA via Taipei for the open jaws, all flagged as partly economy. Cathay Pacific's nonstop is fully premium economy at $3,292 from Chicago and $2,770 from New York. The New York open jaw showed only two results.", seen: "3 Dec 2026",
        url: "https://www.google.com/travel/flights/search?tfs=GhoSCjIwMjctMDQtMDlqBRIDT1JEcgUSA0hLRxoaEgoyMDI3LTA0LTE2agUSA0hLR3IFEgNPUkRAAUgCmAEB&curr=USD&hl=en&gl=us",
        dir: "archive/snapshots/google.com/travel-flights-search-tfs-ghoscjiwmjctmdqtmdlqbridt1jecgusa0hlrxoaegoy-1f5648d6/20261203T052857Z" },
      { line: "flights", what: "Path E: business class to Hong Kong", value: "Round trip: Chicago $6,614, New York $5,574. Open jaw: Chicago $6,403, New York $7,852",
        how: "Cheapest business fares with a normal connection: Alaska and Cathay Pacific via Seattle from Chicago (Cathay's nonstop is $6,902), Philippine Airlines via Manila from New York, EVA via Taipei and Korean Air via Seoul for the open jaws.", seen: "3 Dec 2026",
        url: "https://www.google.com/travel/flights/search?tfs=GhoSCjIwMjctMDQtMDlqBRIDT1JEcgUSA0hLRxoaEgoyMDI3LTA0LTE2agUSA0hLR3IFEgNPUkRAAUgDmAEB&curr=USD&hl=en&gl=us",
        dir: "archive/snapshots/google.com/travel-flights-search-tfs-ghoscjiwmjctmdqtmdlqbridt1jecgusa0hlrxoaegoy-476950ae/20261203T052919Z" },
      { line: "flights", what: "Path E: other dates", value: "From Chicago +$39 in late March and mid-May; from New York +$95 in late March, +$20 in mid-May",
        how: "Cheapest well-timed economy round trips for 19-26 March and 7-14 May against 9-16 April: from Chicago $1,350 both times (Korean Air via Seoul, United via Los Angeles), from New York $1,168 (Korean Air) and $1,093 (Philippine Airlines via Manila). Applied to every cabin and to the open jaw.", seen: "3 Dec 2026",
        url: "https://www.google.com/travel/flights/search?tfs=GhoSCjIwMjctMDUtMDdqBRIDT1JEcgUSA0hLRxoaEgoyMDI3LTA1LTE0agUSA0hLR3IFEgNPUkRAAUgBmAEB&curr=USD&hl=en&gl=us",
        dir: "archive/snapshots/google.com/travel-flights-search-tfs-ghoscjiwmjctmdutmddqbridt1jecgusa0hlrxoaegoy-826163bf/20261203T041826Z" },
      { line: "flights", what: "Path D's two: economy into Beijing, home from Chengdu", value: "$1,137 from Chicago and $1,138 from New York, as booked",
        how: "Booked by the organizer on 13 December 2026, one ticket from each city: Korean Air via Seoul, one adult, taxes in, Economy Saver, out on 9 April with the group and home on the 12:10 AM flight from Chengdu Tianfu on Saturday 24 April. The tickets cost $1,136.79 from Chicago and $1,137.79 from New York, each with $507.79 of taxes and fees: to the dollar Korean Air's own prices on Google Flights ($1,137 and $1,138, seen on 12 and 13 December; the link is the New York search). Earlier that day Google's booking page had listed $1,099 and $1,100 from the travel agency AranGrant. Korean Air only, as the organizer asked. Premium economy and business were not priced.", seen: "13 Dec 2026",
        url: "https://www.google.com/travel/flights/search?tfs=CBwQAhpxEgoyMDI3LTA0LTA5Ih4KA0pGSxIKMjAyNy0wNC0wORoDSUNOKgJLRTICODIiHwoDSUNOEgoyMDI3LTA0LTEwGgNQRUsqAktFMgM4NjNqBwgBEgNKRktqBwgBEgNFV1JyBwgBEgNQRUtyBwgBEgNQS1gaNBIKMjAyNy0wNC0yNDICS0VqBwgBEgNDVFVqBwgBEgNURlVyBwgBEgNKRktyBwgBEgNFV1JAAUgBcAGCAQsI____________AZgBAw&hl=en&gl=us&curr=USD",
        dir: "archive/snapshots/google.com/travel-flights-search-tfs-cbwqahpxegoymdi3lta0lta5ih4ka0pgsxikmjayny0w-377a17e4/20261213T160251Z" },
      { line: "hotels", what: "Beijing, good value twin room, 10-17 April", value: "$100 a room a night",
        how: "Median all-in rate of 46 value twin rooms on Trip.com (middle half $77 to $109), taxes and fees in.", seen: "2 Dec 2026",
        url: "https://us.trip.com/hotels/list?city=1&checkin=2027/04/10&checkout=2027/04/17&adult=2&children=0&crn=1&curr=CNY&locale=en-US&listFilters=8~31*8*31*2%2C16~4*16*4*2%2C4~2*4*2*2",
        dir: "archive/snapshots/us.trip.com/hotels-list-city-1-checkin-2027-04-10-checkout-2027-04-17-adult-2-chil-1533f8cc/20261202T192738Z" },
      { line: "hotels", what: "Beijing, comfortable twin room, 10-17 April", value: "$150 a room a night",
        how: "Median all-in rate of 31 mid and upscale twin rooms on Trip.com ($146; middle half $138 to $175), such as Sunworld Dynasty, Prime Hotel and Regent in Wangfujing.", seen: "2 Dec 2026",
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
      { line: "hotels", what: "Chengdu, comfortable twin room, 18-23 April", value: "$110 a room a night",
        how: "The Chengdu Heritage Hotel near Taikoo Li, two single beds and breakfast for both, $548 for the five nights on Trip.com with taxes (also $110 a night for 19-22 April). Good value ($76) is the Hyatt Place or Hyatt House Pebble Walk on hyatt.com with charges, and splurge ($170) the Ritz-Carlton's room with two double beds on Trip.com, both for 19-22 April. Booked: the Canopy by Hilton by Tianfu Square, on Hilton points, the fifth night free.", seen: "12 Dec 2026",
        url: "https://us.trip.com/hotels/chengdu-hotel-detail-56464104/chengdu-heritage-hotel/?checkin=2027-04-18&checkout=2027-04-23&adult=2&children=0&crn=1&curr=USD",
        dir: "archive/snapshots/us.trip.com/hotels-chengdu-hotel-detail-56464104-chengdu-heritage-hotel-checkin-20-d897999c/20261212T161912Z" },
      { line: "hotels", what: "Hong Kong, three-star twin room, 9-16 April", value: "$104 a room a night",
        how: "Median all-in rate (HK$820) of 15 three-star rooms on Trip.com in Tsim Sha Tsui, Central, Wan Chai and Causeway Bay, Mong Kok, Sheung Wan and North Point. All-in means the displayed rate, which already includes the 10% service charge, plus the 3% hotel tax.", seen: "3 Dec 2026",
        url: "https://us.trip.com/hotels/list?city=58&checkin=2027/04/09&checkout=2027/04/16&adult=2&children=0&crn=1&curr=HKD&locale=en-US&listFilters=8~142*8*142*2%2C16~3*16*3*2",
        dir: "archive/snapshots/us.trip.com/hotels-list-city-58-checkin-2027-04-09-checkout-2027-04-16-adult-2-chi-522d468f/20261203T042433Z" },
      { line: "hotels", what: "Hong Kong, four-star twin room, 9-16 April", value: "$165 a room a night",
        how: "Median all-in rate (HK$1,295) of 51 four-star rooms on Trip.com in the same six areas: about HK$1,370 in Tsim Sha Tsui, HK$1,330 in Wan Chai and Causeway Bay and HK$1,090 in Mong Kok.", seen: "3 Dec 2026",
        url: "https://us.trip.com/hotels/list?city=58&checkin=2027/04/09&checkout=2027/04/16&adult=2&children=0&crn=1&curr=HKD&locale=en-US&listFilters=8~142*8*142*2%2C16~4*16*4*2",
        dir: "archive/snapshots/us.trip.com/hotels-list-city-58-checkin-2027-04-09-checkout-2027-04-16-adult-2-chi-808ee54e/20261203T042433Z" },
      { line: "hotels", what: "Hong Kong, five-star twin room, 9-16 April", value: "$272 a room a night",
        how: "Median all-in rate (HK$2,135) of 34 five-star rooms on Trip.com in the same areas, such as Kowloon Shangri-La and The Langham; Central's five-stars (Four Seasons, Mandarin Oriental, The Upper House) run HK$4,000 to 9,000.", seen: "3 Dec 2026",
        url: "https://us.trip.com/hotels/list?city=58&checkin=2027/04/09&checkout=2027/04/16&adult=2&children=0&crn=1&curr=HKD&locale=en-US&listFilters=8~142*8*142*2%2C16~5*16*5*2",
        dir: "archive/snapshots/us.trip.com/hotels-list-city-58-checkin-2027-04-09-checkout-2027-04-16-adult-2-chi-ee8d785b/20261203T042433Z" },
      { line: "hotels", what: "Hong Kong hotel rates in other windows", value: "Late March as mid-April; mid-May 0.87",
        how: "The same hotels cost a median 13% less for 7-14 May and 3% less for 26 March to 2 April. A late-March week falls on Art Basel (23-27 March), when one Wan Chai five-star night ran 24% above mid-April, so late March is taken at mid-April rates.", seen: "3 Dec 2026",
        url: "https://us.trip.com/hotels/list?city=58&checkin=2027/03/26&checkout=2027/04/02&adult=2&children=0&crn=1&curr=HKD&locale=en-US&listFilters=8~144*8*144*2%2C16~4*16*4*2",
        dir: "archive/snapshots/us.trip.com/hotels-list-city-58-checkin-2027-03-26-checkout-2027-04-02-adult-2-chi-8e4b8af1/20261203T043613Z" },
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
      { line: "daily", what: "Hong Kong day budget, good value", value: "$55 a person a day",
        how: "About $45 to 60 for food, the metro and a drink at a cha chaan teng and dim sum pace (a cha chaan teng meal HK$35 to 75, dim sum HK$100 to 250, a dai pai dong dinner HK$100 to 250), with the cheap sights (Star Ferry, trams, temples) on top.", seen: "3 Dec 2026",
        url: "https://www.travelwithhello.com/blog/hong-kong-food-dining-guide",
        dir: "archive/snapshots/travelwithhello.com/blog-hong-kong-food-dining-guide-96e8dcbf/20261203T043449Z" },
      { line: "daily", what: "Hong Kong day budget, comfortable", value: "$100 a person a day",
        how: "A cha chaan teng breakfast HK$50, dim sum HK$150, dinner HK$250 plus 10% service, a drink HK$60 to 150 and four metro rides HK$35 come to HK$570 to 660 ($73 to 84); about $20 more covers tickets such as the Peak Tram or the Ngong Ping cable car. Travelers report about $54 a day on meals and $9 on local transport.", seen: "3 Dec 2026",
        url: "https://www.budgetyourtrip.com/hong-kong",
        dir: "archive/snapshots/budgetyourtrip.com/hong-kong-429d61e4/20261203T043449Z" },
      { line: "daily", what: "Hong Kong day budget, splurge", value: "$225 a person a day",
        how: "The comfortable day scaled as on the mainland (the splurge day there is 2.25 times the comfortable one): smarter dinners, cocktails at HK$150 and up plus 10% service, taxis and paid sights.", seen: "3 Dec 2026",
        url: "https://www.budgetyourtrip.com/hong-kong",
        dir: "archive/snapshots/budgetyourtrip.com/hong-kong-429d61e4/20261203T043449Z" },
      { line: "ground", what: "High-speed train, Beijing South to Shanghai Hongqiao, one way", value: "Second $100; first $160; business $300",
        how: "Published fares of about CNY 620, 1,035 and 2,000 for the three classes, plus about CNY 30 for booking through Trip.com; fares have floated since May 2026.", seen: "2 Dec 2026",
        url: "https://www.travelchinaguide.com/china-trains/beijing-shanghai-highspeed.htm",
        dir: "archive/snapshots/travelchinaguide.com/china-trains-beijing-shanghai-highspeed-htm-073bfa28/20261202T192035Z" },
      { line: "ground", what: "Airport run, each way", value: "$15 a person",
        how: "Klook's 13-seat van takes all six and their bags from Capital Airport to the Beijing hotel for $86.09, about $14 each. The four's seven-seat car to Pudong Airport is $46.95, about $12 each, or $78.30 with a second car for more than three big suitcases, about $20 each. Two metered taxis would be about $8 each. Left out when a guide option already includes the runs.", seen: "13 Dec 2026",
        url: "https://www.klook.com/airport-transfers/results/?flightDirection=1&from=Beijing%20Capital%20International%20Airport%28PEK%29&to=BEI%20Zhaolong%20Hotel,%20JdV%20by%20Hyatt&address=NO.%202%20GONG%20TI%20NORTH%20ROAD,%20CHAOYANG%20DISTRICT,%20Sanlitun%20Bar%20St.%20%26amp%3B%20Embassy%20Area,%20Beijing,%20Beijing,%20Beijing,%20China&lat=40.080111&long=116.584556&poiId=60350976&poi_lat=39.9319136&poi_long=116.454107&time=2027-04-10%2021%3A30&pas=6&place=&ac=&kcid=&klookDestId=&flightNo=KE863&departureName=Incheon%20International%20Airport",
        dir: "archive/snapshots/klook.com/airport-transfers-results-flightdirection-1-from-beijing-20capital-20i-dcb9cc3a/20261213T215007Z" },
      { line: "ground", what: "Path D: the two's flight, Shanghai Hongqiao to Chengdu Tianfu, Monday 19 April", value: "$209 each, as booked, checked bag included",
        how: "Booked by the organizer on 14 December 2026 on Spring Airlines' own site: 9C 6747 at 12:45 PM on the SpringPlus fare, $202.50 each with taxes (a $172.80 fare, a $7.40 airport fee and a $22.30 fuel surcharge) and a $12.20 payment fee on the order, $417.20 for both. SpringPlus includes a 20 kg (44 lb) checked bag, a 10 kg (22 lb) cabin bag, a front-row seat and a meal; the link is the fare panel the organizer pasted that day. Korean Air does not fly inside China, so this is a ticket of its own. The full-service airlines started at $348 (China Southern from Pudong) and $422 (China Eastern, Hongqiao to Shuangliu).", seen: "14 Dec 2026",
        url: "https://en.ch.com/",
        dir: "archive/snapshots/en.ch.com/home-a8809998/20261214T214645Z" },
      { line: "ground", what: "Path E: fast train, Hong Kong West Kowloon to Beijing West, one way", value: "Second $187; first $275; business $531",
        how: "Published fares of CNY 1,248, 1,832 and 3,539 (HK$1,458, 2,140 and 4,133 when bought in Hong Kong dollars), on the one daytime train, G382 (11:19 to 19:30 in the operator's timetable).", seen: "3 Dec 2026",
        url: "https://www.highspeed.mtr.com.hk/res/pdf/rmb-implemented-fare-chart.pdf",
        dir: "archive/snapshots/highspeed.mtr.com.hk/res-pdf-rmb-implemented-fare-chart-pdf-c9ac0716/20261203T041819Z" },
      { line: "ground", what: "Path E: Hong Kong airport run, each way", value: "$15 a person",
        how: "Airport Express group tickets for six come to HK$400 to Kowloon station or HK$450 to Hong Kong station (about $9 to 10 each); two taxis with bags are about HK$290 a cab to Tsim Sha Tsui and HK$375 to Central, plus HK$6 a bag (about $13 to 17 each).", seen: "3 Dec 2026",
        url: "https://www.hongkongairport.com/en/transport/to-from-airport/taxis.page",
        dir: "archive/snapshots/hongkongairport.com/en-transport-to-from-airport-taxis-page-c18fc892/20261203T041802Z" },
      { line: "entry", what: "Tourist (L) visa", value: "$140 a person",
        how: "Chinese missions announced on 10 December 2026 that the reduced fee runs through 2027; the US notice was not posted yet.", seen: "10 Dec 2026",
        url: "https://iq.china-embassy.gov.cn/eng/lsyw/qz/202612/t20261210_12076423.htm",
        dir: "archive/snapshots/iq.china-embassy.gov.cn/eng-lsyw-qz-202612-t20261210-12076423-htm-8335d53c/20261210T223159Z" },
      { line: "entry", what: "Path E: entering Hong Kong", value: "No visa for US passports, up to 90 days",
        how: "Hong Kong's immigration department lists the United States among the nationalities that may visit for up to 90 days without a visa. The two who go on to Beijing use visa-free transit or a tourist visa as on the other paths.", seen: "2 Dec 2026",
        url: "https://www.immd.gov.hk/eng/services/visas/visit-transit/visit-visa-entry-permit.html",
        dir: "archive/snapshots/immd.gov.hk/eng-services-visas-visit-transit-visit-visa-entry-permit-html-2e65616c/20261202T201636Z" },
      { line: "entry", what: "Travel insurance (provisional)", value: "$156 each for the four; $227 each for the two",
        how: "Provisional: MoneyGeek's average for a comprehensive plan ($100,000 to $150,000 medical, evacuation cover) on a $5,000 trip is $156 at ages 20 to 50 and $298 at 65; the two pay the average of the two ages. Averages across all plan levels are higher ($201 at 30, $394 at 65). Not a quote for China; a cheaper trip costs less to insure.", seen: "3 Dec 2026",
        url: "https://www.moneygeek.com/insurance/travel/how-much-does-travel-insurance-cost/",
        dir: "archive/snapshots/moneygeek.com/insurance-travel-how-much-does-travel-insurance-cost-843151ed/20261203T005404Z" },
      { line: "entry", what: "Phone data", value: "$35 for the four; $45 for the two",
        how: "Unlimited-data travel eSIM that keeps Google and WhatsApp working: 10 days $33 to $37.50, 15 days $39 to $51.50 (Nomad, Airalo, Holafly).", seen: "2 Dec 2026",
        url: "https://www.getnomad.app/china-esim",
        dir: "archive/snapshots/getnomad.app/china-esim-17e98d1b/20261202T195330Z" },
      { line: "guide", what: "On our own: van with driver for the Great Wall day", value: "$164 for the group",
        how: "Wild Great Wall's six-seat Buick MPV (up to six guests, driver excluded) for a Mutianyu day, CNY 1,090, an indicative price. Tour-Beijing offers vans only to groups of three to five and puts six in a 19-seat Coaster, $250 to Mutianyu. The official bus would be CNY 80 a person return. Other days by subway and DiDi.", seen: "2 Dec 2026",
        url: "https://www.wildgreatwall.com/car-hire-to-great-wall-from-beijing/",
        dir: "archive/snapshots/wildgreatwall.com/car-hire-to-great-wall-from-beijing-27d60657/20261202T193103Z" },
      { line: "guide", what: "A few guided days: Great Wall with the Summer Palace, and the Forbidden City", value: "$1,280 for the group",
        how: "Leo's Private Tour's private Mutianyu and Summer Palace day on Trip.com is $126.74 a head at six ($760), with the guide, van, lunch, entry tickets and the cable car both ways. The Summer Palace ferry is not in it: about $36 for six (CNY 40 each, one way). Beijing Hikers' private Forbidden City tour is CNY 2,550 ($383) for six, tickets in. About $100 for tips on the two days. Other companies' six-person prices for the Wall and Summer Palace day run from about $621 (MuBus, with the cable car) to about $838 (Wild Great Wall, with the cable car). Leo's is the pick for its review record; the Guide page explains.", seen: "13 Dec 2026",
        url: "https://us.trip.com/things-to-do/detail/20791585",
        dir: "archive/snapshots/us.trip.com/things-to-do-detail-20791585-79b67c25/20261213T230236Z" },
      { line: "guide", what: "Guide and van every day", value: "Beijing $285 plus $385 a day; Shanghai $165 plus $385 a day, the two paying 85%",
        how: "A guide at CNY 800 to 1,000 a day per group, a van for six plus the guide at $150 to $237 a day and CNY 300 to 450 in tips; the fixed part covers airport and station runs. Shanghai uses Beijing prices; no company has quoted for six.", seen: "2 Dec 2026",
        url: "https://www.travelofchina.com/china-tour-guide-cost/",
        dir: "archive/snapshots/travelofchina.com/china-tour-guide-cost-43fbd319/20261202T192007Z" }
    ]
  },

  /* Proposed flights on the Flights page (#ready-flights, js/flights.js): for each path on the Start page, the
     ticket we would book for the four and for the two. One adult, taxes in, as Google Flights showed them on
     6 December 2026 [flights]. home[0] is the flight home we propose; any others are Korean Air's other flights
     home on the same ticket. The prices of home[0], nyc, premium and premiumNyc are also the budget's fares in
     cost.flights: change both together. links are the live searches, as tools/check_flights.py builds them. */
  flightPlan: {
    checked: "6 December 2026",
    /* The four's tickets as booked by the organizer on Chase Travel on 10 December 2026, read from the two trip pages
       on 11 December [flights: "10 December 2026: the four's flights booked"]: the ticket oj19 below, on two bookings,
       with each fare type's price and free checked bags; bag2 is a Saver traveler's second bag each way, seatsT the
       about $100 a person to pick seats ahead on all four flights in booking class T (9 December check). The Flights
       page marks them booked where the path's ticket for the four is this one (paths B and D). No names or booking
       references on the hub. */
    booked: { ticket: "oj19", on: "10 December", via: "Chase Travel", bookings: 2, bag2: 200, seatsT: 100,
              fares: [{ n: 3, brand: "Economy Saver", price: 1015.79, bags: 1 }, { n: 1, brand: "Economy Standard", price: 1115.79, bags: 2 }] },
    /* The two's tickets as booked by the organizer on 13 December 2026, read from screenshots of the two trip pages
       and of Korean Air's My Trips, and from the New York trip page the organizer pasted later that day
       [chengdu: "13 December 2026: the two's Korean Air tickets booked"]: the ticket cd24 below, one booking from
       O'Hare and one from JFK, both Economy Saver with one free checked bag, fare class T out and Q home. chi and nyc
       are each ticket's total, taxes in. No names or booking references on the hub. */
    bookedTwo: { ticket: "cd24", on: "13 December", bookings: 2, brand: "Economy Saver", bags: 1, chi: 1136.79, nyc: 1137.79 },
    /* Korean Air from O'Hare on Friday 9 April; from JFK the 1:20 PM flight meets it in Seoul.
       premium: EVA Air via Taipei; mixed means the Taipei-Beijing flight is economy. */
    out: {
      bj: { leave: "Fri 9 Apr, 12:20 PM", land: "Sat 10 Apr, 9:30 PM", seoul: "3 h 10 min",
            premium: { leave: "Fri 9 Apr, 12:30 AM", night: "Thursday", land: "Sat 10 Apr, 12:35 PM", earlier: "nine", mixed: true } },
      sh: { leave: "Fri 9 Apr, 12:20 PM", land: "Sat 10 Apr, 8:10 PM", seoul: "2 h 5 min",
            premium: { leave: "Fri 9 Apr, 12:30 AM", night: "Thursday", land: "Sat 10 Apr, 12:05 PM", earlier: "eight", mixed: false } }
    },
    tickets: {
      bjrt: { into: "bj", from: "bj", home: [
                { price: 1087, leave: "Sun 18 Apr, 1:30 AM", night: "Saturday", land: "Sun 18 Apr, 9:40 AM", seoul: "6 h" },
                { price: 1016, leave: "Sun 18 Apr, 6:30 PM", land: "Mon 19 Apr, 9:40 AM", seoul: "13 h" }],
              nyc: 1017, premium: 2371, premiumNyc: { price: 1505, how: "Air China, nonstop from JFK at 2:05 AM Friday, so late on Thursday night" } },
      shrt: { into: "sh", from: "sh", home: [
                { price: 1087, leave: "Sun 18 Apr, 1:05 AM", night: "Saturday", land: "Sun 18 Apr, 9:40 AM", seoul: "6 h 35 min" },
                { price: 1016, leave: "Sun 18 Apr, 8:50 AM", land: "Mon 19 Apr, 9:40 AM", seoul: "22 h 45 min" }],
              nyc: 1017, premium: 2371, premiumNyc: { price: 1352, how: "Air China via Beijing to Hongqiao 虹桥; the Beijing-Shanghai flight is economy" } },
      oj18: { into: "bj", from: "sh", home: [
                { price: 1087, leave: "Sun 18 Apr, 1:05 AM", night: "Saturday", land: "Sun 18 Apr, 9:40 AM", seoul: "6 h 35 min" },
                { price: 1087, leave: "Sun 18 Apr, 4:20 PM", land: "Mon 19 Apr, 9:40 AM", seoul: "15 h 20 min" }],
              nyc: 1017, premium: 2409, premiumNyc: { price: 2708, how: "American and JAL via Tokyo, 2 h 40 min change; the Tokyo-Beijing flight is economy" } },
      oj19: { into: "bj", from: "sh", home: [
                { price: 1016, leave: "Mon 19 Apr, 1:05 AM", night: "Sunday", land: "Mon 19 Apr, 9:40 AM", seoul: "6 h 35 min" }],
              nyc: 1017, premium: 2371, premiumNyc: { price: 2509, how: "American and JAL via Tokyo, 2 h 40 min change; the Tokyo-Beijing flight is economy" } },
      cd24: { into: "bj", from: "cd", checked: "13 December 2026", leaveBy: "8:30 PM", far: "Tianfu Airport is about 1 hour 20 minutes away by car", home: [
                { price: 1137, leave: "Sat 24 Apr, 12:10 AM", night: "Friday", land: "Sat 24 Apr, 9:40 AM", seoul: "5 h 30 min" }],
              nyc: 1138 },        // both as booked on 13 December (bookedTwo). Premium economy not priced home from Chengdu
      oj24: { into: "bj", from: "sh", home: [
                { price: 1066, leave: "Sat 24 Apr, 1:05 AM", night: "Friday", land: "Sat 24 Apr, 9:40 AM", seoul: "6 h 35 min" }],
              nyc: 1067, premium: 2409, premiumNyc: { price: 2659, how: "American and JAL via Tokyo, 2 h 40 min change; the Tokyo-Beijing flight is economy" } },
      roj24: { into: "sh", from: "bj", home: [
                { price: 1066, leave: "Sat 24 Apr, 1:30 AM", night: "Friday", land: "Sat 24 Apr, 9:40 AM", seoul: "6 h" }],
              nyc: 1017, premium: 2409, premiumNyc: { price: 2590, how: "China Airlines via Taipei 台北, 2 h 50 min change" } }
    },
    paths: { A: { four: "bjrt", two: "oj24" }, B: { four: "oj19", two: "oj24" }, C: { four: "shrt", two: "roj24" }, D: { four: "oj19", two: "cd24" } },
    /* Korean Air's extra-legroom seat, per flight in economy; flights from Seoul are charged in won.
       KRW per USD from X-Rates, 6 December 2026. */
    legroom: { long: 150, longKrw: 150000, short: 30, shortKrw: 30000, krwPerUsd: 1317.23,
               url: "https://www.koreanair.com/contents/booking/additional-service/seat-selection/preferred-seat/economy?hl=en" },
    nycHome: "Korean Air also flies home to JFK at 4:20 PM from Pudong and 4:50 PM from Beijing, landing at 11 PM the same day.",
    /* Each Korean Air flight on these tickets, for the Flight schedule on the Flights page, as Google Flights showed it
       with "Flight details" open on 7 December 2026 [flights]: local times; next means it lands the next day; legroom
       in inches. The flights home were the same on Sunday 18 and Monday 19 April. */
    airports: { ORD: ["Chicago O'Hare", ""], JFK: ["New York JFK", ""], ICN: ["Seoul Incheon", ""],
                PEK: ["Beijing Capital", "首都机场"], PVG: ["Shanghai Pudong", "浦东机场"],
                SHA: ["Shanghai Hongqiao", "虹桥机场"], TFU: ["Chengdu Tianfu", "天府机场"], CTU: ["Chengdu Shuangliu", "双流机场"] },
    legs: {
      KE38: { no: "KE 38", from: "ORD", to: "ICN", leave: "12:20 PM", land: "4:50 PM", next: true, time: "14 h 30 min", plane: "Boeing 777", legroom: 33 },
      KE863: { no: "KE 863", from: "ICN", to: "PEK", leave: "8:00 PM", land: "9:30 PM", time: "2 h 30 min", plane: "Boeing 737", legroom: 30 },
      KE891: { no: "KE 891", from: "ICN", to: "PVG", leave: "6:55 PM", land: "8:10 PM", time: "2 h 15 min", plane: "Boeing 737", legroom: 30 },
      KE864: { no: "KE 864", from: "PEK", to: "ICN", leave: "1:30 AM", land: "4:40 AM", time: "2 h 10 min", plane: "Boeing 737", legroom: 30 },
      KE894: { no: "KE 894", from: "PVG", to: "ICN", leave: "1:05 AM", land: "4:05 AM", time: "2 h", plane: "Airbus A321neo", legroom: 31 },
      KE37: { no: "KE 37", from: "ICN", to: "ORD", leave: "10:40 AM", land: "9:40 AM", time: "13 h", plane: "Boeing 777", legroom: 33 },
      KE174: { no: "KE 174", from: "TFU", to: "ICN", leave: "12:10 AM", land: "5:10 AM", time: "4 h", plane: "Airbus A321neo", legroom: 31 },     // 12 December 2026
      KE83: { no: "KE 83", from: "ICN", to: "JFK", leave: "8:25 AM", land: "10:00 AM", time: "14 h 35 min", plane: "Boeing 777" },
      /* The two's flight to Chengdu on Monday 19 April, the organizer's final plan of 13 December 2026, a ticket of its
         own (flights.hop), as Trip.com showed it on 12 December 2026 [chengdu_flights_hotels.md]; booked: the day the
         organizer booked it (14 December 2026, on Spring's own site), which marks it booked on the Flights page. */
      CD19: { no: "9C 6747", air: "Spring Airlines", from: "SHA", to: "TFU", leave: "12:45 PM", land: "3:50 PM", time: "3 h 5 min", day: "Mon 19 Apr", booked: "14 December" },
      KE82: { no: "KE 82", from: "JFK", to: "ICN", leave: "1:20 PM", land: "5:50 PM", next: true, time: "15 h 30 min", plane: "Airbus A380", legroom: 33, late: true }
    },
    /* The flights on each ticket, by city; nyc meets the flight out in Seoul. Into Shanghai its change is only 1 h 5 min. */
    flights: { out: { bj: ["KE38", "KE863"], sh: ["KE38", "KE891"] }, home: { bj: ["KE864", "KE37"], sh: ["KE894", "KE37"], cd: ["KE174", "KE37"] }, hop: ["CD19"], nyc: "KE82", nycHome: "KE83",
               nycAlt: { sh: "Korean Air's 2:00 AM Friday flight from JFK (late Thursday night) waits 2 h 20 min in Seoul and lands at Pudong at 9:40 AM on Saturday, for the same $1,017." } },
    links: {
      bjrt: {
        url: "https://www.google.com/travel/flights/search?tfs=GiESCjIwMjctMDQtMDlqBRIDT1JEcgUSA1BFS3IFEgNQS1gaIRIKMjAyNy0wNC0xOGoFEgNQRUtqBRIDUEtYcgUSA09SREABSAGYAQE&curr=USD&hl=en&gl=us",
        nyc: "https://www.google.com/travel/flights/search?tfs=GigSCjIwMjctMDQtMDlqBRIDSkZLagUSA0VXUnIFEgNQRUtyBRIDUEtYGigSCjIwMjctMDQtMThqBRIDUEVLagUSA1BLWHIFEgNKRktyBRIDRVdSQAFIAZgBAQ&curr=USD&hl=en&gl=us",
        premium: "https://www.google.com/travel/flights/search?tfs=GiESCjIwMjctMDQtMDlqBRIDT1JEcgUSA1BFS3IFEgNQS1gaIRIKMjAyNy0wNC0xOGoFEgNQRUtqBRIDUEtYcgUSA09SREABSAKYAQE&curr=USD&hl=en&gl=us",
        premiumNyc: "https://www.google.com/travel/flights/search?tfs=GigSCjIwMjctMDQtMDlqBRIDSkZLagUSA0VXUnIFEgNQRUtyBRIDUEtYGigSCjIwMjctMDQtMThqBRIDUEVLagUSA1BLWHIFEgNKRktyBRIDRVdSQAFIApgBAQ&curr=USD&hl=en&gl=us" },
      shrt: {
        url: "https://www.google.com/travel/flights/search?tfs=GiESCjIwMjctMDQtMDlqBRIDT1JEcgUSA1BWR3IFEgNTSEEaIRIKMjAyNy0wNC0xOGoFEgNQVkdqBRIDU0hBcgUSA09SREABSAGYAQE&curr=USD&hl=en&gl=us",
        nyc: "https://www.google.com/travel/flights/search?tfs=GigSCjIwMjctMDQtMDlqBRIDSkZLagUSA0VXUnIFEgNQVkdyBRIDU0hBGigSCjIwMjctMDQtMThqBRIDUFZHagUSA1NIQXIFEgNKRktyBRIDRVdSQAFIAZgBAQ&curr=USD&hl=en&gl=us",
        premium: "https://www.google.com/travel/flights/search?tfs=GiESCjIwMjctMDQtMDlqBRIDT1JEcgUSA1BWR3IFEgNTSEEaIRIKMjAyNy0wNC0xOGoFEgNQVkdqBRIDU0hBcgUSA09SREABSAKYAQE&curr=USD&hl=en&gl=us",
        premiumNyc: "https://www.google.com/travel/flights/search?tfs=GigSCjIwMjctMDQtMDlqBRIDSkZLagUSA0VXUnIFEgNQVkdyBRIDU0hBGigSCjIwMjctMDQtMThqBRIDUFZHagUSA1NIQXIFEgNKRktyBRIDRVdSQAFIApgBAQ&curr=USD&hl=en&gl=us" },
      oj18: {
        url: "https://www.google.com/travel/flights/search?tfs=GiESCjIwMjctMDQtMDlqBRIDT1JEcgUSA1BFS3IFEgNQS1gaIRIKMjAyNy0wNC0xOGoFEgNQVkdqBRIDU0hBcgUSA09SREABSAGYAQM&curr=USD&hl=en&gl=us",
        nyc: "https://www.google.com/travel/flights/search?tfs=GigSCjIwMjctMDQtMDlqBRIDSkZLagUSA0VXUnIFEgNQRUtyBRIDUEtYGigSCjIwMjctMDQtMThqBRIDUFZHagUSA1NIQXIFEgNKRktyBRIDRVdSQAFIAZgBAw&curr=USD&hl=en&gl=us",
        premium: "https://www.google.com/travel/flights/search?tfs=GiESCjIwMjctMDQtMDlqBRIDT1JEcgUSA1BFS3IFEgNQS1gaIRIKMjAyNy0wNC0xOGoFEgNQVkdqBRIDU0hBcgUSA09SREABSAKYAQM&curr=USD&hl=en&gl=us",
        premiumNyc: "https://www.google.com/travel/flights/search?tfs=GigSCjIwMjctMDQtMDlqBRIDSkZLagUSA0VXUnIFEgNQRUtyBRIDUEtYGigSCjIwMjctMDQtMThqBRIDUFZHagUSA1NIQXIFEgNKRktyBRIDRVdSQAFIApgBAw&curr=USD&hl=en&gl=us" },
      oj19: {
        url: "https://www.google.com/travel/flights/search?tfs=GiESCjIwMjctMDQtMDlqBRIDT1JEcgUSA1BFS3IFEgNQS1gaIRIKMjAyNy0wNC0xOWoFEgNQVkdqBRIDU0hBcgUSA09SREABSAGYAQM&curr=USD&hl=en&gl=us",
        nyc: "https://www.google.com/travel/flights/search?tfs=GigSCjIwMjctMDQtMDlqBRIDSkZLagUSA0VXUnIFEgNQRUtyBRIDUEtYGigSCjIwMjctMDQtMTlqBRIDUFZHagUSA1NIQXIFEgNKRktyBRIDRVdSQAFIAZgBAw&curr=USD&hl=en&gl=us",
        premium: "https://www.google.com/travel/flights/search?tfs=GiESCjIwMjctMDQtMDlqBRIDT1JEcgUSA1BFS3IFEgNQS1gaIRIKMjAyNy0wNC0xOWoFEgNQVkdqBRIDU0hBcgUSA09SREABSAKYAQM&curr=USD&hl=en&gl=us",
        premiumNyc: "https://www.google.com/travel/flights/search?tfs=GigSCjIwMjctMDQtMDlqBRIDSkZLagUSA0VXUnIFEgNQRUtyBRIDUEtYGigSCjIwMjctMDQtMTlqBRIDUFZHagUSA1NIQXIFEgNKRktyBRIDRVdSQAFIApgBAw&curr=USD&hl=en&gl=us" },
      cd24: {
        url: "https://www.google.com/travel/flights/search?tfs=CBwQAhpoEgoyMDI3LTA0LTA5Ih4KA09SRBIKMjAyNy0wNC0wORoDSUNOKgJLRTICMzgiHwoDSUNOEgoyMDI3LTA0LTEwGgNQRUsqAktFMgM4NjNqBwgBEgNPUkRyBwgBEgNQRUtyBwgBEgNQS1gaKxIKMjAyNy0wNC0yNDICS0VqBwgBEgNDVFVqBwgBEgNURlVyBwgBEgNPUkRAAUgBcAGCAQsI____________AZgBAw&hl=en&gl=us&curr=USD",
        nyc: "https://www.google.com/travel/flights/search?tfs=CBwQAhpxEgoyMDI3LTA0LTA5Ih4KA0pGSxIKMjAyNy0wNC0wORoDSUNOKgJLRTICODIiHwoDSUNOEgoyMDI3LTA0LTEwGgNQRUsqAktFMgM4NjNqBwgBEgNKRktqBwgBEgNFV1JyBwgBEgNQRUtyBwgBEgNQS1gaNBIKMjAyNy0wNC0yNDICS0VqBwgBEgNDVFVqBwgBEgNURlVyBwgBEgNKRktyBwgBEgNFV1JAAUgBcAGCAQsI____________AZgBAw&hl=en&gl=us&curr=USD" },
      oj24: {
        url: "https://www.google.com/travel/flights/search?tfs=GiESCjIwMjctMDQtMDlqBRIDT1JEcgUSA1BFS3IFEgNQS1gaIRIKMjAyNy0wNC0yNGoFEgNQVkdqBRIDU0hBcgUSA09SREABSAGYAQM&curr=USD&hl=en&gl=us",
        nyc: "https://www.google.com/travel/flights/search?tfs=GigSCjIwMjctMDQtMDlqBRIDSkZLagUSA0VXUnIFEgNQRUtyBRIDUEtYGigSCjIwMjctMDQtMjRqBRIDUFZHagUSA1NIQXIFEgNKRktyBRIDRVdSQAFIAZgBAw&curr=USD&hl=en&gl=us",
        premium: "https://www.google.com/travel/flights/search?tfs=GiESCjIwMjctMDQtMDlqBRIDT1JEcgUSA1BFS3IFEgNQS1gaIRIKMjAyNy0wNC0yNGoFEgNQVkdqBRIDU0hBcgUSA09SREABSAKYAQM&curr=USD&hl=en&gl=us",
        premiumNyc: "https://www.google.com/travel/flights/search?tfs=GigSCjIwMjctMDQtMDlqBRIDSkZLagUSA0VXUnIFEgNQRUtyBRIDUEtYGigSCjIwMjctMDQtMjRqBRIDUFZHagUSA1NIQXIFEgNKRktyBRIDRVdSQAFIApgBAw&curr=USD&hl=en&gl=us" },
      roj24: {
        url: "https://www.google.com/travel/flights/search?tfs=GiESCjIwMjctMDQtMDlqBRIDT1JEcgUSA1BWR3IFEgNTSEEaIRIKMjAyNy0wNC0yNGoFEgNQRUtqBRIDUEtYcgUSA09SREABSAGYAQM&curr=USD&hl=en&gl=us",
        nyc: "https://www.google.com/travel/flights/search?tfs=GigSCjIwMjctMDQtMDlqBRIDSkZLagUSA0VXUnIFEgNQVkdyBRIDU0hBGigSCjIwMjctMDQtMjRqBRIDUEVLagUSA1BLWHIFEgNKRktyBRIDRVdSQAFIAZgBAw&curr=USD&hl=en&gl=us",
        premium: "https://www.google.com/travel/flights/search?tfs=GiESCjIwMjctMDQtMDlqBRIDT1JEcgUSA1BWR3IFEgNTSEEaIRIKMjAyNy0wNC0yNGoFEgNQRUtqBRIDUEtYcgUSA09SREABSAKYAQM&curr=USD&hl=en&gl=us",
        premiumNyc: "https://www.google.com/travel/flights/search?tfs=GigSCjIwMjctMDQtMDlqBRIDSkZLagUSA0VXUnIFEgNQVkdyBRIDU0hBGigSCjIwMjctMDQtMjRqBRIDUEVLagUSA1BLWHIFEgNKRktyBRIDRVdSQAFIApgBAw&curr=USD&hl=en&gl=us" }
    }
  },

  /* Compare flights on the Flights page (#ready-compare, js/flights.js): each flight out we priced together with
     its flights home, for the second week of April, keeping only changes of under 7 hours [flights]. One adult,
     economy, taxes in, from O'Hare, as Google Flights showed them on 7 December 2026 with the flight out chosen
     (Korean Air into Beijing home Sunday as re-read that night, when it fell from $1,087 to $1,016). city is the
     route: bj or sh for a round trip to that city, bjsh for one ticket into Beijing and home from Shanghai (read
     late that night). price is the whole ticket with the flight home in that row, and link names the page in links
     that shows it.
     days counts the full days on the ground, first to last (plus: part days); off is the work time it takes.
     leftOut: what was priced and dropped, and why. The prices are also in data/prices/live_prices.csv. */
  flightOptions: {
    checked: "7 December 2026",
    options: [
      /* Into Beijing Capital 首都机场 (paths A, B and D) */
      { city: "bj", air: "Korean Air", via: "Seoul", link: "ke-bj-19", price: 1016, days: 8, first: "Sun 11", last: "Sun 18", off: ["Friday", "Monday"],
        out: { leave: "Fri 9 Apr, 12:20 PM", land: "Sat 10 Apr, 9:30 PM", wait: "3 h 10 min in Seoul" },
        home: { leave: "Mon 19 Apr, 1:30 AM", land: "Mon 19 Apr, 9:40 AM", wait: "6 h in Seoul" } },
      { city: "bj", air: "Korean Air", via: "Seoul", link: "ke-bj-18", price: 1016, days: 7, first: "Sun 11", last: "Sat 17", off: ["Friday"],
        out: { leave: "Fri 9 Apr, 12:20 PM", land: "Sat 10 Apr, 9:30 PM", wait: "3 h 10 min in Seoul" },
        home: { leave: "Sun 18 Apr, 1:30 AM", land: "Sun 18 Apr, 9:40 AM", wait: "6 h in Seoul" } },
      { city: "bj", air: "Turkish Airlines", via: "Istanbul", link: "tk-09-19", price: 1181, days: 8, first: "Sun 11", last: "Sun 18", off: ["Monday"],
        out: { leave: "Fri 9 Apr, 8:05 PM", land: "Sun 11 Apr, 5:40 AM", wait: "1 h 5 min in Istanbul" },
        home: { leave: "Mon 19 Apr, 7:20 AM", land: "Mon 19 Apr, 6:10 PM", wait: "2 h 5 min in Istanbul" } },
      { city: "bj", air: "Turkish Airlines", via: "Istanbul", link: "tk-09-18", price: 1226, days: 7, first: "Sun 11", last: "Sat 17", off: [],
        out: { leave: "Fri 9 Apr, 8:05 PM", land: "Sun 11 Apr, 5:40 AM", wait: "1 h 5 min in Istanbul" },
        home: { leave: "Sun 18 Apr, 7:20 AM", land: "Sun 18 Apr, 6:10 PM", wait: "2 h 5 min in Istanbul" } },
      { city: "bj", air: "Turkish Airlines", via: "Istanbul", link: "tk-09-19", price: 1231, days: 8, first: "Sun 11", last: "Sun 18", off: ["Monday"],
        out: { leave: "Fri 9 Apr, 8:05 PM", land: "Sun 11 Apr, 5:40 AM", wait: "1 h 5 min in Istanbul" },
        home: { leave: "Mon 19 Apr, 12:05 AM", land: "Mon 19 Apr, 9:35 AM", wait: "1 h in Istanbul" } },
      { city: "bj", air: "Turkish Airlines", via: "Istanbul", link: "tk-09-18", price: 1313, days: 7, first: "Sun 11", last: "Sat 17", off: [],
        out: { leave: "Fri 9 Apr, 8:05 PM", land: "Sun 11 Apr, 5:40 AM", wait: "1 h 5 min in Istanbul" },
        home: { leave: "Sun 18 Apr, 12:05 AM", land: "Sun 18 Apr, 9:35 AM", wait: "1 h in Istanbul" } },
      { city: "bj", air: "Turkish Airlines", via: "Istanbul", link: "tk-08-19", price: 1084, days: 9, first: "Sat 10", last: "Sun 18", off: ["Friday", "Monday"],
        out: { leave: "Thu 8 Apr, 8:05 PM", land: "Sat 10 Apr, 5:40 AM", wait: "1 h 5 min in Istanbul" },
        home: { leave: "Mon 19 Apr, 7:20 AM", land: "Mon 19 Apr, 6:10 PM", wait: "2 h 5 min in Istanbul" } },
      { city: "bj", air: "Turkish Airlines", via: "Istanbul", link: "tk-08-18", price: 1129, days: 8, first: "Sat 10", last: "Sat 17", off: ["Friday"],
        out: { leave: "Thu 8 Apr, 8:05 PM", land: "Sat 10 Apr, 5:40 AM", wait: "1 h 5 min in Istanbul" },
        home: { leave: "Sun 18 Apr, 7:20 AM", land: "Sun 18 Apr, 6:10 PM", wait: "2 h 5 min in Istanbul" } },
      { city: "bj", air: "Turkish Airlines", via: "Istanbul", link: "tk-08-19", price: 1134, days: 9, first: "Sat 10", last: "Sun 18", off: ["Friday", "Monday"],
        out: { leave: "Thu 8 Apr, 8:05 PM", land: "Sat 10 Apr, 5:40 AM", wait: "1 h 5 min in Istanbul" },
        home: { leave: "Mon 19 Apr, 12:05 AM", land: "Mon 19 Apr, 9:35 AM", wait: "1 h in Istanbul" } },
      { city: "bj", air: "Turkish Airlines", via: "Istanbul", link: "tk-08-18", price: 1216, days: 8, first: "Sat 10", last: "Sat 17", off: ["Friday"],
        out: { leave: "Thu 8 Apr, 8:05 PM", land: "Sat 10 Apr, 5:40 AM", wait: "1 h 5 min in Istanbul" },
        home: { leave: "Sun 18 Apr, 12:05 AM", land: "Sun 18 Apr, 9:35 AM", wait: "1 h in Istanbul" } },
      /* Into Beijing Capital 首都机场 and home from Shanghai Pudong 浦东机场 (paths B and D), read late on 7 December */
      { city: "bjsh", air: "Korean Air", via: "Seoul", link: "ke-oj-09-19", price: 1016, days: 8, first: "Sun 11", last: "Sun 18", off: ["Friday", "Monday"],
        out: { leave: "Fri 9 Apr, 12:20 PM", land: "Sat 10 Apr, 9:30 PM", wait: "3 h 10 min in Seoul" },
        home: { leave: "Mon 19 Apr, 1:05 AM", land: "Mon 19 Apr, 9:40 AM", wait: "6 h 35 min in Seoul" } },
      { city: "bjsh", air: "Korean Air", via: "Seoul", link: "ke-oj-09-18", price: 1016, days: 7, first: "Sun 11", last: "Sat 17", off: ["Friday"],
        out: { leave: "Fri 9 Apr, 12:20 PM", land: "Sat 10 Apr, 9:30 PM", wait: "3 h 10 min in Seoul" },
        home: { leave: "Sun 18 Apr, 1:05 AM", land: "Sun 18 Apr, 9:40 AM", wait: "6 h 35 min in Seoul" } },
      { city: "bjsh", air: "EVA Air", via: "Taipei", link: "br-oj-09-19", price: 1357, days: 8, first: "Sun 11", last: "Sun 18", plus: "half of Saturday", off: ["Friday", "Monday"],
        out: { leave: "Fri 9 Apr, 12:30 AM", land: "Sat 10 Apr, 12:35 PM", wait: "3 h 50 min in Taipei" },
        home: { leave: "Mon 19 Apr, 1:10 PM", land: "Mon 19 Apr, 9:00 PM", wait: "4 h 55 min in Taipei" } },
      { city: "bjsh", air: "Turkish Airlines", via: "Istanbul", link: "tk-oj-09-18", price: 1373, days: 8, first: "Sun 11", last: "Sun 18", off: ["Monday"],
        out: { leave: "Fri 9 Apr, 8:05 PM", land: "Sun 11 Apr, 5:40 AM", wait: "1 h 5 min in Istanbul" },
        home: { leave: "Sun 18 Apr, 10:25 PM", land: "Mon 19 Apr, 9:35 AM", wait: "1 h 10 min in Istanbul" } },
      { city: "bjsh", air: "EVA Air", via: "Taipei", link: "br-oj-09-18", price: 1468, days: 7, first: "Sun 11", last: "Sat 17", plus: "half of Saturday", off: ["Friday"],
        out: { leave: "Fri 9 Apr, 12:30 AM", land: "Sat 10 Apr, 12:35 PM", wait: "3 h 50 min in Taipei" },
        home: { leave: "Sun 18 Apr, 1:10 PM", land: "Sun 18 Apr, 9:00 PM", wait: "4 h 55 min in Taipei" } },
      { city: "bjsh", air: "United and Air Canada", via: "Vancouver", link: "ua-oj-09-18", price: 1536, days: 7, first: "Sun 11", last: "Sat 17", plus: "Saturday evening and Sunday morning", off: ["Friday"],
        out: { leave: "Fri 9 Apr, 8:48 AM", land: "Sat 10 Apr, 4:55 PM", wait: "1 h 26 min in Vancouver" },
        home: { leave: "Sun 18 Apr, 3:55 PM", land: "Sun 18 Apr, 8:00 PM", wait: "2 h 30 min in Vancouver" } },
      { city: "bjsh", air: "Korean Air", via: "Seoul", link: "ke-oj-08-19", price: 966, days: 9, first: "Sat 10", last: "Sun 18", off: ["Thursday", "Friday", "Monday"],
        out: { leave: "Thu 8 Apr, 12:20 PM", land: "Fri 9 Apr, 9:30 PM", wait: "3 h 10 min in Seoul" },
        home: { leave: "Mon 19 Apr, 1:05 AM", land: "Mon 19 Apr, 9:40 AM", wait: "6 h 35 min in Seoul" } },
      { city: "bjsh", air: "Korean Air", via: "Seoul", link: "ke-oj-08-18", price: 966, days: 8, first: "Sat 10", last: "Sat 17", off: ["Thursday", "Friday"],
        out: { leave: "Thu 8 Apr, 12:20 PM", land: "Fri 9 Apr, 9:30 PM", wait: "3 h 10 min in Seoul" },
        home: { leave: "Sun 18 Apr, 1:05 AM", land: "Sun 18 Apr, 9:40 AM", wait: "6 h 35 min in Seoul" } },
      { city: "bjsh", air: "Turkish Airlines", via: "Istanbul", link: "tk-oj-08-18", price: 1251, days: 9, first: "Sat 10", last: "Sun 18", off: ["Friday", "Monday"],
        out: { leave: "Thu 8 Apr, 8:05 PM", land: "Sat 10 Apr, 5:40 AM", wait: "1 h 5 min in Istanbul" },
        home: { leave: "Sun 18 Apr, 10:25 PM", land: "Mon 19 Apr, 9:35 AM", wait: "1 h 10 min in Istanbul" } },
      /* Into Shanghai Pudong 浦东机场 (path C) */
      { city: "sh", air: "Korean Air", via: "Seoul", link: "ke-sh-18", price: 1016, days: 7, first: "Sun 11", last: "Sat 17", off: ["Friday"],
        out: { leave: "Fri 9 Apr, 12:20 PM", land: "Sat 10 Apr, 8:10 PM", wait: "2 h 5 min in Seoul" },
        home: { leave: "Sun 18 Apr, 1:05 AM", land: "Sun 18 Apr, 9:40 AM", wait: "6 h 35 min in Seoul" } },
      { city: "sh", air: "Korean Air", via: "Seoul", link: "ke-sh-19", price: 1016, days: 8, first: "Sun 11", last: "Sun 18", off: ["Friday", "Monday"],
        out: { leave: "Fri 9 Apr, 12:20 PM", land: "Sat 10 Apr, 8:10 PM", wait: "2 h 5 min in Seoul" },
        home: { leave: "Mon 19 Apr, 1:05 AM", land: "Mon 19 Apr, 9:40 AM", wait: "6 h 35 min in Seoul" } },
      { city: "sh", air: "ANA", via: "Tokyo", link: "nh-09-19", price: 1218, days: 8, first: "Sun 11", last: "Sun 18", off: ["Friday afternoon", "Monday"],
        out: { leave: "Fri 9 Apr, 5:45 PM", land: "Sun 11 Apr, 12:45 AM", wait: "1 h 15 min at Tokyo Haneda" },
        home: { leave: "Mon 19 Apr, 8:25 AM", land: "Mon 19 Apr, 2:55 PM", wait: "4 h 35 min in Tokyo, Haneda to Narita", warn: "Changes airports" } },
      { city: "sh", air: "ANA", via: "Tokyo", link: "nh-09-18", price: 1228, days: 7, first: "Sun 11", last: "Sat 17", off: ["Friday afternoon"],
        out: { leave: "Fri 9 Apr, 5:45 PM", land: "Sun 11 Apr, 12:45 AM", wait: "1 h 15 min at Tokyo Haneda" },
        home: { leave: "Sun 18 Apr, 8:25 AM", land: "Sun 18 Apr, 2:55 PM", wait: "4 h 35 min in Tokyo, Haneda to Narita", warn: "Changes airports" } },
      { city: "sh", air: "ANA", via: "Tokyo", link: "nh-09-19", price: 1243, days: 8, first: "Sun 11", last: "Sun 18", off: ["Friday afternoon", "Monday"],
        out: { leave: "Fri 9 Apr, 5:45 PM", land: "Sun 11 Apr, 12:45 AM", wait: "1 h 15 min at Tokyo Haneda" },
        home: { leave: "Mon 19 Apr, 1:50 AM", land: "Mon 19 Apr, 8:40 AM", wait: "4 h 55 min at Tokyo Haneda" } },
      { city: "sh", air: "American", via: "Dallas", link: "aa-09-19", price: 1406, days: 8, first: "Sun 11", last: "Sun 18", plus: "half of Saturday and Monday", off: ["Friday", "Monday"],
        out: { leave: "Fri 9 Apr, 6:05 AM", land: "Sat 10 Apr, 3:20 PM", wait: "2 h 1 min at Dallas Fort Worth" },
        home: { leave: "Mon 19 Apr, 5:20 PM", land: "Mon 19 Apr, 10:34 PM", wait: "2 h 2 min at Dallas Fort Worth" } },
      { city: "sh", air: "American", via: "Dallas", link: "aa-09-18", price: 1456, days: 7, first: "Sun 11", last: "Sat 17", plus: "half of Saturday and Sunday", off: ["Friday"],
        out: { leave: "Fri 9 Apr, 6:05 AM", land: "Sat 10 Apr, 3:20 PM", wait: "2 h 1 min at Dallas Fort Worth" },
        home: { leave: "Sun 18 Apr, 5:20 PM", land: "Sun 18 Apr, 10:34 PM", wait: "2 h 2 min at Dallas Fort Worth" } },
      { city: "sh", air: "ANA", via: "Tokyo", link: "nh-09-18", price: 1798, days: 7, first: "Sun 11", last: "Sat 17", off: ["Friday afternoon"],
        out: { leave: "Fri 9 Apr, 5:45 PM", land: "Sun 11 Apr, 12:45 AM", wait: "1 h 15 min at Tokyo Haneda" },
        home: { leave: "Sun 18 Apr, 1:50 AM", land: "Sun 18 Apr, 8:40 AM", wait: "4 h 55 min at Tokyo Haneda" } },
      { city: "sh", air: "ANA", via: "Tokyo", link: "nh-08-19", price: 1132, days: 9, first: "Sat 10", last: "Sun 18", off: ["Thursday afternoon", "Friday", "Monday"],
        out: { leave: "Thu 8 Apr, 5:45 PM", land: "Sat 10 Apr, 12:45 AM", wait: "1 h 15 min at Tokyo Haneda" },
        home: { leave: "Mon 19 Apr, 8:25 AM", land: "Mon 19 Apr, 2:55 PM", wait: "4 h 35 min in Tokyo, Haneda to Narita", warn: "Changes airports" } },
      { city: "sh", air: "ANA", via: "Tokyo", link: "nh-08-18", price: 1143, days: 8, first: "Sat 10", last: "Sat 17", off: ["Thursday afternoon", "Friday"],
        out: { leave: "Thu 8 Apr, 5:45 PM", land: "Sat 10 Apr, 12:45 AM", wait: "1 h 15 min at Tokyo Haneda" },
        home: { leave: "Sun 18 Apr, 8:25 AM", land: "Sun 18 Apr, 2:55 PM", wait: "4 h 35 min in Tokyo, Haneda to Narita", warn: "Changes airports" } },
      { city: "sh", air: "ANA", via: "Tokyo", link: "nh-08-19", price: 1158, days: 9, first: "Sat 10", last: "Sun 18", off: ["Thursday afternoon", "Friday", "Monday"],
        out: { leave: "Thu 8 Apr, 5:45 PM", land: "Sat 10 Apr, 12:45 AM", wait: "1 h 15 min at Tokyo Haneda" },
        home: { leave: "Mon 19 Apr, 1:50 AM", land: "Mon 19 Apr, 8:40 AM", wait: "4 h 55 min at Tokyo Haneda" } },
      { city: "sh", air: "ANA", via: "Tokyo", link: "nh-08-18", price: 1713, days: 8, first: "Sat 10", last: "Sat 17", off: ["Thursday afternoon", "Friday"],
        out: { leave: "Thu 8 Apr, 5:45 PM", land: "Sat 10 Apr, 12:45 AM", wait: "1 h 15 min at Tokyo Haneda" },
        home: { leave: "Sun 18 Apr, 1:50 AM", land: "Sun 18 Apr, 8:40 AM", wait: "4 h 55 min at Tokyo Haneda" } }
    ],
    leftOut: {
      bj: [
        "Korean Air's 6:30 PM flight home waits 13 h in Seoul, for the same price as the 1:30 AM flight.",
        "Qatar Airways via Doha, Friday 7:20 PM: 9 h 35 min in Doha ($1,140).",
        "ANA via Tokyo, Friday 5:45 PM: 11 h 40 min at Haneda ($1,193).",
        "EVA Air via Taipei <span class=\"zh\" lang=\"zh-Hans\">台北</span>, 12:30 AM Saturday: 9 h 45 min in Taipei.",
        "United and Air Canada via Vancouver, Friday 8:48 AM: a quick change on the way out, but the flight home waits 17 h 50 min in Vancouver."],
      bjsh: [
        "Korean Air's 4:20 PM flight home waits 15 h 20 min in Seoul ($1,087 with the Friday flight out, $1,037 with Thursday's).",
        "Korean Air out with Emirates home via Dubai, 12:05 AM Sunday: 4 h 30 min in Dubai, but 28 h 40 min in all ($1,288).",
        "Turkish Airlines' flight home on a Monday night lands on Tuesday morning ($1,353 out Friday, $1,231 out Thursday).",
        "United and Air Canada home on Monday: Air Canada via Toronto waits 11 h 45 min ($1,310); the 3:55 PM flight via Vancouver was not listed that day.",
        "ANA via Tokyo, Friday 5:45 PM: 11 h 40 min at Haneda ($1,182 to $1,193).",
        "Qatar Airways via Doha, Friday 7:20 PM: 9 h 35 min in Doha ($1,248 to $1,288).",
        "EVA Air via Taipei <span class=\"zh\" lang=\"zh-Hans\">台北</span> at 12:30 AM on Thursday or Saturday: 10 h 45 min or 9 h 45 min in Taipei."],
      sh: [
        "Korean Air's daytime flights home wait 15 h 20 min or 20 h 10 min in Seoul, for the same price as the 1:05 AM flight or $71 more.",
        "Turkish Airlines via Istanbul, Friday 8:05 PM: 10 h 40 min in Istanbul ($1,503).",
        "EVA Air via Taipei <span class=\"zh\" lang=\"zh-Hans\">台北</span>, 12:30 AM Saturday: 9 h 35 min in Taipei and a change to Hongqiao airport <span class=\"zh\" lang=\"zh-Hans\">虹桥</span>.",
        "Air Canada via Toronto, Friday 8:45 AM: a quick change on the way out, but the flight home waits 11 h 45 min in Toronto.",
        "Delta via Detroit, Friday 7:00 AM: $1,511, more than American; its flights home were not checked."]
    },
    /* From New York: the flight that meets the group's, and the ticket's price home on Sunday 18 April. */
    nyc: {
      bj: "Turkish's 7:55 PM Friday flight from JFK meets the group's flight in Istanbul ($1,194). Korean Air's 1:20 PM Friday flight from JFK meets it in Seoul ($1,017 on 6 December).",
      bjsh: "Korean Air's 1:20 PM Friday flight from JFK meets the group's flight in Seoul; home from Pudong at 1:05 AM or 4:20 PM, $1,017 on Sunday or Monday.",
      sh: "United from Newark at 3:00 PM Friday joins the group's ANA flight at O'Hare ($1,282). Korean Air's 1:20 PM Friday flight from JFK meets the group's flight in Seoul ($1,017 on 6 December)."
    },
    links: {
      "ke-bj-18": "https://www.google.com/travel/flights/search?tfs=CBwQAhpoEgoyMDI3LTA0LTA5Ih4KA09SRBIKMjAyNy0wNC0wORoDSUNOKgJLRTICMzgiHwoDSUNOEgoyMDI3LTA0LTEwGgNQRUsqAktFMgM4NjNqBwgBEgNPUkRyBwgBEgNQRUtyBwgBEgNQS1gaJxIKMjAyNy0wNC0xOGoHCAESA1BFS2oHCAESA1BLWHIHCAESA09SREABSAFwAYIBCwj___________8BmAEB&hl=en&gl=us&curr=USD",
      "ke-bj-19": "https://www.google.com/travel/flights/search?tfs=CBwQAhpoEgoyMDI3LTA0LTA5Ih4KA09SRBIKMjAyNy0wNC0wORoDSUNOKgJLRTICMzgiHwoDSUNOEgoyMDI3LTA0LTEwGgNQRUsqAktFMgM4NjNqBwgBEgNPUkRyBwgBEgNQRUtyBwgBEgNQS1gaJxIKMjAyNy0wNC0xOWoHCAESA1BFS2oHCAESA1BLWHIHCAESA09SREABSAFwAYIBCwj___________8BmAEB&hl=en&gl=us&curr=USD",
      "ke-sh-18": "https://www.google.com/travel/flights/search?tfs=CBwQAhpoEgoyMDI3LTA0LTA5Ih4KA09SRBIKMjAyNy0wNC0wORoDSUNOKgJLRTICMzgiHwoDSUNOEgoyMDI3LTA0LTEwGgNQVkcqAktFMgM4OTFqBwgBEgNPUkRyBwgBEgNQVkdyBwgBEgNTSEEaJxIKMjAyNy0wNC0xOGoHCAESA1BWR2oHCAESA1NIQXIHCAESA09SREABSAFwAYIBCwj___________8BmAEB&hl=en&gl=us&curr=USD",
      "ke-sh-19": "https://www.google.com/travel/flights/search?tfs=CBwQAhpoEgoyMDI3LTA0LTA5Ih4KA09SRBIKMjAyNy0wNC0wORoDSUNOKgJLRTICMzgiHwoDSUNOEgoyMDI3LTA0LTEwGgNQVkcqAktFMgM4OTFqBwgBEgNPUkRyBwgBEgNQVkdyBwgBEgNTSEEaJxIKMjAyNy0wNC0xOWoHCAESA1BWR2oHCAESA1NIQXIHCAESA09SREABSAFwAYIBCwj___________8BmAEB&hl=en&gl=us&curr=USD",
      "ke-oj-08-18": "https://www.google.com/travel/flights/search?tfs=CBwQAhpoEgoyMDI3LTA0LTA4Ih4KA09SRBIKMjAyNy0wNC0wOBoDSUNOKgJLRTICMzgiHwoDSUNOEgoyMDI3LTA0LTA5GgNQRUsqAktFMgM4NjNqBwgBEgNPUkRyBwgBEgNQRUtyBwgBEgNQS1gaJxIKMjAyNy0wNC0xOGoHCAESA1BWR2oHCAESA1NIQXIHCAESA09SREABSAFwAYIBCwj___________8BmAED&hl=en&gl=us&curr=USD",
      "ke-oj-08-19": "https://www.google.com/travel/flights/search?tfs=CBwQAhpoEgoyMDI3LTA0LTA4Ih4KA09SRBIKMjAyNy0wNC0wOBoDSUNOKgJLRTICMzgiHwoDSUNOEgoyMDI3LTA0LTA5GgNQRUsqAktFMgM4NjNqBwgBEgNPUkRyBwgBEgNQRUtyBwgBEgNQS1gaJxIKMjAyNy0wNC0xOWoHCAESA1BWR2oHCAESA1NIQXIHCAESA09SREABSAFwAYIBCwj___________8BmAED&hl=en&gl=us&curr=USD",
      "ke-oj-09-18": "https://www.google.com/travel/flights/search?tfs=CBwQAhpoEgoyMDI3LTA0LTA5Ih4KA09SRBIKMjAyNy0wNC0wORoDSUNOKgJLRTICMzgiHwoDSUNOEgoyMDI3LTA0LTEwGgNQRUsqAktFMgM4NjNqBwgBEgNPUkRyBwgBEgNQRUtyBwgBEgNQS1gaJxIKMjAyNy0wNC0xOGoHCAESA1BWR2oHCAESA1NIQXIHCAESA09SREABSAFwAYIBCwj___________8BmAED&hl=en&gl=us&curr=USD",
      "ke-oj-09-19": "https://www.google.com/travel/flights/search?tfs=CBwQAhpoEgoyMDI3LTA0LTA5Ih4KA09SRBIKMjAyNy0wNC0wORoDSUNOKgJLRTICMzgiHwoDSUNOEgoyMDI3LTA0LTEwGgNQRUsqAktFMgM4NjNqBwgBEgNPUkRyBwgBEgNQRUtyBwgBEgNQS1gaJxIKMjAyNy0wNC0xOWoHCAESA1BWR2oHCAESA1NIQXIHCAESA09SREABSAFwAYIBCwj___________8BmAED&hl=en&gl=us&curr=USD",
      "tk-oj-08-18": "https://www.google.com/travel/flights/search?tfs=CBwQAhpnEgoyMDI3LTA0LTA4Ih0KA09SRBIKMjAyNy0wNC0wOBoDSVNUKgJUSzIBNiIfCgNJU1QSCjIwMjctMDQtMDkaA1BFSyoCVEsyAzE5NmoHCAESA09SRHIHCAESA1BFS3IHCAESA1BLWBonEgoyMDI3LTA0LTE4agcIARIDUFZHagcIARIDU0hBcgcIARIDT1JEQAFIAXABggELCP___________wGYAQM&hl=en&gl=us&curr=USD",
      "tk-oj-09-18": "https://www.google.com/travel/flights/search?tfs=CBwQAhpnEgoyMDI3LTA0LTA5Ih0KA09SRBIKMjAyNy0wNC0wORoDSVNUKgJUSzIBNiIfCgNJU1QSCjIwMjctMDQtMTAaA1BFSyoCVEsyAzE5NmoHCAESA09SRHIHCAESA1BFS3IHCAESA1BLWBonEgoyMDI3LTA0LTE4agcIARIDUFZHagcIARIDU0hBcgcIARIDT1JEQAFIAXABggELCP___________wGYAQM&hl=en&gl=us&curr=USD",
      "ua-oj-09-18": "https://www.google.com/travel/flights/search?tfs=CBwQAhppEgoyMDI3LTA0LTA5IiAKA09SRBIKMjAyNy0wNC0wORoDWVZSKgJVQTIEMTk1NSIeCgNZVlISCjIwMjctMDQtMDkaA1BFSyoCQUMyAjI5agcIARIDT1JEcgcIARIDUEVLcgcIARIDUEtYGicSCjIwMjctMDQtMThqBwgBEgNQVkdqBwgBEgNTSEFyBwgBEgNPUkRAAUgBcAGCAQsI____________AZgBAw&hl=en&gl=us&curr=USD",
      "br-oj-09-18": "https://www.google.com/travel/flights/search?tfs=CBwQAhpoEgoyMDI3LTA0LTA5Ih4KA09SRBIKMjAyNy0wNC0wORoDVFBFKgJCUjICNTUiHwoDVFBFEgoyMDI3LTA0LTEwGgNQRUsqAkJSMgM3MTZqBwgBEgNPUkRyBwgBEgNQRUtyBwgBEgNQS1gaJxIKMjAyNy0wNC0xOGoHCAESA1BWR2oHCAESA1NIQXIHCAESA09SREABSAFwAYIBCwj___________8BmAED&hl=en&gl=us&curr=USD",
      "br-oj-09-19": "https://www.google.com/travel/flights/search?tfs=CBwQAhpoEgoyMDI3LTA0LTA5Ih4KA09SRBIKMjAyNy0wNC0wORoDVFBFKgJCUjICNTUiHwoDVFBFEgoyMDI3LTA0LTEwGgNQRUsqAkJSMgM3MTZqBwgBEgNPUkRyBwgBEgNQRUtyBwgBEgNQS1gaJxIKMjAyNy0wNC0xOWoHCAESA1BWR2oHCAESA1NIQXIHCAESA09SREABSAFwAYIBCwj___________8BmAED&hl=en&gl=us&curr=USD",
      "tk-08-18": "https://www.google.com/travel/flights/search?tfs=CBwQAhpnEgoyMDI3LTA0LTA4Ih0KA09SRBIKMjAyNy0wNC0wOBoDSVNUKgJUSzIBNiIfCgNJU1QSCjIwMjctMDQtMDkaA1BFSyoCVEsyAzE5NmoHCAESA09SRHIHCAESA1BFS3IHCAESA1BLWBonEgoyMDI3LTA0LTE4agcIARIDUEVLagcIARIDUEtYcgcIARIDT1JEQAFIAXABggELCP___________wGYAQE&hl=en&gl=us&curr=USD",
      "tk-08-19": "https://www.google.com/travel/flights/search?tfs=CBwQAhpnEgoyMDI3LTA0LTA4Ih0KA09SRBIKMjAyNy0wNC0wOBoDSVNUKgJUSzIBNiIfCgNJU1QSCjIwMjctMDQtMDkaA1BFSyoCVEsyAzE5NmoHCAESA09SRHIHCAESA1BFS3IHCAESA1BLWBonEgoyMDI3LTA0LTE5agcIARIDUEVLagcIARIDUEtYcgcIARIDT1JEQAFIAXABggELCP___________wGYAQE&hl=en&gl=us&curr=USD",
      "tk-09-18": "https://www.google.com/travel/flights/search?tfs=CBwQAhpnEgoyMDI3LTA0LTA5Ih0KA09SRBIKMjAyNy0wNC0wORoDSVNUKgJUSzIBNiIfCgNJU1QSCjIwMjctMDQtMTAaA1BFSyoCVEsyAzE5NmoHCAESA09SRHIHCAESA1BFS3IHCAESA1BLWBonEgoyMDI3LTA0LTE4agcIARIDUEVLagcIARIDUEtYcgcIARIDT1JEQAFIAXABggELCP___________wGYAQE&hl=en&gl=us&curr=USD",
      "tk-09-19": "https://www.google.com/travel/flights/search?tfs=CBwQAhpnEgoyMDI3LTA0LTA5Ih0KA09SRBIKMjAyNy0wNC0wORoDSVNUKgJUSzIBNiIfCgNJU1QSCjIwMjctMDQtMTAaA1BFSyoCVEsyAzE5NmoHCAESA09SRHIHCAESA1BFS3IHCAESA1BLWBonEgoyMDI3LTA0LTE5agcIARIDUEVLagcIARIDUEtYcgcIARIDT1JEQAFIAXABggELCP___________wGYAQE&hl=en&gl=us&curr=USD",
      "nh-08-18": "https://www.google.com/travel/flights/search?tfs=CBwQAhppEgoyMDI3LTA0LTA4Ih8KA09SRBIKMjAyNy0wNC0wOBoDSE5EKgJOSDIDMTExIh8KA0hORBIKMjAyNy0wNC0wORoDUFZHKgJOSDIDOTY3agcIARIDT1JEcgcIARIDUFZHcgcIARIDU0hBGicSCjIwMjctMDQtMThqBwgBEgNQVkdqBwgBEgNTSEFyBwgBEgNPUkRAAUgBcAGCAQsI____________AZgBAQ&hl=en&gl=us&curr=USD",
      "nh-08-19": "https://www.google.com/travel/flights/search?tfs=CBwQAhppEgoyMDI3LTA0LTA4Ih8KA09SRBIKMjAyNy0wNC0wOBoDSE5EKgJOSDIDMTExIh8KA0hORBIKMjAyNy0wNC0wORoDUFZHKgJOSDIDOTY3agcIARIDT1JEcgcIARIDUFZHcgcIARIDU0hBGicSCjIwMjctMDQtMTlqBwgBEgNQVkdqBwgBEgNTSEFyBwgBEgNPUkRAAUgBcAGCAQsI____________AZgBAQ&hl=en&gl=us&curr=USD",
      "nh-09-18": "https://www.google.com/travel/flights/search?tfs=CBwQAhppEgoyMDI3LTA0LTA5Ih8KA09SRBIKMjAyNy0wNC0wORoDSE5EKgJOSDIDMTExIh8KA0hORBIKMjAyNy0wNC0xMBoDUFZHKgJOSDIDOTY3agcIARIDT1JEcgcIARIDUFZHcgcIARIDU0hBGicSCjIwMjctMDQtMThqBwgBEgNQVkdqBwgBEgNTSEFyBwgBEgNPUkRAAUgBcAGCAQsI____________AZgBAQ&hl=en&gl=us&curr=USD",
      "nh-09-19": "https://www.google.com/travel/flights/search?tfs=CBwQAhppEgoyMDI3LTA0LTA5Ih8KA09SRBIKMjAyNy0wNC0wORoDSE5EKgJOSDIDMTExIh8KA0hORBIKMjAyNy0wNC0xMBoDUFZHKgJOSDIDOTY3agcIARIDT1JEcgcIARIDUFZHcgcIARIDU0hBGicSCjIwMjctMDQtMTlqBwgBEgNQVkdqBwgBEgNTSEFyBwgBEgNPUkRAAUgBcAGCAQsI____________AZgBAQ&hl=en&gl=us&curr=USD",
      "aa-09-18": "https://www.google.com/travel/flights/search?tfs=CBwQAhppEgoyMDI3LTA0LTA5Ih8KA09SRBIKMjAyNy0wNC0wORoDREZXKgJBQTIDNzYwIh8KA0RGVxIKMjAyNy0wNC0wORoDUFZHKgJBQTIDMTI3agcIARIDT1JEcgcIARIDUFZHcgcIARIDU0hBGicSCjIwMjctMDQtMThqBwgBEgNQVkdqBwgBEgNTSEFyBwgBEgNPUkRAAUgBcAGCAQsI____________AZgBAQ&hl=en&gl=us&curr=USD",
      "aa-09-19": "https://www.google.com/travel/flights/search?tfs=CBwQAhppEgoyMDI3LTA0LTA5Ih8KA09SRBIKMjAyNy0wNC0wORoDREZXKgJBQTIDNzYwIh8KA0RGVxIKMjAyNy0wNC0wORoDUFZHKgJBQTIDMTI3agcIARIDT1JEcgcIARIDUFZHcgcIARIDU0hBGicSCjIwMjctMDQtMTlqBwgBEgNQVkdqBwgBEgNTSEFyBwgBEgNPUkRAAUgBcAGCAQsI____________AZgBAQ&hl=en&gl=us&curr=USD"
    }
  },

  /* The two's flights home on the Flights page (#flights-two, js/flights.js). Of the two who stay longer, one flies
     home to Chicago and one to New York; both fly out with the group on Friday 9 April (Korean Air 38 from O'Hare, or
     Korean Air 82 from JFK to meet it in Seoul), and both go to the airport together at the end and take the same
     Korean Air flight to Seoul, where they part. Since 12 December 2026 path D's two end the trip in Chengdu (plan
     and ctu below; from 10 to 12 December it was Chongqing). The other ways home were priced on 7 to 9 December 2026
     for the two ending the trip in Shanghai, as Google Flights showed them with the flight out already chosen
     [flights: "7 December 2026, last check", "8 December 2026" and "8 December 2026, four more nights"]: they are
     the cards on paths A and B, and fold away under the plan on path D. On path C the two end in Beijing, which was
     not priced. price is the whole ticket, out and home, one adult, economy, taxes in.
     four: home with the four, on the four's ticket for the path (flightPlan.paths), $1,016 and $1,017 on every
       path; New York joins the four's flight from Pudong to Seoul (read for paths B and D), and from Beijing
       (path A) only the 6 December note in flightPlan.nycHome is known.
     homes (in sh, ctu and vn): the flights home by the day they land; chi and nyc leave on the same flight. other:
       other times that day, each for one of the two (who), with what sets it apart and how it goes. In sh the card
       takes the day four nights after the four's flight home (nights; Thursday on path A, Friday on path B) and
       lists the other days below it; tag marks Saturday, the two weeks the budget counts on the paths that end in
       Shanghai (cost.nights, cost.flights.openjaw), and the two's ticket under Proposed flights there.
     hops (in ctu and vn): the flight there by day, a ticket of its own; other: other flights that day; also: the
       other nonstops that day.
     vn: Vietnam, home from Ho Chi Minh City on Korean Air's 11:45 PM flight; note: the 12:10 AM flight that day.
       transit: the last day the two could leave China on visa-free transit (entry_rules_and_timing.md). entry:
       Vietnam's e-visa for a US passport, $25 for one entry, and the pre-arrival form at Tan Son Nhat
       (addons_side_trips_stopovers.md, section 9; the fee is also in data/prices/addons_side_trips_stopovers.csv).
     The prices are also in data/prices/live_prices.csv and data/prices/chengdu_flights_hotels.csv; link names the
     page in links. */
  twoHome: {
    checked: "7 to 13 December 2026",
    nights: 4,
    /* Chengdu, decided by the organizer on 12 December 2026 ("Chengdu is the option now. Let's not consider
       Chongqing anymore"), with the flight home on Korean Air only ("let's just restrict it to that airline"). The
       final plan, 13 December 2026 ("the final final plan"): one more night at the same Holiday Inn Express in
       Shanghai, Sunday to Monday; fly on during Monday 19 April; a Chengdu room from Monday to Saturday 24, although
       they leave for the airport late on Friday night for the 12:10 AM flight. Until then the hub also offered flying on
       at midday on Sunday 18 April (the earlier pick). ways: the day of April they fly on (matched to the day of a
       flight in ctu.hops), the nights in Chengdu, pick for the plan, short and why; decided: the day the plan was
       settled; checked: the day the prices were read. */
    plan: { checked: "12 and 13 December 2026", decided: "13 December 2026",
      ways: [
        { id: "mon", day: 19, nights: 5, pick: true, short: "after one more night in Shanghai", why: "Spring Airlines' 12:45 PM flight, the cheapest around midday, booked on its SpringPlus fare: a 20 kg checked bag, a 10 kg cabin bag, a front-row seat and a meal. It leaves from Terminal 1 at Hongqiao Airport{虹桥机场}, which Line 2 does not reach, so take a taxi from the Jing'an Temple hotel by about 10:30 AM, after breakfast. Spring asks travelers who check in online and have a bag to check to be at its counter an hour before, by 11:45 AM; check-in closes 25 minutes before, at 12:20 PM. It lands at Tianfu{天府机场} at 3:50 PM, an hour to an hour and a half from the hotel by Tianfu Square{天府广场} by taxi." }] },
    four: {
      checked: "7 December 2026",
      chi: 1016, nyc: 1017,
      chiLink: { bjrt: "ke-bj-18", oj18: "ke-oj-09-18", oj19: "ke-oj-09-19" },     // pages in flightOptions.links
      nycLink: { oj18: "nyc-18", oj19: "nyc-19" },                                    // pages in links below
      nycSh: { land: "10:00 AM", seoul: "4 h 20 min", alt: { leave: "4:20 PM", land: "11:00 PM", seoul: "1 h 45 min" } },
      nycBj: "Korean Air's 4:50 PM flight from Beijing lands at JFK at 11 PM the same day."   // flightPlan.nycHome, 6 December
    },
    sh: {
      homes: [
        { chi: { price: 1016, leave: "Thu 22 Apr, 1:05 AM", night: "Wednesday", land: "Thu 22 Apr, 9:40 AM", seoul: "6 h 35 min", link: "sh-chi-22" },
          nyc: { price: 1017, leave: "Thu 22 Apr, 1:05 AM", night: "Wednesday", land: "Thu 22 Apr, 10:00 AM", seoul: "4 h 20 min", link: "sh-nyc-22" },
          other: [
            { who: "chi", what: "landing at midnight", price: 1143, leave: "Thu 22 Apr, 1:10 PM", land: "Thu 22 Apr, 11:59 PM", link: "sh-chi-22",
              how: "Korean Air to Seattle, 3 h 35 min in Seoul, then Alaska Airlines, 3 h 58 min in Seattle; sold as two tickets" },
            { who: "nyc", what: "later", price: 1017, leave: "Thu 22 Apr, 4:20 PM", land: "Thu 22 Apr, 11:00 PM", seoul: "1 h 45 min", link: "sh-nyc-22",
              note: "the shortest trip, but on their own" }] },
        { chi: { price: 1066, leave: "Fri 23 Apr, 1:05 AM", night: "Thursday", land: "Fri 23 Apr, 9:40 AM", seoul: "6 h 35 min", link: "sh-chi-23" },
          nyc: { price: 1067, leave: "Fri 23 Apr, 1:05 AM", night: "Thursday", land: "Fri 23 Apr, 10:00 AM", seoul: "4 h 20 min", link: "sh-nyc-23" },
          other: [
            { who: "chi", what: "landing at midnight", price: 1143, leave: "Fri 23 Apr, 8:50 AM", land: "Fri 23 Apr, 11:59 PM", link: "sh-chi-23",
              how: "Korean Air to Seattle, 7 h 40 min in Seoul, then Alaska Airlines, 3 h 58 min in Seattle; sold as two tickets" },
            { who: "nyc", what: "later", price: 1067, leave: "Fri 23 Apr, 4:20 PM", land: "Fri 23 Apr, 11:00 PM", seoul: "1 h 45 min", link: "sh-nyc-23",
              note: "the shortest trip, but on their own" }] },
        { chi: { price: 1066, leave: "Sat 24 Apr, 1:05 AM", night: "Friday", land: "Sat 24 Apr, 9:40 AM", seoul: "6 h 35 min", link: "sh-chi" },
          nyc: { price: 1067, leave: "Sat 24 Apr, 1:05 AM", night: "Friday", land: "Sat 24 Apr, 10:00 AM", seoul: "4 h 20 min", link: "sh-nyc" },
          other: [
            { who: "nyc", what: "later", price: 1067, leave: "Sat 24 Apr, 4:20 PM", land: "Sat 24 Apr, 11:00 PM", seoul: "1 h 45 min", link: "sh-nyc",
              note: "the shortest trip, but on their own" }],
          tag: "the two weeks the budget counts" }],
      alt: ["Korean Air flies from Seoul to Chicago once a day, landing at O'Hare at 9:40 AM, and to New York four times a day, landing at JFK at 10:00 AM, 11:10 AM, 9:00 PM and 11:00 PM. So the two can leave together on the 1:05 AM flight and both land in the morning. To New York, every Korean Air flight from Pudong between 8:50 AM and 4:20 PM lands at 11:00 PM for the same price, and landing at 9:00 PM costs more."]
    },
    /* Chengdu, from the 12 December 2026 sections of chengdu_flights_hotels.md. hops: the flight there on each day
       of plan.ways, a ticket of its own (no: the flight number; from and to: airports by code in
       flightPlan.airports; bag: a checked bag in the fare; other: other flights that day). homes: Korean Air home,
       one multi-city ticket with the flight out on 9 April, from Tianfu (from) late on Friday 23 April; KE 174 is
       Asiana's old OZ 324, renumbered from 17 December 2026 at the earliest (AeroRoutes), and Korean Air's timetable shows it every
       day from 29 March to 2 May 2027. last: the last day. alt: more on the flight home. notes: Good to know, with
       Chinese in braces. */
    ctu: {
      city: "Chengdu", zh: "成都", from: "TFU",
      hops: [
        { air: "Spring Airlines", no: "9C 6747", from: "SHA", to: "TFU", price: 208.6, bag: true, leave: "Mon 19 Apr, 12:45 PM", land: "Mon 19 Apr, 3:50 PM", time: "3 h 5 min", link: "sha-ctu-19",
          booked: { on: "14 December", via: "Spring Airlines' own site", fare: "SpringPlus", each: 202.5, fee: 12.2, paid: 417.2 },
          note: "SpringPlus, with a 10 kg cabin bag, a front-row seat and a meal; from Terminal 1, which Line 2 does not reach; to cancel, about $52 each a month or more ahead",
          other: [
            { what: "full service", air: "China Eastern", no: "MU 5409", from: "SHA", to: "CTU", price: 422, bag: true, leave: "Mon 19 Apr, 12:30 PM", land: "Mon 19 Apr, 3:40 PM", time: "3 h 10 min",
              note: "from Terminal 2, on Line 2 from Jing'an Temple, to Shuangliu, the nearer airport; free to change or cancel" },
            { what: "evening", air: "Spring Airlines", no: "9C 6101", from: "SHA", to: "TFU", price: 163, bag: true, leave: "Mon 19 Apr, 7:50 PM", land: "Mon 19 Apr, 10:55 PM", time: "3 h 5 min",
              note: "the cheapest of the day, for one more afternoon in Shanghai" }] }],
      homes: [
        { chi: { price: 1137, leave: "Sat 24 Apr, 12:10 AM", night: "Friday", land: "Sat 24 Apr, 9:40 AM", seoul: "5 h 30 min", link: "ctu-chi" },
          nyc: { price: 1138, leave: "Sat 24 Apr, 12:10 AM", night: "Friday", land: "Sat 24 Apr, 10:00 AM", seoul: "3 h 15 min", link: "ctu-nyc" } }],
      last: "The room is kept on Friday night, so the bags stay in it and there is somewhere to rest and shower before the flight. Leave for Tianfu Airport{天府机场} by about 8:30 PM: it is an hour to an hour and a half by car from the hotel by Tianfu Square{天府广场}, about CNY 200 ($30) by taxi. Korean Air closes check-in an hour before international flights, so at 11:10 PM; Asiana's guide for this flight, under its old Asiana number, has check-in in Terminal 1 on the fourth floor, counters D13 to D18, from 9:30 PM.",
      alt: ["Korean Air flies from Chengdu once a day, at 12:10 AM, on every day of the week in April by its own timetable, so the two take it together and part in Seoul. The same ticket home a night sooner costs the same.",
            "Booked on 13 December, both in Economy Saver: $1,136.79 from Chicago and $1,137.79 from New York. Saver includes the first checked bag; a second costs $200 each way."],
      notes: [
        { b: "Korean Air only", t: "the flight home is Korean Air's, as asked. Korean Air does not fly inside China, so the flight from Shanghai to Chengdu is a ticket of its own on a Chinese airline." },
        { b: "Bags", t: "the Korean Air ticket includes the first checked bag, up to 23 kg (50 lb). The SpringPlus fare booked to Chengdu includes one checked bag of 20 kg (44 lb), up to 100 by 60 by 40 cm with the wheels, and one cabin bag of 10 kg (22 lb), up to 55 by 40 by 20 cm, with no second item, so a purse goes inside the cabin bag. A suitcase packed to 23 kg is 3 kg over on Spring: pay at the counter, CNY 17 a kilo (CNY 51, about $8), rather than buying 5 kg ahead, which is not refunded once any of it is used." },
        { b: "Power banks", t: "on the flight to Chengdu, as on every domestic flight in China, a power bank needs a clear 3C mark and goes in the cabin bag." }]
    },
    vn: {
      city: "Ho Chi Minh City",
      hops: [
        { air: "China Southern", price: 200, leave: "Sun 18 Apr, 8:45 AM", land: "Sun 18 Apr, 12:00 PM", time: "4 h 15 min", link: "pvg-sgn-18",
          other: [
            { what: "with the four", air: "Vietjet", price: 89, leave: "Sun 18 Apr, 2:15 AM", land: "Sun 18 Apr, 5:40 AM", time: "4 h 25 min",
              note: "late on Saturday night, from Pudong with the four; a low-cost airline, bags cost extra, and it lands before dawn" },
            { what: "afternoon", air: "Vietnam Airlines", price: 216, leave: "Sun 18 Apr, 3:10 PM", land: "Sun 18 Apr, 6:30 PM", time: "4 h 20 min" }],
          also: "China Eastern at 10:15 PM ($169) and Juneyao Airlines at 9:05 PM ($176)" },
        { air: "China Southern", price: 200, leave: "Mon 19 Apr, 8:45 AM", land: "Mon 19 Apr, 12:00 PM", time: "4 h 15 min", link: "pvg-sgn-19",
          other: [
            { what: "with the four", air: "Vietjet", price: 182, leave: "Mon 19 Apr, 2:15 AM", land: "Mon 19 Apr, 5:40 AM", time: "4 h 25 min",
              note: "late on Sunday night, from Pudong with the four; a low-cost airline, bags cost extra, and it lands before dawn" },
            { what: "afternoon", air: "Vietnam Airlines", price: 216, leave: "Mon 19 Apr, 3:10 PM", land: "Mon 19 Apr, 6:30 PM", time: "4 h 20 min" }],
          also: "Juneyao Airlines at 9:05 PM ($164) and China Eastern at 10:15 PM ($232)" },
        { air: "Vietnam Airlines", price: 159, leave: "Tue 20 Apr, 3:10 PM", land: "Tue 20 Apr, 6:30 PM", time: "4 h 20 min", link: "pvg-sgn",
          also: "Vietjet at 2:15 AM ($140), China Eastern at 10:15 PM ($166), Juneyao Airlines at 9:05 PM ($191) and China Southern at 8:45 AM ($200)" }],
      homes: [
        { chi: { price: 1229, leave: "Wed 21 Apr, 11:45 PM", land: "Thu 22 Apr, 9:40 AM", seoul: "3 h 40 min", link: "sgn-chi-21" },
          nyc: { price: 1048, leave: "Wed 21 Apr, 11:45 PM", land: "Thu 22 Apr, 10:00 AM", seoul: "1 h 25 min", link: "sgn-nyc-21" },
          other: [
            { who: "chi", what: "landing at midnight", price: 1153, leave: "Thu 22 Apr, 7:30 AM", land: "Thu 22 Apr, 11:59 PM", link: "sgn-chi-22",
              how: "Korean Air to Seattle, 4 h 40 min in Seoul, then Alaska Airlines, 3 h 58 min in Seattle; sold as two tickets" },
            { who: "nyc", what: "later", price: 1048, leave: "Thu 22 Apr, 12:05 PM", land: "Thu 22 Apr, 11:00 PM", seoul: "1 h 40 min", link: "sgn-nyc-22",
              note: "a last night in the city, on their own" }],
          note: "Korean Air's 12:10 AM flight, 25 minutes later, lands at the same times for the same prices." },
        { chi: { price: 1097, leave: "Thu 22 Apr, 11:45 PM", land: "Fri 23 Apr, 9:40 AM", seoul: "3 h 40 min", link: "sgn-chi-22" },
          nyc: { price: 1098, leave: "Thu 22 Apr, 11:45 PM", land: "Fri 23 Apr, 10:00 AM", seoul: "1 h 25 min", link: "sgn-nyc-22" },
          other: [
            { who: "nyc", what: "later", price: 1098, leave: "Fri 23 Apr, 12:05 PM", land: "Fri 23 Apr, 11:00 PM", seoul: "1 h 40 min", link: "sgn-nyc-23",
              note: "a last night in the city, on their own" }],
          note: "Korean Air's 12:10 AM flight, 25 minutes later, lands at the same times for the same $1,098 to New York, but costs $1,227 to Chicago." },
        { chi: { price: 1097, leave: "Fri 23 Apr, 11:45 PM", land: "Sat 24 Apr, 9:40 AM", seoul: "3 h 40 min", link: "sgn-chi-23" },
          nyc: { price: 1098, leave: "Fri 23 Apr, 11:45 PM", land: "Sat 24 Apr, 10:00 AM", seoul: "1 h 25 min", link: "sgn-nyc-23" },
          note: "Korean Air's 12:10 AM flight, 25 minutes later, lands at the same times for the same $1,098 to New York, but costs $1,182 to Chicago, sold as two tickets." }],
      transit: "Tue 20 Apr",
      hanoi: { chi: 1284, nyc: 1174, hop: 148,
               note: "Air China flies nonstop from Pudong at 8:20 AM or 2:20 PM ($148), and Korean Air leaves Noi Bai at 11:30 PM on Friday, with 4 h 50 min in Seoul to Chicago (one ticket) and 2 h 35 min to New York (two tickets)." },
      entry: { evisa: 25, wait: "3 to 5 working days", portal: "https://evisa.gov.vn/", form: "https://prearrival.immigration.gov.vn/",
               embassy: "https://vn.usembassy.gov/change-to-entry-requirements-for-passengers-arriving-at-tan-son-nhat-international-airport-sgn/" }
    },
    links: {
      "nyc-18": "https://www.google.com/travel/flights/search?tfs=CBwQAhpxEgoyMDI3LTA0LTA5Ih4KA0pGSxIKMjAyNy0wNC0wORoDSUNOKgJLRTICODIiHwoDSUNOEgoyMDI3LTA0LTEwGgNQRUsqAktFMgM4NjNqBwgBEgNKRktqBwgBEgNFV1JyBwgBEgNQRUtyBwgBEgNQS1gaMBIKMjAyNy0wNC0xOGoHCAESA1BWR2oHCAESA1NIQXIHCAESA0pGS3IHCAESA0VXUkABSAFwAYIBCwj___________8BmAED&hl=en&gl=us&curr=USD",
      "nyc-19": "https://www.google.com/travel/flights/search?tfs=CBwQAhpxEgoyMDI3LTA0LTA5Ih4KA0pGSxIKMjAyNy0wNC0wORoDSUNOKgJLRTICODIiHwoDSUNOEgoyMDI3LTA0LTEwGgNQRUsqAktFMgM4NjNqBwgBEgNKRktqBwgBEgNFV1JyBwgBEgNQRUtyBwgBEgNQS1gaMBIKMjAyNy0wNC0xOWoHCAESA1BWR2oHCAESA1NIQXIHCAESA0pGS3IHCAESA0VXUkABSAFwAYIBCwj___________8BmAED&hl=en&gl=us&curr=USD",
      "sh-chi": "https://www.google.com/travel/flights/search?tfs=CBwQAhpoEgoyMDI3LTA0LTA5Ih4KA09SRBIKMjAyNy0wNC0wORoDSUNOKgJLRTICMzgiHwoDSUNOEgoyMDI3LTA0LTEwGgNQRUsqAktFMgM4NjNqBwgBEgNPUkRyBwgBEgNQRUtyBwgBEgNQS1gaJxIKMjAyNy0wNC0yNGoHCAESA1BWR2oHCAESA1NIQXIHCAESA09SREABSAFwAYIBCwj___________8BmAED&hl=en&gl=us&curr=USD",
      "sh-nyc": "https://www.google.com/travel/flights/search?tfs=CBwQAhpxEgoyMDI3LTA0LTA5Ih4KA0pGSxIKMjAyNy0wNC0wORoDSUNOKgJLRTICODIiHwoDSUNOEgoyMDI3LTA0LTEwGgNQRUsqAktFMgM4NjNqBwgBEgNKRktqBwgBEgNFV1JyBwgBEgNQRUtyBwgBEgNQS1gaMBIKMjAyNy0wNC0yNGoHCAESA1BWR2oHCAESA1NIQXIHCAESA0pGS3IHCAESA0VXUkABSAFwAYIBCwj___________8BmAED&hl=en&gl=us&curr=USD",
      "pvg-sgn": "https://www.google.com/travel/flights/search?tfs=CBwQAhonEgoyMDI3LTA0LTIwagcIARIDUFZHagcIARIDU0hBcgcIARIDU0dOQAFIAXABggELCP___________wGYAQI&hl=en&gl=us&curr=USD",
      "pvg-han": "https://www.google.com/travel/flights/search?tfs=CBwQAhonEgoyMDI3LTA0LTIwagcIARIDUFZHagcIARIDU0hBcgcIARIDSEFOQAFIAXABggELCP___________wGYAQI&hl=en&gl=us&curr=USD",
      "han-chi": "https://www.google.com/travel/flights/search?tfs=CBwQAhpoEgoyMDI3LTA0LTA5Ih4KA09SRBIKMjAyNy0wNC0wORoDSUNOKgJLRTICMzgiHwoDSUNOEgoyMDI3LTA0LTEwGgNQRUsqAktFMgM4NjNqBwgBEgNPUkRyBwgBEgNQRUtyBwgBEgNQS1gaHhIKMjAyNy0wNC0yM2oHCAESA0hBTnIHCAESA09SREABSAFwAYIBCwj___________8BmAED&hl=en&gl=us&curr=USD",
      "han-nyc": "https://www.google.com/travel/flights/search?tfs=CBwQAhpxEgoyMDI3LTA0LTA5Ih4KA0pGSxIKMjAyNy0wNC0wORoDSUNOKgJLRTICODIiHwoDSUNOEgoyMDI3LTA0LTEwGgNQRUsqAktFMgM4NjNqBwgBEgNKRktqBwgBEgNFV1JyBwgBEgNQRUtyBwgBEgNQS1gaJxIKMjAyNy0wNC0yM2oHCAESA0hBTnIHCAESA0pGS3IHCAESA0VXUkABSAFwAYIBCwj___________8BmAED&hl=en&gl=us&curr=USD",
      "ctu-chi": "https://www.google.com/travel/flights/booking?tfs=CBwQAhpoEgoyMDI3LTA0LTA5Ih4KA09SRBIKMjAyNy0wNC0wORoDSUNOKgJLRTICMzgiHwoDSUNOEgoyMDI3LTA0LTEwGgNQRUsqAktFMgM4NjNqBwgBEgNPUkRyBwgBEgNQRUtyBwgBEgNQS1gabBIKMjAyNy0wNC0yNCIfCgNURlUSCjIwMjctMDQtMjQaA0lDTioCS0UyAzE3NCIeCgNJQ04SCjIwMjctMDQtMjQaA09SRCoCS0UyAjM3MgJLRWoHCAESA0NUVWoHCAESA1RGVXIHCAESA09SREABSAFwAYIBCwj___________8BmAED&tfu=CnRDalJJWTNaMWMzSXpNakU1UVdOQlRXOVJkMEZDUnkwdExTMHRMUzF2ZVdkc05pMXVNVUZCUVVGQlIzTmtZMUpOU1ZReVRsVkJFZ3hMUlRFM05IeExSVE0zSXpJYUN3aVArQVlRQWhvRFZWTkVPQnh3ai9nRxICCAAiAA&hl=en&gl=us&curr=USD",
      "ctu-nyc": "https://www.google.com/travel/flights/booking?tfs=CBwQAhpxEgoyMDI3LTA0LTA5Ih4KA0pGSxIKMjAyNy0wNC0wORoDSUNOKgJLRTICODIiHwoDSUNOEgoyMDI3LTA0LTEwGgNQRUsqAktFMgM4NjNqBwgBEgNKRktqBwgBEgNFV1JyBwgBEgNQRUtyBwgBEgNQS1gadRIKMjAyNy0wNC0yNCIfCgNURlUSCjIwMjctMDQtMjQaA0lDTioCS0UyAzE3NCIeCgNJQ04SCjIwMjctMDQtMjQaA0pGSyoCS0UyAjgzMgJLRWoHCAESA0NUVWoHCAESA1RGVXIHCAESA0pGS3IHCAESA0VXUkABSAFwAYIBCwj___________8BmAED&tfu=CnRDalJJUVhsa2FIRlRTbWxtVHpSQlRVZGhja0ZDUnkwdExTMHRMUzB0TFc5NWVITXlNMEZCUVVGQlIzTmtZMHh6UjBaSVZXZEJFZ3hMUlRFM05IeExSVGd6SXpJYUN3anorQVlRQWhvRFZWTkVPQnh3OC9nRxICCAAiAA&hl=en&gl=us&curr=USD",
      "sh-chi-22": "https://www.google.com/travel/flights/search?tfs=CBwQAhpoEgoyMDI3LTA0LTA5Ih4KA09SRBIKMjAyNy0wNC0wORoDSUNOKgJLRTICMzgiHwoDSUNOEgoyMDI3LTA0LTEwGgNQRUsqAktFMgM4NjNqBwgBEgNPUkRyBwgBEgNQRUtyBwgBEgNQS1gaJxIKMjAyNy0wNC0yMmoHCAESA1BWR2oHCAESA1NIQXIHCAESA09SREABSAFwAYIBCwj___________8BmAED&hl=en&gl=us&curr=USD",
      "sh-chi-23": "https://www.google.com/travel/flights/search?tfs=CBwQAhpoEgoyMDI3LTA0LTA5Ih4KA09SRBIKMjAyNy0wNC0wORoDSUNOKgJLRTICMzgiHwoDSUNOEgoyMDI3LTA0LTEwGgNQRUsqAktFMgM4NjNqBwgBEgNPUkRyBwgBEgNQRUtyBwgBEgNQS1gaJxIKMjAyNy0wNC0yM2oHCAESA1BWR2oHCAESA1NIQXIHCAESA09SREABSAFwAYIBCwj___________8BmAED&hl=en&gl=us&curr=USD",
      "sh-nyc-22": "https://www.google.com/travel/flights/search?tfs=CBwQAhpxEgoyMDI3LTA0LTA5Ih4KA0pGSxIKMjAyNy0wNC0wORoDSUNOKgJLRTICODIiHwoDSUNOEgoyMDI3LTA0LTEwGgNQRUsqAktFMgM4NjNqBwgBEgNKRktqBwgBEgNFV1JyBwgBEgNQRUtyBwgBEgNQS1gaMBIKMjAyNy0wNC0yMmoHCAESA1BWR2oHCAESA1NIQXIHCAESA0pGS3IHCAESA0VXUkABSAFwAYIBCwj___________8BmAED&hl=en&gl=us&curr=USD",
      "sh-nyc-23": "https://www.google.com/travel/flights/search?tfs=CBwQAhpxEgoyMDI3LTA0LTA5Ih4KA0pGSxIKMjAyNy0wNC0wORoDSUNOKgJLRTICODIiHwoDSUNOEgoyMDI3LTA0LTEwGgNQRUsqAktFMgM4NjNqBwgBEgNKRktqBwgBEgNFV1JyBwgBEgNQRUtyBwgBEgNQS1gaMBIKMjAyNy0wNC0yM2oHCAESA1BWR2oHCAESA1NIQXIHCAESA0pGS3IHCAESA0VXUkABSAFwAYIBCwj___________8BmAED&hl=en&gl=us&curr=USD",
      "sgn-chi-21": "https://www.google.com/travel/flights/search?tfs=CBwQAhpoEgoyMDI3LTA0LTA5Ih4KA09SRBIKMjAyNy0wNC0wORoDSUNOKgJLRTICMzgiHwoDSUNOEgoyMDI3LTA0LTEwGgNQRUsqAktFMgM4NjNqBwgBEgNPUkRyBwgBEgNQRUtyBwgBEgNQS1gaHhIKMjAyNy0wNC0yMWoHCAESA1NHTnIHCAESA09SREABSAFwAYIBCwj___________8BmAED&hl=en&gl=us&curr=USD",
      "sgn-chi-22": "https://www.google.com/travel/flights/search?tfs=CBwQAhpoEgoyMDI3LTA0LTA5Ih4KA09SRBIKMjAyNy0wNC0wORoDSUNOKgJLRTICMzgiHwoDSUNOEgoyMDI3LTA0LTEwGgNQRUsqAktFMgM4NjNqBwgBEgNPUkRyBwgBEgNQRUtyBwgBEgNQS1gaHhIKMjAyNy0wNC0yMmoHCAESA1NHTnIHCAESA09SREABSAFwAYIBCwj___________8BmAED&hl=en&gl=us&curr=USD",
      "sgn-chi-23": "https://www.google.com/travel/flights/search?tfs=CBwQAhpoEgoyMDI3LTA0LTA5Ih4KA09SRBIKMjAyNy0wNC0wORoDSUNOKgJLRTICMzgiHwoDSUNOEgoyMDI3LTA0LTEwGgNQRUsqAktFMgM4NjNqBwgBEgNPUkRyBwgBEgNQRUtyBwgBEgNQS1gaHhIKMjAyNy0wNC0yM2oHCAESA1NHTnIHCAESA09SREABSAFwAYIBCwj___________8BmAED&hl=en&gl=us&curr=USD",
      "sgn-nyc-21": "https://www.google.com/travel/flights/search?tfs=CBwQAhpxEgoyMDI3LTA0LTA5Ih4KA0pGSxIKMjAyNy0wNC0wORoDSUNOKgJLRTICODIiHwoDSUNOEgoyMDI3LTA0LTEwGgNQRUsqAktFMgM4NjNqBwgBEgNKRktqBwgBEgNFV1JyBwgBEgNQRUtyBwgBEgNQS1gaJxIKMjAyNy0wNC0yMWoHCAESA1NHTnIHCAESA0pGS3IHCAESA0VXUkABSAFwAYIBCwj___________8BmAED&hl=en&gl=us&curr=USD",
      "sgn-nyc-22": "https://www.google.com/travel/flights/search?tfs=CBwQAhpxEgoyMDI3LTA0LTA5Ih4KA0pGSxIKMjAyNy0wNC0wORoDSUNOKgJLRTICODIiHwoDSUNOEgoyMDI3LTA0LTEwGgNQRUsqAktFMgM4NjNqBwgBEgNKRktqBwgBEgNFV1JyBwgBEgNQRUtyBwgBEgNQS1gaJxIKMjAyNy0wNC0yMmoHCAESA1NHTnIHCAESA0pGS3IHCAESA0VXUkABSAFwAYIBCwj___________8BmAED&hl=en&gl=us&curr=USD",
      "sgn-nyc-23": "https://www.google.com/travel/flights/search?tfs=CBwQAhpxEgoyMDI3LTA0LTA5Ih4KA0pGSxIKMjAyNy0wNC0wORoDSUNOKgJLRTICODIiHwoDSUNOEgoyMDI3LTA0LTEwGgNQRUsqAktFMgM4NjNqBwgBEgNKRktqBwgBEgNFV1JyBwgBEgNQRUtyBwgBEgNQS1gaJxIKMjAyNy0wNC0yM2oHCAESA1NHTnIHCAESA0pGS3IHCAESA0VXUkABSAFwAYIBCwj___________8BmAED&hl=en&gl=us&curr=USD",
      "sha-ctu-18": "https://www.trip.com/chinaflights/ShowFareFirst?dcity=SHA&acity=CTU&ddate=2027-04-18&triptype=ow&class=y&quantity=1&lang=en-US&curr=USD",
      "sha-ctu-19": "https://www.trip.com/chinaflights/ShowFareFirst?dcity=SHA&acity=CTU&ddate=2027-04-19&triptype=ow&class=y&quantity=1&lang=en-US&curr=USD",
      "pvg-sgn-18": "https://www.google.com/travel/flights/search?tfs=CBwQAhonEgoyMDI3LTA0LTE4agcIARIDUFZHagcIARIDU0hBcgcIARIDU0dOQAFIAXABggELCP___________wGYAQI&hl=en&gl=us&curr=USD",
      "pvg-sgn-19": "https://www.google.com/travel/flights/search?tfs=CBwQAhonEgoyMDI3LTA0LTE5agcIARIDUFZHagcIARIDU0hBcgcIARIDU0dOQAFIAXABggELCP___________wGYAQI&hl=en&gl=us&curr=USD"
    }
  },

  scenarios: [
    { name: "Lean", note: "Value hotels and day budget and no guide; the other picks as suggested.", picks: { hotel: "value", guide: "none" } },
    { name: "Suggested", note: "Our pick at every step.", picks: {} },
    { name: "Comfort", note: "Splurge hotels, a room each for the two, a guide and van every day, and premium economy (often partly economy on the way out).", picks: { hotel: "splurge", guide: "full", rooms: "four", cabin: "premium" } }
  ],

  brief: {
    title: "China, spring 2027: what we need to decide",
    summary: "Six of us start with four nights in Beijing 北京, then take the fast train to Shanghai 上海. Four fly home after four nights in Shanghai and a last day there, landing in Chicago on Monday morning. The other two stay one more night in Shanghai, fly on to Chengdu 成都 at midday on Monday for five nights and fly home late on Friday night. The suggested picks are mid-April, economy via Seoul, tourist visas, comfortable twin rooms, a private guided Great Wall and Summer Palace day on Tuesday 13 April, and a guide for the Forbidden City.",
    timeline: [
      { when: "Mid-December", what: "The four's flights are booked (10 December), the two's (13 December, home from Chengdu, and 14 December, Shanghai to Chengdu) and every hotel night (8 to 14 December). The flights from the US are all on Korean Air via Seoul, so all six need visas." },
      { when: "By 22 December", what: "Buy travel insurance; cover for pre-existing conditions or cancel-for-any-reason must be bought within 14 to 21 days of the first trip payment (the first hotel, on 8 December)." },
      { when: "Late December", what: "New train timetable from 28 December: pick the train again. Check that the US visa office has posted the 2027 visa fee notice ($140 was extended on 10 December)." },
      { when: "From 10 January", what: "File visas: the online form opens 90 days before arrival, then passports go to the Chicago consulate for about four business days." },
      { when: "January", what: "Ask guide companies to quote for six." },
      { when: "Early March", what: "Book the private Great Wall and Summer Palace day for Tuesday 13 April, and send the six passport names by mid-March, when Mutianyu tickets open (15 to 30 days ahead)." },
      { when: "From 30 March", what: "Book the train to Shanghai (not booked yet; on sale about 30 March). Forbidden City tickets open seven days ahead at 07:00 Chicago time." },
      { when: "Before flying", what: "Set up Alipay and WeChat Pay with a US card, an eSIM and DiDi on three phones; fill in the arrival card online (free)." }
    ],
    open: [
      "No guide company has quoted for six for spring 2027; guide costs are list prices.",
      "Whether the four could take a ninth night (path B).",
      "Whether all six start in Hong Kong 香港 (path E), for about $750 more."
    ]
  },

  /* The Deadlines tab (site/partials/deadlines.html, drawn by site/js/deadlines.js): what is still to book, file or
     set up for the booked plan (path D, mid-April), in date order. Each line links to the section that holds the
     detail and its sources; every date here was checked against those sections on 15 December 2026.
       date    the day to act by, or the day sales open (US date; Beijing-time openings are given in Chicago time)
       approx  the sources give the date only roughly: the countdown says "about"
       show    a word for the date box in place of the day ("Early" for early March)
       when    "now" (first, no date) or "trip" (last: things done in China)
       tag     what the date means; who: "each" (every traveler), "all" (one booking for all six), "two" (the two)
       best    the best time to do it, when that is earlier than the date; short: the name used under Next up
       hot     the one the organizer asked to stand out (the train)
       done    set it to the date it was done ("14 Jan"): the line is ticked and drops out of Next up */
  deadlines: {
    fly: "2027-04-09",
    booked: [
      "Flights for all six, out and home",
      "The two&rsquo;s flight to Chengdu <span class=\"zh\" lang=\"zh-Hans\">成都</span>",
      "Every hotel night"
    ],
    items: [
      { when: "now", show: "Now", tag: "Do now", who: "each", link: "#entry",
        title: "Check every passport",
        line: "It must be valid past 10 October 2027, with two blank pages. Renew now if not: the visa forms open on 10 January." },
      { date: "2026-12-22", tag: "Buy by", who: "each", link: "#ready-insurance",
        title: "Travel insurance, if we want the extra cover", short: "Travel insurance",
        line: "Cover for pre-existing conditions or cancel-for-any-reason must be bought within 14 to 21 days of the first payment (8 December)." },
      { date: "2027-01-10", approx: true, tag: "Opens", who: "each", link: "#entry", best: "Best time: January",
        title: "Visa forms open", short: "Visa forms open",
        line: "Fill in the online form, then hand in your passport within 30 days; it is ready about four business days later." },
      { date: "2027-03-01", approx: true, show: "Early", tag: "Book by", who: "all", link: "#gd-wall", best: "Best time: January &middot; latest: early March",
        title: "Book the Great Wall and Summer Palace day, Tuesday 13 April", short: "Book the Great Wall day",
        line: "Leo&rsquo;s Private Tour on Trip.com. Free to cancel until the day before, so booking early costs nothing. Send the six passport numbers before 14 March, for the Mutianyu <span class=\"zh\" lang=\"zh-Hans\">慕田峪</span> tickets." },
      { date: "2027-03-01", approx: true, show: "Early", tag: "Settle by", who: "all", link: "#sh-going",
        title: "Costco: two membership cards", short: "Costco cards",
        line: "Each card brings in three of us, so six need two. Who has one? A card bought in the US must arrive before we fly." },
      { date: "2027-03-19", tag: "Hand in by", who: "each", link: "#entry",
        title: "Last day to hand in passports for visas", short: "Passports in for visas",
        line: "Our three-week margin before flying, at the Chicago or New York consulate. A friend can take yours in." },
      { date: "2027-03-28", tag: "Book by", who: "all", link: "#bj-book",
        title: "Forbidden City <span class=\"zh\" lang=\"zh-Hans\">故宫</span> guide for Sunday 11 April", short: "Forbidden City guide",
        line: "A guided tour buys the tickets for us. Beijing Hikers asks for booking and payment two weeks ahead." },
      { date: "2027-03-30", approx: true, hot: true, tag: "On sale", who: "all", link: "#sh-train",
        title: "The train to Shanghai goes on sale: book that day", short: "Train tickets on sale",
        line: "Wednesday 14 April, Beijing South <span class=\"zh\" lang=\"zh-Hans\">北京南站</span> to Hongqiao <span class=\"zh\" lang=\"zh-Hans\">上海虹桥站</span>, all six on one 12306 or Trip.com account; add the passports now. New timetable from 28 December: pick the train again then." },
      { date: "2027-03-30", tag: "From", who: "all", link: "#sh-going",
        title: "Flair rooftop table for Wednesday 14 April", short: "Flair table",
        line: "Only if we want to sit: email the Ritz-Carlton once the train is booked." },
      { date: "2027-04-02", tag: "Set up by", who: "each", link: "#apps",
        title: "Payment apps, phone data and DiDi", short: "Payment apps and phone data",
        line: "Alipay <span class=\"zh\" lang=\"zh-Hans\">支付宝</span> and WeChat Pay <span class=\"zh\" lang=\"zh-Hans\">微信支付</span> with a US card, an eSIM or US roaming, and DiDi <span class=\"zh\" lang=\"zh-Hans\">滴滴</span>. Register WeChat at least a week before flying." },
      { date: "2027-04-04", tag: "On sale", who: "all", link: "#bj-book",
        title: "Forbidden City tickets, 7:00 AM Chicago time", short: "Forbidden City tickets",
        line: "Only if we go without a guide: on the museum&rsquo;s own site, with a passport number on each ticket. Spring dates sell out fast." },
      { date: "2027-04-05", tag: "Opens", who: "all", link: "#bj-book",
        title: "Lama Temple <span class=\"zh\" lang=\"zh-Hans\">雍和宫</span> slot for Monday 12 April", short: "Lama Temple slot",
        line: "Up to 7 days ahead, on Trip.com or the temple&rsquo;s WeChat account." },
      { date: "2027-04-06", tag: "On sale", who: "two", link: "#tc-pandas",
        title: "Panda base tickets for Tuesday 20 April", short: "Panda base tickets",
        line: "Real-name tickets 14 days ahead; without a Chinese phone number, on Trip.com." },
      { date: "2027-04-08", tag: "Do by", who: "all", link: "#ht-stay",
        title: "Airport cars and the arrival card", short: "Airport cars and arrival card",
        line: "Book the Klook airport cars with the flight numbers, and fill in the arrival card online. The card is free: skip any site that charges." },
      { date: "2027-04-09", trip: true, tag: "We fly", link: "#flights",
        title: "Fly to Beijing <span class=\"zh\" lang=\"zh-Hans\">北京</span>",
        line: "Korean Air via Seoul. All six land at Capital Airport <span class=\"zh\" lang=\"zh-Hans\">首都机场</span> at 9:30 PM on Saturday." },
      { when: "trip", show: "Trip", tag: "In China", who: "all", link: "#restaurants",
        title: "Dinners and the red pandas, a few days ahead",
        line: "Book the dinners for six a few days ahead (the hotel desk can phone) and the red panda tickets on Trip.com." }
    ]
  },

  /* Draft eight-night Beijing plan, built from the day cards below (dayCards.beijing). The Wall and the Summer Palace
     go together on the Tuesday, the private guided day the group chose on 12 December 2026 (card
     bj-trip-wall-summer-palace-private-day); the Forbidden City goes on the Sunday, and the Lama Temple on the Monday,
     when the Forbidden City, the National Museum, the Temple of Heaven halls, the Confucius Temple and the Drum Tower
     close. Keep data/cards/samples.json (the planner's sample week) in the same order.
     anchor, wander, eat and note are inserted as HTML. */
  days: [
    { n: "1", when: "Sat", title: "Arrive in Beijing", chips: [["Book the airport van", "warn"]],
      anchor: "Land at Capital Airport 首都机场 at about 9:30 PM and allow about 1.5 hours to the kerb. Klook's 13-seat van, booked ahead with the flight number (KE 863), takes all six and the bags to the hotel: $86.09, about $14 each. The driver meets you with a name sign and waits 90 minutes from landing for free, then CNY 100 ($15) an hour.",
      wander: "A short walk near the hotel, or straight to bed.", eat: "",
      note: "Hotels scan every passport at check-in, so all six go to the desk together." },
    { n: "2", when: "Sun", title: "The Forbidden City with a guide", chips: [["Tickets 7 days ahead", "warn"], ["About 3.5 km on foot", ""]],
      anchor: "Forbidden City 故宫 with a guide on an afternoon ticket from about 11:00: $9 (CNY 60), 3 to 4 hours on level ground. A guided half day with tickets was listed from about $34.",
      wander: "Jingshan 景山 for the view back over the palace roofs (2 minutes from the north exit), then Longfu Temple 隆福寺's cafes or the malls of Wangfujing 王府井.",
      eat: "Duck at Siji Minfu 四季民福 by the palace moat, $39 (CNY 259) for a whole duck for 3 to 5; ask the hotel to take a queue number.",
      note: "Tickets only on the museum's own site, with passport numbers, from 20:00 Beijing time seven days ahead (07:00 Chicago time on the Sunday before); a tour that holds its own tickets avoids the race. The palace is shut on Mondays and Tuesday is the Wall day, so Sunday is its day; the afternoon ticket leaves a slow morning after the late landing. Not keen on palaces? Take Beihai by boat and the Shichahai lakes, or the Temple of Heaven and the Red Theatre acrobatics, instead." },
    { n: "3", when: "Mon", title: "Lama Temple and Wudaoying", chips: [["Book the temple", "warn"], ["Works on a Monday", "ok"], ["Late dinner street", "ok"]],
      anchor: "Lama Temple 雍和宫 from about 10:30 on a booked slot, $3.75 (CNY 25). The Confucius Temple 孔庙 and Imperial College 国子监 ($4.50, CNY 30) are shut on Mondays, so walk Guozijian Street 国子监街 instead.",
      wander: "Wudaoying Hutong 五道营胡同 for independent boutiques, vintage and cafes, and quiet Guozijian Street.",
      eat: "Dinner on Guijie 簋街, where most restaurants stay open until 3:00: Huda 胡大 for crayfish, or Hua's 花家怡园, which takes bookings and serves duck.",
      note: "Book the Lama Temple slot up to 7 days ahead on Trip.com or the temple's WeChat account. Monday is the day for a temple and lanes that stay open, since the Forbidden City, the National Museum and the Drum Tower are shut, and it is a lighter day before the long Wall day." },
    { n: "4", when: "Tue", title: "The Great Wall and the Summer Palace, with a private guide", chips: [["Long day", "warn"], ["Book by early March", "warn"]],
      anchor: "Mutianyu 慕田峪 with a private guide and van leaving the hotel at 8:30: the cable car up about 10:30, about an hour and a half on a level stretch of wall, lunch near the gate, then the Summer Palace 颐和园 from about 15:00 for a ferry across Kunming Lake and the Long Corridor. About $620 to $840 for six with the lift, lunch and both entries; our pick, Leo's Private Tour, is $760.",
      wander: "Back at the hotel in Sanlitun 三里屯 at about 18:30, in time for Taikoo Li's shops until 22:00.",
      eat: "Lunch is in the package; ask the guide to name the restaurant first. Dinner at Tao Tao Ju 陶陶居 in Taikoo Li West for dim sum, or duck at Sheng Yong Xing 晟永兴 (ask the hotel to phone).",
      note: "Tuesday suits both sights, since the Summer Palace's halls close on Mondays. Ask two or three companies for the same written terms in January and book by early March; Mutianyu tickets are in each traveler's name, so send the six passport numbers by mid-March. The full plan, the booking steps and what travelers say are on the card at the top of this page." },
    { n: "5", when: "Wed", title: "The Drum Tower, hutong lanes and a food crawl", chips: [["Easy walking", "ok"], ["Food tour: book ahead", "warn"]],
      anchor: "Drum and Bell Towers 鼓楼 钟楼 from about 10:30, in time for the 11:00 drum show: $5 (CNY 30) for both.",
      wander: "The side lanes of Nanluoguxiang 南锣鼓巷 and the vintage shops of Gulou East Street 鼓楼东大街, then Houhai 后海 at sunset.",
      eat: "Lost Plate's hutong food tour from Shichahai station at 18:30: $75 each, 3.5 hours, four stops, beer included. Then Modernista or The Caterpillar Bar.",
      note: "A weekday keeps Nanluoguxiang bearable; leave the main lane after 200 m for the side lanes." },
    { n: "6", when: "Thu", title: "The Temple of Heaven and the Hongqiao pearl market", chips: [["Market is indoors", "ok"], ["Expect to bargain", "warn"]],
      anchor: "Temple of Heaven 天坛 from the South Gate about 10:00, then the flat main axis north, about 2 km and 2 hours, out at the East Gate about 12:30: $5 (CNY 34) with the halls.",
      wander: "Hongqiao Pearl Market 红桥市场, about 7 minutes from Tiantan Dongmen station exit B: pearls at moderate prices on the 3rd floor, and a rooftop garden that looks at the Hall of Prayer for Good Harvests 祈年殿. Finish by 19:00.",
      eat: "Nanmen Shuanrou 南门涮肉 for copper-pot lamb at the park's south gate (about $14 a head), or the food court in Hongqiao's basement.",
      note: "Tickets at the gate with a passport, for cash or Visa or Mastercard. Coach groups fill the Hall of Prayer from 10:00 to 14:00, so the market first and the temple after 14:00 is calmer. The Red Theatre acrobatics leave from the same station at 16:10 or 17:40 ($42 to $57). The Summer Palace is on Tuesday's Wall day. If it rains, swap with Friday." },
    { n: "7", when: "Fri", title: "Big malls, acrobatics and karaoke", chips: [["Indoors", "ok"], ["Show: book ahead", "warn"]],
      anchor: "China World Mall 国贸商城, SKP and SKP-S at Guomao 国贸 from late morning, then the Chaoyang Theatre 朝阳剧场 acrobatics at 17:30: $42 to $57 (CNY 280 to 380).",
      wander: "The free 6th-floor terrace at China World for the skyline, or a drink at Atmosphere on the 80th floor of China World Tower.",
      eat: "Karaoke for three hours from about 20:00 in a mall chain: about $11 to $19 each for the room, before drinks.",
      note: "Bring passports to the show, and take the subway rather than a taxi between 17:00 and 19:00." },
    { n: "8", when: "Sat", title: "798, then a last night in Sanlitun", chips: [["Shopping day", "ok"]],
      anchor: "798 Art Zone 798艺术区 from about 11:00: free galleries, the UCCA Center for Contemporary Art, and design and vintage shops; Taikoo Place's mall is next door.",
      wander: "A taxi to Sanlitun 三里屯 for the evening.",
      eat: "A farewell dinner, then cocktails in Sanlitun.",
      note: "Galleries stay open later at weekends." },
    { n: "9", when: "Sun", title: "Home, or on to Shanghai", chips: [["Travel day", ""]],
      anchor: "The four fly home from Capital Airport. The two take a fast train from Beijing South 北京南站 to Shanghai Hongqiao 上海虹桥, about 4.5 hours.",
      wander: "Packing and a last walk; on a morning train the two can be in Shanghai by mid-afternoon.", eat: "",
      note: "Train tickets go on sale 15 days ahead; Trip.com takes pre-orders earlier for about CNY 30 a ticket." }
  ],

  /* Draft Hong Kong week for all six (path E), Saturday 10 to Saturday 17 April 2027, built from dayCards.hongkong.
     The guided Sai Kung island tour runs on Sundays only, M+ closes on Mondays and the Palace Museum on Tuesdays,
     and Happy Valley races on Wednesday 14 April. Same fields as days; Chinese runs are set in the traditional font. */
  daysHk: [
    { n: "1", when: "Sat", title: "Land, then the harbour", chips: [["Sevens weekend", "warn"]],
      anchor: "Land at about 08:50 and take the Airport Express to Kowloon station (HK$105, $13) or Hong Kong station (HK$120, $15, about 24 minutes), or two taxis for about HK$650 ($83) door to door. Leave the bags at the hotel.",
      wander: "The Star Ferry 天星小輪 across the harbour and back, then Harbour City and the Avenue of Stars in the afternoon.",
      eat: "Temple Street Night Market 廟街 from about 19:00, with dinner at the Woosung Street stalls, $10 to $23 a head.",
      note: "The Hong Kong Sevens fill Kai Tak Stadium from 9 to 11 April. Keep the first day easy after the flight." },
    { n: "2", when: "Sun", title: "A boat day in Sai Kung", chips: [["Book the tour", "warn"], ["Calm weather only", "warn"]],
      anchor: "Minibus 1A from Choi Hung station (Exit C2) to Sai Kung 西貢 in the late morning, a seafood lunch, then the 2-hour R2G island tour at 14:00, $61 (HK$480): Yim Tin Tsai's salt pans, Sharp Island and a sea arch.",
      wander: "Sai Kung's waterfront and the cafes of Yi Chun Street before the minibus back.",
      eat: "",
      note: "The tour runs on Sundays only and takes 6 to 15 people, booked by phone or WhatsApp. If the sea is rough, swap with Thursday." },
    { n: "3", when: "Mon", title: "Old Town Central", chips: [["Nothing to book", "ok"]],
      anchor: "Man Mo Temple 文武廟 from about 11:00 and the antiques of Cat Street, then PMQ 元創方 from 12:00 and Tai Kwun 大館 in the afternoon.",
      wander: "Down Pottinger Street's steps to the Li Yuen Street lanes, then SoHo.",
      eat: "Lin Heung's trolley dim sum for lunch; dinner in SoHo, then Argo (book) and Bar Leone (walk-in).",
      note: "A good Monday: M+ is closed, but nothing on this walk is except Tai Kwun's JC Contemporary gallery." },
    { n: "4", when: "Tue", title: "The cable car to the Big Buddha", chips: [["Book up to 14 days ahead", "warn"], ["Not in storms", "warn"]],
      anchor: "Ngong Ping 360 昂坪360 from Tung Chung at the 10:00 opening, $38 to $47 (HK$295 to HK$365) return, for the Big Buddha 天壇大佛 and Po Lin Monastery, with lunch at the monastery's vegetarian kitchen.",
      wander: "Citygate Outlets 東薈城 at the foot of the line in the afternoon.",
      eat: "Back in Tsim Sha Tsui for Aqua Luna's 18:30 evening sailing, $40 (HK$310) with a drink, then dinner on the Kowloon side.",
      note: "A weekday is quieter than the weekend. Web tickets are for a fixed date and are refunded only if the line stops for weather." },
    { n: "5", when: "Wed", title: "A qipao shoot, Causeway Bay and the night races", chips: [["Book the shoot", "warn"], ["Race night", "ok"]],
      anchor: "A qipao or Tang suit shoot at Lung Sheung 瓏裳旗袍 around noon: $156 with makeup and a 30-minute shoot, or rental from $45.",
      wander: "Times Square, SOGO, Hysan Place and the Lee Gardens malls in Causeway Bay 銅鑼灣, with a coffee in Tai Hang 大坑.",
      eat: "Happy Valley 跑馬地 for the Racing With Rugby night: gates open two hours before the first race (18:40 or 19:10), entry is free for visitors with a passport, and the Beer Garden has a live band.",
      note: "Everyone at the races must be 18 or over, and flip-flops are not allowed." },
    { n: "6", when: "Thu", title: "Snoopy, Chiikawa and the Mong Kok markets", chips: [["Nothing to pay to enter", "ok"], ["Karaoke night", "ok"]],
      anchor: "Snoopy's World 史諾比開心世界 at New Town Plaza, Sha Tin, from late morning (11:00 to 19:00).",
      wander: "Three stops to Mong Kok East for the Chiikawa shop 吉伊卡哇 at MOKO, then Sneakers Street, the Flower Market and the Ladies' Market from 16:00.",
      eat: "Karaoke at Red MR 紅人派對 in Mong Kok: on a Thursday $27 (HK$209) a head for 3 hours between 17:00 and 23:00, two drinks included, plus 10%. Book by phone or WhatsApp.",
      note: "Check the Chiikawa shop's entry rules a few weeks ahead: it needed timed bookings when it opened." },
    { n: "7", when: "Fri", title: "Central by day, the Peak at night", chips: [["Needs a clear evening", "warn"]],
      anchor: "The ifc and Landmark malls and dim sum at City Hall Maxim's Palace from late morning, then the Peak Tram 山頂纜車 after 19:00 on the Night Special Combo, $20 (HK$155).",
      wander: "Lugard Road's flat path for the night view over the harbour, back down by the last tram at 23:00.",
      eat: "A farewell drink on a Central rooftop: the terrace of Popinjays on top of The Murray hotel (smart casual), or Cardinal Point at Forty-Five in Gloucester Tower.",
      note: "If the sky is hazy, take OZONE on the 118th floor of the ICC instead, or give the whole day to Macau." },
    { n: "8", when: "Sat", title: "Home, or on to Beijing", chips: [["Travel day", ""]],
      anchor: "The four fly home: the Airport Express from Hong Kong station takes 24 minutes, or stop at Citygate Outlets, which buses S1 and S64 link to the airport in about 10 minutes.",
      wander: "The two take the fast train G382 from West Kowloon 西九龍 at 11:19, into Beijing West at 19:30, $187 in second class.",
      eat: "",
      note: "The two enter the mainland at West Kowloon station, so their 240 hours run to 23:59 on Tuesday 27 April; their flight home from Beijing is on Saturday 24 April." }
  ],

  /* Day cards, ranked S, A, B by the main thread from the day-plan research (research_notes/.../day_plans_<city>.md,
     each fact cited to a saved page there) and the organizer's planning quiz of 2 December 2026. One card is one
     day: a planned event around midday, then a shopping area close by. level is the cost of the day's tickets,
     tours, shows and rides per person ($ under $25, $$ $25 to $75, $$$ over $75); then replaces the word "then"
     in the title; drink adds a row. Ids are stable (a planner may store them). */
  dayCards: {
    beijing: { lang: "zh-Hans", cards: [
      { id: "bj-mutianyu", tier: "S", event: "The Great Wall at Mutianyu 慕田峪长城", area: "Sanlitun 三里屯 on the way back",
        link: "A car and driver for the day takes all six out and drops the group at Sanlitun on the way back.",
        cost: "About $57 to $66 each: $30 to $39 (CNY 200 to 260) for entry, shuttle and lifts, plus a $164 six-seat van shared by six", level: "$$",
        chips: [["Open on Mondays", "ok"], ["Book tickets ahead", "warn"], ["Not in rain", "warn"]],
        day: "Leave about 7:30 (1.5 to 2 hours each way). Ride a chairlift or cable car up, walk about 2 hours along an easy, level stretch of restored towers, take the toboggan or a lift down, eat at the base, and be in Sanlitun by mid-afternoon to shop until 22:00.",
        shop: "Sanlitun Taikoo Li 三里屯太古里: luxury flagships in the North (Hermès opened in April 2026), niche labels and Beijing's biggest Adidas in the South, and in the West, the old Yashow building, a three-floor Uniqlo flagship (2021 report). Open 10:00 to 22:00.",
        eat: "Lunch at the base: there are no cafes on the wall. In Sanlitun: Tao Tao Ju 陶陶居 for Cantonese dim sum on the 5th floor of Taikoo Li West, Sheng Yong Xing 晟永兴 for Michelin-starred duck (phone bookings only, so ask the hotel), or PeKing Hotpot (about $31 a head; book at weekends).",
        drink: "Sanlitun is the city's main bar area: The Local, The Bricks jazz club and Casa Bacardi's rooftop (2024 report). See the cocktails card.",
        check: "Tickets are in each traveler's name with passport numbers; booking opens 15 to 30 days ahead (sources differ) and April weekends sell out. A return lift ticket works only on the system it was bought for: chairlift up and toboggan down is $21 (CNY 140); cable car up and toboggan down is two singles. From 16 March the cable car keeps the park's hours, 7:30 to 18:00 on weekdays and to 18:30 at weekends, and ticket sales end an hour before closing; the chairlift and toboggan run 8:00 to 17:00, and one guide says their queues often close around 16:30. The toboggan closes in any rain and enforces an age limit of 60 on site; the chairlift down costs the same. The facilities shut in rain, thunderstorms and fog. Avoid 3 to 5 April and 1 to 5 May. A six-seat Buick van with driver is $164 (CNY 1,090) for the day from Wild Great Wall, an indicative price; Tour-Beijing offers vans only to groups of three to five and puts six in a 19-seat Coaster, $250.",
        why: "The day most visitors remember, done the easy way: lifts at both ends and a short, level walk on the wall, so it is the group's Great Wall day. It is the one S card where the shopping is not next door, but Sanlitun is on the way back and is also the best place in the city for open-air shopping and cocktails. The group's day is the private guided version on Tuesday 13 April, with the Summer Palace in the afternoon: see We're doing these, above." },

      { id: "bj-gulou", tier: "S", event: "The Drum and Bell Towers 鼓楼 钟楼", area: "the side lanes of Nanluoguxiang 南锣鼓巷 and Gulou East Street 鼓楼东大街",
        link: "All on foot: the lanes and the vintage street start a few minutes from the towers.",
        cost: "$5 (CNY 30) for both towers", level: "$",
        chips: [["Closed Mondays", "warn"], ["Weekdays are calmer", ""], ["Bars after dark", "ok"]],
        day: "Towers from about 10:30 (climb the Drum Tower for the 11:00 drum show), lunch, the side lanes and Gulou East Street's vintage shops from about 13:30, dinner nearby and a hutong cocktail bar after dark.",
        shop: "Oil-paper umbrellas at Ruoshuitang and postcards at Maopao on Nanluoguxiang, and vintage clothing on Gulou East Street, Tiger Vintage among it. Walk 200 m into Nanluoguxiang, then turn off into the quieter side lanes.",
        eat: "Yaoji Chaogan 姚记炒肝 at 311 Gulou East Street for baozi; Little Yunnan 小云南 at 89 Di'anmen East Street (11:00 to 22:00, menu in English); RoOM cafe on Beiluoguxiang. Lost Plate's evening food tour ends with hot pot on a rooftop facing the Bell Tower.",
        drink: "Modernista (44 Baochao Hutong, 18:00 to 2:00, live music, closed Mondays), The Caterpillar Bar (140 Jiaodaokou South Street, 17:00 to 2:00) and Libertango's rooftop (12 Fangjia Hutong).",
        check: "Open 9:30 to 17:30 from late March; drum shows at 10:00, 11:00 and hourly from 13:00 to 17:00; tickets at the door with a passport, nothing to book. One guide says both towers close on Mondays, another only the Drum Tower's ground-floor hall. Nanluoguxiang's main lane is packed on weekend afternoons.",
        why: "The most for the least: a cheap, short sight with a drum show and a view, then the city's best vintage street, photogenic lanes, cafes and cocktail bars, all a few minutes apart." },

      { id: "bj-798", tier: "S", event: "798 Art Zone 798艺术区", area: "Taikoo Place Beijing 北京太古坊 (the former INDIGO mall)",
        link: "The mall is by Jiangtai station, a 10 to 20 minute walk from the galleries.",
        cost: "Free to walk; ticketed shows $5 to $27 (CNY 30 to 180)", level: "$",
        chips: [["Closed Mondays", "warn"], ["Half indoors", ""], ["45 minutes from the centre", ""]],
        day: "Arrive about 11:00 for the UCCA Center for Contemporary Art, lunch in the district, then galleries, design shops and the quieter northern alleys until about 17:00, and the mall for an early dinner.",
        shop: "The UCCA Store (design objects and art books), Shan Yin Zao Wu 山隐造物 furniture design, the bookshop Pangguan Shushe 旁观书社, Underneath Vintage, and designer studios and concept stores in the northern alleys. The mall has more than 170 shops, lululemon, Arc'teryx and AIGLE among them.",
        eat: "Cafes and casual restaurants all through 798; the mall adds Shake Shack, Venchi and San Qing Tan.",
        check: "UCCA is open Tuesday to Sunday 10:00 to 19:00, and most galleries close on Mondays. Most galleries are free; some shows sell tickets through WeChat mini-programs or at the door. UCCA's big shows cost about CNY 120 to 180 ($18 to $27), sold on its WeChat account or at the front desk; its international online ticketing is not open yet. Line 14 to Jiangtai, exit A, then 10 minutes north on foot: about 45 minutes by subway from Tiananmen, or $6 to $12 (CNY 40 to 80) by taxi.",
        why: "Art and design areas are high on the group's list, and this is the most original shopping in Beijing: free galleries, design and vintage shops, and a big mall next door. It is far enough out to need its own day, never a Monday." },

      { id: "bj-lama", tier: "S", event: "The Lama Temple 雍和宫 and the Confucius Temple 孔庙", area: "Wudaoying Hutong 五道营胡同, with dinner on Guijie 簋街",
        link: "All on foot: Wudaoying and Guozijian Street are 5 to 10 minutes from the temple, and Guijie's restaurants start at Beixinqiao station, also on Line 5.",
        cost: "$8 (CNY 55) for both temples", level: "$",
        chips: [["Book the Lama Temple", "warn"], ["Works on a Monday", "ok"], ["Late-night food street", "ok"]],
        day: "The Lama Temple about 10:30 to 12:00 on a booked slot, lunch on Wudaoying, the Confucius Temple and Imperial College 国子监 until about 15:30, Wudaoying's shops until 18:00, then dinner on Guijie, where most restaurants stay open until 3:00 or later.",
        shop: "Wudaoying: about 500 m of independent boutiques (handmade jewellery, vintage, stationery), cafes and bookshops, 5 minutes from Yonghegong station, exit C. Guozijian Street is the calmest old street in the city.",
        eat: "WakeMeUp Coffee (38 Wudaoying) or Townhouse Coffee (76 Guozijian Street). Guijie at $8 to $30 (CNY 50 to 200) a head: Huda 胡大 for spicy crayfish (long queues) or Hua's 花家怡园 next door, which takes bookings and serves duck. For a splurge, King's Joy 京兆尹 (two Michelin stars, vegetarian) at No. 2 Wudaoying, over $150 a head, booked a week ahead.",
        drink: "Libertango, a hutong bar with a rooftop, is about 10 minutes on foot from Beixinqiao station (18:00 to 1:00, to 2:00 Friday to Sunday).",
        check: "Sources disagree on whether the Lama Temple still sells tickets at the gate, so book a timed slot, up to 7 days ahead, on Trip.com or the temple's WeChat account. Avoid the 1st and 15th of the lunar month, when ceremonies bring crowds. The Confucius Temple and Imperial College are open 9:00 to 17:00 (last entry 16:30) and close on Mondays; on a Monday, do the Lama Temple and Wudaoying only.",
        why: "The most atmospheric temple in the city, the best lane of independent shops and cafes, and a late-night food street, all close together. One of the few full days that also works on a Monday." },

      { id: "bj-simatai", tier: "A", event: "Gubei Water Town 古北水镇", area: "the Simatai Great Wall 司马台长城 at sunset and after dark",
        link: "The night wall is reached from the town by cable car both ways, and only the stretch between two towers opens at night, so it is a short walk, not a hike.",
        cost: "$30 to $42 (CNY 200 to 280) each for the town, wall and cable car, plus a car; a private evening tour is about $130 each", level: "$$$",
        chips: [["2 to 2.5 hours each way", "warn"], ["Hire a car or stay the night", "warn"], ["Any day", "ok"]],
        day: "Leave Beijing late morning, wander the canal-side lanes of the water town in the afternoon, ride the cable car up before sunset (18:38 to 19:08 in April) and walk the lit wall until it closes at 20:10 (20:40 on Fridays and Saturdays). Driving back the same night puts the group in Beijing at about 22:30.",
        shop: "The water town is a rebuilt canal town of lanes, small shops and restaurants, open until 22:30 (23:00 on Fridays and Saturdays). Sightseeing boats are $12 (CNY 80) a ride; the longest route, $18 (CNY 120), runs only from May to October.",
        eat: "Dinner in the town after the wall; no restaurants there were checked.",
        check: "Night tickets are sold only as the package of town, wall and return cable car: CNY 280 in one guide, from CNY 200 on Qunar. A night in a town hotel ($75 to $750, CNY 500 to 5,000) brings free town entry and the wall with the cable car for $18 (CNY 120), and leaves the next morning for a daytime walk. The town is about 120 km from central Beijing. Trip.com sells a private evening tour for five to nine people at CAD 185.55 (about $130) each, with pick-up at 15:30, back at 22:00, and entry, the return cable car, a guide and a minibus included. For a car alone, Wild Great Wall lists its six-seat Buick at CNY 1,590 ($239) for a day at Simatai, for up to nine hours.",
        why: "The Great Wall at sunset and lit up after dark was on the group's wish list, and Simatai is the only section open at night. It is the longest day on the list, so choose it or Mutianyu, not both." },

      { id: "bj-summer", tier: "A", event: "The Summer Palace 颐和园 by boat", area: "the malls of Xidan 西单",
        link: "Line 4 from the palace's North Gate to Xidan, about 35 minutes.",
        cost: "$5 to $9 (CNY 30 to 60) each; a six-seat electric boat is $30 (CNY 200) an hour", level: "$",
        chips: [["A boat for all six", "ok"], ["Not in rain", "warn"], ["About 4 km on foot", ""]],
        day: "In at the North Palace Gate about 10:00 for a mostly downhill walk through the gardens, a boat on Kunming Lake around midday, out by about 14:30, then Line 4 to Xidan until the malls close at 22:00.",
        shop: "Xidan Joy City 西单大悦城 (Salomon, Jellycat, restaurants on floors 6 to 9) and Xidan The New for Chinese labels such as Tagi; more local than Wangfujing.",
        eat: "Xidan Joy City's restaurant floors; nothing inside the palace was checked.",
        check: "Gates 6:00 to 19:00 from April to October; tickets 1 to 7 days ahead on the park's WeChat account, or at the gate window with a passport. Electric boats are sold until 16:30 with a $90 (CNY 600) deposit; ferries are $5 to $6 (CNY 30 to 40) one way. Sources disagree on whether the halls open on Mondays. Another way in: the Imperial Waterway boat 皇家御河 from the Beijing Zoo dock, an hour for $18 (CNY 120), landing inside the palace.",
        why: "The group asked for one boat day with friends, and a six-seat electric boat on Kunming Lake under the palace hill is exactly that, for about $5 each. It is a palace in name but a lake and gardens in practice, and Xidan's malls are a straight ride back. On Tuesday 13 April the guided Wall day already ends here by ferry; this card is for a boat day of its own." },

      { id: "bj-beihai", tier: "A", event: "Beihai Park 北海公园 by boat", area: "the Shichahai lakes 什刹海 and Yandai Xiejie 烟袋斜街",
        link: "Beihai North station serves the park's north gate and the lakes; Yandai Xiejie is 8 minutes on foot from the Silver Ingot Bridge 银锭桥.",
        cost: "$3 (CNY 20) with the temple and Circular City; hanfu shoots from $30", level: "$",
        chips: [["Temple halls closed Mondays", "warn"], ["Hanfu option", ""], ["Not in rain", "warn"]],
        day: "A hanfu shoot in the morning if wanted, Beihai and a boat on the lake under the White Pagoda 白塔 about 10:30 to 13:00, lunch, the lakes and Yandai Xiejie's shops in the afternoon, sunset at Houhai 后海 (about 18:00), then dinner or a food tour from Shichahai.",
        shop: "Yandai Xiejie's small shops: silk clothing, tea sets, calligraphy tools, paper cuts and qipao. Small-scale shopping.",
        eat: "烤肉季 (Kaorouji) barbecue by the lake, 11:00 to 22:30; Huguosi Snack Store 护国寺小吃 for old-Beijing snacks; or Lost Plate's food tour, which meets at Shichahai station at 18:30.",
        check: "Beihai is open 6:00 to 21:00 from April to October, with tickets at the gate and nothing to book. Since 1 September 2026 the Temple of Eternal Peace 永安寺 under the White Pagoda and the park's other temple halls close on Mondays again (except public holidays); the park and the lake stay open. Boat prices were not found. Hanfu: the most-booked Beihai package on Trip.com, with makeup and styling, is from $30; a full shoot with a photographer is about $60 to $75 (CNY 400 to 500); morning light is best. Houhai's lakeside bars get loud after 21:00.",
        why: "An easy boat on a photogenic lake, a costume shoot that could be funny, lanes to wander and a sunset by the water, and one of the few central days that still works on a Monday, when only its temple halls close. The shopping is small-scale, which keeps it out of S." },

      { id: "bj-guomao", tier: "A", event: "The big malls of Guomao 国贸: China World and SKP", area: "acrobatics at the Chaoyang Theatre 朝阳剧场",
        link: "Guomao, Dawanglu (SKP) and Hujialou (the theatre) are a few minutes apart by subway.",
        cost: "Show $42 to $57 (CNY 280 to 380), up to $147", level: "$$",
        chips: [["Rainy-day card", "ok"], ["Open on Mondays", "ok"], ["Book the show", "warn"]],
        day: "China World from late morning, lunch, SKP and SKP-S across the road from each other until about 16:45, then Line 10 to Hujialou for the 17:30 show (an hour, no dialogue), and dinner after.",
        shop: "China World Mall 国贸商城: about 430 shops, an instant tax-refund point, DJI and Insta360 flagships, and a free 6th-floor terrace over the business district. SKP for luxury, with SKP SELECT's Chinese independent labels, and SKP-S, free to enter, with a Mars-themed installation. Silk Street 秀水街, one stop west, is a bargaining market with tailors on the 3rd floor; skip it unless someone wants clothes made.",
        eat: "China World Mall's 7th floor (F Bistronome, about $75 a head; Migas Mercado, with window tables for four) or SKP's 6th-floor restaurants.",
        drink: "Atmosphere, on the 80th floor of China World Tower, was called the city's highest bar in 2024.",
        check: "Shows daily at 16:00 and 17:30 (times vary by season). Book online with a foreign card on Trip.com, Klook or the theatre's agency site, and bring passports, which are checked at the door. Take the subway, not a taxi, between 17:00 and 19:00. Malls 10:00 to 22:00.",
        why: "Big malls with everything under one roof were on the group's list, and this is the best wet-day plan: indoors all day, linked by subway, with a show as the planned event, and nothing closes on Mondays." },

      { id: "bj-tiantan", tier: "A", event: "The Temple of Heaven 天坛", area: "Hongqiao Pearl Market 红桥市场",
        link: "Leave by the East Gate at Tiantan Dongmen station; Hongqiao is about 7 minutes from exit B.",
        cost: "$5 (CNY 34) with the halls; the acrobatics add $42 to $57", level: "$",
        chips: [["Halls closed Mondays", "warn"], ["Market is indoors", "ok"], ["Expect to bargain", "warn"]],
        day: "In at the South Gate about 10:00 and walk the flat main axis north (about 2 km and 2 hours), out at the East Gate about 12:30, lunch, Hongqiao in the afternoon, and the Red Theatre 红剧场 acrobatics at 16:10 or 17:40 from the same station.",
        shop: "Pearls at moderate prices on the 3rd floor and high-end pearl jewellery on the 4th; a rooftop garden on the 5th looks at the Hall of Prayer for Good Harvests 祈年殿; a food court in the basement.",
        eat: "Nanmen Shuanrou 南门涮肉 copper-pot lamb at the park's south gate (10:30 to 22:30, about $14 a head), Dawanju 大碗居 at Chongwenmen for duck (about $15), or Hongqiao's basement food court.",
        check: "Park 6:00 to 22:00; halls 8:00 to 18:00 (last entry 17:30), closed Mondays except public holidays. Tickets at the gate with a passport, for cash or Visa or Mastercard. Coach groups fill the Hall of Prayer from 10:00 to 14:00, so doing the market first and the temple after 14:00 is calmer. Sources give Hongqiao closing times from 19:00 to 21:00, so finish by 19:00. Red Theatre: shows at 16:10 and 17:40, an hour long, $42 (CNY 280) on the sides or $57 (CNY 380) in the centre.",
        why: "A beautiful park walk rather than a museum, then an indoor market and a show from the same subway exit, with nothing to book a week ahead. The market means haggling, which the group would rather skip, so it sits in A." },

      { id: "bj-palace", tier: "A", event: "The Forbidden City 故宫 with a guide, and Jingshan 景山", area: "Longfu Temple 隆福寺 or Wangfujing 王府井",
        link: "Jingshan is 2 minutes from the palace's north exit; Wangfujing is about 15 minutes' walk east of the palace.",
        cost: "$9 (CNY 60); a guided half day with tickets from about $34", level: "$$",
        chips: [["Tickets 7 days ahead", "warn"], ["Closed Mondays", "warn"], ["Hanfu option", ""]],
        day: "Enter about 11:00 on an afternoon ticket and walk north through the palace with a guide (3 to 4 hours, about 3.5 km on level ground), climb Jingshan about 15:00 for the view back over the roofs, then Longfu Temple's cafes or Wangfujing's malls until 22:00.",
        shop: "Longfu Temple: a pedestrian street of old Beijing brands, galleries, bookshops and cafes, with a Burton flagship. Wangfujing: Gongmei Emporium 工美大厦 at No. 200 for jade, silk and cloisonné, Wu Yutai 吴裕泰 tea, the Beijing Department Store with its old-Beijing street scene 和平菓局 on B2, Beijing apm and Oriental Plaza.",
        eat: "Siji Minfu 四季民福 by the palace moat for duck: a whole duck set for 3 to 5 is $39 (CNY 259), and weekend waits run 2 to 3 hours, so ask the hotel to take a number. Da Dong 大董 on the 6th floor of 301 Wangfujing; Dong Lai Shun 东来顺 copper-pot lamb at 198 Wangfujing.",
        check: "Tickets only on the museum's own site, in each traveler's name, from 20:00 Beijing time seven days ahead (7:00 the same day in Chicago); spring dates sell out in minutes and nothing is sold on the day. A tour that holds its own tickets avoids that race: Trip.com listed a guided half day with tickets at about $34, and a hotel concierge quoted about $35 (CNY 230) with an English-speaking guide. Afternoon tickets are checked from 11:00. Jingshan is $0.30 (CNY 2), $1.50 during the peony show (late April into May), open until 21:00. Hanfu: a studio near Wangfujing charges about $75 (CNY 500) for an hour with a photographer.",
        why: "The group is not keen on palaces, so this is the one palace day, done with a guide who carries both the story and the tickets. Jingshan's view, Longfu Temple's cafes and Wangfujing's malls are all within walking distance." },

      { id: "bj-eve-food", tier: "A", event: "A guided hutong food crawl", then: "or", area: "Guijie 簋街 on your own",
        link: "An evening to add to a central day: the tours meet at Shichahai (Line 8) or near Beixinqiao (Line 5).",
        cost: "Tours $75 to $84; Guijie $8 to $30", level: "$$",
        chips: [["Evening", ""], ["Any day", "ok"], ["Book the tour", "warn"]],
        day: "Lost Plate: 18:30 from Shichahai station, 3.5 hours, four sit-down stops including copper-pot hot pot with a Bell Tower view, with beer and soft drinks included. UnTour: 19:00 near Beixinqiao, 3 hours, 15 or more tastings at five stops, at most 10 guests.",
        shop: "Night markets: the city ran six in summer 2026, among them the Longfu Temple Trend Market with snacks, crafts and live music, but none has spring 2027 dates yet. Panjiayuan's night market ran on Wednesdays and Fridays from 11:00 and Saturdays from 14:00, until 23:00 (2025 schedule).",
        eat: "The tour is the meal. On Guijie: Huda 胡大 crayfish, Hua's 花家怡园 (takes bookings, serves duck), and Yili Loulan for Xinjiang food; most places stay open until 3:00 or later.",
        check: "Lost Plate is $75 a head for groups of 2 to 12, with vegetarians catered for; UnTour is $84 (CNY 560). Both refund up to 24 hours ahead.",
        why: "Food crawls and night food streets rank high for the group, and a guided crawl is the easiest way to eat adventurously without reading a Chinese menu. It is an evening, not a day." },

      { id: "bj-eve-drinks", tier: "A", event: "Cocktails in the hutongs, a rooftop or the river", then: "and one night of", area: "karaoke 卡拉OK in a private room",
        link: "Gulou's bars follow the Drum Tower card, Sanlitun's the Mutianyu card, and the Guomao towers the malls card.",
        cost: "Cocktails $14 to $21; karaoke about $11 to $19 each", level: "$$",
        chips: [["Evening", ""], ["Good in rain", "ok"]],
        day: "Bars from about 18:00; book karaoke for three hours from about 20:00. The Liangma River 亮马河 night cruise is a 40-minute loop from the SOLANA dock.",
        drink: "Libertango (rooftop, 12 Fangjia Hutong), Modernista (live music, closed Mondays) and The Caterpillar Bar near Gulou; The Local, The Bricks jazz club and Casa Bacardi's rooftop in Sanlitun (2024 report); Atmosphere on the 80th floor of China World Tower. A mid-range cocktail is $14 to $21 (CNY 90 to 140), a hotel-bar one $23 to $33 (CNY 150 to 220).",
        check: "Karaoke: a room for 5 to 8 is about $23 to $38 (CNY 150 to 250) an hour, so three hours is about $11 to $19 each before drinks, which cost two to three times shop prices. Every big chain has English songs (under 英文 on the tablet); Pure K 纯K, K歌之王 and Haoledi 好乐迪 are rated best for them. Stay with chains in malls, because some places calling themselves KTV are hostess bars. In 2021 a karaoke and craft-beer venue opened on floors 6 to 8 of Taikoo Li West in Sanlitun; check it is still there. River cruise: $27 (CNY 180) in the evening, about half for early-bird tickets. The subway stops around 23:00, so plan on taxis home.",
        why: "Cocktails, rooftops, relaxed evenings and one karaoke night were all on the group's list. The rooftop list is thin, because the best round-up could not be saved, so ask the hotel which terraces are open in April." },

      { id: "bj-prince", tier: "B", event: "Prince Gong's Mansion 恭王府", area: "Houhai 后海 and Yandai Xiejie 烟袋斜街",
        link: "The Silver Ingot Bridge 银锭桥 is a 12-minute walk from the mansion, and Yandai Xiejie 8 minutes beyond.",
        cost: "$6 (CNY 40)", level: "$",
        chips: [["Closed Mondays", "warn"], ["Book 10 days ahead", "warn"]],
        day: "The mansion and its garden about 10:30 to 12:30, lunch on Huguosi Street, then the lakes, the bridge and Yandai Xiejie, with sunset at Houhai about 18:00.",
        shop: "Yandai Xiejie (232 m) for silk, tea sets, calligraphy tools and paper cuts; shops open about 10:00.",
        eat: "Huguosi Snack Store 护国寺小吃, or Fangzhuanchang No. 69 方砖厂69号 for zhajiangmian noodles (queues before opening). Lakeside rooftops are pricey; noodle shops one street back are cheaper.",
        check: "Opens 8:30, last entry 16:10, closed Mondays except public holidays; book on the mansion's WeChat account or website from 20:00 Beijing time ten days ahead. Rickshaws only from the regulated Shichahai stand, $18 to $27 (CNY 120 to 180) for 40 to 60 minutes, with route and price agreed first.",
        why: "A prince's courtyard house and garden is another palace-style sight, which the group cares less about, and it shares its afternoon with the Beihai card. Take it instead of Beihai if a courtyard house appeals more than a boat." },

      { id: "bj-qianmen", tier: "B", event: "Tiananmen Square 天安门广场 and the National Museum 国家博物馆", area: "Qianmen 前门, Dashilar 大栅栏 and Liulichang 琉璃厂",
        link: "Qianmen Street is about 10 minutes' walk south of the square.",
        cost: "Free; the Qianmen tram is $7.50 (CNY 50)", level: "$",
        chips: [["Museum closed Mondays", "warn"], ["Hard to book", "warn"]],
        day: "The museum on the 11:00 entry slot for about three hours, a short look at the square, south to Qianmen about 15:00, west through Dashilar to Liulichang before its shops close at 19:00, and back to Qianmen when the street is lit.",
        shop: "Dashilar's old brands: Ruifuxiang 瑞蚨祥 silk, Neiliansheng 内联升 cloth shoes and Zhang Yiyuan 张一元 tea; Liulichang for brushes, paper and seals at Rongbaozhai 荣宝斋; Beijing Fun 北京坊 with a Starbucks Reserve and the MUJI Hotel's rooftop looking toward the square.",
        eat: "Quanjude 全聚德's Hepingmen flagship for duck (about $23 a head; 11:00 to 14:00 and 16:00 to 20:30), or Jiu Men Xuan near Qianmen (about $8).",
        check: "The museum is free but booked in each traveler's name up to 7 days ahead, released at 17:00 Beijing time; one booking per account a week, for up to five people, so six need two accounts. Every date was full when checked in November 2026. The square needs its own booking 1 to 7 days ahead (the hotel desk is the most reliable way), and security queues run 30 to 90 minutes.",
        why: "The museum is the hardest free booking in the city and the group is not keen on big museums. The shopping half is good on its own: Qianmen and Dashilar make a fine evening after the Temple of Heaven." },

      { id: "bj-panjiayuan", tier: "B", event: "Panjiayuan market 潘家园 on a weekend morning", area: "the malls of Guomao 国贸",
        link: "Three stops on Line 10, about 7 minutes.",
        cost: "Free to enter", level: "$",
        chips: [["Weekends only", "warn"], ["Bargaining, cash", "warn"]],
        day: "Panjiayuan from about 9:30 to 12:00, when the most stalls are out, lunch at Guomao, then China World and SKP through the afternoon.",
        shop: "Thousands of stalls of curios, crafts, old books and porcelain, most of them reproductions; bargain and bring cash. Then the Guomao malls as on the acrobatics card.",
        eat: "China World Mall's 7th floor or SKP's 6th.",
        check: "The temporary stalls come mainly at weekends. Line 10 to Panjiayuan, exit C or C1.",
        why: "A great market for people who like to haggle, which this group does not, and worth it only on a weekend." },

      { id: "bj-teamlab", tier: "B", event: "teamLab Massless Beijing", then: "in", area: "Chaoyang Joy City 朝阳大悦城",
        link: "The exhibition is on the mall's 10th floor.",
        cost: "$30 (CNY 198)", level: "$$",
        chips: [["Rainy-day card", "ok"], ["Closed Mondays", "warn"]],
        day: "teamLab's digital-art rooms from 10:30 or after 14:00, then the mall.",
        shop: "An ordinary big mall, with Only, Adidas, Li-Ning and a cinema; 10:00 to 22:00, about 690 m from Qingnian Road station (Line 6).",
        eat: "The mall's restaurants.",
        check: "Weekdays 10:30 to 19:00 (last entry 18:00), weekends 10:30 to 20:00, closed Mondays. The official listing is undated, so check that the exhibition is still running before planning on it.",
        why: "The best wet-day art pick, but the mall around it is ordinary." },

      { id: "bj-zoo", tier: "B", event: "The pandas at Beijing Zoo 北京动物园", area: "Xidan 西单, or the Imperial Waterway boat to the Summer Palace",
        link: "Line 4 from Beijing Zoo station to Xidan is about 13 minutes; the waterway boat leaves from the zoo's own dock.",
        cost: "$3 (CNY 19) with the Panda House", level: "$",
        chips: [["Open on Mondays", "ok"], ["Not in rain", "warn"]],
        day: "Pandas from about 10:00, out by 12:30, then Xidan's malls, or the one-hour boat west to the Summer Palace.",
        shop: "Xidan Joy City and Xidan The New, as on the Summer Palace card. The zoo's old wholesale clothing markets closed in 2017.",
        eat: "Eat in Xidan; nothing near the zoo was checked.",
        check: "Zoo 7:30 to 18:00 from April to October, Panda House 8:00 to 18:00; tickets at the gate. Waterway boat: an hour, $18 (CNY 120).",
        why: "A short, cheap stop that is open on Mondays, but the shopping is a subway ride away." },

      { id: "bj-olympic", tier: "B", event: "The Olympic Park 奥林匹克公园 and the Bird's Nest 鸟巢", area: "Gulou 鼓楼 and the Nanluoguxiang lanes",
        link: "Line 8 from Olympic Park to Nanluoguxiang station is about 15 minutes.",
        cost: "Free outside; $15 (CNY 100) into the Bird's Nest", level: "$",
        chips: [["Open on Mondays", "ok"], ["Photo stop", ""]],
        day: "The venues from outside about 14:00 to 16:00, then Line 8 south to the lanes and dinner around Gulou.",
        shop: "As on the Drum Tower card.",
        eat: "As on the Drum Tower card.",
        check: "The Bird's Nest is open 10:00 to 22:00; the Water Cube is $4.50 (CNY 30).",
        why: "A photo stop rather than a day; it mostly gives a Gulou evening a different opening act." }
    ], avoid: [
      "The Forbidden City, Tiananmen Square and the National Museum on one day: three bookings, two security checks and a queue of 30 to 90 minutes for the square.",
      "The Great Wall plus anything timed back in the city. The Summer Palace on the guided day is the exception, since its grounds stay open until 20:00; otherwise only an evening in Sanlitun on the way back works.",
      "798 on a Monday, or as a quick add-on to a day in the centre.",
      "A Monday built on a sight that closes on Mondays: the Forbidden City, the National Museum, the Temple of Heaven halls, the Confucius Temple, the Drum and Bell Towers, Prince Gong's Mansion, teamLab and most 798 galleries. Monday cards: Mutianyu, Simatai, Beihai (the park and lake; its temple halls close), the Lama Temple with Wudaoying, the Guomao malls, the zoo and both evening cards.",
      "The national holidays, 3 to 5 April and 1 to 5 May 2027, for the Wall, the Forbidden City and the busy lanes.",
      "Places that are gone but still appear in guides: Wangfujing Snack Street (closed 2020), the zoo's clothing markets (closed 2017) and the Donghuamen night market.",
      "Rickshaws hailed at the Forbidden City exit, Houhai or the Drum Tower; strangers' invitations to a tea ceremony or an art show; cheap hotel-lobby Wall tours with shopping stops. A rickshaw ride quoted at $5 to $8 can become $45 to $150 at the end.",
      "The Lama Temple on the 1st and 15th of the lunar month, when ceremonies bring crowds.",
      "Nanluoguxiang's main lane on weekend afternoons; use the side lanes."
    ] },

    shanghai: { lang: "zh-Hans", cards: [
      { id: "sh-bund", tier: "S", event: "East Nanjing Road 南京东路 in the afternoon", area: "the Bund 外滩 at golden hour and a rooftop bar",
        link: "A straight 10 to 15 minute walk east along the pedestrian street from East Nanjing Road station (exit 2 or 7) to the river.",
        cost: "Free; a rooftop cocktail $15 to $38 (CNY 100 to 250); a river cruise $18 to $23 (CNY 120 to 150)", level: "$",
        chips: [["Any day, Mondays too", "ok"], ["Good on arrival day", "ok"], ["Not on holiday evenings", "warn"]],
        day: "Shop East Nanjing Road from mid-afternoon, reach the Bund 45 to 60 minutes before sunset, stay for blue hour over the Pudong skyline, then a rooftop drink. The building lights usually go off at 22:00 sharp.",
        shop: "Pop Mart's global flagship at 288 East Nanjing Road (10:00 to 23:00; blind boxes about $10 to $12, CNY 69 to 79) and a second flagship at No. 829. The street runs about 1.6 km.",
        eat: "The old Yunnan Road food street, reopened on 10 February 2026 as a cluster of old local names a short walk from the pedestrian street, among them Da Hu Chun, Xiao Shaoxing and Wu Fang Zhai (expect queues at peak meal times). Lai Lai Xiao Long 莱莱小笼 at 506 Tianjin Road for soup dumplings (Michelin Bib Gourmand, about $9 a head).",
        drink: "Bar Rouge (Bund 18, 7th floor, $23 to $38 a cocktail, no shorts or sneakers), VUE Bar (Hyatt on the Bund, 32nd and 33rd floors, $18 to $27), Char (Hotel Indigo, $15 to $23), ROOF at The Shanghai EDITION (about $23), or The Captain (6th floor, 37 Fuzhou Road, about $15, casual).",
        check: "Nothing to book except a terrace table. On national-holiday evenings (3 to 5 April and 1 to 5 May 2027) crowd control can close crossings and subway exits. Before 9:00 the Bund is empty enough for photos. The public ferry across the river is $0.30 (CNY 2); Huangpu cruises are $18 (CNY 120) by day and $23 (CNY 150) at night. Decline tea-tasting invitations from friendly strangers.",
        why: "Free, open every day, and it puts two of the group's top evening wishes, a skyline at dusk and a rooftop cocktail, at the end of the main shopping street. The natural first evening." },

      { id: "sh-xintiandi", tier: "S", event: "The lanes of Tianzifang 田子坊", area: "Xintiandi 新天地 and Huaihai Road 淮海路, with cocktails or karaoke after",
        link: "Tianzifang is about 1.5 km from Xintiandi, 20 to 25 minutes on foot or a short taxi.",
        cost: "No tickets; a cocktail $15 to $23 (CNY 100 to 150); karaoke about $11 to $19 each", level: "$",
        chips: [["Any day, Mondays too", "ok"], ["Busy on weekend afternoons", "warn"], ["Karaoke night", "ok"]],
        day: "Tianzifang in the late morning before the crowds (slip into the parallel lanes), lunch at Xintiandi, Huaihai Road's shops in the afternoon, then cocktails or the karaoke night.",
        shop: "Xintiandi's shikumen blocks and malls. On Huaihai Road: HAUS NOWHERE (798 to 812 Huaihai Zhong Lu), the art-filled store of the Korean eyewear label Gentle Monster with Tamburins and Nudake, free to enter; Songmont 山下有松 leather bags at No. 817; iAPM (shops to 23:00) and K11. Made-to-measure qipao at China Chapter, 135 South Maoming Road.",
        eat: "Shengjian buns in Tianzifang (about $2 for four), Din Tai Fung in Xintiandi's South Block, or Wu You Xian 屋有鲜 at 7 South Maoming Road (one Michelin star in 2025, about $20 a head). Specialty coffee here is $7 to $10.",
        drink: "Speak Low (579 Fuxing Middle Road), a three-floor speakeasy, $15 to $23 a cocktail, book ahead; or Highline's rooftop at 282 Middle Huaihai Road.",
        check: "Karaoke: a room for six is about $11 to $19 each for three hours before drinks. Haoledi 好乐迪 at 438 Huaihai Zhong Lu and Chun K 纯K at 618 Xujiahui Lu are close; stay with the mall chains.",
        why: "A full day of shops and cafes that rolls straight into the evening the group wants, cocktails or the one karaoke night, with designer flagships and Chinese labels along the way." },

      { id: "sh-wukang", tier: "S", event: "Columbia Circle 上生新所", area: "the walk along Wukang Road 武康路 and Anfu Road 安福路",
        link: "Columbia Circle is about 20 minutes on foot from Jiao Tong University station, where the walk begins; it ends about 3 km later at Changshu Road station.",
        cost: "Free to walk", level: "$",
        chips: [["Any day, Mondays too", "ok"], ["Not in steady rain", "warn"], ["Uneven pavements", ""]],
        day: "Columbia Circle from about 10:00 (the restored country club of the 1920s and 1930s, with its much-photographed pool and a Tsutaya bookshop), the walk past Wukang Mansion 武康大楼 from about 11:00 with lunch on the way, and Anfu Road's boutiques and cafes in the afternoon light.",
        shop: "Harmay's warehouse-style beauty store at 55 Wukang Road; the boutiques of Anfu Road (BM, Tagi phone cases, SMFK); Columbia Circle's shops; custom qipao studios close by, such as Renjian Yanhuo in a historic townhouse at No. 2, Alley 693 Xinhua Road.",
        eat: "Homes Shanghainese Restaurant at 47 Xinle Road for red-braised pork (about $18 a head); NO2 Coffee inside Columbia Circle.",
        check: "Streets, so nothing to book and no closed day. About 90 minutes of walking without stops, 3 to 4 hours at an easy pace; weekday mornings are quietest. Columbia Circle lists seasonal markets and concerts on its WeChat account.",
        why: "The photogenic French Concession streets, design shops and cafes the group asked for, in one easy walk that also works on a Monday." },

      { id: "sh-jingan", tier: "S", event: "Jing'an Temple 静安寺", area: "the West Nanjing Road 南京西路 malls and the Wujiang Road 吴江路 snack street",
        link: "Jing An Kerry Centre is across the road from the temple; West Nanjing Road station is one stop away on Line 2.",
        cost: "$7.50 (CNY 50) for the temple", level: "$",
        chips: [["Any day, Mondays too", "ok"], ["Good in rain", "ok"], ["Big malls", "ok"]],
        day: "The temple at 10:00 to 11:00 (weekday mornings are calmest), lunch in Kerry Centre or Sogo's Japanese food hall, the malls and the restored Zhangyuan 张园 lanes in the afternoon, then Wujiang Road's snacks from about 17:00.",
        shop: "Jing An Kerry Centre (10:00 to 22:00), Plaza 66 for luxury, HKRI Taikoo Hui, Sogo with its basement food hall, and Zhangyuan's restored shikumen lanes (public areas free).",
        eat: "Wujiang Road: the original Yang's fried dumplings, Nanxiang, Xibeilang barbecue and Jiayouhao wontons; snacks $1.50 to $3 (CNY 10 to 20).",
        drink: "LAGOM, a west-facing rooftop on the 6th floor of 105 Wanhangdu Road, just behind the temple, for sunset.",
        check: "The temple is open every day, 7:30 to 17:00 (last entry 16:30); no booking. Weekends are much busier.",
        why: "The strongest pure shopping day, with big malls that have everything, a golden temple at midday and a snack street at dusk. Open on Mondays and good in the rain." },

      { id: "sh-lujiazui", tier: "S", event: "The Shanghai Tower 上海中心 deck", area: "the IFC 国金中心 and Super Brand 正大广场 malls, and Flair's rooftop at sunset",
        link: "The tower, the IFC and Super Brand Mall are all within about 700 m of each other; Lujiazui is one stop from East Nanjing Road on Line 2.",
        cost: "Deck $27 (CNY 180), or a $6 coffee with the view at the 52nd-floor bookshop", level: "$$",
        chips: [["Clear days only", "warn"], ["Any day", "ok"], ["Book Flair's terrace", "warn"]],
        day: "The deck late in the morning, the malls after lunch, and Flair on the 58th floor of the Ritz-Carlton at sunset, looking straight across the river at the Bund.",
        shop: "IFC Mall (six floors of luxury brands and restaurants, Apple's flagship; 10:00 to 22:00) and Super Brand Mall (more than 1,000 brands and river views), with Haoledi karaoke on its 8th floor.",
        eat: "The malls' restaurants, or coffee at Duoyun Books 朵云书院 on the tower's 52nd floor.",
        drink: "Flair: $27 to $45 (CNY 180 to 300) a cocktail; the terrace needs a reservation.",
        check: "Check the forecast that morning: on overcast or rainy days the tops of the towers vanish and the decks show nothing. Queues for the deck can reach two hours. Bring the physical passport, which is checked at ticket collection and security.",
        why: "Epic views from above, the biggest malls in the city and its highest rooftop bar, all a few minutes apart. It depends on the weather, so save it for the first clear day." },

      { id: "sh-yuyuan", tier: "A", event: "Yu Garden 豫园, in costume if you like", area: "Yuyuan Bazaar 豫园商城",
        link: "The bazaar wraps around the garden; Yuyuan Garden station (Lines 10 and 14) is at the door.",
        cost: "$4.50 to $6 (CNY 30 to 40); costumes from $27, a shoot $84 to $117", level: "$",
        chips: [["Closed Mondays", "warn"], ["Hanfu option", ""], ["Expect to bargain", "warn"]],
        day: "At the garden gate by about 8:30, before the tour groups arrive around 10:00 (or a mid-morning costume shoot and the garden in costume), the bazaar for lunch and the afternoon, and stay for the lights after dark.",
        shop: "Silk, tea sets, paper-cuts, fans, calligraphy brushes and jade in the bazaar, where bargaining is expected; Yuyuan Old Street for traditional goods and Fashion Street for modern crafts, snacks and coffee.",
        eat: "Nanxiang Steam Bun Restaurant at 87 Yuyuan Road (about $14 a head) and Ningbo tangyuan, sweet or savoury.",
        check: "Garden Tuesday to Sunday from 8:30 or 9:00 (sources differ) to 16:30, last entry 16:00, closed Mondays; $6 (CNY 40) from April to June. Hanfu at Xiaocanglan Hanfu (3rd floor, 426 Fuzhou Road), booked on Trip.com by 15:00 the day before: the costume alone for 8 hours $27 (CNY 179), with makeup $67, with a one-hour shoot and 4 retouched photos $84, or with 6 retouched and 30 originals $117; a $45 (CNY 300) clothing deposit each; the garden ticket is extra. Decline tea-tasting invitations.",
        why: "The one classic garden set inside a snack and souvenir district, and the natural place for the costume shoot. It drops to A because the bazaar means haggling and one writer found it commercialised and chaotic." },

      { id: "sh-westbund", tier: "A", event: "A museum on the West Bund 西岸", area: "Taikoo Li Qiantan 前滩太古里",
        link: "Yunjin Road station (Line 11), by the West Bund Museum, is two stops from Oriental Sports Center, which links straight into the mall.",
        cost: "Long Museum $7.50 to $15 (CNY 50 to 100)", level: "$",
        chips: [["Closed Mondays", "warn"], ["Good in rain", "ok"]],
        day: "One museum on the riverside museum mile from about 11:00, lunch by the river, then the open-air mall at Qiantan for the afternoon.",
        shop: "Taikoo Li Qiantan (500 Dongyu Road): an open-air mall of corridors, courtyards and a central park, with Chinese and international brands.",
        eat: "The Long Museum's riverside restaurant and cafes; at Qiantan, % Arabica and Vesta Bistro.",
        check: "West Bund Museum (with the Centre Pompidou): Tuesday to Sunday, 10:00 to 17:00 by its own site (the city's list says 11:00 to 18:00), showing Imagine Reality from 17 December 2026 to 14 May 2027; price not found. Long Museum West Bund: Tuesday to Sunday 10:00 to 18:00, tickets $7.50 or $15 depending on the show. Pick one museum, not both.",
        why: "Art and design rank high for the group, the riverside is photogenic, and the mall carries the afternoon. It is a museum at heart and closed on Mondays, so A." },

      { id: "sh-m50", tier: "A", event: "The Jade Buddha Temple 玉佛寺", area: "M50's studios 莫干山路50号 and 1000 Trees 天安千树 on Suzhou Creek",
        link: "M50 is about 10 minutes from the temple and 2 minutes from 1000 Trees.",
        cost: "Temple $3 (CNY 20), plus $1.50 for the jade Buddha hall (a newer page reports entry free); M50 and 1000 Trees free", level: "$",
        chips: [["M50 closed Mondays", "warn"], ["Cover shoulders and knees", ""]],
        day: "The temple at 10:00, M50's galleries by 11:00 (some close for lunch), lunch at 1000 Trees, then the creekside walk; a 30-minute Suzhou Creek boat loop leaves from Changhua Road pier.",
        shop: "M50: more than 140 studios and galleries in a former wool mill, free, mostly 10:00 to 18:00. 1000 Trees: Heatherwick's planted mountain, 10:00 to 22:00, where the building and the river are the draw more than its few shops.",
        eat: "At 1000 Trees, a food hall on L5, Lao Wall Root hotpot on L6 and % Arabica; UNDEFINE coffee in M50.",
        check: "The temple is open daily 8:00 to 16:30; no photos inside the halls; no shorts, short skirts or sleeveless tops. Book the creek boat in the Youyou Suzhou Creek mini-program.",
        why: "Art studios and striking architecture by the water. A rather than S, because M50 is described as dated and 1000 Trees' shops as thin." },

      { id: "sh-zhujiajiao", tier: "A", event: "Zhujiajiao 朱家角 water town by boat", area: "its old-street shops and snacks",
        link: "Metro Line 17 from Hongqiao station to Zhujiajiao station, which is not beside the old town: finish by bus, taxi or on foot.",
        cost: "Streets free; a joint ticket for three sights $9 (CNY 60); boats extra", level: "$",
        chips: [["Half day", ""], ["Avoid weekends", "warn"], ["Not in rain", "warn"]],
        day: "Leave mid-morning, walk the main canal streets, take a boat before lunch and be back in the city by late afternoon (4 to 6 hours in town).",
        shop: "The old-street shops and snack stalls of the town itself.",
        eat: "Snacks along the canal streets; no restaurants there were checked.",
        check: "Nothing to book for the streets; the joint ticket's sights open 8:30 to 17:00. Do not buy a \"whole town\" ticket from touts near the entrance. Boat fares were not found. Avoid weekends and 3 to 5 April and 1 to 5 May.",
        why: "The group's boat day with friends, in the easiest canal town to reach from central Shanghai. One writer found it touristy and heavily restored. Choose this or Suzhou, not both." },

      { id: "sh-suzhou", tier: "A", event: "Suzhou 苏州 and the Humble Administrator's Garden 拙政园", area: "the canal street of Pingjiang Road 平江路",
        link: "Fast trains from Shanghai take as little as 15 minutes; Pingjiang Road is one Metro Line 6 stop from the garden.",
        cost: "Garden $12 (CNY 80); trains $6 to $16 return", level: "$",
        chips: [["Book the garden", "warn"], ["Avoid weekends", "warn"], ["Not in rain", "warn"]],
        day: "A morning train, the garden at opening or late morning, lunch, and the afternoon on Pingjiang Road, with a canal boat if wanted.",
        shop: "Pingjiang Road: 1.6 km of canal-side snack stalls, teahouses, cafes, silk and crafts, free and open all day.",
        eat: "Pingjiang's snacks: osmanthus jelly, rice balls in rice wine, meat mooncakes and pan-fried buns.",
        check: "Garden 7:30 to 17:30 from March to October (ticket checks end 17:00), booked ahead with a passport. More than 450 pairs of fast trains a day, second class $3 to $8 (CNY 21 to 52) each way. Suzhou Museum, by I.M. Pei, is next to the garden: free with a timed booking, closed Mondays.",
        why: "A famous garden and a canal street with real shopping: the easy, photogenic kind of day out. It uses the week's nature allowance, so choose it or Zhujiajiao." },

      { id: "sh-huanghe", tier: "A", event: "People's Square 人民广场's shops and a Huanghe Road 黄河路 food crawl", area: "the ERA acrobatics show 时空之旅",
        link: "Huanghe Road is 100 m from Xinzha Road station (Line 1, exit 5); Shanghai Circus World is 5 stops, about 11 minutes, further on Line 1 (exit 3).",
        cost: "The show is $57 (CNY 380) a seat in zones B and C, $87 (CNY 580) in zone A or $132 (CNY 880) for VIP; soup dumplings about $6 a head", level: "$$",
        chips: [["Evening", ""], ["No shows on Mondays", "warn"], ["Tickets cannot be refunded", "warn"]],
        day: "People's Square's shops from about 15:00, soup dumplings on Huanghe Road from 17:00 to 18:30, then Line 1 to the 19:30 show: 60 minutes from Tuesday to Saturday, or 100 minutes with a 10-minute interval on Sundays and holidays. Weekends and holidays add a 14:00 show.",
        shop: "Raffles City (People's Square, exit 15) and the Hong Kong Shopping Center, an underground street of small shops in the station passages.",
        eat: "Jia Jia Tang Bao at 127 Huanghe Road (soup dumplings, about $6 a head) and Yang's fried dumplings at No. 97.",
        check: "Buy all six seats in one order: the venue picks the seats but keeps one order together, and fills zone B before C at the same price. No ID is needed, and tickets cannot be changed or refunded. There are no shows on Mondays except holiday Mondays, and in December 2026 none on Wednesdays either. Spring 2027 is not on sale yet: the venue was selling only to the end of February when checked. Prices are December 2026 face values; the venue's own sites tag a 5 to 12% discount.",
        why: "A food crawl and a seated show make the relaxed evening the group asked for, and it works in the rain. A rather than S because it fills an evening rather than a day, and the show costs about $57 a seat." },

      { id: "sh-fabric", tier: "B", event: "The South Bund Fabric Market 南外滩轻纺面料市场", area: "the Power Station of Art 上海当代艺术博物馆",
        link: "The market is 5 minutes from Nanpu Bridge station (Line 4, exit 3); the museum is one stop on and about 15 minutes' walk from South Xizang Road station.",
        cost: "A qipao from $150, a suit $300 to $600; the museum is free", level: "$",
        chips: [["Order on day 1 or 2", "warn"], ["Museum closed Mondays", "warn"], ["Bargaining, cash", "warn"]],
        day: "Order clothes from about 9:30 (the market is open 9:00 to 18:00 every day), then the museum after lunch (Tuesday to Sunday, 11:00 to 19:00), with a fitting a few days later.",
        shop: "Made-to-measure suits, shirts and qipao; Bowang Qipao 博旺旗袍 is inside, at Room 185 on the 1st floor. Cash is still common, and there are ATMs.",
        eat: "Nothing near the market or the museum was checked.",
        check: "Clothes usually take six to seven days, so order on the first or second day in Shanghai and expect at least one fitting midway; many shops also offer an express service.",
        why: "Worth it only for anyone who wants clothes made, and it means haggling and two return visits." },

      { id: "sh-museumeast", tier: "B", event: "Shanghai Museum East 上海博物馆东馆", area: "the Flower & Wood City 花木时光里 mall",
        link: "The mall is reached through the museum's South Entrance.",
        cost: "Free", level: "$",
        chips: [["Rainy-day card", "ok"], ["Open on Mondays", "ok"], ["Closed Tuesdays", "warn"]],
        day: "The museum from 10:30 to about 14:00 (start with the 3rd-floor ceramics), lunch at the mall, then back on Line 2.",
        shop: "Flower & Wood City's shops. Skip AP Plaza at Sci-Tech Museum station, a market of fakes full of touts.",
        eat: "Flower & Wood City.",
        check: "10:00 to 18:00, last entry 17:00, closed Tuesdays; free walk-in with the original passport through the B1 East Gate. Crowds thin after about 14:30. Line 2 to Sci-Tech Museum, exit 8, then about 700 m on foot.",
        why: "China's great collections in a new building, free, but the group is not keen on big museums; keep it for a wet day." },

      { id: "sh-qipu", tier: "B", event: "The Qipu Road 七浦路 clothing market", area: "the North Bund 北外滩 and the Zhapu Road 乍浦路 food street",
        link: "Tiantong Road station (Line 10) is 5 minutes from the market and 500 m from Zhapu Road.",
        cost: "No tickets", level: "$",
        chips: [["Bargaining", "warn"], ["Crowded", "warn"]],
        day: "The market late in the morning (it closes at 18:00), the North Bund in the afternoon, and dinner on Zhapu Road.",
        shop: "Floors of cheap wholesale clothing, with heavy crowds and aggressive bargaining.",
        eat: "Zhapu Road, the oldest and cheapest of the city's food streets: Yongxiang roast goose and others.",
        check: "The market is open daily, 8:00 to 18:00. Rockbund Art Museum nearby opens Wednesday to Sunday, 11:00 to 20:00.",
        why: "A market for bargain hunters who like to haggle, which this group does not, and no saved page judges its quality." },

      { id: "sh-gucun", tier: "B", event: "Cherry blossoms at Gucun Park 顾村公园", area: "the Shanghai University night market 上海大学夜市",
        link: "Both are far out in Baoshan; the night market is about 30 minutes by metro from Jing'an, plus a 15-minute walk.",
        cost: "Park $1.50 to $3 (CNY 10 to 20); night market under $15", level: "$",
        chips: [["Late March to early April only", "warn"], ["Far out", "warn"]],
        day: "The park from mid-afternoon into dusk among more than 16,000 cherry trees, then the night market from about 18:30 for crayfish and beer at outdoor tables.",
        shop: "The festival's own night market, with light shows; the university night market, by its west gate, is two markets in one.",
        eat: "Crayfish and beer at the night market, under $15 a head.",
        check: "In 2026 the festival ran from 9 March to 9 April, with night viewing and a night market of its own; 2027 dates are not out, and a mid-April visit would likely miss the blossom.",
        why: "Blossoms are the easy kind of nature and festivals count when the dates line up, but this only works in late March or early April, and both stops are far out." }
    ], avoid: [
      "A Monday built on a sight that closes on Mondays: Yu Garden, the People's Square museum, the Power Station of Art, the West Bund and Long museums, M50, Suzhou Museum and the ERA acrobatics show. Shanghai Museum East closes on Tuesdays instead. Monday cards: the Bund, Wukang Road, Jing'an and West Nanjing Road, Tianzifang and Xintiandi, and Lujiazui.",
      "The Shanghai Tower, or any observation deck, on an overcast or rainy day: the tops disappear.",
      "Two art districts on one day (M50, the West Bund, the Power Station of Art): pick one.",
      "The Bund on national-holiday evenings, 3 to 5 April and 1 to 5 May 2027, when crowd control closes crossings and exits.",
      "The fabric market late in the stay: order on the first or second day.",
      "Tea-tasting invitations around Yuyuan and East Nanjing Road: the bill can run to thousands of yuan.",
      "AP Plaza as a shopping stop: a market of fakes with touts.",
      "Tianzifang on weekend or holiday afternoons.",
      "Suzhou and Zhujiajiao in the same week.",
      "Booking ERA before plans are firm: tickets cannot be changed or refunded."
    ] },

    /* Hong Kong (path E, all six for the first week): ranked in the main thread on 3 December 2026 from
       research_notes/.../hong_kong_sights_shopping_food.md, sections 1 to 7 (every fact cited to a saved page there).
       Dollar figures at HK$7.833 to the dollar; 2026 prices stand in for April 2027. */
    hongkong: { lang: "zh-Hant", cards: [
      { id: "hk-central", tier: "S", event: "Man Mo Temple 文武廟", area: "Old Town Central: Cat Street, PMQ 元創方, Tai Kwun 大館 and SoHo, with cocktails after",
        link: "Man Mo Temple is 6 minutes on foot from Sheung Wan station (Exit A2), Cat Street 7 minutes and PMQ 9 minutes from the same exit; Tai Kwun is 7 minutes from Central station (Exit D2) and Lan Kwai Fong 4.",
        cost: "Free: the temple, PMQ and Tai Kwun charge nothing to enter; a cocktail at the best bars is $19 to $25 (HK$150 to HK$195)", level: "$",
        chips: [["Any day", "ok"], ["PMQ's shops open at noon", "warn"], ["Steep lanes and steps", ""]],
        day: "Man Mo Temple from about 11:00, under its hanging incense coils, then the antiques of Cat Street and lunch; PMQ's designer studios once they open at 12:00, Tai Kwun's courtyards and galleries through the afternoon, down the stone steps of Pottinger Street to the Li Yuen Street lanes, then dinner and drinks in SoHo or Lan Kwai Fong.",
        shop: "PMQ's local designer studios (shops 12:00 to 19:00, cafes from 09:00); antiques and curios on Cat Street 摩羅上街; galleries and cafes on Tai Ping Shan Street; Tai Kwun, free, 08:00 to 23:00; and the Li Yuen Street 利源東街 lanes for cheap clothes and bags, 3 minutes from Central station (Exit C).",
        eat: "Lin Heung 蓮香樓, the trolley dim sum hall now at 249 to 253 Des Voeux Road Central, $15 to $26 a head at shared tables; milk tea at Lan Fong Yuen and egg tarts from Tai Cheong Bakery; Sing Kee, one of the last licensed dai pai dong street kitchens, for dinner.",
        drink: "Bar Leone, No. 3 on Asia's 50 Best Bars 2026 (walk-in only, about $19 a head), and Argo at the Four Seasons, No. 37 ($23 to $25 a cocktail plus 10%), which takes bookings. With six, book Argo first and try a walk-in bar second.",
        check: "Nothing to book but a bar for six. Tai Kwun's JC Contemporary gallery closes on Mondays; the rest of the compound stays open. Man Mo's hours (08:00 to 18:00) and free entry come from two guides, not the temple itself.",
        why: "The best-connected pairing in the city: a temple, antiques, designer studios, a free art compound and some of Asia's best bars within a few minutes' walk. Art, design, cafes and cocktails are all on the group's list." },

      { id: "hk-tst", tier: "S", event: "Dim sum on a red-sail junk 張保仔號", area: "the Tsim Sha Tsui harbour malls and Temple Street Night Market 廟街",
        link: "The junk sails from Tsim Sha Tsui Pier 1 at 13:15 and is back at 14:30; Harbour City and K11 MUSEA are on the same Tsim Sha Tsui waterfront, and Temple Street is 4 minutes from Jordan station (Exit D), one stop up the line.",
        cost: "The dim sum cruise is $51 (HK$399) with a drink; the daytime cruise without food $18 (HK$138); the Star Ferry across the harbour under $1", level: "$$",
        chips: [["Good on arrival day", "ok"], ["Malls good in rain", "ok"], ["Cruises cancelled in storms", "warn"]],
        day: "Aqua Luna's 75-minute dim sum cruise at 13:15, out to the old fishing village of Lei Yue Mun and back, then the harbour malls through the afternoon, the Avenue of Stars at dusk, and Temple Street from about 19:00, when the night market is busiest.",
        shop: "Harbour City 海港城, over 450 shops beside the Star Ferry, and the Canton Road flagships; K11 MUSEA, an art-themed mall of over 250 stores (both 10:00 to 22:00); 1881 Heritage; then Temple Street's stalls (14:00 to 23:00) for souvenirs and fortune tellers.",
        eat: "Dim sum on board, by Dim Sum Library. At night, the Woosung Street cooked-food stalls beside Temple Street, $10 to $23 (HK$80 to HK$180) a head, or Ho Ho Chak (Teochew) and Siaw (Thai), both new on the 2026 Bib Gourmand list.",
        drink: "DarkSide at the Rosewood for live jazz, $23 to $24 a cocktail plus 10%, which takes bookings; aqua spirit bar, 17 floors up on Middle Road with the harbour below, walk-in, cocktails $18 to $21 (HK$138 to HK$168) plus 10%, or $13 (HK$98) in its Sunset Hour, 15:00 to 19:00 from Sunday to Friday; eyebar on the 30th floor of iSQUARE, $19 to $24 a cocktail; or Ned Kelly's Last Stand, with a house band every night.",
        check: "Book the cruise online: tickets cannot be refunded but can be moved once, free, at least 12 hours ahead; sailings are cancelled at typhoon signal 3 or a Red Rainstorm Warning. These are December fares; April's are not out. The 20:00 harbour light show ended in November 2026. Lockers at Harbour City cost HK$20 to HK$40 for 2 hours.",
        why: "A harbour moment, the biggest malls in the city and the night market the organizer calls really fun, on one shore and one metro stop apart. Easy enough for the day the flight lands." },

      { id: "hk-ngongping", tier: "S", event: "The Ngong Ping 360 昂坪360 cable car to the Big Buddha 天壇大佛", area: "Citygate Outlets 東薈城 at the foot of the line",
        link: "The cable car leaves 5 minutes from Tung Chung station (Exit B), about 30 minutes from Hong Kong station; Citygate Outlets is at Exit C of the same station.",
        cost: "$38 (HK$295) return in a standard cabin or $47 (HK$365) in a glass-floored crystal cabin; no charge is shown for the Buddha or Po Lin Monastery", level: "$$",
        chips: [["Busiest at weekends", "warn"], ["Stops in storms", "warn"], ["Good on the last day", "ok"]],
        day: "Ride up at the 10:00 opening on a weekday (25 minutes, 5.7 km), see the Big Buddha and Po Lin Monastery 寶蓮禪寺, lunch at the monastery's vegetarian kitchen, and ride down by mid-afternoon for the outlets. Add Tai O 大澳 fishing village (bus 21, about 15 minutes each way) only for a full day. The Buddha closes at 17:30.",
        shop: "Citygate Outlets: over 150 brands at discount and over 40 places to eat, 10:00 to 22:00.",
        eat: "Po Lin Monastery's vegetarian kitchen, 11:30 to 16:30 (set dishes sized to the table; price not shown), or Citygate's restaurants.",
        check: "Book online up to 14 days ahead; web tickets are for a fixed date and cannot be refunded unless the line is suspended for weather. Hours 10:00 to 18:00 on weekdays and 9:00 to 18:30 at weekends. Bags over 48 x 34 x 23 cm or 4 kg cannot ride in the cabin; left luggage is HK$100 ($13) a piece. On the last day, buses S1 and S64 run from Citygate to the airport in about 10 minutes.",
        why: "The week's easy nature: a long glide up to a giant bronze Buddha with no climbing to speak of, and a big outlet mall at the bottom, near the airport." },

      { id: "hk-causeway", tier: "S", event: "A qipao photo shoot 旗袍", area: "the Causeway Bay malls, and on Wednesday the Happy Valley night races 跑馬地",
        link: "Lung Sheung 瓏裳旗袍 is at 47 Sharp Street East in Causeway Bay; the station's exits lead straight into SOGO and Times Square; on race nights the trams run round to the racecourse.",
        cost: "Rental of a qipao, or a Tang suit for men, from $45; $156 (HK$1,223) with makeup and a 30-minute shoot. Race-night entry is free for visitors with a passport", level: "$$",
        chips: [["Wednesday: night races", "ok"], ["Malls good in rain", "ok"], ["Book the shoot a day ahead", "warn"]],
        day: "The shoot around noon, or the Noonday Gun fired at 12:00 by the harbour (6 minutes from Exit D1); lunch in Hysan Place, the malls through the afternoon with a coffee in Tai Hang 大坑; then on a Wednesday the races, where gates open two hours before the first race at 18:40 or 19:10 and racing runs to about 23:00.",
        shop: "Times Square 時代廣場, SOGO 崇光 with its Japanese food hall in the basement, Hysan Place's 17 floors, the six Lee Gardens 利園 malls, and Jardine's Crescent for cheap basics; Lee Tung Avenue 利東街 in Wan Chai is next door. SOGO is open 10:00 to 22:00 every day; Hysan Place and Lee Gardens to 22:00, or 23:00 on Friday, Saturday and the eve of a holiday.",
        eat: "Ho Hung Kee 何洪記 on the 12th floor of Hysan Place, one Michelin star, $11 to $23 a head (expect a queue); Bing Kee's milk tea in Tai Hang; food stalls and bars at the racecourse.",
        drink: "At the races, the Beer Garden by the track has a live band; Wednesday 14 April 2027 is a Racing With Rugby party night, three days after the Sevens. On other nights, The Wanch in Wan Chai has live music and no cover charge.",
        check: "Book the shoot by WhatsApp a day ahead; rental needs a refundable HK$500 deposit for each garment. 20s 貳拾年華 in Central, from $36, stocks men's sizes and takes group bookings. No hanfu rental was found. At the races everyone must be 18 or over; free entry is at Gate G with a passport; no flip-flops or plastic shoes.",
        why: "Big malls, the costume shoot the group asked about and, on the Wednesday, the city's liveliest free night out. Without the races it is still a strong mall day." },

      { id: "hk-snoopy", tier: "S", event: "Snoopy's World 史諾比開心世界 at Sha Tin", area: "the Chiikawa shop 吉伊卡哇 and the Mong Kok markets 旺角",
        link: "Snoopy's World is 3 minutes from Sha Tin station (Exit A). Mong Kok East, under the MOKO mall and its Chiikawa shop, is three stops down the same East Rail line; the Ladies' Market is by Mong Kok station (Exit E2 or D3).",
        cost: "Free: no charge is shown for Snoopy's World or its canoe ride, and the Chiikawa shop has no entry fee", level: "$",
        chips: [["Any day", "ok"], ["Markets best after 16:00", "ok"], ["Busier at weekends", "warn"]],
        day: "New Town Plaza from late morning for Snoopy's World (11:00 to 19:00; the free canoe ride from 12:00), lunch in the mall, then three stops to Mong Kok East for the Chiikawa shop; Sneakers Street and the Flower and Goldfish Markets in the afternoon, and the Ladies' Market from 16:00, when Tung Choi Street closes to cars.",
        shop: "New Town Plaza 新城市廣場, Sha Tin's big mall; CHIIKAWA SHOP at MOKO 新世紀廣場, Hong Kong's first permanent Chiikawa store, with Hong Kong-only items on the station level (10:00 to 21:00) and a changing theme upstairs; the Ladies' Market 女人街 (12:00 to 23:00), Sneakers Street 波鞋街 (about 11:00 to 22:00) and Langham Place 朗豪坊 (10:30 to 22:30).",
        eat: "Kam Wah Cafe for a pineapple bun with butter; Mui Kee, an air-conditioned dai pai dong; or Chiikawa Ramen Buta, the character ramen chain's first branch outside Japan, booked solid when it opened in Mong Kok in August 2025.",
        drink: "The karaoke night fits here: Red MR 紅人派對, opposite Langham Place and open 12:00 to 04:00, charges $27 (HK$209) a head from Sunday to Thursday or $31 (HK$239) on Friday and Saturday for 3 hours between 17:00 and 23:00, two drinks included, plus 10%. Book by phone or WhatsApp and ask for a room with English songs; Neway 新維 nearby costs about the same.",
        check: "When the shop opened in April 2026, entry needed a timed booking on KKday, and its upstairs Chiikawa Clinic zone (to 12 January 2027) is booked on Klook in slots of two, so check the April 2027 rules a few weeks ahead. Snoopy's World is calmer on weekday mornings.",
        why: "The group's two characters in one day, a big mall and the street markets, with nothing to pay to get in." },

      { id: "hk-peak", tier: "A", event: "The Peak Tram 山頂纜車 after dark", then: "after", area: "a day in the Central malls and lanes 中環",
        link: "The lower terminus on Garden Road is 10 to 15 minutes on foot from Central station (Exit J2); the ifc mall sits on Hong Kong station, and Li Yuen Street is 3 minutes from Central's Exit C.",
        cost: "$20 (HK$155) for the Night Special Combo, the tram both ways and the Sky Terrace 428 deck with the first ride after 19:00; the tram alone is $15 (HK$116) return", level: "$",
        chips: [["Clear evenings only", "warn"], ["Long afternoon queues", "warn"], ["Any day", "ok"]],
        day: "Central from late morning: the ifc and Landmark malls, Pottinger Street and the Li Yuen Street lanes, dim sum at City Hall Maxim's Palace; then up the Peak after 19:00, when the operator says the crowds have thinned, for the harbour and both shores lit up below. The flat, paved Lugard Road path is the tourism board's pick for night views. The last tram down is at 23:00.",
        shop: "ifc mall, joined to the Airport Express at Hong Kong station; The Landmark; Li Yuen Street East and West for cheap clothes and bags; the Peak Galleria and Peak Tower at the top.",
        eat: "City Hall Maxim's Palace 大會堂美心皇宮, a harbour-view dim sum hall, $26 to $45 a head, with trolleys at weekend lunch only (arrive early and queue); Tsim Chai Kee's wonton noodles at 98 Wellington Street.",
        drink: "Back in Central after the tram: Argo or Bar Leone (see the Old Town Central card), or the bars of Lan Kwai Fong, 4 minutes from Exit D2.",
        check: "No booking needed: buy at the terminus, or online for the same day up to 30 days ahead (package tickets cannot be refunded or moved). Haze can hide the view, so check the sky first. The deck closes at once under a Black Rainstorm or typhoon signal 8. There is no left luggage at the tram or the tower.",
        why: "The city's best view, quieter at night than in the afternoon, with Central's malls for the day. A, not S, because the shopping half overlaps the Old Town Central card." },

      { id: "hk-ssp", tier: "A", event: "A lunch crawl in Sham Shui Po 深水埗", area: "its fabric, leather and craft streets, and the Flower Market 花墟",
        link: "Most stops are 1 to 8 minutes from the exits of Sham Shui Po station; Prince Edward, for the Flower Market, is the next stop south on the same line.",
        cost: "Free to wander; dim sum at Tim Ho Wan is $13 to $20 a head; a guided food tour is $98 (HK$770)", level: "$",
        chips: [["Guided tour Tue, Thu, Sat", ""], ["Haggling expected on Apliu Street", "warn"], ["Check stall hours before a Sunday", "warn"]],
        day: "Tim Ho Wan, open from 08:00, ahead of the lunch queue, then tofu pudding at Kung Wo and wonton noodles at Lau Sum Kee; the fabric market, the beads and trims of Yu Chau Street and Tai Nan Street's leather workshops and cafes in the afternoon, and the Flower Market at Prince Edward on the way back.",
        shop: "The fabric market at 269 Tung Chau Street (over 50 stalls); Yu Chau Street's beads and trims; Tai Nan Street 大南街's leather and craft workshops; the Golden Computer Arcade; Apliu Street 鴨寮街's electronics and odds and ends, where haggling is expected.",
        eat: "Tim Ho Wan 添好運 at 9 to 11 Fuk Wing Street ($13 to $20, queues); Lau Sum Kee 劉森記 at 82 Fuk Wing Street; Kung Wo 公和荳品廠's tofu pudding at 118 Pei Ho Street, 1 minute from Exit B2; the Oi Man Sang 愛文生 dai pai dong for dinner.",
        check: "Hong Kong Foodie Tasting Tours runs a Sham Shui Po tour at 09:00 on Tuesdays, Thursdays and Saturdays, $98 a person. Most stall hours here were not captured, so check before planning a Sunday.",
        why: "The cheapest famous food in the city and streets made for browsing. There is no ticketed sight, so lunch is the event; A rather than S because the shopping is crafts and gadgets, not fashion, and some of it means haggling." },

      { id: "hk-wongtaisin", tier: "A", event: "Wong Tai Sin Temple 黃大仙祠 and Nan Lian Garden 南蓮園池", area: "Kai Tak 啟德 and the Thai food of Kowloon City 九龍城",
        link: "The temple is 3 minutes from Wong Tai Sin station (Exit B2); Chi Lin Nunnery and Nan Lian Garden are at Diamond Hill (Exit C2), the next stop. From Diamond Hill the Tuen Ma line runs one stop to Kai Tak and two to Sung Wong Toi, 8 minutes from the Kowloon Walled City Park (Exit B3).",
        cost: "Free: no admission is charged or shown at the temple, the nunnery or the garden", level: "$",
        chips: [["Temples close at 16:30", "warn"], ["Any day", "ok"], ["Garden busy at weekend openings", ""]],
        day: "Wong Tai Sin Temple at about 10:00, with its fortune-stick stalls; one stop to Chi Lin Nunnery 志蓮淨苑 and Nan Lian Garden for late morning and a vegetarian lunch; then Kai Tak's AIRSIDE mall and Kowloon City's Thai restaurants, with the Walled City Park, in the afternoon.",
        shop: "AIRSIDE at Kai Tak station (Exit C); Plaza Hollywood, the mall built into Diamond Hill station.",
        eat: "Chi Lin Vegetarian in Nan Lian Garden, lunch 12:00 to 15:00 on weekdays (to 15:30 at weekends; book on +852 3658 9388); Thai and Chiu Chow food around Kowloon City and its market's cooked-food centre.",
        check: "The temple opens 7:30 to 16:30 and the nunnery 9:00 to 16:30, so arrive by 15:30 at the latest; the nunnery shuts at typhoon signal 3 or a Black Rainstorm. Nan Lian hands out free timed tickets when crowds build at opening, mostly at weekends. The temple's Yue Lao Hall is closed for building work.",
        why: "The most photogenic temples and garden in the city, all free, with a new mall and a food district a stop or two away. A rather than S because the afternoon is lighter on shopping." },

      { id: "hk-saikung", tier: "A", event: "A boat trip round the Sai Kung islands 西貢", area: "Sai Kung town's seafood street",
        link: "Green minibus 1A from Choi Hung station (Exit C2) runs to the bus terminus beside Sai Kung pier, where the boats leave; no metro line reaches the town.",
        cost: "The guided island tour is $61 (HK$480); a kaito boat to Sharp Island or Yim Tin Tsai is at most $3 to $4.50 each way; the minibus $1.40", level: "$$",
        chips: [["Sunday: guided tour", "ok"], ["No Yim Tin Tsai boat on Mondays", "warn"], ["Calm weather only", "warn"]],
        day: "The minibus out in the late morning and a seafood lunch by the water; on a Sunday the 2-hour island tour at 14:00 (Yim Tin Tsai 鹽田梓's salt pans and chapel, about 30 minutes ashore on Sharp Island 橋咀洲, a sea arch and the High Island Reservoir dam), then the waterfront before the minibus back. On other days, a kaito to Sharp Island (about 15 minutes), or the ferry to Yim Tin Tsai, Tuesday to Sunday, first boat 10:00, last back 17:00.",
        shop: "A town stroll more than a shopping day: the restaurants and cafes of Yi Chun Street and Man Nin Street.",
        eat: "Seafood Street: pick from the tanks or let the chef choose; Chuen Kee is one of the Michelin-recommended names. Prices were not captured.",
        check: "The R2G Sai Kung Island Hopping Tour runs on Sundays only, at 14:00, for 6 to 15 people, booked by phone or WhatsApp with Eco Travel (+852 3105 0767), so the six can fill it alone. Boats run only in calm weather. Sharp Island's sandbar walk is passable only at low tide.",
        why: "The week's boat day: islands, rock arches and seafood with no hiking. A rather than S because it depends on the weather and has little shopping." },

      { id: "hk-macau", tier: "A", event: "A day in Macau 澳門", area: "the old town, Taipa Village 氹仔 and the Cotai malls 路氹",
        link: "Ferries leave the Shun Tak Centre above Sheung Wan station for the hour's crossing: TurboJET to the Outer Harbour, nearest the old town, and Cotai Water Jet back from Taipa, by the malls, with sailings until 23:59.",
        cost: "Ferries $49 to $58 (HK$384 to HK$454) return; one way is $25 on weekdays, $27 at weekends and $31 at night", level: "$$",
        chips: [["Passports both ways", "warn"], ["Weekdays cheaper", "ok"], ["Cotai half good in rain", "ok"]],
        day: "The 09:00 or 10:00 TurboJET, a short ride to Senado Square, the Ruins of St. Paul's and the snack shops of Rua de São Paulo, lunch at Nam Ping; Taipa Village's pork chop buns and almond cookies in the afternoon, the covered walkway (10 to 15 minutes) to the Cotai malls, then the water jet home from Taipa.",
        shop: "Rua de São Paulo's snack and souvenir shops; Rua do Cunha in Taipa Village; the Venetian's Grand Canal Shoppes, The Londoner, The Parisian and the Shoppes at Four Seasons in Cotai.",
        eat: "Nam Ping for milk tea and an omelette sandwich; egg tarts at Koi Kei or Margaret's Café e Nata; the pork chop bun at Tai Lei Loi Kee; Portuguese dinner in Taipa Village at O Pinóquio or O Galo (book ahead).",
        check: "Board 30 minutes before sailing; one booking takes up to six return tickets; book returns a day or two ahead at weekends, and avoid 1 to 5 May. Hong Kong dollars are accepted in Macau, but patacas are not taken back in Hong Kong. The US rates Macau Level 3, Reconsider travel, and asks for a passport valid 90 days beyond leaving. Rough seas make the ferry pitch.",
        why: "A second city in a day, with the snacks and shopping the group likes; A rather than S because it is a long day with passport checks both ways." },

      { id: "hk-westk", tier: "B", event: "M+, the museum of design and visual culture", area: "the West Kowloon harbourfront 西九文化區 and the ELEMENTS mall 圓方",
        link: "M+ is 10 to 15 minutes on foot from Kowloon station (Exit C1 or D1) through ELEMENTS, which sits under the ICC tower; the WestK ferry from Central Pier 9 takes about 8 minutes.",
        cost: "M+ $24 (HK$190), with its roof garden and lower floors free; the Palace Museum next door $9 (HK$70), or $19 (HK$150) with its Silk Roads exhibition, open to 5 May 2027", level: "$",
        chips: [["M+ closed Mondays", "warn"], ["Palace Museum closed Tuesdays", "warn"], ["Good in rain", "ok"], ["Friday: open to 22:00", "ok"]],
        day: "M+ from late morning, lunch, the harbourfront park and promenade in the afternoon, ELEMENTS on the way back, and on a Friday sunset and a drink at OZONE, 118 floors up the ICC.",
        shop: "ELEMENTS 圓方, the mall over Kowloon station, under the ICC.",
        eat: "Tin Lung Heen's dim sum on the 102nd floor of the Ritz-Carlton, with portions sized to the party (book; price not captured).",
        drink: "OZONE, on the 118th floor of the ICC: cocktails from $27 (HK$208) plus 10%, with a minimum spend of $26 (HK$200) a person indoors or $64 (HK$500) on the terrace. Smart casual: no sportswear or flip-flops, and long trousers for men after 21:00.",
        check: "Buy Palace Museum tickets before going: they are timed, and same-day tickets are sold only while they last. Both stay open late on Fridays (M+ to 22:00, the Palace Museum to 20:00). Bags bigger than 30 x 42 x 10 cm go in lockers at M+.",
        why: "The group is not keen on big museums, but M+ is about design and pairs with a waterfront park and a rooftop bar. The rainy-day card." },

      { id: "hk-stanley", tier: "B", event: "The Stanley waterfront 赤柱 and Murray House", area: "Stanley Market",
        link: "Buses from Exchange Square in Central take 35 to 45 minutes over the island; at weekends Aqua Luna's junk sails to Stanley from Central Pier 9 or Tsim Sha Tsui Pier 1.",
        cost: "Free to wander; Aqua Luna's weekend Stanley cruise is $42 (HK$330)", level: "$",
        chips: [["Daytime only", "warn"], ["Not in rain", "warn"], ["Weekend junk to Stanley", "ok"]],
        day: "The bus to Stanley at about 11:00, Murray House, the Tin Hau Temple and the waterfront, lunch by the sea, then the market through the afternoon, and back to town by early evening.",
        shop: "Stanley Market 赤柱市場 (about 10:00 to 18:30): souvenirs, Chinese-style clothes, art and Western sizes.",
        check: "Do not start late: the market closes about 18:30 and the bus takes 35 to 45 minutes each way; the last 6X from Central leaves at 19:45 (19:30 on Sundays and holidays). Food in Stanley was not researched.",
        why: "A pleasant seaside half day with a souvenir market, but a long ride for shopping that Mong Kok and Temple Street do better." },

      { id: "hk-islands", tier: "B", event: "A ferry to Lamma 南丫島 for a seafood lunch", area: "the village lanes of Yung Shue Wan 榕樹灣",
        link: "Ferries leave Central Pier 4, five minutes from Hong Kong station, for 30 to 40 minutes on the water; Rainbow Seafood at Sok Kwu Wan 索罟灣 runs a free ferry for its diners from Central and Tsim Sha Tsui.",
        cost: "Ferries $3.20 to $5.60 (HK$24.90 to HK$43.50) each way, or nothing on Rainbow's diners' ferry; the meal price was not captured", level: "$",
        chips: [["Weekdays cheaper", "ok"], ["Not in heavy rain", "warn"], ["Few Sok Kwu Wan sailings", "warn"]],
        day: "Rainbow's free ferry out to Sok Kwu Wan, a long seafood lunch by the water, and a public ferry home (16:05, 17:35, 19:35, 21:05 or 22:40); or a late-morning ferry to Yung Shue Wan for the village first.",
        shop: "Little shopping: this is the week's slow lunch on the water.",
        eat: "Rainbow Seafood Restaurant at Sok Kwu Wan.",
        check: "Only about 11 public sailings a day run each way to Sok Kwu Wan, and fares are about 40% higher on Sundays and holidays. Cheung Chau 長洲 is the alternative: ferries twice an hour from Central Pier 5 (40 or 60 minutes), Seafood Street by the pier, and fishball and mango mochi stalls; its Bun Festival runs 10 to 14 May 2027, with the parade on Thursday 13 May.",
        why: "A lazy day on the water with seafood. B because the Sai Kung card does the boat day better, and one boat day is enough for the week." },

      { id: "hk-dimsum-class", tier: "B", event: "The Peninsula 半島酒店's dim sum class", area: "Canton Road 廣東道 and Harbour City",
        link: "The Peninsula is on Salisbury Road in Tsim Sha Tsui, on the same shore as the Canton Road flagships and Harbour City.",
        cost: "$342 each, with lunch at Spring Moon 嘉麟樓", level: "$$$",
        chips: [["Weekdays only", "warn"], ["Two to six people", "ok"], ["Good in rain", "ok"]],
        day: "The class and lunch at Spring Moon, then the Canton Road flagships and Harbour City in the afternoon.",
        shop: "Canton Road's luxury flagships; Harbour City 海港城, over 450 shops; 1881 Heritage.",
        check: "Monday to Friday, for two to six people, so the six fill one class.",
        why: "A hands-on food morning in a famous hotel, but expensive, and the junk-cruise card already covers the Tsim Sha Tsui shopping." }
    ], avoid: [
      "An evening built around A Symphony of Lights: the 20:00 harbour light show ended on 18 November 2026, and the new shows promised for 2027 have no details yet.",
      "Sky100, the ICC observation deck: closed for a major renovation, with no reopening date. The Peak is the view, and OZONE the drink with a view.",
      "11 SKIES at the airport as a shopping stop: it is due to open in stages only between late 2028 and 2029.",
      "Theme parks (Hong Kong Disneyland, Ocean Park) and hikes such as Dragon's Back: the group ruled them out.",
      "PMQ before noon, the Ladies' Market in the morning and Temple Street by day: the studios and stalls are not open yet.",
      "M+ on a Monday, the Palace Museum on a Tuesday, and Wong Tai Sin or Chi Lin Nunnery after 16:30.",
      "A boat to Yim Tin Tsai on a Monday: it does not run.",
      "The cable car with suitcases: bags over 48 x 34 x 23 cm or 4 kg are refused at the cabin.",
      "A walk-in cocktail bar (Bar Leone, Quinary or Mius) as the first stop for six: book Argo, The Aubrey, DarkSide or The Savory Project first.",
      "Trolley dim sum at City Hall Maxim's Palace on a weekday: the trolleys run at weekend lunch only.",
      "Stanley in the late afternoon or evening: the market closes about 18:30.",
      "The Peak, Ngong Ping 360, West Kowloon and Macau on the mainland Labour Day holiday, 1 to 5 May 2027, if the trip moves to May."
    ] }
  },

  /* Maps, drawn to scale from longitude and latitude by app.js. box: west, north, east, south edges.
     Pin positions are the research grid of [stay section 4] converted to degrees (they sit on the stations
     the notes name); ring roads, lakes, parks and the palace are simplified outlines for orientation.
     kind: base (where to stay), shop (wander and shop), sight. lab: side for the pin's name (r, l, t, b)
     and optional gap. Pins beyond the box are drawn from "off" at the edge; at is [x, y] in map pixels.
     Distances off the map are straight-line from the Forbidden City, except the Great Wall (by road). */
  maps: { beijing: {
    label: "Map of central Beijing drawn to scale, with the places to stay, shop and see",
    box: [116.300, 39.975, 116.475, 39.850],
    shapes: [
      { t: "ring", w: 116.309, n: 39.969, e: 116.462, s: 39.856, name: "3rd Ring Road", at: "nw" },
      { t: "ring", w: 116.354, n: 39.9485, e: 116.436, s: 39.8665, name: "2nd Ring Road", at: "sw", fill: 1 },
      { t: "road", pts: [[116.309, 39.9075], [116.462, 39.9075]], name: "Chang'an Avenue, Line 1 beneath", at: [116.316, 39.9075] },
      { t: "river", km: 0.22, pts: [[116.3705, 39.9478], [116.3745, 39.9455], [116.3815, 39.9418], [116.3885, 39.938], [116.3935, 39.934]] },
      { t: "lake", c: [116.388, 39.9255], rx: 0.35, ry: 0.6 },
      { t: "lake", c: [116.385, 39.913], rx: 0.3, ry: 0.75 },
      { t: "park", w: 116.3985, n: 39.8892, e: 116.4185, s: 39.8738 },
      { t: "block", w: 116.3928, n: 39.9206, e: 116.4016, s: 39.912 },
      { t: "square", w: 116.3947, n: 39.9065, e: 116.4003, s: 39.8995, name: "Tiananmen Sq.", side: "l" },
      { t: "station", lon: 116.3786, lat: 39.8652, name: "Beijing South: trains to Shanghai", side: "l" },
      { t: "station", lon: 116.4345, lat: 39.9405, name: "Dongzhimen: Airport Express", side: "r" }
    ],
    off: [
      { n: 14, text: "Summer Palace, 14 km", arrow: "↖", at: [24, 18] },
      { text: "Olympic Park, 8 km", arrow: "↑", at: [351, 18], anchor: "middle" },
      { n: 13, text: "798 Art District, 11 km", arrow: "↗", at: [616, 18], anchor: "end" },
      { text: "Mutianyu Great Wall, about 70 km by road", arrow: "↑", at: [446, 36], anchor: "end" },
      { text: "Capital Airport, 25 km", arrow: "↗", at: [616, 36], anchor: "end" },
      { text: "Daxing Airport, 45 km", arrow: "↓", at: [398, 612], anchor: "middle" }
    ],
    pins: [
    { n: 1, name: "Wangfujing", short: "Wangfujing", zh: "王府井", lon: 116.4099, lat: 39.91295, kind: "base", lab: "r",
      text: "Our suggested base: a shopping street, malls and big hotels in every tier, about 15 minutes on foot to the Forbidden City. Lines 1, 5 and 8 reach the hutongs, Qianmen, the Temple of Heaven and the Lama Temple without a change." },
    { n: 2, name: "Dongsi and Dengshikou", short: "Dongsi & Dengshikou", zh: "东四 / 灯市口", lon: 116.4180, lat: 39.9200, kind: "base", lab: "r",
      text: "The quieter north end of the base area, with hutongs close by, for a little less convenience." },
    { n: 3, name: "Chongwenmen and Dongdan", short: "Dongdan & Chongwenmen", zh: "崇文门 / 东单", lon: 116.4180, lat: 39.9039, kind: "base", lab: "rb",
      text: "The value base: quiet, with stations at the hotel doors and Line 5 to the Temple of Heaven and the Lama Temple; little street life at night." },
    { n: 4, name: "Qianmen, Dashilar and Liulichang", short: "Qianmen & Dashilar", zh: "前门 / 大栅栏 / 琉璃厂", lon: 116.3940, lat: 39.8960, kind: "shop", lab: "l",
      text: "Old-brand shops, crafts and food streets, busy in the evening. Many lanes are closed to cars." },
    { n: 5, name: "Sanlitun", short: "Sanlitun", zh: "三里屯", lon: 116.4541, lat: 39.9339, kind: "shop", lab: "r",
      text: "For evenings: Taikoo Li shopping, restaurants and bars, 30 to 40 minutes from the old centre. Two taxis across town cost about $5 to $17 (CNY 30 to 110) each." },
    { n: 6, name: "Guomao and the CBD", short: "Guomao", zh: "国贸", lon: 116.4601, lat: 39.9091, kind: "shop", lab: "r",
      text: "Big malls and skyline dining among business hotels." },
    { n: 7, name: "Houhai, Gulou and Nanluoguxiang", short: "Houhai & Gulou", zh: "后海 / 鼓楼 / 南锣鼓巷", lon: 116.3979, lat: 39.9369, kind: "shop", lab: "r",
      text: "Lakes, hutongs, bars and the Drum Tower; walk here after the Forbidden City, and leave Nanluoguxiang's crowds after 200 m." },
    { n: 8, name: "Forbidden City and Jingshan", short: "Forbidden City", zh: "故宫 / 景山", lon: 116.3972, lat: 39.9163, kind: "sight", lab: ["b", 24],
      text: "The anchor sight, with the view over the palace roofs from Jingshan hill." },
    { n: 9, name: "Lama Temple and Wudaoying", short: "Lama Temple & Wudaoying", zh: "雍和宫 / 五道营", lon: 116.4151, lat: 39.9470, kind: "sight", lab: "r",
      text: "A working temple, then a hutong of cafes and small shops; the Guijie 簋街 food street is nearby." },
    { n: 10, name: "Temple of Heaven", short: "Temple of Heaven", zh: "天坛", lon: 116.4099, lat: 39.8820, kind: "sight", lab: "r",
      text: "Anchor sight and park; Hongqiao Pearl Market 红桥市场 is by the East Gate." },
    { n: 11, name: "Silk Street", short: "Silk Street", zh: "秀水街", lon: 116.4481, lat: 39.9069, kind: "shop", lab: "t",
      text: "A bargaining market for clothes and tailoring." },
    { n: 12, name: "Panjiayuan", short: "Panjiayuan", zh: "潘家园", lon: 116.4580, lat: 39.8720, kind: "shop", lab: "l",
      text: "Antiques and curios market. Sources disagree on its opening hours, so check before going." },
    { n: 13, name: "798 Art District", short: "798 Art District", zh: "798艺术区", lon: 116.4949, lat: 39.9840, kind: "shop", lab: "r",
      text: "Galleries, studios and independent shops in old factories." },
    { n: 14, name: "Summer Palace", short: "Summer Palace", zh: "颐和园", lon: 116.2750, lat: 39.9990, kind: "sight", lab: "r",
      text: "Lake and imperial gardens in the far northwest; half a day." }
    ]
  },
  /* Hong Kong. Station and sight positions are from the coordinates on their saved Wikipedia pages
     (archive/snapshots/en.wikipedia.org, captured 3 Dec 2026); the shorelines of Victoria Harbour are a
     simplified outline drawn between the waterfront points among them. */
  hongkong: {
    label: "Map of central Hong Kong drawn to scale, with the places to stay, shop and see",
    box: [114.138, 22.323, 114.205, 22.268],
    scaleKm: 1,
    shapes: [
      { t: "sea", pts: [[114.138, 22.323], [114.1555, 22.323], [114.1535, 22.315], [114.1525, 22.305], [114.153, 22.3005],
        [114.1595, 22.2988], [114.1655, 22.2962], [114.1686, 22.2938], [114.1725, 22.2931], [114.178, 22.2942], [114.1835, 22.2982],
        [114.188, 22.3022], [114.1935, 22.3062], [114.1975, 22.3118], [114.205, 22.3092], [114.205, 22.2926], [114.197, 22.2916],
        [114.190, 22.2871], [114.1835, 22.2851], [114.1748, 22.2851], [114.1728, 22.2868], [114.1710, 22.2849], [114.166, 22.2846],
        [114.162, 22.2874], [114.156, 22.2883], [114.150, 22.2892], [114.138, 22.2889]] },
      { t: "ferry", pts: [[114.16857, 22.2940], [114.1612, 22.2878]], name: "Star Ferry", at: [114.1652, 22.2905], side: "r" },
      { t: "place", lon: 114.181, lat: 22.3155, name: "Kowloon 九龍" },
      { t: "place", lon: 114.190, lat: 22.2745, name: "Hong Kong Island 香港島" },
      { t: "place", lon: 114.181, lat: 22.2895, name: "Victoria Harbour" },
      { t: "station", lon: 114.158, lat: 22.285, name: "Hong Kong station: Airport Express", side: "r" },
      { t: "station", lon: 114.1615, lat: 22.3049, name: "Kowloon station: Airport Express", side: "l" },
      { t: "station", lon: 114.16500, lat: 22.30361, name: "West Kowloon: fast trains to Beijing", side: "r" }
    ],
    off: [
      { n: 11, text: "Sham Shui Po, 1 km", arrow: "↑", at: [228, 18] },
      { text: "Airport, 24 minutes by Airport Express", arrow: "←", at: [24, 36] }
    ],
    pins: [
    { n: 1, name: "Tsim Sha Tsui", short: "Tsim Sha Tsui", zh: "尖沙咀", lon: 114.1722, lat: 22.2973, kind: "base", lab: "r",
      text: "The first choice of base: harbour views, the Star Ferry, and Harbour City, K11 MUSEA and Canton Road at the door. Four-star rooms about $175 a night; ask for one away from Nathan Road." },
    { n: 2, name: "Causeway Bay and Wan Chai", short: "Causeway Bay & Wan Chai", zh: "銅鑼灣 / 灣仔", lon: 114.1835, lat: 22.2802, kind: "base", lab: "r",
      text: "The other first choice, on Hong Kong Island: Times Square, SOGO, Hysan Place and Lee Gardens, trams along Hennessy Road and Lee Tung Avenue's cafes. Four-star rooms about $170." },
    { n: 3, name: "Yau Ma Tei, Jordan and Mong Kok", short: "Yau Ma Tei & Jordan", zh: "油麻地 / 佐敦 / 旺角", lon: 114.1707, lat: 22.3129, kind: "base", lab: "r",
      text: "The cheaper base, among the street markets: four-star rooms about $140, and rooms for four at the Royal Plaza and Metropark Mongkok, but the busiest and noisiest streets." },
    { n: 4, name: "Central", short: "Central", zh: "中環", lon: 114.1576, lat: 22.2820, kind: "shop", lab: "b",
      text: "Old Town Central: PMQ's designer studios (shops 12:00 to 19:00), the free Tai Kwun compound, Pottinger Street's steps, and the IFC and Landmark malls. The dearest place to stay, but the closest to the Airport Express." },
    { n: 5, name: "Sheung Wan", short: "Sheung Wan", zh: "上環", lon: 114.1518, lat: 22.2862, kind: "shop", lab: "t",
      text: "Man Mo Temple, the antiques of Cat Street and the galleries and cafes of Tai Ping Shan Street, a few minutes uphill from Exit A2. A quieter, cheaper island base, four-stars about $155, on steep streets." },
    { n: 6, name: "Mong Kok markets", short: "Mong Kok markets", zh: "旺角", lon: 114.1694, lat: 22.3191, kind: "shop", lab: "r",
      text: "The Ladies' Market on Tung Choi Street (12:00 to 23:00), Sneakers Street, the Goldfish and Flower Markets, and the Langham Place mall." },
    { n: 7, name: "Temple Street Night Market", short: "Temple Street", zh: "廟街", lon: 114.16987, lat: 22.30589, kind: "shop", lab: "r",
      text: "Souvenirs, fortune tellers and street food, 14:00 to 23:00 and liveliest after dark; two metro stops from the Ladies' Market." },
    { n: 8, name: "Tsim Sha Tsui waterfront and the Star Ferry", short: "Star Ferry", zh: "尖沙咀海旁 / 天星小輪", lon: 114.16857, lat: 22.2940, kind: "sight", lab: "l",
      text: "The Star Ferry across to Central (at most HK$6 on weekdays and HK$8.30 at weekends from 25 January 2027), the Avenue of Stars and the red-sail junk cruises. The nightly harbour light show ended in November 2026." },
    { n: 9, name: "Victoria Peak and the Peak Tram", short: "The Peak", zh: "山頂 / 山頂纜車", lon: 114.1549, lat: 22.2720, kind: "sight", lab: "r",
      text: "The Peak Tram (HK$116 return, $15; 7:30 to 23:00) climbs from Central to the view over the harbour and both shores. Quietest before 10:00 or after 19:00; go on a clear day." },
    { n: 10, name: "West Kowloon: M+ and the Palace Museum", short: "M+ & Palace Museum", zh: "西九文化區", lon: 114.1556, lat: 22.3021, kind: "sight", lab: "l",
      text: "M+ and the Hong Kong Palace Museum beside a harbourfront park; the fast trains to Beijing leave from West Kowloon station next door." },
    { n: 11, name: "Sham Shui Po", short: "Sham Shui Po", zh: "深水埗", lon: 114.1623, lat: 22.3307, kind: "shop", lab: "r",
      text: "Maker streets: the fabric market at 269 Tung Chau Street, beads and trims on Yu Chau Street, leather workshops and cafes on Tai Nan Street, and electronics on Apliu Street, where haggling is expected." }
    ]
  } }
};

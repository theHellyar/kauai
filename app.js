{
const OFFICE='Garden Island Properties, 4-928 Kuhio Hwy, Kapaa, HI 96746';
const CONDO='4470 Kauwila Street, Kapaa, HI 96746';
let addr=CONDO;try{addr=localStorage.getItem('kx-addr')||CONDO}catch(e){}
const dirs=a=>'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(a);
const homeUrl=()=>dirs(addr||OFFICE);
const map=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q+', Kauai, HI');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// [time, title, details, map query, tags]
const DAYS=[
{d:21,w:'Mon',t:'Aloha, Kauai',r:'Travel day',v:'Wheels up',c:'#e8641e',c2:'#c4501a',items:[
['8:15 AM MT','Leave home','Be at SLC by 9:30. Brad has Sky Priority, so use that bag drop — the cutoff is 45 minutes before departure. Everyone gets a free carry-on plus 2 free checked bags.','Salt Lake City International Airport',['IDs for all 5','Confirmation in Delta app'],[['Open Delta trip','https://www.delta.com/mytrips']]],
['11:25 AM MT','DL0829 · SLC → LAX','Departs Salt Lake 11:25 AM, lands Los Angeles 12:29 PM Pacific in Terminal 3. Main Classic, seats 31A, 31B, 32A, 32B, 32C. Gate shows in the Delta app the morning of.','',['~2 hr flight'],[['Open Delta trip','https://www.delta.com/mytrips'],['Track DL829','https://www.flightaware.com/live/flight/DAL829']]],
['12:29 PM PT','LAX layover','2 hr 16 min, same terminal, no need to leave security. Get real food here — the next leg is about 6 hours. Charge phones and download shows.','',['Eat here']],
['3:35 PM PT','DL0428 · LAX → Līhuʻe','Delayed: now taking off about 3:35 PM (was 2:45), so expect to land around 7:35 PM Hawaii time — about 6 hours over the Pacific. Hawaii is 3 hours behind Utah.','',['~6 hr flight'],[['Open Delta trip','https://www.delta.com/mytrips'],['Track DL428','https://www.flightaware.com/live/flight/DAL428']]],
['~7:35 PM','Land at Līhuʻe','Delayed about 50 min (was 6:47). Grab bags and the rental car. Sunset was around 6, so it\'s dark — Kapaʻa is roughly 20 minutes north on Kuhio Hwy.','Lihue Airport',['Rental car']],
['~8:30 PM','Safeway Kapaʻa run','Open 24 hrs at 4-831 Kuhio Hwy. Breakfast stuff (eggs, Portuguese sausage or Spam, rice, cereal), 2 cases of water, Gatorade, chips, PB&J, and mineral reef-safe sunscreen. Deli poke and musubi = dinner tonight.','Safeway Kapaa',['Dinner sorted','Reef-safe sunscreen']],
['~9:15 PM','Check in at the condo','Kapaa by the Sea #1312 — beachfront, 3 BR / 3 BA. 4470 Kauwila Street, Kapaʻa. Gate, door and safe codes are in the arrival guide the host sent you; they switch on at 3 PM today. Quiet hours are 10 PM–8 AM, so keep the late arrival low-key. Host: (808) 348-8123.','HOME',['Vrbo booking']]],
note:'Utah body clocks mean everyone\'s up early. The condo faces sunrise — use it.'},
{d:22,w:'Tue',t:'Slow morning',r:'East side · Kapaʻa',v:'No alarms',c:'#0f7c78',c2:'#0d6b67',items:[
['Morning','Sleep in','No alarms. Everyone\'s body clock is still on Utah time, so this is the day to recover from travel. Breakfast on the lanai from the Safeway run, or walk to Art Cafe Hemingway in Kapaʻa town. Coffee, sunrise, nowhere to be.','Art Cafe Hemingway Kapaa',['Zero driving']],
['~10:00 AM','Swim shorts in Kapaʻa town','Stroll into town for trunks at the local surf shops: Deja Vu Surf (4-1419 Kuhio Hwy), a big family-owned shop with a huge swimwear wall, or Tamba Surf Co. (4-1543 Kuhio Hwy) for Kauai-only designs. Grab matching ones if you want them for Saturday\'s photo shoot. Check their hours on the map before you go; Walmart Līhuʻe (opens 6 AM) is the backup.','Deja Vu Surf Kapaa',['Minutes from the condo','Check hours']],
['11:00 AM','Coastal path','Walk or rent bikes on Ke Ala Hele Makalae, the flat oceanfront path right by the condo. Ride north toward Kealia Beach for the views.','Ke Ala Hele Makalae Kapaa',['Free','Bike rentals in Kapaʻa']],
['12:30 PM','Lunch · Pono Market','Poke, plate lunch and sushi rolls by the pound — a Kapaʻa local favorite, and it feeds five hungry guys.','Pono Market Kapaa',['Local favorite']],
['1:45 PM','Surf lesson · Kalapaki Beach','Kauai Beach Boys, right on the sand next to Duke\'s at Kalapaki Beach in Līhuʻe — about 20 minutes south. The bay is protected, so the waves stay small and steady, which is why they\'ve taught here since 1983. Group lesson is 1.5 hours (about 2:00–3:30), a short land briefing then into the water; board, rash guard and booties included. Everyone must be able to swim and be 10 or older. About $100–105 per person in group. Not booked yet: call (808) 246-6333 or book online, and ask about the 2 PM group slot for 5. Lydgate is the backup if surf is flat or the lesson is full.','Kauai Beach Boys Kalapaki Beach',['Book ahead','~1.5 hrs','Ages 10+']],
['4:00 PM','Wailua Shave Ice','Real-fruit syrups and haupia foam on the drive back north — earned it.','Wailua Shave Ice',['Shave ice']],
['Evening','Easy night in','Early dinner. Tomorrow is the south shore: sleep in, out the door at 9 for a coastal hike, then turtles at Poʻipū.','',['Pack masks + reef shoes']]],
note:'This is the recovery day. Nothing here is required — skip anything that feels like work.'},
{d:23,w:'Wed',t:'Turtles + south shore',r:'South shore · Poʻipū',v:'Turtle day',c:'#b8321e',c2:'#a02a18',items:[
['Morning','Sleep in + breakfast','Sleep in, then breakfast at the condo. Beach bag: masks, reef shoes, towels, reef-safe sunscreen, plus 1 liter of water each and hats for the hike.','HOME',['Out by 9']],
['9:00 AM','Drive south','About 45 minutes to Shipwreck Beach. Take Maluhia Rd into Kōloa for the eucalyptus Tree Tunnel. Park in the small lot by Shipwreck Beach, next to the Grand Hyatt.','Shipwreck Beach Poipu',['~45 min drive']],
['9:45 AM','Hike Mahaʻulepu Heritage Trail','Easy, flat coastal walk along wind-carved limestone cliffs, starting from the grassy area by Shipwreck Beach. Go out about ¾ of a mile, then turn back — about 1 hour total. Watch for humpback whales offshore, turtles in the coves and monk seals on the sand. It gets hot by late morning, so bring water and hats. Little shade, rocky footing, and stay back from the cliff edges.','Mahaulepu Heritage Trail',['~1 hr','Easy','Whales likely']],
['11:00 AM','Snorkel Poʻipū Beach Park','Lifeguarded and the calmest water on the island in winter. The wind usually picks up after midday, so get in the water first. Snorkel the reef-protected side near the sand spit for green sea turtles; monk seals often nap on the sand.','Poipu Beach Park',['Free','Turtles 10 ft · seals 50 ft','Masks + reef shoes']],
['12:15 PM','Lunch · Koloa Fish Market','Hawaiian plate, poke and smoked fish in Old Kōloa Town.','Koloa Fish Market',['Local plate lunch']],
['1:00 PM','Spouting Horn','A lava-tube blowhole that fires with every big wave. Stay behind the railing.','Spouting Horn',['Free','15 min stop']],
['1:30 PM','Beach time at Poʻipū','No need to rush back to Kapaʻa — the market is right here. Head back to Poʻipū Beach Park to swim, nap on the sand or look for monk seals. Lifeguards are on duty.','Poipu Beach Park',['Free','Relax']],
['3:30 PM','Kauai Culinary Market','Farmers market at The Shops at Kukuiʻula, 2829 Ala Kalanikaumaka St, 3:30–5:30. Local fruit and produce, plus a chef cooking demo, a beer and wine garden and live music. Stock up on fruit for the rest of the week. Bring cash and bags.','Kauai Culinary Market Kukuiula',['3:30–5:30','Cash + bags']],
['5:30 PM','Sunset at Poʻipū Beach Park','Five minutes from the market. Grab a spot on the grass or sand at the west end of the beach, near the lifeguard tower. Sunset is right around 6:00, and the light is best from about 5:30. Tonight is also the full moon, so turn around right after sunset to watch it rise over the ocean to the east.','Poipu Beach Park',['Sunset ~6:00','Full moon rises']],
['6:15 PM','Drive back to Kapaʻa','About an hour. It will be dark, so take it easy on the Tree Tunnel road.','',['~1 hr drive']],
['Evening','Dinner','Eat in Kōloa right after sunset, or grab something in Kapaʻa when you get back.','',[]]],
note:'Raft not booked. If you want it, Capt Andy\'s (808) 335-6833 may have space later in the week.'},
{d:24,w:'Thu',t:'Canyon + lights',r:'Christmas Eve · Waimea Canyon',v:'Big views',c:'#b7791f',c2:'#9a6414',items:[
['6:30 AM','Leave early','About 1.5 hrs to the canyon via Hwy 50 west then Waimea Canyon Dr. Clouds usually fill the canyon by early afternoon. Fill the tank in town — there\'s no gas up top, and it\'s cooler at 3,000–4,000 ft, so bring a layer.','Waimea Canyon Drive',['~1.5 hr drive','Gas up first']],
['8:00 AM','Canyon lookouts','Waimea Canyon Lookout, then Puʻu Hinahina, then the end of the road at Puʻu o Kila for the Kalalau Valley view. All open since Nov 7. Non-resident entry and parking fees apply.','Waimea Canyon Lookout',['Park fee']],
['9:30 AM','Hike Pihea or Canyon Trail','Pihea starts at Puʻu o Kila and runs the rim above Kalalau — muddy, turn around whenever. Or the Canyon Trail to Waipoʻo Falls. Bring water and snacks; cell service is spotty in Kōkeʻe.','Pihea Trail',['2–3 hrs','Grippy shoes']],
['1:00 PM','Lunch · Ishihara Market','Waimea institution — deli poke and bentos. Expect a line, it\'s worth it.','Ishihara Market',['Local favorite']],
['Afternoon','Hanapēpē Swinging Bridge','Free, five minutes, wobbly. Kauai Kookie is nearby for snacks. Then about 45 min back east.','Hanapepe Swinging Bridge',['Free']],
['Option','Snorkel Salt Pond Beach Park','If the canyon is clouded in or packed. Five minutes from the Hanapēpē Swinging Bridge, so it fits the drive home. A calm, rock-protected pool that\'s good for everyone; fish more than turtles, and lifeguards on duty.','Salt Pond Beach Park Hanapepe',['Optional','Calm','Lifeguarded']],
['Option','Snorkel Lāwaʻi Beach + PK\'s','Best bet for turtles. Lāwaʻi Beach is across Lawai Rd from the Beach House restaurant; Prince Kuhio (PK\'s) is a short walk east and is known for green sea turtles. Reef-protected, but can be crowded and has currents in wind or swell. Street parking.','Lawai Beach Koloa',['Optional','Turtles','Street parking']],
['Option','Snorkel Koloa Landing','Big resident turtles off the old boat ramp, and the water is usually gentlest in winter. Strong swimmers only: there\'s no beach, the ramp is slippery, and it drops off fast.','Koloa Landing',['Optional','Turtles','Strong swimmers']],
['Option','Lydgate Beach Park ponds','Closest to the condo (Wailua, ~10 min). Rock walls make two calm ponds, lifeguarded. Good quick dip on the way home if you\'re short on time.','Lydgate Beach Park',['Optional','Near the condo','Lifeguarded']],
['Tip','How to find sea turtles','Snorkel slowly along rocks and the reef edge in 5–15 ft of water — honu graze on algae (limu) on the rocks and come up to breathe every few minutes. Mid-morning to early afternoon is good. Look for one resting on the bottom or drifting near the surface, then hang back and float: stay at least 10 ft away (it\'s the law), never touch or block one, and don\'t chase. Turtles on the sand are resting — give them room.','',['10 ft rule','Look along rocks']],
['6–8 PM','Kauaʻi Festival of Lights','Recycled-art Christmas displays inside and lights outside the Historic County Building in Līhuʻe. Free. It has historically run on Christmas Eve — confirm 2026 hours at kauaifestivaloflights.com.','Historic County Building Lihue',['Free','Confirm hours']],
['On the way home','Christmas grocery run','Most local spots close on the 25th. Buy breakfast, a picnic for the hike, and lots of water.','Safeway Kapaa',['Picnic supplies']]],
note:'If the canyon is socked in or packed, skip the hike and pick a snorkel option below.'},
{d:25,w:'Fri',t:'Christmas on Nā Pali',r:'North shore · Hāʻena',v:'Merry Christmas',c:'#2e6b3f',c2:'#285e37',items:[
['Morning','Christmas at the condo','Presents and breakfast. Pack the picnic, 2+ liters of water each, rain shells and shoes that can get muddy. No cell signal at the park — screenshot the shuttle pass.','',['Pack lunch','Screenshot pass']],
['9:30 AM','Leave Kapaʻa','About an hour to Waipa, plus one-lane alternating traffic at the Hanalei Bridge. The shuttle won\'t wait.','',['Don\'t be late']],
['10:50 AM','Check in at Waipa Park and Ride','Just past Hanalei town. Dad\'s booking covers the shuttle and park entry for all 5 — no Hāʻena parking needed. Dad has the QR code.','Waipa Park and Ride Hanalei',['Booked for all 5']],
['11:00 AM','Shuttle to Hāʻena State Park','Drops you at Kēʻē Beach and the Kalalau trailhead. Check gohaena.com the day before for closures.','Haena State Park',[]],
['11:30 AM–2:30 PM','Hike to Hanakāpīʻai Beach','Kalalau Trail, 4 miles round trip — steep, muddy and huge Nā Pali cliff views. Picnic on the beach. Do not swim there (deadly currents), and skip the falls: +4 miles with stream crossings would make you miss the return shuttle.','Kalalau Trailhead',['4 mi round trip','No swimming']],
['Return','Shuttle back','Confirm the last pickup time at check-in. The Hop On pass lets you hop off in Hanalei.','',['Hop On pass']],
['By 3:30 PM','Hanalei Pier + Valley Lookout','Back at Waipa. Quick look at the winter surf from the pier, then the taro-field view from Hanalei Valley Lookout on the way out.','Hanalei Valley Lookout',['Photo stop']],
['4:00 PM','Drive to Līhuʻe','About 1 hr 15 min with bridge traffic. Swing by the condo to shower and change if you\'re ahead.','',[]],
['5:30 PM','Christmas dinner · Kukui\'s','On Kalapaki Beach, party of 5, booked on OpenTable. Sunset is about 6, so you\'ll catch it from the sand.','Kukuis Kalapaki Beach Lihue',['Booked']],
['9:45 PM','Flight check-in opens','Check in all 5 for tomorrow\'s red-eye in the Fly Delta app or on delta.com.','',['24 hrs before'],[['Check in on Delta','https://www.delta.com/mytrips']]]],
note:'Rain swap: if the north shore is soaked, the Hāʻena booking is date-specific, so moving it costs the reservation. Poʻipū (south shore) is usually the sunny escape.'},
{d:26,w:'Sat',t:'Forest hike + fly home',r:'Kapaʻa → Līhuʻe',v:'Last light',c:'#1f2f3a',c2:'#3d5566',items:[
['Morning','Slow breakfast at the condo','Late checkout is booked for 5 PM, so no 10 AM scramble. Eat, pack loosely, and keep the camera bag, tripod, swimsuits and photo outfits out.','HOME',['Checkout 5 PM','No rush']],
['9:00 AM','Hike Kuilau Ridge Trail','A forest hike about 20 minutes from the condo, up Kuamoʻo Rd past ʻŌpaekaʻa Falls. Gentle climb through tree ferns and tall eucalyptus to a ridge with big mountain views and a picnic shelter — about 2 miles in, then back the same way, roughly 2.5 hours. It can be muddy. Leave nothing visible in the car; the trailhead has a reputation for break-ins.','Kuilau Ridge Trailhead',['~2.5 hrs','Easy climb','Nothing in the car']],
['12:30 PM','Lunch in Kapaʻa','Pono Market plate lunch or anywhere on Kuhio Hwy.','Pono Market Kapaa',['Local plate lunch']],
['3:00 PM','Pack up at the condo','Get the bags fully packed and in the car before the photos, so the last hour is easy. Leave out the tripod, the photo outfits and a dry change of clothes for the flight.','HOME',['Bags in the car']],
['3:45 PM','Set up the camera','Matching shorts on. Let Chase pick the spot on the condo\'s beach. Face everyone toward the mountains with the ocean behind them, so the afternoon sun lights your faces. Tripod on firm, wet-packed sand above the wave line, weighted with a bag, then a test shot. Use the remote or interval timer so everyone is in the frame.','HOME',['Chase directs','Tripod + remote']],
['4:00–4:45 PM','Beach photos','Warm late-afternoon light. Get the group shots first, then candids in the water. The sun drops behind the mountains well before the 6:00 sunset on this side of the island, so finish by about 4:45. Keep the gear clear of surprise waves.','HOME',['Best light','Done by 4:45']],
['4:45 PM','Showers + change','Hot showers at the condo, dry clothes for the flight, wet swimsuits in a plastic bag.','HOME',['Rinse sand off']],
['5:00 PM','Check out','Host\'s checkout list: sweep up any big sand mess, take trash to the outside bins, leave dirty towels in the bathroom (they wash all linens), run the dishwasher, check every room, drawer, closet and the safe for your stuff, turn off lights and AC, lock all windows and doors. Unopened food can be left for donation. Then text the host that you\'ve checked out so they can send housekeeping.','',['Late checkout 5 PM','Text host when out']],
['5:15 PM','Dinner in Kapaʻa','Last island dinner, close to the condo — anywhere along Kuhio Hwy, or plate lunches to go from Pono Market (closes earlier, so check the map).','Kapaa Kuhio Highway restaurants',['Eat before the airport']],
['6:45 PM','Gas up + drive to Līhuʻe','About 20–25 minutes to the airport. Fill the tank on the way.','Lihue Airport',['Gas up']],
['7:15 PM','Return the rental car','Gas up before you return it.','Lihue Airport',[]],
['7:45 PM','Be at LIH','Checked bags get an agriculture inspection — no fresh fruit or plants.','Lihue Airport',['No fresh fruit']],
['9:45 PM','DL0375 · red-eye home','DL0375 Līhuʻe 9:45 PM → Seattle 5:30 AM Sun. 4 hr 3 min layover. DL1016 Seattle 9:33 AM → Salt Lake 12:46 PM Sun, Dec 27.','',['Sleep on the plane'],[['Open Delta trip','https://www.delta.com/mytrips'],['Track DL375','https://www.flightaware.com/live/flight/DAL375'],['Track DL1016','https://www.flightaware.com/live/flight/DAL1016']]]],
note:'Late checkout is 5 PM (paid Dec 7). Back up the photos at the gate.'}
];

const BK=[
{s:'Flights · Delta',t:'Out Dec 21 · Back Dec 26',p:'Red-eye home. Seats 31A–B, 32A–C. 2 free checked bags each.',c:'#e8641e',more:`<ul class="legs"><li><b>DL0829</b> SLC 11:25 AM → LAX 12:29 PM · Mon 21</li><li><b>DL0428</b> LAX 2:45 PM → LIH 6:47 PM · Mon 21</li><li><b>DL0375</b> LIH 9:45 PM → SEA 5:30 AM · Sat 26</li><li><b>DL1016</b> SEA 9:33 AM → SLC 12:46 PM · Sun 27</li></ul><p>Main Classic, non-refundable (credit good to Dec 3, 2027). Check in opens Sun Dec 20 at 11:25 AM MT and Fri Dec 25 at 9:45 PM HST.</p><div class="lk"><a class="mapb alt" href="https://www.delta.com/mytrips">Open Delta trip</a><a class="mapb" href="https://www.flightaware.com/live/flight/DAL428">Track DL428</a></div>`},
{s:'Condo · Kapaʻa',t:'Kapaa by the Sea #1312',p:'4470 Kauwila Street, Kapaʻa. In Mon 3 PM · Out Sat 5 PM (late checkout). Quiet hours 10 PM–8 AM. Rinse sand off before going inside. Host <span style="white-space:nowrap">(808) 348-8123</span>',c:'#0f7c78',home:1,more:`<p>Beachfront, 3 BR / 3 BA, A/C, walk to Kapaʻa town. Managed by Garden Island Properties. It sits in the tsunami evacuation zone — note the route inland.</p><div class="lk"><a class="mapb alt" href="https://www.vrbo.com/trips">Open Vrbo trip</a></div>`},
{s:'Christmas hike',t:'Hāʻena shuttle + entry',p:'Fri 25 · check in 10:50 AM, Waipa Park and Ride',c:'#2e6b3f',more:`<p>Shuttle and park entry for all 5 (3 adult, 2 child tickets) plus a Hop On Same Day Pass each. The Dad has the QR code.in your project — screenshot it, there's no signal at the park.</p><div class="lk"><a class="mapb alt" href="https://gohaena.com">GoHaena conditions</a><a class="mapb" href="${map('Waipa Park and Ride Hanalei')}">Map to Waipa</a></div>`},
{s:'Christmas dinner',t:'Kukui\'s, Kalapaki Beach',p:'Fri 25 · 5:30 PM · party of 5 (OpenTable)',c:'#b7791f',more:`<p>Kukui's and Kai's Bar, Kalapaki Beach in Līhuʻe. Confirmation is in Brad's Gmail. Sunset is about 6 PM.</p><div class="lk"><a class="mapb" href="${map('Kukuis Kalapaki Beach Lihue')}">Open in Maps</a></div>`},
{s:'To book',t:'Surf lesson, Tue 22',p:'Kauai Beach Boys, Kalapaki Beach · 2 PM group · <span style="white-space:nowrap">(808) 246-6333</span>',todo:1,more:`<p>Group lesson about 1.5 hours, ages 10+, must be able to swim. Board, rash guard and booties included. Around $100–105 per person.</p><div class="lk"><a class="mapb" href="${map('Kauai Beach Boys Kalapaki Beach')}">Open in Maps</a></div>`},
];

const CLOSED=[['Sleeping Giant trails','Coastal path'],['Kuilau Ridge','Waimea Canyon trails'],['Secret Falls / Fern Grotto kayak','Hidden Valley kayak'],['Kalalau past mile 2','Hanakāpīʻai Beach (mi 0–2)'],['Kīlauea Lighthouse','Hanalei Valley lookout'],['Salt Pond · Polihale','South shore beaches'],['The Beach House restaurant','Koloa Fish Market']];

const P=[
['Poʻipū Beach Park','b','South · 50 min','Calmest lifeguarded swim in winter, turtles + monk seals'],
['Lydgate Beach Park','b','East · 10 min','Rock-walled pond, easy snorkel, playground'],
['Kealia Beach','b','East · 5 min','Lifeguarded bodyboarding up the road; strong shore break'],
['Kapaʻa Beach Park','b','Walk from condo','Sunrise walk; Sunshine Market here Wed 3–4:30'],
['Kauai Beach Boys surf lessons','i','Līhuʻe · Kalapaki Beach','Beginner surf lessons in a protected bay since 1983, ages 10+'],
['Kalapaki Beach','b','Līhuʻe · 20 min','Gentle bay, showers, by Kukui\'s and Duke\'s'],
['Baby Beach Poʻipū','b','South · 50 min','Super shallow, calm, reef-protected'],
['Kēʻē Beach','b','North · Hāʻena','Lifeguarded; reservation only (your Dec 25 pass)'],
['Hanalei Bay','b','North · 1 hr','Look-don\'t-swim during winter surf; pier views'],
['Anini Beach','b','North · 45 min','Reef-protected, but check surf in winter'],
['Lawai Beach','b','South','Good snorkel — only if the damaged road is open'],
['Pono Market','e','Kapaʻa · walk','Poke, plate lunch, sushi rolls — local favorite'],
['Koloa Fish Market','e','Kōloa · south','Hawaiian plate, poke, smoked fish'],
['Kauai Poke Co.','e','Poʻipū','Poke bowls, local plates'],
['Ishihara Market','e','Waimea · west','Deli poke + bentos, expect a line'],
['Mark\'s Place','e','Līhuʻe','Mixed plate: katsu, teriyaki beef, stew (weekdays)'],
['Hamura Saimin','e','Līhuʻe','Saimin noodle soup + lilikoi chiffon pie'],
['Art Cafe Hemingway','e','Kapaʻa','Breakfast'],
['Duke\'s Kauai','e','Līhuʻe · Kalapaki','Sit-down splurge, open daily'],
['Kukui\'s','e','Līhuʻe · Kalapaki','Booked: Christmas dinner 5:30 PM'],
['Sheraton Kauai Coconut Beach','e','Kapaʻa','Has done Christmas Day brunch — call'],
['Bubba Burgers','e','Kapaʻa','Old-school burger shack'],
['Wailua Shave Ice','s','Kapaʻa','Real-fruit syrups, haupia foam'],
['Lana\'s Cafe','s','Kapaʻa','Smoothies, banana bread, shave ice'],
['Kauai Bakery','s','Līhuʻe','Malasadas, some of the best in Hawaii'],
['JoJo\'s Shave Ice','s','Waimea · west','Post-raft or post-canyon reward'],
['Puka Dog','s','Poʻipū','Hawaiian hot dog with tropical relish'],
['Kauai Kookie','s','Hanapēpē','Local cookies; easy souvenirs'],
['Kealia Farm Market','s','Across from Kealia','Mon 3–6, Fri 3–7 (likely closed Christmas)'],
['Kapaʻa Sunshine Market','s','Kapaʻa Beach Park','Wed 3–4:30, local fruit'],
['Waimea Canyon Lookout','i','West · 1.5 hr','"Grand Canyon of the Pacific" — go early'],
['Puʻu o Kila Lookout','i','Kōkeʻe','Kalalau Valley view, top of the road'],
['Spouting Horn','i','South','Blowhole sprays with every big wave'],
['Hanalei Valley Lookout','i','North','Taro fields + the one-lane bridge below'],
['Hanalei Pier','i','North','Classic Kauai photo, big winter surf'],
['Hanapēpē Swinging Bridge','i','West side','Wobbly footbridge, 5 minutes'],
['Ke Ala Hele Makalae path','i','From the condo','Flat coastal bike/walk path north of Kapaʻa'],
['Kalalau Trail to Hanakāpīʻai','i','North · Hāʻena','Nā Pali cliffs — your Christmas hike'],
['ʻŌpaekaʻa Falls Lookout','i','Wailua · 10 min','Roadside waterfall view — check status'],
['Wailua Falls','i','Near Līhuʻe','Drive-up falls — check status'],
['Tree Tunnel','i','Maluhia Rd → Kōloa','Eucalyptus canopy on the drive to Poʻipū'],
['Festival of Lights','i','Līhuʻe','Christmas Eve, free — confirm hours'],
['Old Kōloa Town','i','South','Plantation-era main street, shops'],
['Sleeping Giant (Nounou)','i','Kapaʻa','Closed — all trails',1],
['Kīlauea Lighthouse','i','North','Closed; refuge by reservation Wed–Sat',1],
['Secret Falls','i','Wailua','Closed — try Hidden Valley kayak',1],
['Salt Pond Beach','b','West','Closed',1],
['Polihale','b','West','Closed',1],
['The Beach House','e','Poʻipū','Closed until late 2027',1],
['Walmart Līhuʻe','h','Līhuʻe · on the way south','Opens 6 AM daily — swim trunks, sunscreen, snorkel sets'],
['Deja Vu Surf','h','Kapaʻa · 4-1419 Kuhio Hwy','Family-owned surf shop, big swimwear selection; also at Kukui Grove and Kukuiʻula'],
['Tamba Surf Co.','h','Kapaʻa · 4-1543 Kuhio Hwy','Local surf shop with Kauai-only designs and board rentals'],
['Ross Dress for Less','h','Līhuʻe · Kukui Grove','Cheap trunks and beach gear, opens 8 AM'],
['Target Līhuʻe','h','Līhuʻe · Kukui Grove','Swimwear, chargers, anything forgotten'],
['Safeway Kapaʻa','g','Kapaʻa · 3 min','24 hrs, good deli poke'],
['Big Save','g','Kapaʻa Shopping Ctr','Second option in town'],
['Costco Līhuʻe','g','Līhuʻe','Cheapest gas, bulk snacks, snorkel gear']
];
const CATS=[['all','All'],['b','Beaches'],['e','Eats'],['s','Snacks'],['i','Iconic'],['h','Shopping'],['g','Groceries']];
const KW={b:'beach swim snorkel turtle surf sand',e:'eat food lunch dinner breakfast restaurant poke plate',s:'snack treat dessert shave ice sweet market',i:'view hike lookout photo sight waterfall falls sunset',g:'grocery store food supplies gas',h:'shop shopping swim shorts trunks boardshorts clothes surf store'};

// countdown (Hawaii date)
const hst=()=>{const p=new Intl.DateTimeFormat('en-US',{timeZone:'Pacific/Honolulu',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(new Date());const g=t=>+p.find(x=>x.type===t).value;return{y:g('year'),m:g('month'),d:g('day')}};
const now=hst();
const inTrip=now.y===2026&&now.m===12&&now.d>=21&&now.d<=26;
{
const cnt=document.getElementById('count');
const today=Date.UTC(now.y,now.m-1,now.d),start=Date.UTC(2026,11,21),end=Date.UTC(2026,11,26);
const dd=Math.round((start-today)/864e5);
if(today<start)cnt.innerHTML=`<b>${dd}</b><span>${dd===1?'day':'days'} to aloha</span>`;
else if(today<=end)cnt.innerHTML=`<b>Day ${now.d-20}</b><span>of 6</span>`;
else cnt.innerHTML=`<b>Mahalo</b><span>for the memories</span>`;
}

// days + accordion
let sel=inTrip?now.d-21:0;let shoresReady=false;
try{const s=sessionStorage.getItem('kx-day');if(s!==null&&!inTrip)sel=+s}catch(e){}
const daysEl=document.getElementById('days'),dayEl=document.getElementById('day');
const renderDays=()=>{daysEl.innerHTML=DAYS.map((x,i)=>`<button class="chip" style="--c:${x.c}" aria-pressed="${i===sel}" data-i="${i}"><small>${x.w}</small><strong>${x.d}</strong>${inTrip&&x.d===now.d?'<span class="now">TODAY</span>':''}</button>`).join('')};
const link=(m,ex)=>{const a=(ex||[]).map(([l,u])=>`<a class="mapb alt" href="${u}">${l}</a>`).join('');const b=m==='HOME'?`<a class="mapb" href="${homeUrl()}">Navigate to condo</a>`:m?`<a class="mapb" href="${map(m)}">Open in Maps</a>`:'';return a||b?`<div class="lk">${a}${b}</div>`:''};
// plan = base agenda + saved edits (adds and swaps)
let edits=[];try{edits=JSON.parse(localStorage.getItem('kx-plan')||'[]')}catch(e){}
if(!Array.isArray(edits))edits=[];
const pm=t=>{const m=/(\d{1,2}):(\d{2})\s*(AM|PM)/i.exec(t)||/(\d{1,2})\s*(AM|PM)/i.exec(t);if(m){let h=+m[1]%12;const ap=(m[3]||m[2]).toUpperCase();if(ap==='PM')h+=12;return h*60+(m[3]?+m[2]:0)}
const w={early:420,morning:480,'late morning':630,lunch:720,afternoon:900,evening:1080,'on the way home':1140,'before you go':0,'return':870};return w[t.toLowerCase()]};
const fmtMin=n=>{let h=Math.floor(n/60),m=n%60;const ap=h>=12?'PM':'AM';h=h%12||12;return `${h}:${String(m).padStart(2,'0')} ${ap}`};
const planItems=i=>{const list=DAYS[i].items.map((it,j)=>({t:it[0],h:it[1],d:it[2],m:it[3],tags:it[4],ex:it[5],src:'base',bi:j}));
for(const e of edits.filter(e=>e.day===i&&e.kind==='swap')){const b=list.find(x=>x.bi===e.idx);if(b){b.was=b.h;Object.assign(b,{h:esc(e.name),d:esc(e.desc||''),m:e.name,tags:[esc(e.area||''),'Swapped in'].filter(Boolean),ex:null,src:'swap',key:e.id})}}
let last=-1;for(const it of list){const v=pm(it.t);it.min=v==null?last:v;last=it.min}
for(const e of edits.filter(e=>e.day===i&&e.kind==='add').sort((a,b)=>a.min-b.min)){let at=list.length;for(let k=0;k<list.length;k++)if(list[k].min>e.min){at=k;break}
list.splice(at,0,{t:fmtMin(e.min),h:esc(e.name),d:esc(e.desc||''),m:e.name,tags:[esc(e.area||''),'Added'].filter(Boolean),src:'add',key:e.id,min:e.min})}
for(const it of list)it.ref=it.src==='add'?it.key:'b'+it.bi;
const hidden=new Set(edits.filter(e=>e.kind==='hide'&&e.day===i).map(e=>e.ref));
const nat=list.filter(it=>!hidden.has(it.ref));
const ord=edits.find(e=>e.kind==='order'&&e.day===i);let content=nat;
if(ord){const inS=nat.filter(x=>ord.seq.includes(x.ref)).sort((a,b)=>ord.seq.indexOf(a.ref)-ord.seq.indexOf(b.ref));let j=0;content=nat.map(x=>ord.seq.includes(x.ref)?inS[j++]:x)}
return content.map((c,k)=>({...c,t:nat[k].t,slot:nat[k]}))};
// what to bring, keyed "day index|stop title"
const BRING={
'0|Leave home':['ID for everyone (18+ needs it)','Phones, chargers, battery pack','Headphones','Swimsuit in your carry-on','Any meds in your carry-on','Empty water bottle (fill after security)'],
'0|DL0428 · LAX → Līhuʻe':['Hoodie (planes get cold)','Shows downloaded','Snacks','Neck pillow'],
'0|Land at Līhuʻe':["Dad: driver's license + credit card for the car"],
'0|Safeway Kapaʻa run':['Reusable bags (Kauai stores charge or skip plastic)','Grocery list','Cooler bag if you have one'],
'1|Swim shorts in Kapaʻa town':['Wallet','Everyone\'s sizes'],
'1|Coastal path':['Water bottles','Sunscreen (reef-safe)','Hats + sunglasses','ID + card for bike rental'],
'1|Surf lesson · Kalapaki Beach':['Swimsuits on under clothes','Towels','Reef-safe sunscreen','Water','Dry clothes for after','No jewelry or phones in the water'],
'2|Leave Kapaʻa':['Dramamine (take it before boarding)','Breakfast to eat in the car'],
'2|The raft trip':['Swimsuits on','Towel each','Dry bag for phones and wallets','Hat or sunglasses with a strap','Light windbreaker (spray gets cold)','Reef-safe sunscreen','Water','Waterproof phone case or GoPro','Cash for the crew tip'],
'3|Leave early':['Full gas tank','Hoodie or layer (cooler up top)','Snacks + breakfast'],
'3|Canyon lookouts':['Card for the park fee','Camera'],
'3|Hike Pihea or Canyon Trail':['Shoes with grip (it\'s muddy)','2 liters of water each','Snacks','Rain jacket','Sunscreen + bug spray','Plastic bag for muddy shoes'],
'3|Kauaʻi Festival of Lights':['Light jacket','Phone for photos'],
'4|Christmas at the condo':['Picnic lunch','2+ liters of water each','Rain shells','Shoes that can get muddy'],
'4|Check in at Waipa Park and Ride':['Screenshot of the shuttle QR code (no signal at the park)','ID'],
'4|Hike to Hanakāpīʻai Beach':['Water (more than you think)','Picnic + snacks','Rain shell','Sunscreen + bug spray','Small first-aid kit','Dry socks','Trash bag (pack it all out)','Towel left in the car'],
'4|Christmas dinner · Kukui\'s':['A clean shirt and shorts','Change out of muddy shoes'],
'2|Hike Mahaʻulepu Heritage Trail':['1 liter of water each','Hats + sunglasses','Sneakers or sturdy sandals','Reef-safe sunscreen','Phone or camera for whales'],
'2|Sleep in + breakfast':['Beach bag: towels, masks, reef shoes, sunscreen','Water + snacks for the car'],
'2|Kauai Culinary Market':['Cash in small bills','Reusable bags','Cooler bag for the fruit'],
'5|Hike Kuilau Ridge Trail':['1 liter of water each','Shoes that can get muddy','Bug spray','Snacks','Bag for muddy shoes'],
'5|Check out':['Everything from the safe and drawers','Chargers from every outlet','Wet swimsuits bagged'],
'3|Snorkel Lāwaʻi Beach + PK\'s':['Masks + snorkels','Reef shoes','Reef-safe sunscreen','Towels','Water'],
'3|Snorkel Salt Pond Beach Park':['Masks + snorkels','Reef shoes','Towels'],
'2|Snorkel Poʻipū Beach Park':['Masks + snorkels','Reef shoes','Towels','Reef-safe sunscreen','Water'],
'5|Set up the camera':['Camera + tripod','Remote or phone app for the shutter','Spare batteries + memory cards','Lens cloth','Bag to weigh down the tripod','Matching shorts'],
'5|Showers + change':['Dry clothes for the flight','Plastic bag for wet swimsuits','No fresh fruit or plants in bags'],
'5|DL0375 · red-eye home':['Hoodie','Neck pillow','Chargers','Headphones']};
let ticks={};try{ticks=JSON.parse(localStorage.getItem('kx-bring')||'{}')}catch(e){}
const bringHTML=(d,it)=>{if(it.src!=='base')return '';const key=d+'|'+it.h.replace(/&#39;|\\'/g,"'"),list=BRING[key];if(!list)return '';
return `<div class="bring"><p class="bh">What to bring</p>${list.map((x,i)=>{const k=key+'|'+i;return `<label class="bi"><input type="checkbox" data-tk="${esc(k)}"${ticks[k]?' checked':''}><span>${esc(x)}</span></label>`}).join('')}</div>`};
const editBtn=(it,k,n)=>`${it.src==='swap'?`<p class="was">Replaced: ${it.was}</p>`:''}<div class="ctl"><button class="ebtn" data-mv="-1" data-ref="${esc(it.ref)}"${k===0?' disabled':''} aria-label="Move earlier">↑ Earlier</button><button class="ebtn" data-mv="1" data-ref="${esc(it.ref)}"${k===n-1?' disabled':''} aria-label="Move later">↓ Later</button>${it.src==='swap'?`<button class="ebtn" data-rm="${esc(it.key)}">Restore original</button>`:''}<button class="ebtn del" data-del="${esc(it.ref)}">Delete</button></div>`;
const dayFoot=i=>{const h=edits.filter(e=>e.kind==='hide'&&e.day===i).length,o=edits.some(e=>e.kind==='order'&&e.day===i);return h||o?`<div class="dfoot">${h?`<span>${h} stop${h>1?'s':''} deleted</span><button class="ebtn" data-undo="hide">Bring back</button>`:''}${o?`<span>Custom order</span><button class="ebtn" data-undo="order">Reset order</button>`:''}</div>`:''};
const renderDay=(openIdx)=>{const x=DAYS[sel];const items=planItems(sel);
dayEl.innerHTML=`<article class="dcard" style="--c:${x.c};--c2:${x.c2}"><div class="dhead"><small>${x.w} Dec ${x.d} · ${x.r}</small><h2>${x.t}</h2><span class="vibe">${x.v}</span></div><ul class="acc">${items.map((it,k)=>`<li class="${it.src}"><details${(openIdx!=null&&(it.key===openIdx||(it.src!=='add'&&it.bi===openIdx)))?' open':''}><summary><time>${it.t}</time><b>${it.h}</b><i aria-hidden="true">+</i></summary><div class="body">${it.tags.length?`<div class="tags">${it.tags.map(g=>`<span>${g}</span>`).join('')}</div>`:''}<p>${it.d}</p>${bringHTML(sel,it)}${link(it.m,it.ex)}${editBtn(it,k,items.length)}</div></details></li>`).join('')}</ul>${dayFoot(sel)}<p class="note">${x.note}</p></article>`;
try{sessionStorage.setItem('kx-day',sel)}catch(e){}if(shoresReady)drawWx()};
const go=(i,openIdx)=>{sel=(i+DAYS.length)%DAYS.length;renderDays();renderDay(openIdx);const a=daysEl.querySelector('[aria-pressed=true]');a&&a.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})};
daysEl.addEventListener('click',e=>{const b=e.target.closest('.chip');if(b)go(+b.dataset.i)});
document.getElementById('prev').onclick=()=>go(sel-1);
document.getElementById('next').onclick=()=>go(sel+1);
renderDays();renderDay();
requestAnimationFrame(()=>{const a=daysEl.querySelector('[aria-pressed=true]');a&&a.scrollIntoView({inline:'center',block:'nearest'})});


// live shore forecast (Open-Meteo; cached on this phone)
const SH=[['north','North','Hanalei',22.204,-159.499],['east','East','Kapaʻa',22.075,-159.319],['south','South','Poʻipū',21.877,-159.459],['west','West','Waimea',21.957,-159.669]];
const nws=(la,lo)=>`https://forecast.weather.gov/MapClick.php?lat=${la}&lon=${lo}`;
const ico=k=>{k=(k||'').toLowerCase();const c='currentColor';
if(/thunder|storm/.test(k))return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2"><path d="M6 15a4 4 0 0 1 .5-8A5 5 0 0 1 16 6a4 4 0 0 1 2 8"/><path d="m12 13-2 4h4l-2 4"/></svg>`;
if(/rain|shower|drizzle/.test(k))return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2"><path d="M6 14a4 4 0 0 1 .5-8A5 5 0 0 1 16 5a4 4 0 0 1 2 8"/><path d="M8 17v3M12 17v3M16 17v3"/></svg>`;
if(/partly|mostly sunny|few|scattered/.test(k))return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2"><circle cx="8" cy="8" r="3"/><path d="M8 2v1M2 8h1M3.8 3.8l.7.7M12.2 3.8l-.7.7"/><path d="M9 19a4 4 0 0 1 .3-8 5 5 0 0 1 9.4 1.5A3.5 3.5 0 0 1 18 19Z"/></svg>`;
if(/cloud|overcast/.test(k))return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2"><path d="M7 18a4 4 0 0 1 .4-8 5 5 0 0 1 9.6 1.5A3.5 3.5 0 0 1 17 18Z"/></svg>`;
return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`};
let wx=null;try{wx=JSON.parse(localStorage.getItem('kx-wx')||'null')}catch(e){}
let sampleFn=null,wxBusy=false,wxErr='';
const shoresEl=document.getElementById('shores'),wxbar=document.getElementById('wxbar'),wxd=document.getElementById('wxd');
const ymd=i=>`2026-12-${String(DAYS[i].d).padStart(2,'0')}`;
const skyOf=c=>c==null?'':c===0?'Sunny':c===1?'Mostly sunny':c===2?'Partly cloudy':c===3?'Cloudy':c<50?'Fog':c<58?'Drizzle':c<68?'Rain':c<78?'Showers':c<83?'Showers':c<95?'Showers':'Storms';
const drawWx=()=>{
const want=ymd(sel),todayH=new Intl.DateTimeFormat('en-CA',{timeZone:'Pacific/Honolulu'}).format(new Date());let day=null,note='';
if(wx&&Array.isArray(wx.days)){day=wx.days.find(d=>d.date===want)||null;if(!day&&wx.days.length){const lastD=wx.days[wx.days.length-1].date;if(want>lastD)note=`${DAYS[sel].w} ${DAYS[sel].d} forecast isn't out yet`;else{day=wx.days.find(d=>d.date===todayH)||wx.days[0];note='showing today'}}}
const isToday=day&&day.date===todayH,now=isToday&&wx.now&&wx.fetched&&Date.now()-wx.fetched<3*3600e3?wx.now:null;
wxd.textContent=day?`${new Date(day.date+'T12:00:00').toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})}${isToday?' · today':''}${note?' · '+note:''}`:(note||(wxBusy?'Loading…':'Forecast loading'));
shoresEl.innerHTML=SH.map(([k,n,place])=>{const f=day&&day.shores&&day.shores[k],c=now&&now[k];
return `<div class="sh${k==='east'?' mine':''}" title="${esc(place)}"><small>${n} shore</small>${f?`<span class="t">${ico(f.sky)}${esc(f.hi)}°<span>/${esc(f.lo)}°</span></span><em class="sky">${esc(f.sky)}</em>${f.rain!=null&&f.rain!==''?`<em>${esc(f.rain)}% rain</em>`:''}${c?`<span class="now">Now ${esc(c.t)}°</span>`:''}`:`<span class="t">—</span><em>${wxBusy?'Loading…':'No forecast'}</em>`}</div>`}).join('');
const upd=wx&&wx.fetched?`Updated ${new Date(wx.fetched).toLocaleString('en-US',{weekday:'short',hour:'numeric',minute:'2-digit'})}`:'';
wxbar.innerHTML=`<button class="wxbtn" id="wxgo"${wxBusy?' disabled':''}>${wxBusy?'Checking…':'Refresh'}</button><span>${esc(wxErr||upd)}</span>`};
const saveWx=v=>{wx=v;try{localStorage.setItem('kx-wx',JSON.stringify(wx))}catch(_){}};
const loadOM=async()=>{const q=k=>SH.map(s=>s[k]).join(',');
const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${q(3)}&longitude=${q(4)}&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&temperature_unit=fahrenheit&timezone=Pacific%2FHonolulu&forecast_days=10`);
if(!r.ok)throw {message:'bad status'};let a=await r.json();if(!Array.isArray(a))a=[a];if(a.length!==4||!a[0].daily)throw {message:'bad shape'};
const days=a[0].daily.time.map((date,i)=>({date,shores:Object.fromEntries(SH.map(([k],j)=>{const d=a[j].daily;return [k,{hi:Math.round(d.temperature_2m_max[i]),lo:Math.round(d.temperature_2m_min[i]),sky:skyOf(d.weather_code[i]),rain:d.precipitation_probability_max[i]}]}))}));
const now=Object.fromEntries(SH.map(([k],j)=>[k,{t:Math.round(a[j].current.temperature_2m),sky:skyOf(a[j].current.weather_code)}]));
saveWx({days,now,fetched:Date.now(),src:'om'})};
const loadAI=async()=>{const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Pacific/Honolulu'}).format(new Date());
const v=await sampleFn.json(`Search the web for the current National Weather Service daily forecast for Kauai, Hawaii, by shore: north (Hanalei), east (Kapaa), south (Poipu), west (Waimea). Today in Hawaii is ${today}. Cover each day from today through 2026-12-26 that a forecast exists for. For each shore and day give the high and low in °F as numbers, a short sky description ("Sunny", "Partly cloudy", "Cloudy", "Showers", "Rain", "Storms"), and the chance of rain 0-100. Return only JSON: {"days":[{"date":"YYYY-MM-DD","shores":{"north":{"hi":0,"lo":0,"sky":"","rain":0},"east":{...},"south":{...},"west":{...}}}]}`,{webSearch:true});
if(!v||!Array.isArray(v.days)||!v.days.length)throw {message:'none'};v.days.sort((a,b)=>a.date<b.date?-1:1);saveWx({days:v.days,fetched:Date.now(),src:'ai'})};
const loadWx=async()=>{if(wxBusy)return;wxBusy=true;wxErr='';drawWx();
try{await loadOM()}catch(e){try{if(!sampleFn)throw e;await loadAI()}catch(e2){wxErr='Couldn\'t load the forecast — try Refresh'}}
wxBusy=false;drawWx()};
wxbar.addEventListener('click',e=>{if(e.target.id==='wxgo')loadWx()});
shoresReady=true;drawWx();
(async()=>{try{const c=window.claude;sampleFn=c&&c.use?await c.use('sample'):null}catch(e){sampleFn=null}if(!wx||wx.src!=='om'||Date.now()-wx.fetched>3600e3)loadWx()})();
setInterval(()=>{if(!wxBusy&&wx&&Date.now()-wx.fetched>3600e3)loadWx()},600e3);

// bookings + condo address
const bkEl=document.getElementById('bk');
const homeHTML=()=>addr?`<div class="addr"><b>${esc(addr)}</b><div class="btns"><a class="navb" href="${dirs(addr)}">Navigate to condo</a><button class="code" id="editAddr">Edit</button></div></div>`
:`<div class="addr"><p>Street address comes with the check-in instructions, about 3 days before (Dec 18). Paste it here once and the button will drive you straight there:</p><form id="addrForm" class="af"><input id="addrIn" class="q" placeholder="e.g. 4-1234 Kuhio Hwy, Kapaa, HI 96746" autocomplete="street-address"><button class="navb">Save</button></form><a class="m" href="${dirs(OFFICE)}">Until then: manager's office, 4-928 Kuhio Hwy (under a mile away) →</a></div>`;
const drawBK=()=>{bkEl.innerHTML=BK.map(b=>`<div class="bk${b.todo?' todo':''}${b.home?' home':''}" style="${b.c?'--c:'+b.c:''}"><small>${b.s}</small><h3>${b.t}</h3><p>${b.p}</p>${b.home?homeHTML():''}${b.code?`<button class="code" data-c="${b.code}">${b.code} <em>copy</em></button>`:''}${b.more?`<details class="more"><summary>Details</summary>${b.more}</details>`:''}</div>`).join('')};
drawBK();
bkEl.addEventListener('submit',e=>{e.preventDefault();const v=document.getElementById('addrIn').value.trim();if(!v)return;addr=v;try{localStorage.setItem('kx-addr',v)}catch(_){}drawBK();renderDay()});
bkEl.addEventListener('click',async e=>{if(e.target.id==='editAddr'){addr='';try{localStorage.removeItem('kx-addr')}catch(_){}drawBK();return}const b=e.target.closest('.code[data-c]');if(!b)return;const em=b.querySelector('em');try{await navigator.clipboard.writeText(b.dataset.c);em.textContent='copied ✓'}catch(_){em.textContent='hold to copy'}setTimeout(()=>em.textContent='copy',1800)});
document.getElementById('closed').innerHTML=CLOSED.map(([a,b])=>`<div><s>${a}</s><span>${b}</span></div>`).join('');

// agenda edits: saved to the shared page data when available, else on this phone
let planDb=null;
const persistLocal=()=>{try{localStorage.setItem('kx-plan',JSON.stringify(edits))}catch(e){}};
const saveEdit=async(ed,remove)=>{edits=edits.filter(x=>!remove.includes(x)).concat(ed);persistLocal();renderDay();tick();
if(planDb){try{for(const r of remove)await planDb.doc('plan/'+r.id).delete();await planDb.doc('plan/'+ed.id).set(ed)}catch(e){}}};
const removeEdit=async id=>{edits=edits.filter(x=>x.id!==id);persistLocal();renderDay();tick();if(planDb){try{await planDb.doc('plan/'+id).delete()}catch(e){}}};
dayEl.addEventListener('change',e=>{const c=e.target.closest('[data-tk]');if(!c)return;if(c.checked)ticks[c.dataset.tk]=1;else delete ticks[c.dataset.tk];try{localStorage.setItem('kx-bring',JSON.stringify(ticks))}catch(_){}});
dayEl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const day=sel;
if(b.dataset.rm){removeEdit(b.dataset.rm);return}
if(b.dataset.mv){const items=planItems(day),refs=items.map(x=>x.ref),k=refs.indexOf(b.dataset.ref),j=k+(+b.dataset.mv);if(k<0||j<0||j>=refs.length)return;[refs[k],refs[j]]=[refs[j],refs[k]];
const old=edits.filter(x=>x.kind==='order'&&x.day===day);const ed={id:'order-'+day,kind:'order',day,seq:refs,t:Date.now()};
saveEdit(ed,old).then(()=>{const ref=refs[j];const it=planItems(day).find(x=>x.ref===ref);if(it)renderDay(it.src==='add'?it.key:it.bi)});return}
if(b.dataset.del){const ref=b.dataset.del;const add=edits.find(x=>x.kind==='add'&&x.id===ref);if(add){removeEdit(ref);return}
saveEdit({id:'hide-'+day+'-'+ref,kind:'hide',day,ref,t:Date.now()},edits.filter(x=>x.kind==='hide'&&x.day===day&&x.ref===ref));return}
if(b.dataset.undo){const rm=edits.filter(x=>x.kind===b.dataset.undo&&x.day===day);edits=edits.filter(x=>!rm.includes(x));persistLocal();renderDay();tick();if(planDb)rm.forEach(r=>planDb.doc('plan/'+r.id).delete().catch(()=>{}))}});
const okEdit=v=>!!(v&&typeof v.id==='string'&&Number.isInteger(v.day)&&v.day>=0&&v.day<DAYS.length&&((v.kind==='hide'&&typeof v.ref==='string')||(v.kind==='order'&&Array.isArray(v.seq)&&v.seq.length<60&&v.seq.every(r=>typeof r==='string'))||(typeof v.name==='string'&&((v.kind==='add'&&Number.isFinite(v.min)&&v.min>=0&&v.min<1440)||(v.kind==='swap'&&Number.isInteger(v.idx)&&v.idx>=0&&v.idx<DAYS[v.day].items.length)))));
(async()=>{try{const c=window.claude;const d=c&&c.use?await c.use('db'):null;if(!d)return;planDb=d;
d.collection('plan').onSnapshot(snap=>{if(snap.metadata&&snap.metadata.fromCache&&!snap.docs.length)return;
const remote=snap.docs.map(x=>({...x.data(),id:x.id})).filter(okEdit);
if(!snap.docs.length&&edits.length){for(const ed of edits)d.doc('plan/'+ed.id).set(ed).catch(()=>{});return}
edits=remote;persistLocal();renderDay();tick()},()=>{})}catch(e){}})();

// search
const sheet=document.getElementById('sheet'),q=document.getElementById('q'),res=document.getElementById('res'),cats=document.getElementById('cats');
let cat='all';
const norm=s=>s.normalize('NFD').replace(/[̀-ͯʻ‘’']/g,'').toLowerCase();
const draw=()=>{
const terms=norm(q.value.trim()).split(/\s+/).filter(Boolean);
const list=P.filter(p=>(cat==='all'||p[1]===cat)).filter(p=>{const hay=norm(p[0]+' '+p[2]+' '+p[3]+' '+KW[p[1]]);return terms.every(t=>hay.includes(t))}).sort((a,b)=>(a[4]||0)-(b[4]||0));
const lbl={b:'Beach',e:'Eat',s:'Snack',i:'Iconic',g:'Grocery',h:'Shop'};
let h=list.map(p=>`<details class="r rd"><summary><div><span class="tag${p[4]?' shut':''}">${p[4]?'Closed':lbl[p[1]]} · ${esc(p[2])}</span><h3>${esc(p[0])}</h3></div><i aria-hidden="true">+</i></summary><div class="rb"><p>${esc(p[3])}</p>${p[4]?'':`<div class="lk"><button class="mapb alt" data-add="${P.indexOf(p)}">Add to agenda</button><a class="mapb" href="${map(p[0])}">Directions</a><a class="mapb ghost" href="${map(p[0])}">Photos &amp; reviews</a></div>`}</div></details>`).join('');
const term=q.value.trim()||(cat==='all'?'things to do':CATS.find(c=>c[0]===cat)[1]);
h+=`<div class="r web"><div><span class="tag">Search beyond the list</span><h3>“${esc(term)}” near Kapaʻa</h3><p>Opens Google Maps with live hours and reviews</p></div><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(term+' near Kapaa, Kauai')}">Go</a></div>`;
if(!list.length)h=`<p style="color:var(--mute);margin:8px 2px 12px">Nothing in the trip list for that — try the live search:</p>`+h;
res.innerHTML=h};
// add-to-agenda picker
let picking=null;
const drawPick=()=>{const p=P[picking.pi];const items=planItems(picking.day);
res.innerHTML=`<form class="pick" id="pickF"><button type="button" class="ebtn" id="pBack" style="justify-self:start;margin:0">‹ Back to results</button><h3>Add ${esc(p[0])}</h3>
<p class="lbl">Which day?</p><div class="dchips">${DAYS.map((d,i)=>`<button type="button" data-d="${i}" style="--c:${d.c}" aria-pressed="${i===picking.day}">${d.w} ${d.d}</button>`).join('')}</div>
<label class="opt"><input type="radio" name="mode" value="add"${picking.mode==='add'?' checked':''}><span><b>Fit it into an open time</b><br><input class="tin" type="time" id="pTime" value="${picking.time}" step="900" aria-label="Time"></span></label>
<p class="lbl">…or swap out a stop (it takes that stop's time)</p>
<div class="swaps">${items.filter(it=>it.src!=='add').map(it=>`<label class="opt"><input type="radio" name="mode" value="swap:${it.bi}"${picking.mode==='swap:'+it.bi?' checked':''}><span><time>${it.t}</time>${it.h}</span></label>`).join('')}</div>
<p class="pmsg" id="pMsg"></p>
<div class="prow"><button class="navb">Save to agenda</button></div></form>`;
res.scrollTop=0};
const startPick=pi=>{picking={pi,day:sel,mode:'add',time:'14:00'};drawPick()};
res.addEventListener('click',e=>{const a=e.target.closest('[data-add]');if(a){e.preventDefault();startPick(+a.dataset.add);return}
if(!picking)return;
if(e.target.id==='pBack'){picking=null;draw();return}
const d=e.target.closest('[data-d]');if(d){picking.day=+d.dataset.d;picking.mode='add';drawPick()}});
res.addEventListener('change',e=>{if(!picking)return;if(e.target.name==='mode')picking.mode=e.target.value;if(e.target.id==='pTime'){picking.time=e.target.value;picking.mode='add';const r=res.querySelector('input[value=add]');if(r)r.checked=true}});
res.addEventListener('submit',async e=>{e.preventDefault();if(!picking)return;const p=P[picking.pi];
const base={day:picking.day,name:p[0],area:p[2],desc:p[3],t:Date.now()};let ed;
if(picking.mode==='add'){const v=document.getElementById('pTime').value;if(!/^\d{2}:\d{2}$/.test(v)){document.getElementById('pMsg').textContent='Pick a time';return}const [hh,mm]=v.split(':').map(Number);ed={...base,kind:'add',min:hh*60+mm}}
else{const idx=+picking.mode.split(':')[1];ed={...base,kind:'swap',idx}}
ed.id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const old=ed.kind==='swap'?edits.filter(x=>x.kind==='swap'&&x.day===ed.day&&x.idx===ed.idx):[];
await saveEdit(ed,old);
const day=picking.day,key=ed.kind==='add'?ed.id:ed.idx;picking=null;shut();go(day,key);
setTimeout(()=>document.getElementById('day').scrollIntoView({behavior:'smooth',block:'start'}),60)});
const open=()=>{picking=null;sheet.classList.add('open');document.body.style.overflow='hidden';draw();setTimeout(()=>q.focus(),60)};
const shut=()=>{sheet.classList.remove('open');document.body.style.overflow='';document.getElementById('fab').focus()};
document.getElementById('fab').onclick=open;
document.getElementById('close').onclick=shut;
document.getElementById('scrim').onclick=shut;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&sheet.classList.contains('open'))shut()});
cats.innerHTML=CATS.map(([k,l])=>`<button data-k="${k}" aria-pressed="${k===cat}">${l}</button>`).join('');
cats.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cat=b.dataset.k;cats.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});
q.addEventListener('input',draw);

// next-up timer: [time, label, shown time, day index, item index, flight?]
const MT='-07:00',PT='-08:00',HT='-10:00';
const EV=[
['2026-12-20T11:25'+MT,'Delta check-in opens','11:25 AM MT',0,0,1],
['2026-12-21T08:15'+MT,'Leave home for SLC','8:15 AM MT',0,0],
['2026-12-21T09:30'+MT,'Be at SLC · bag drop','9:30 AM MT',0,0,1],
['2026-12-21T11:25'+MT,'DL0829 SLC → LAX','11:25 AM MT',0,1,1],
['2026-12-21T15:35'+PT,'DL0428 LAX → Līhuʻe','3:35 PM PT',0,3,1],
['2026-12-21T19:35'+HT,'Land in Kauai','~7:35 PM',0,4,1],
['2026-12-21T20:30'+HT,'Safeway grocery run','8:30 PM',0,5],
['2026-12-21T21:15'+HT,'Condo check-in','9:15 PM',0,6],
['2026-12-22T10:00'+HT,'Swim shorts in Kapaʻa','10:00 AM',1,1],
['2026-12-22T11:00'+HT,'Coastal path','11:00 AM',1,2],
['2026-12-22T12:30'+HT,'Lunch · Pono Market','12:30 PM',1,3],
['2026-12-22T13:45'+HT,'Surf lesson check-in · Kalapaki','1:45 PM',1,4],
['2026-12-22T16:00'+HT,'Wailua Shave Ice','4:00 PM',1,5],
['2026-12-23T09:00'+HT,'Drive to Shipwreck Beach','9:00 AM',2,1],
['2026-12-23T09:45'+HT,'Mahaʻulepu coastal hike','9:45 AM',2,2],
['2026-12-23T11:00'+HT,'Turtle snorkel, Poʻipū','11:00 AM',2,3],
['2026-12-23T12:15'+HT,'Lunch · Koloa Fish Market','12:15 PM',2,4],
['2026-12-23T13:00'+HT,'Spouting Horn','1:00 PM',2,5],
['2026-12-23T13:30'+HT,'Beach time at Poʻipū','1:30 PM',2,6],
['2026-12-23T15:30'+HT,'Kauai Culinary Market','3:30 PM',2,7],
['2026-12-23T17:30'+HT,'Sunset at Poʻipū','5:30 PM',2,8],
['2026-12-23T18:15'+HT,'Drive back to Kapaʻa','6:15 PM',2,9],
['2026-12-24T06:30'+HT,'Leave for the canyon','6:30 AM',3,0],
['2026-12-24T08:00'+HT,'Waimea Canyon lookouts','8:00 AM',3,1],
['2026-12-24T09:30'+HT,'Hike Pihea Trail','9:30 AM',3,2],
['2026-12-24T13:00'+HT,'Lunch · Ishihara Market','1:00 PM',3,3],
['2026-12-24T18:00'+HT,'Festival of Lights','6:00 PM',3,5],
['2026-12-25T09:30'+HT,'Leave for Waipa','9:30 AM',4,1],
['2026-12-25T10:50'+HT,'Shuttle check-in, Waipa','10:50 AM',4,2],
['2026-12-25T11:00'+HT,'Shuttle to Hāʻena','11:00 AM',4,3],
['2026-12-25T15:30'+HT,'Be back at Waipa','3:30 PM',4,6],
['2026-12-25T16:00'+HT,'Leave Hanalei for dinner','4:00 PM',4,7],
['2026-12-25T17:30'+HT,'Christmas dinner · Kukui\'s','5:30 PM',4,8],
['2026-12-25T21:45'+HT,'Flight check-in opens','9:45 PM',4,9,1],
['2026-12-26T09:00'+HT,'Kuilau Ridge hike','9:00 AM',5,1],
['2026-12-26T12:30'+HT,'Lunch in Kapaʻa','12:30 PM',5,2],
['2026-12-26T15:00'+HT,'Pack up at the condo','3:00 PM',5,3],
['2026-12-26T15:45'+HT,'Set up the camera','3:45 PM',5,4],
['2026-12-26T16:00'+HT,'Beach photos','4:00 PM',5,5],
['2026-12-26T17:00'+HT,'Condo checkout','5:00 PM',5,7],
['2026-12-26T18:45'+HT,'Drive to the airport','6:45 PM',5,9],
['2026-12-26T19:15'+HT,'Return the rental car','7:15 PM',5,10,1],
['2026-12-26T19:45'+HT,'Be at LIH airport','7:45 PM',5,11,1],
['2026-12-26T21:45'+HT,'DL0375 LIH → SEA','9:45 PM',5,12,1],
['2026-12-27T09:33'+PT,'DL1016 SEA → SLC','9:33 AM PT',5,11,1],
['2026-12-27T12:46'+MT,'Home in Utah','12:46 PM MT',5,11,1]
].map(e=>({t:Date.parse(e[0]),w:e[1],at:e[2],day:e[3],it:e[4],f:e[5]}));
const nu=document.getElementById('next-up');
const fmt=ms=>{const m=Math.max(1,Math.round(ms/6e4)),d=Math.floor(m/1440),h=Math.floor(m%1440/60),mm=m%60;return d?`${d}d ${h}h`:h?`${h}h ${mm}m`:`${mm}m`};
const tz=a=>a.includes('MT')?'America/Denver':a.includes('PT')?'America/Los_Angeles':'Pacific/Honolulu';
let cur=null;
const strip=h=>String(h).replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>');
const allEv=()=>{const out=[],P2={};const pl=d=>P2[d]||(P2[d]=planItems(d));
for(const e of EV){const items=pl(e.day);const it=items.find(x=>x.slot.src!=='add'&&x.slot.bi===e.it);
if(!it){if(e.f)out.push(e);continue}
const same=it.src!=='add'&&it.bi===e.it&&it.src!=='swap';
out.push({...e,w:e.f||same?e.w:strip(it.h),it:it.src==='add'?it.key:it.bi})}
for(let d=0;d<DAYS.length;d++)for(const it of pl(d))if(it.slot.src==='add'){const m=it.slot.min,hh=String(Math.floor(m/60)).padStart(2,'0'),mm=String(m%60).padStart(2,'0');out.push({t:Date.parse(`2026-12-${DAYS[d].d}T${hh}:${mm}-10:00`),w:strip(it.h),at:fmtMin(m),day:d,it:it.src==='add'?it.key:it.bi})}
return out.sort((a,b)=>a.t-b.t)};
const tick=()=>{const n=Date.now(),e=allEv().find(x=>x.t>n);cur=e;
if(!e){nu.classList.remove('on');return}
const left=e.t-n,t=fmt(left),wd=new Date(e.t).toLocaleDateString('en-US',{weekday:'short',timeZone:tz(e.at)});
let big,msg;
if(left>=864e5){big=`${t} to go`;msg='Plenty of time.'}
else if(left>=72e5){big=`${t} to chill`;msg=e.f?'Then it\'s flight time.':'Nothing planned till then.'}
else if(left>=27e5){big=`${t} left`;msg='Start wrapping up.'}
else{big=`${t} — move!`;msg=e.f?'Grab bags, IDs, phones.':'Shoes on, load the car.'}
document.getElementById('nu-what').textContent=`Next: ${e.w} · ${wd} ${e.at}`;
document.getElementById('nu-time').textContent=big;
document.getElementById('nu-msg').textContent=msg;
nu.classList.toggle('fly',!!e.f);nu.style.setProperty('--k',e.f?'#fff':left<27e5?'#ff7a45':'#f0a24a');
nu.setAttribute('aria-label',`Next: ${e.w}, ${big}`);
nu.classList.add('on')};
const nuS=document.getElementById('nuSheet'),nuB=document.getElementById('nuBody');
const nuOpen=()=>{if(!cur)return;const it=planItems(cur.day).find(x=>x.key===cur.it||(x.src!=='add'&&x.bi===cur.it));const D=DAYS[cur.day];
nuB.innerHTML=`<small style="color:${D.c}">${D.w} Dec ${D.d} · ${D.r}</small><h2>${esc(cur.w)}</h2><p class="nuw"><b>${esc(document.getElementById('nu-time').textContent)}</b> · ${esc(cur.at)}</p>${it?`${it.tags.length?`<div class="tags">${it.tags.map(g=>`<span>${g}</span>`).join('')}</div>`:''}<p>${it.d}</p>${link(it.m,it.ex)}`:''}<div class="lk" style="margin-top:12px"><button class="mapb ghost" id="nuDay">See the whole day</button></div>`;
nuS.classList.add('open');document.body.style.overflow='hidden'};
const nuShut=()=>{nuS.classList.remove('open');document.body.style.overflow=''};
nu.addEventListener('click',nuOpen);
document.getElementById('nuScrim').onclick=nuShut;document.getElementById('nuX').onclick=nuShut;
nuB.addEventListener('click',e=>{if(e.target.id==='nuDay'&&cur){nuShut();go(cur.day,cur.it);document.getElementById('day').scrollIntoView({behavior:'smooth',block:'start'})}});
tick();setInterval(tick,30000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});

}

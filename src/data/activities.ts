import { Activity } from '../types';

export const ACTIVITIES: Activity[] = [
  {
    id: '1',
    title: 'Orange Bay Island Snorkeling Trip with Buffet Lunch & Water Sports',
    description: 'Sail the turquoise waters of the Red Sea to Orange Bay Beach. Relax on the white sandy sands, snorkel at two vibrant reefs, and enjoy a delicious buffet lunch.',
    longDescription: 'Discover the gorgeous resort island of Orange Bay on this full-day Red Sea sailing tour from Hurghada. Step onto a beautiful double-deck yacht and cruise out to Orange Bay, a protected beach paradise with crystal clear shallow waters, gorgeous wooden swings, and hammocks placed in the turquoise lagoon. Along the way, stop at two of Hurghada’s finest coral reef snorkeling spots, where expert guides will lead you through underwater marvels of brain corals, butterflyfish, and clownfish. Enjoy a freshly prepared open buffet lunch on board with grilled meats, seafood, salads, and soft drinks. Conclude your day with some thrilling banana boat and quadra-tube inflatable rides before cruising back to the marina as local music plays.',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80',
    category: 'water',
    categoryLabel: 'Water Sports & Islands',
    duration: '8 hours',
    rating: 4.7,
    reviewCount: 3840,
    pricePerPerson: 25,
    priceChild: 12,
    originalPrice: 32,
    highlights: [
      'Spend up to 2 relaxing hours on the white sands of Orange Bay Island',
      'Snorkel at two prime Red Sea coral reefs with high-grade snorkeling gear provided',
      'Savor a freshly prepared Mediterranean open buffet lunch on the yacht',
      'Have fun with high-speed banana boat and inflatable water-toy rides',
      'Enjoy round-trip pickup and drop-off from any hotel in Hurghada'
    ],
    whatsIncluded: [
      'Hotel pickup and drop-off in air-conditioned vehicle',
      'All snorkeling equipment (masks, snorkels, fins, life vests)',
      'Professional certified snorkeling guide',
      'Orange Bay Island national park entrance fees',
      'Open buffet lunch on board (with vegetarian options)',
      'Unlimited soft drinks, mineral water, coffee, and tea',
      'Banana boat and water sofa rides'
    ],
    whatsNotIncluded: [
      'Government environmental marine park tax (€5 per person, paid in cash)',
      'Professional photo and video packages (available to purchase)',
      'Personal expenses and tips'
    ],
    pickupIncluded: true,
    pickupInfo: 'Pickup from Hurghada hotels is included. Pickup from Makadi Bay, Sahl Hasheesh, El Gouna, or Soma Bay is available for an extra €5-10 charge per person.',
    mobileTicket: true,
    freeCancellation: true,
    reserveNowPayLater: true,
    languages: ['English', 'German', 'Russian', 'French', 'Arabic'],
    suitableFor: ['Families', 'Couples', 'Solo travelers', 'Friends', 'All ages'],
    availableTimes: ['08:00 AM', '09:00 AM'],
    reviews: [
      {
        id: 'r1_1',
        userName: 'Sarah M.',
        userCountry: 'United Kingdom',
        rating: 5,
        date: '2026-06-15',
        comment: 'Absolutely outstanding! Orange Bay was stunningly beautiful. The wooden sea swing made for amazing photos. The reef guides were so helpful—some in our group couldn\'t swim well, and they guided them individually with life buoys. Lunch was fresh and delicious.',
        helpfulCount: 24
      },
      {
        id: 'r1_2',
        userName: 'Hans K.',
        userCountry: 'Germany',
        rating: 5,
        date: '2026-06-10',
        comment: 'Very professional tour. Pickup was exactly on time at 07:45 in front of our resort lobby. The boat is large, modern, and very clean. Hand hygiene was prioritized before lunch. Recommended!',
        helpfulCount: 18
      },
      {
        id: 'r1_3',
        userName: 'Aline D.',
        userCountry: 'France',
        rating: 4,
        date: '2026-06-02',
        comment: 'Wonderful locations, but Orange Bay can get quite crowded in the afternoon during peak season. Snorkeling spots are beautiful, saw eagle rays and clownfish. Excellent guides.',
        helpfulCount: 9
      }
    ]
  },
  {
    id: '2',
    title: 'Hurghada: 5-Hour Sahara Safari by Quad, Jeep, Camel, & BBQ',
    description: 'Tackle the Hurghada dunes! Hop into an open-top Jeep, drive your own ATV quad bike, ride a camel, and visit an authentic Bedouin village for dinner under the stars.',
    longDescription: 'Get your adrenaline pumping on this comprehensive Sahara Desert adventure. Your experience starts with a high-speed Jeep pickup from your hotel, driving deep into the Egyptian desert plains. Arrive at the safari station to receive a safety briefing and test drive your rugged 4x4 quad bike (ATV). Zoom through the vast sand valleys for 45 minutes, driving toward a traditional Bedouin settlement. At the village, meet hospitable local Bedouins, sip aromatic Bedouin herbal tea, and embark on a short, scenic camel ride over the dusty ridges. Climb a sand peak to witness a spectacular golden Sahara sunset. Finally, enjoy an authentic open-air BBQ dinner under a starry night canopy, accompanied by folk tanoura dancing, belly dancing, and fire-breathing shows.',
    image: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=1200&q=80',
    category: 'desert',
    categoryLabel: 'Desert Safaris',
    duration: '5 hours',
    rating: 4.8,
    reviewCount: 2950,
    pricePerPerson: 30,
    priceChild: 15,
    highlights: [
      'Ride a powerful quad bike (ATV) across the iconic golden sand dunes',
      'Journey inside a 4x4 safari Jeep for an exciting off-road canyon ride',
      'Visit a Bedouin village, sip local tea, and experience standard camel riding',
      'Watch a magnificent sunset over the majestic mountains of the Red Sea desert',
      'Savor a buffet dinner while enjoying traditional Tanoura & fire performances'
    ],
    whatsIncluded: [
      'Hotel pickup and drop-off in a 4x4 Land Cruiser Jeep',
      'Quad bike (ATV) instruction and test drive',
      'All-terrain quad ride (approx. 45-50 min total)',
      'Bedouin village guided walk and Bedouin herbal tea',
      'Camel ride experience across desert tracks',
      'Barbecue buffet dinner with grilled chicken, kofta, and salads',
      'Unlimited bottled water and warm tea',
      'Oriental folkloric show (Belly dance, Tanoura, Fire performance)'
    ],
    whatsNotIncluded: [
      'Desert scarf (Shemagh) and safety goggles (available to rent/buy for €3-5)',
      'Professional camera team photo book'
    ],
    pickupIncluded: true,
    pickupInfo: 'Complementary pickup from any hotel in Hurghada. For remote hotels in El Gouna or Soma Bay, a €10 surcharge per vehicle applies.',
    mobileTicket: true,
    freeCancellation: true,
    reserveNowPayLater: true,
    languages: ['English', 'German', 'Italian', 'Russian', 'Arabic'],
    suitableFor: ['Adventure seekers', 'Couples', 'Groups of friends', 'Families (12+ for driving)'],
    availableTimes: ['01:30 PM', '02:00 PM'],
    reviews: [
      {
        id: 'r2_1',
        userName: 'Dmitry S.',
        userCountry: 'Poland',
        rating: 5,
        date: '2026-06-20',
        comment: 'Absolute highlight of our holiday! Driving the quad bikes across the desert felt like Mad Max. Highly recommend buying the scarf and goggles at the station because it gets dusty. Sunset was magic.',
        helpfulCount: 31
      },
      {
        id: 'r2_2',
        userName: 'Jessica L.',
        userCountry: 'United Kingdom',
        rating: 5,
        date: '2026-06-14',
        comment: 'Everything was smooth. The Jeep ride was super bumpy and so fun! Feeding and riding the camels was beautiful, and the Bedouin family was extremely welcoming. Show was awesome.',
        helpfulCount: 15
      },
      {
        id: 'r2_3',
        userName: 'Markus W.',
        userCountry: 'Austria',
        rating: 4,
        date: '2026-05-28',
        comment: 'Very fun tour, very nice food. Quad biking is strictly guided so you stay in a single line, but still fast enough to enjoy. Bedouin tea is brilliant.',
        helpfulCount: 12
      }
    ]
  },
  {
    id: '3',
    title: 'From Hurghada: Luxor Valley of the Kings Full-Day Excursion',
    description: 'Travel from Hurghada to the ancient city of Luxor. Visit the massive Karnak Temple, the magnificent Valley of the Kings, and Colossi of Memnon with an Egyptologist guide.',
    longDescription: 'Prepare for an awe-inspiring historical journey as you leave Hurghada early in the morning, traversing the majestic Red Sea Mountains and the scenic Nile Valley to reach Luxor—the open-air museum of the world. Upon arrival, step back 4,000 years under the guidance of an authorized Egyptologist. Explore Karnak Temple, the largest religious complex ever constructed, walking through the breathtaking Hypostyle Hall with its 134 colossal columns. Cross the peaceful Nile River on a traditional motorboat, head to a riverbank restaurant for lunch, and proceed to the West Bank. Walk inside the grand mortuary Temple of Hatshepsut, Egypt\'s pioneering female Pharoah, and descend into 3 tombs in the world-famous Valley of the Kings. Conclude your tour gazing up at the towering 18-meter-tall Colossi of Memnon guardians.',
    image: 'https://images.unsplash.com/photo-1600577916048-804c9191e36c?auto=format&fit=crop&w=1200&q=80',
    category: 'daytrips',
    categoryLabel: 'Historical Day Trips',
    duration: '15-16 hours',
    rating: 4.8,
    reviewCount: 4120,
    pricePerPerson: 90,
    priceChild: 45,
    originalPrice: 110,
    highlights: [
      'Descend into 3 royal tombs inside the mystical Valley of the Kings',
      'Walk through the world-famous Great Hypostyle Hall at Karnak Temple',
      'Be awe-struck by the cliff-side Temple of Queen Hatshepsut',
      'Enjoy an included sailboat crossing of the Nile and a local lunch',
      'Travel in ultimate comfort in an air-conditioned luxury travel motorcoach'
    ],
    whatsIncluded: [
      'Round-trip hotel transfer by comfortable AC luxury bus',
      'Professional certified, multilingual Egyptologist guide',
      'Entrance tickets to Karnak Temple and hatshepsut temple',
      'General pass of Valley of the Kings (access to 3 spectacular tombs)',
      'Delicious lunch buffet at a Nile-view restaurant in Luxor',
      'Nile River motorboat crossing ride',
      'All tourism police permits, local taxes, and processing'
    ],
    whatsNotIncluded: [
      'Beverages during lunch',
      'Entrance to King Tutankhamun\'s active tomb (approx. €12 surcharge on-site)',
      'Boat trip to Banana Island (optional €10 fee, paid to boat captain)'
    ],
    pickupIncluded: true,
    pickupInfo: 'Early morning pickup between 04:30 AM and 05:15 AM depending on hotel location. Boxed breakfast from your hotel is recommended—most hotels provide this if ordered the night before.',
    mobileTicket: true,
    freeCancellation: true,
    reserveNowPayLater: true,
    languages: ['English', 'German', 'Spanish', 'Italian', 'Russian'],
    suitableFor: ['Culture lovers', 'Families', 'Couples', 'Solo adventurers'],
    availableTimes: ['04:45 AM', '05:00 AM'],
    reviews: [
      {
        id: 'r3_1',
        userName: 'Alexander P.',
        userCountry: 'Sweden',
        rating: 5,
        date: '2026-06-18',
        comment: 'Luxor is a must-see! Yes, the ride is long (around 4 hours each way), but the bus was extremely comfortable, and our expert Egyptologist guide, Emad, kept us completely captivated with stories of Pharaohs. Seeing the tombs in person is breathtaking.',
        helpfulCount: 42
      },
      {
        id: 'r3_2',
        userName: 'Elena G.',
        userCountry: 'Italy',
        rating: 5,
        date: '2026-06-08',
        comment: 'Karnak Temple feels surreal. The columns are so big! The Nile boat tour was short but beautiful, and lunch was delicious. Our guide went slow enough so we did not melt in the Luxor heat. Carry an umbrella for shade!',
        helpfulCount: 22
      },
      {
        id: 'r3_3',
        userName: 'William B.',
        userCountry: 'United States',
        rating: 4,
        date: '2026-05-19',
        comment: 'Excellent value for money. Mind-blowing architecture. Be prepared for aggressive street sellers at the exits of temples. Just say "la, shukran" (no, thank you) and walk past.',
        helpfulCount: 15
      }
    ]
  },
  {
    id: '4',
    title: 'Red Sea Scuba Diving Boat Trip with 2 Dives & Boat Lunch',
    description: 'Perfect for beginners and certified divers! Explore two wonderful deep dive sites in the Red Sea under the 1-on-1 supervision of a certified PADI instructor.',
    longDescription: 'Immerse yourself below the surface in one of the world\'s top-rated marine ecosystems. The Red Sea is famous for its warm waters, minimal currents, and near-perfect visibility. Whether you have never dived before or are a licensed diver, this tour offers an unforgettable underwater experience. Board our specialized 25-meter diving vessel and enjoy a safety and training briefing. Unpack state-of-the-art oxygen tanks, regulators, and wetsuits. Take two distinct dives, each lasting 30-45 minutes and dipping down 6 to 12 meters, accompanied by 1-on-1 personal instruction. Swim past spectacular coral reefs populated by Moray eels, sea turtles, stingrays, and thousands of neon reef fish. Enjoy a healthy buffet lunch on the sun deck between dives.',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80', // Diving
    category: 'diving',
    categoryLabel: 'Scuba Diving & Reefs',
    duration: '7 hours',
    rating: 4.9,
    reviewCount: 1980,
    pricePerPerson: 35,
    priceChild: 18,
    highlights: [
      'Embark on two underwater dives at two distinct, pristine Red Sea reefs',
      'Absolute beginner-friendly—no prior diving certification or experience needed',
      'Dive with 1-on-1 individual support from a certified PADI dive instructor',
      'Relax on the marine sundeck and eat a freshly booked buffet lunch',
      'Snorkeling gear is fully included for friends who prefer to stay on the surface'
    ],
    whatsIncluded: [
      'Hotel pickup and drop-off in Hurghada town',
      'All heavy scuba diving gear (suits, regulators, BC, weights, tanks)',
      'Two supervised guided open-water dives with 1-on-1 care',
      'Freshly prepared onboard buffet lunch',
      'Hot beverages (coffee, tea), mineral water, and soft drinks',
      'Complementary snorkeling masks and fins'
    ],
    whatsNotIncluded: [
      'Government environmental marine park tax (€5 per person, paid in cash)',
      'Souvenir photos taken by underwater photographers'
    ],
    pickupIncluded: true,
    pickupInfo: 'Pickup from Hurghada hotels is included starting around 08:15 AM. Diving boat departs precisely at 09:15 AM from Marina.',
    mobileTicket: true,
    freeCancellation: true,
    reserveNowPayLater: true,
    languages: ['English', 'German', 'Russian', 'Arabic'],
    suitableFor: ['Beginners', 'Sports enthusiasts', 'Couples', 'Uncertified & certified divers'],
    availableTimes: ['08:00 AM', '08:30 AM'],
    reviews: [
      {
        id: 'r4_1',
        userName: 'Laura H.',
        userCountry: 'Switzerland',
        rating: 5,
        date: '2026-06-21',
        comment: 'I was terrifed of diving for the first time, but my divemaster, Omar, was incredibly gentle. He held my hand the entire time and guided me slowly downwards. I saw a giant spotted ray and an octopus! A dream come true.',
        helpfulCount: 50
      },
      {
        id: 'r4_2',
        userName: 'Pavel K.',
        userCountry: 'Czech Republic',
        rating: 5,
        date: '2026-06-11',
        comment: 'Unbeatable price for two dives. Boat is very stable and has plenty of space to sunbathe on the top deck. Food was very simple but clean and tasting good. Diving gear was in top condition.',
        helpfulCount: 29
      }
    ]
  },
  {
    id: '5',
    title: 'Dolphin House Royal Sea Cruise with Snorkeling & Lunch',
    description: 'Cruise to the famous "Dolphin House" reef, a natural sanctuary for wild spinner dolphins. Practice snorkeling, swim alongside wild dolphins, and enjoy water sports.',
    longDescription: 'Sail with the absolute highest probability of spotting wild dolphins in their local waters. Board a luxury royal yacht from Hurghada and set course for the famous Dolphin House Reef (Shaab El Fanadir), where pods of playful local Spinner Dolphins live and swim. Put on your high-grade mask and life vest, hop into the ocean, and observe these graceful marine creatures as they jump and glide next to you in their native home. Following this magical encounter, sail to a second marine park to snorkel across untouched soft and hard coral gardens. Enjoy a rich gourmet seafood and BBQ lunch buffet on board the shaded dining deck, complete with mocktails, ice-cold sodas, and fresh tropical fruit platters.',
    image: 'https://images.unsplash.com/photo-1570481662006-a3a1374699e8?auto=format&fit=crop&w=1200&q=80', // Dolphin
    category: 'cruises',
    categoryLabel: 'Boat Cruises & Dolphins',
    duration: '8 hours',
    rating: 4.7,
    reviewCount: 2470,
    pricePerPerson: 25,
    priceChild: 12,
    highlights: [
      'Travel by premium boat to the natural wild Spinner Dolphin sanctuary',
      'Outstanding chance to swim beside dolphins in their wild habitat',
      'Snorkel across a gorgeous conservation reef filled with sea grass and turtles',
      'Gorge on a luxury hot seafood, grill, and local dessert buffet lunch on board',
      'Free hotel transfer, life vest, and snorkeling guidance'
    ],
    whatsIncluded: [
      'Hotel pickup and drop-off in Hurghada',
      'Snorkeling equipment rental and local eco-diving fees',
      'Experienced dolphin conservation guide',
      'Onboard open buffet lunch with fresh seafood & grilled kofta',
      'Fresh fruit slices (melon, bananas) and drinks',
      'Fun water sports rides (banana boat)'
    ],
    whatsNotIncluded: [
      'Government environmental marine park tax (€5 per person, paid in cash)',
      'Hotel pickup from Soma Bay / Safaga (€7 surcharge)'
    ],
    pickupIncluded: true,
    pickupInfo: 'Pickup from Hurghada hotel lobbies around 08:00 AM. Look for the driver in a white van holding the list with your name.',
    mobileTicket: true,
    freeCancellation: true,
    reserveNowPayLater: true,
    languages: ['English', 'German', 'Polish', 'Arabic'],
    suitableFor: ['Families with kids', 'Couples', 'Wildlife lovers', 'Swimmers'],
    availableTimes: ['08:00 AM', '08:30 AM'],
    reviews: [
      {
        id: 'r5_1',
        userName: 'Emily T.',
        userCountry: 'Canada',
        rating: 5,
        date: '2026-06-19',
        comment: 'This was spectacular! We swam in the open water and a family of 6 dolphins swam right underneath us. It was incredibly emotional. The crew strictly respects the animals and does not let tourists chase them, which I appreciated.',
        helpfulCount: 38
      },
      {
        id: 'r5_2',
        userName: 'Zoe P.',
        userCountry: 'United Kingdom',
        rating: 4,
        date: '2026-06-05',
        comment: 'Dolphins are not guaranteed because they are wild, but we were lucky to see plenty! The coral reef snorkeling afterwards was actually even better—the colors were so bright. Highly recommend.',
        helpfulCount: 14
      }
    ]
  },
  {
    id: '6',
    title: 'Hurghada: Sunset Quad Bike Safari with Camel Ride & Bedouin Tea',
    description: 'A swift 3-hour evening desert escape. Speed through the rugged desert on your own ATV quad, enjoy a camel ride at twilight, and enjoy fresh herbal tea.',
    longDescription: 'Short on time but want to experience the magic of the Sinai desert? This 3-hour afternoon tour is the perfect blend of thrills and Egyptian desert culture. Travel from your hotel straight to the quad bike center in a cozy shuttle. Fit your helmet, tie your Bedouin headscarf, and hop onto an automatic ATV. Follow your experienced desert runner guide across rugged canyons and dirt plateaus, feeling the hot desert air rush past during a 20-kilometer quad bike route. Pull up at a Bedouin desert camp to rest. Sample fresh hot Bedouin flatbread baked over open coals, drink tea spiced with wild desert sage, and hop onto a friendly camel for photos in the beautiful late afternoon desert glow.',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80', // Quad desert sunset
    category: 'desert',
    categoryLabel: 'Desert Safaris',
    duration: '3 hours',
    rating: 4.7,
    reviewCount: 1620,
    pricePerPerson: 25,
    priceChild: 12,
    originalPrice: 30,
    highlights: [
      'Ride an individual quad bike across 20+ kilometers of raw desert trails',
      'Perfect 3-hour afternoon duration that fits easily into lazy vacation days',
      'Take photos riding camels over desert hills in beautiful golden hour light',
      'Unwind at a tranquil Bedouin encampment with fresh local flatbread and sage tea',
      'Fitted safety helmet, sand gear, and round-trip transfers are fully included'
    ],
    whatsIncluded: [
      'Comfortable pickup and drop-off from Hurghada hotels',
      'ATV quad bike rental and safety briefing',
      'Protective safety helmet on-site',
      'Scenic camel ride experience',
      'Authentic Bedouin sage tea and handmade mountain flatbread',
      'Certified desert tour guide'
    ],
    whatsNotIncluded: [
      'Goggles and desert scarf (available to buy for €3)',
      'Water bottles (can purchase at base station)'
    ],
    pickupIncluded: true,
    pickupInfo: 'Pickup is at 02:45 PM from your hotel. Return around 06:15 PM, perfectly in time to have dinner at your resort buffet.',
    mobileTicket: true,
    freeCancellation: true,
    reserveNowPayLater: true,
    languages: ['English', 'German', 'French', 'Russian', 'Arabic'],
    suitableFor: ['Groups', 'Quick outings', 'Couples', 'Teens & families'],
    availableTimes: ['02:30 PM', '03:00 PM'],
    reviews: [
      {
        id: 'r6_1',
        userName: 'Tom H.',
        userCountry: 'Netherlands',
        rating: 5,
        date: '2026-06-13',
        comment: 'Incredible value for money! (€18 is super low for this quality). We spent a solid 1h15m driving the quads. Camels were cute and the camp was simple and comfortable. Perfect length of time.',
        helpfulCount: 20
      },
      {
        id: 'r6_2',
        userName: 'Katarina L.',
        userCountry: 'Slovakia',
        rating: 4,
        date: '2026-06-03',
        comment: 'Very professional. Quads are fully automatic so very easy to ride even for my daughter. Take glasses because sand gets in eyes.',
        helpfulCount: 11
      }
    ]
  },
  {
    id: '7',
    title: 'Parasailing Adventure with Speedboat Cruise & Red Sea Panoramas',
    description: 'Fly high above the Red Sea shoreline! Drift 150 feet high tied to a state-of-the-art speedboat. Fly single or tandem with a friend.',
    longDescription: 'Get a bird\'s-eye view of beautiful Hurghada, the Red Sea, and the surrounding desert and mountains. Board our luxury speedboat at the marina and cruise out into the warm coastal waters. Meet our expert flight crew who will fit you into a professional harness and explain safety details. Stand on the specialized launch pad at the back of the boat, and feel yourself lift gently into the sky as the parachute catches the thermal air currents. Soar up to 50 meters (150 feet) above the water, taking in jaw-dropping 360-degree panoramas of Giftun islands, luxury superyachts, and the dramatic mountain ranges. Fly by yourself or side-by-side with a loved one (tandem flight, combined weight up to 150kg). Have a soft dip of your toes in the sea before carrying out a perfect landing back on the boat.',
    image: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1200&q=80', // ocean/flight
    category: 'water',
    categoryLabel: 'Water Sports & Islands',
    duration: '1 hour',
    rating: 4.8,
    reviewCount: 910,
    pricePerPerson: 19,
    priceChild: 19,
    highlights: [
      'Gently soar up to 50 meters high for breathtaking bird\'s-eye Red Sea views',
      'Fly completely single or double tandem with a partner for a shared experience',
      'Extremely safe with high-grade, daily safety checked harnesses and gear',
      'Fun speedboat cruise along the prestigious Hurghada coastline',
      'Friendly english-speaking captain and flight marshals'
    ],
    whatsIncluded: [
      'Hotel pickup and drop-off services',
      'Boat cruise on a professional parasailing launch vessel',
      'Approx. 10-12 minutes of pure sky flight time',
      'All high-standard safety equipment, life vests, and harnesses',
      'Comprehensive pre-flight briefing',
      'Insurance and safety fees'
    ],
    whatsNotIncluded: [
      'Government environmental marine park tax (€5 per person, paid in cash)',
      'Video compilation and photos taken from boat deck'
    ],
    pickupIncluded: true,
    pickupInfo: 'Pickup is arranged on-demand based on your preferred hourly slot. Look out for drivers in white vans marked with your booking reservation reference.',
    mobileTicket: true,
    freeCancellation: true,
    reserveNowPayLater: true,
    languages: ['English', 'German', 'Arabic'],
    suitableFor: ['Thrilling rides', 'Couples', 'Kids (7+) & adults', 'Panoramic photography'],
    availableTimes: ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'],
    reviews: [
      {
        id: 'r7_1',
        userName: 'Anna J.',
        userCountry: 'Sweden',
        rating: 5,
        date: '2026-06-12',
        comment: 'Flew tandem with my husband. It was surprisingly peaceful and quiet when you are up there. The captain was outstanding and dipped our feet in the warm ocean at the very end of the flight. Excellent safety standards.',
        helpfulCount: 16
      }
    ]
  },
  {
    id: '8',
    title: 'From Hurghada: Cairo, Pyramids, & Sphinx Tour with Entry Fees',
    description: 'Travel to Cairo for a once-in-a-lifetime historic day trip. Stand beside the Great Pyramids of Giza, gaze at the Sphinx, and tour the legendary Egyptian Museum.',
    longDescription: 'No trip to Egypt is complete without standing in front of the final remaining Wonder of the Ancient World. Depart from Hurghada early inside a high-class, reclining-seat touring bus to Cairo. Upon arrival, meet your dedicated certified archeologist guide. Start by visiting the Egyptian Museum on Tahrir Square, home to thousands of invaluable artifacts, mummy collections, and gold Pharaonic jewelry (including Tutankhamun\'s treasures). Have lunch at a luxury restaurant beside the Nile. Next, head to the Giza Plateau to behold the iconic Cheops, Chephren, and Mykerinos pyramids. Learn how slaves and engineers raised these blocks, wander through the Valley Temple, and stand nose-to-nose with the Great Sphinx of Giza.',
    image: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=1200&q=80', // Cairo/Pyramids
    category: 'daytrips',
    categoryLabel: 'Historical Day Trips',
    duration: '20 hours',
    rating: 4.6,
    reviewCount: 1840,
    pricePerPerson: 95,
    priceChild: 47,
    originalPrice: 115,
    highlights: [
      'Admire the ancient Pyramids of Giza and the monumental Sphinx',
      'Examine the golden sarcophagus and treasures inside the Egyptian Museum',
      'Learn detailed secret history from a licensed bilingual Egyptologist guide',
      'Enjoy an authentic Egyptian grill lunch at a beautiful riverside buffet',
      'Skip long ticket purchase lines with pre-bought express tourist cards'
    ],
    whatsIncluded: [
      'Round-trip transport by air-conditioned, comfortable deluxe coach',
      'All entry tickets to the Giza Pyramids Plateau area',
      'Entrance ticket to the Egyptian Museum on Tahrir Square',
      'Professional certified Egyptologist guide',
      'Lunch at restaurant in Cairo (Nile view)',
      'Security checkpoints permits and border police clearances'
    ],
    whatsNotIncluded: [
      'Entry tickets inside the heart of Cheops Pyramid (optional €15 check on-site)',
      'Drinks at lunch',
      'Feluccas sailboat ride on the Nile (€8 fee)'
    ],
    pickupIncluded: true,
    pickupInfo: 'Ultra early pickup starting at 01:15 AM to 02:00 AM from hotel lobbies. Bus leaves Hurghada boundaries by 02:15 AM so you can arrive in Cairo by 08:30 AM before local traffic builds up.',
    mobileTicket: true,
    freeCancellation: true,
    reserveNowPayLater: true,
    languages: ['English', 'German', 'French', 'Russian', 'Spanish'],
    suitableFor: ['History buffs', 'Classic sightseeing', 'Sturdy travelers', 'Bucket-list checkers'],
    availableTimes: ['01:30 AM', '02:00 AM'],
    reviews: [
      {
        id: 'r8_1',
        userName: 'Oliver D.',
        userCountry: 'United Kingdom',
        rating: 5,
        date: '2026-06-17',
        comment: 'Yes, it is a very long day with a long bus trip, but standing in front of the Great Pyramid of Giza makes you forget all about the tired bones. Absolutely spectacular! Our guide was incredible and protect us from pushy sellers.',
        helpfulCount: 30
      },
      {
        id: 'r8_2',
        userName: 'Isabella M.',
        userCountry: 'Denmark',
        rating: 4,
        date: '2026-05-24',
        comment: 'Great tour. The museum is packed with incredible history. Seeing Tutankhamun’s golden mask is worth the trip alone. Grateful for the comfortable bus which allowed plenty of sleep.',
        helpfulCount: 14
      }
    ]
  },
  {
    id: '9',
    title: 'Private Hurghada Airport Private Transfers to El Gouna, Sahl Hasheesh, or Soma Bay',
    description: 'Arrive in Egypt stress-free. Book a private, fully air-conditioned, luxury modern van or limousine transfer directly from Hurghada Airport (HRG) to your hotel lobby.',
    longDescription: 'Skip the hectic local taxi queues, currency exchange stress, and aggressive hagglers upon arriving at Hurghada International Airport (HRG). Step out into the arrivals hall and meet your professional, licensed driver holding a personalized plaque showing your name. Settle into a pristine, fully air-conditioned, spacious modern limousine or family-sized minivan that is booked exclusively for your party. Enjoy a safe, direct transfer to your hotel, villa, or resort anywhere in Hurghada town, Sahl Hasheesh, El Gouna, Makadi Bay, or Soma Bay. Your professional driver will assist you with heavy luggage and provide complimentary bottled mineral water for a refreshing ride. Flights are monitored in real-time, meaning your driver will adjust to early arrivals or delay bulletins automatically.',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80',
    category: 'transport',
    categoryLabel: 'Private Transfers',
    duration: '45-60 minutes',
    rating: 4.9,
    reviewCount: 1120,
    pricePerPerson: 15,
    priceChild: 7,
    originalPrice: 20,
    highlights: [
      'Avoid chaotic taxi queues and airport hagglers with pre-scheduled pickup',
      'Travel in standard style in a modern, fully air-conditioned private vehicle',
      'Personal meet-and-greet inside the terminal lobby with a name plaque',
      'Get assist with your heavy luggage and enjoy complimentary cold mineral water',
      'Real-time flight tracking checks ensure driver waits for you if any delay occurs'
    ],
    whatsIncluded: [
      'One-way private transfer inside a modern, comfortable AC vehicle',
      'Professional licensed airport chauffeur',
      'Personalized meet-and-greet greeting sign',
      'Flight tracking service and free waiting up to 90 minutes',
      'Complementary cold bottled mineral water',
      'All local luggage fees, toll road taxes, and airport parking fees'
    ],
    whatsNotIncluded: [
      'Child safety baby seats (€3 extra, paid cash to driver directly)',
      'Inter-airport terminal connections'
    ],
    pickupIncluded: true,
    pickupInfo: 'Inside the Hurghada Airport arrivals terminal under the exit doors, or at your hotel lobby for return transfers.',
    mobileTicket: true,
    freeCancellation: true,
    reserveNowPayLater: true,
    languages: ['English', 'German', 'Russian', 'Arabic'],
    suitableFor: ['Families', 'Couples', 'Solo business travelers', 'All ages'],
    availableTimes: ['08:00 AM', '12:00 PM', '04:00 PM', '08:00 PM'],
    reviews: [
      {
        id: 'r9_1',
        userName: 'Michael T.',
        userCountry: 'Germany',
        rating: 5,
        date: '2026-06-19',
        comment: 'So glad we booked this! The airport was chaotic when we walked out, but seeing our driver holding a clean white sign with our names was a massive relief. The Mercedes van was clean and cold. Fast trip to Soma Bay.',
        helpfulCount: 22
      },
      {
        id: 'r9_2',
        userName: 'Sarah L.',
        userCountry: 'United Kingdom',
        rating: 5,
        date: '2026-06-08',
        comment: 'Awesome service. Our flight was delayed for solid 2 hours, but driver was still waiting for us patiently. Safe driving along the desert highways. Recommended!',
        helpfulCount: 15
      }
    ]
  },
  {
    id: '10',
    title: 'Hurghada VIP City Tour with Al Mina Mosque & Sea Marina',
    description: 'Explore the beating heart of local Hurghada. Visit the spectacular Al Mina Mosque, the beautiful active old shipyard, the lively fish market, and the modern Red Sea Marina with a guide.',
    longDescription: 'Immerse yourself of Hurghada with a comprehensive, private or small-group 4-hour sightseeing tour that highlights the distinct contrast between traditional Egyptian fishing life and the chic, mega-yacht Red Sea lifestyle. Start with hotel pickup and journey to the spectacular Al Mina Mosque, a masterpiece of modern Islamic architecture styled with intricate marble carvings and towering minarets (full modest cover robes provided). Go behind the scenes of the city\'s historic fishing roots at the old shipyard where local carpenters still assemble classic wooden boats by hand. Visit the colorful, bustling Hurghada Fish Market, then wrap up your day with a guided walk of the sparkling, modern Hurghada Marina lined with luxury cruise yachts, palm trees, and elegant beachside cafes. Conclude your tour with an included traditional mint tea or local mango juice at an authentic Egyptian coffee shop.',
    image: 'https://images.unsplash.com/photo-1568322422390-e4a0ec47563d?auto=format&fit=crop&w=1200&q=80',
    category: 'sightseeing',
    categoryLabel: 'Sightseeing Tours',
    duration: '4 hours',
    rating: 4.8,
    reviewCount: 870,
    pricePerPerson: 15,
    priceChild: 7,
    originalPrice: 20,
    highlights: [
      'Admire the gorgeous marine architecture of Al Mina Mosque with professional dress guides',
      'Watch hand-built wood boats assembled on the shoreline shipyard dock',
      'Discover regional fish species and bargaining rules at the bustling Fish Market',
      'Walk alongside multi-million-euro yachts at the modern Hurghada New Marina',
      'Enjoy refreshing local Egyptian mint tea at a historic coastal coffee shop'
    ],
    whatsIncluded: [
      'Round-trip hotel pickup and drop-off in air-conditioned vehicle',
      'Professional bilingual city tour guide',
      'Robes and modest cover clothing for entering religious buildings',
      'Free bottled water during the drive',
      'Glass of freshly squeezed sugarcane juice or traditional Bedouin mint tea'
    ],
    whatsNotIncluded: [
      'Extra food or purchasing items at the harbor shops',
      'Tips for guides and drivers'
    ],
    pickupIncluded: true,
    pickupInfo: 'Free pickup from any hotel in Hurghada. Pickup from remote El Gouna or Soma Bay hotels carries a small €5 per person extra charge.',
    mobileTicket: true,
    freeCancellation: true,
    reserveNowPayLater: true,
    languages: ['English', 'German', 'Russian', 'French', 'Italian', 'Arabic'],
    suitableFor: ['Families', 'Couples', 'Solo adventurers', 'Elderly guests', 'Photographers'],
    availableTimes: ['09:00 AM', '02:00 PM'],
    reviews: [
      {
        id: 'r10_1',
        userName: 'Hans M.',
        userCountry: 'Germany',
        rating: 5,
        date: '2026-06-20',
        comment: 'Very informative! It was beautiful to leave our all-inclusive resort and see what local life looks like. Al Mina Mosque is breathtaking. Guide explained all customs very respectfully.',
        helpfulCount: 16
      },
      {
        id: 'r10_2',
        userName: 'Clara S.',
        userCountry: 'Belgium',
        rating: 4,
        date: '2026-06-03',
        comment: 'Lovely tour, very fun fish market with plenty of colors. The new marina is beautiful and pristine. The mint tea was incredible.',
        helpfulCount: 9
      }
    ]
  },
  {
    id: '11',
    title: 'Traditional Turkish Hammam & Spa Relaxation Experience',
    description: 'Rejuvenate your body and mind with a premium 2-hour Turkish Bath ritual, featuring steam, sauna, full-body foam peeling, massage, and complete hotel transfers.',
    longDescription: 'Pamper yourself with the ultimate deep-clean, fully relaxing pampering session inside a premium Hurghada luxury spa. Your wellness journey begins with convenient air-conditioned transfer from your hotel. Step into the serene oasis of the high-standard Hammam and acclimatize in the heated steam room and sauna, drawing out all elements of fatigue from your skin. Lie back on the warm, central marble slab for an authentic Turkish kessa glove exfoliating body peel, performed by a professional bath master to sweep away cellular residue. Be cocooned in a vast mountain of warm, aromatherapy foam bubbles followed by a relaxing head-to-toe full body massage. Rehydrate at the end of the session in the relaxation lounge with herbal tea or hibiscus drinks before your private return shuttle.',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    category: 'spa',
    categoryLabel: 'Turkish Hammam & Spa',
    duration: '2-3 hours',
    rating: 4.8,
    reviewCount: 1420,
    pricePerPerson: 25,
    priceChild: 15,
    originalPrice: 35,
    highlights: [
      'Unwind in standard wood saunas and marble-lined hot steam chambers',
      'Experience a full body skin exfoliation with authentic Turkish Kessa gloves',
      'Relax in a luxurious thermal aromatherapy foam mountain blanket',
      'Melt all stress away with an included 30-minute deep-tissue full-body massage',
      'Hassle-free luxury hotel return transfers in warm climate AC vehicles'
    ],
    whatsIncluded: [
      'Door-to-door hotel round-trip transfer in comfortable vehicles',
      'Sauna and heated steam room access',
      'Professional body exfoliating scrub with a traditional kessa glove',
      'Anti-stress aromatic soap foam wash and bubble wash',
      '30-minute full body therapeutic massage',
      'Calming herbal tea or hibiscus juice inside the lounge room'
    ],
    whatsNotIncluded: [
      'Facial beauty treatments (available as add-ons on-site)',
      'Jacuzzi access (optional charge €5 per hour)'
    ],
    pickupIncluded: true,
    pickupInfo: 'Door-to-door pickup and delivery from all hotel lobbies. You will receive a messages on WhatsApp with departure schedules.',
    mobileTicket: true,
    freeCancellation: true,
    reserveNowPayLater: true,
    languages: ['English', 'German', 'Russian', 'Arabic'],
    suitableFor: ['Couples', 'Solo pampering', 'Friends', 'Relaxation seekers'],
    availableTimes: ['10:00 AM', '01:00 PM', '04:00 PM', '07:00 PM'],
    reviews: [
      {
        id: 'r11_1',
        userName: 'Anette R.',
        userCountry: 'Sweden',
        rating: 5,
        date: '2026-06-21',
        comment: 'This was heaven! A perfect break from the hot sun. My skin feels like silk after the exfoliating glove and soap scrub. Massage was very deep-acting. Absolute steal for €25!',
        helpfulCount: 30
      },
      {
        id: 'r11_2',
        userName: 'David P.',
        userCountry: 'United Kingdom',
        rating: 5,
        date: '2026-06-15',
        comment: 'Very professional hammam. The environment is quiet, clean, and beautifully styled in marble. Excellent staff and top notch massage.',
        helpfulCount: 20
      }
    ]
  },
  {
    id: '12',
    title: 'Private Speedboat Tour to Dolphin House & Giftun Islands',
    description: 'Speed through the waves! Charter a private high-speed performance speedboat to explore pristine coral reefs, swim with wild dolphins, and step onto secluded sandy islands.',
    longDescription: 'Inject high-speed luxury into your Egyptian holiday by chartering a private, modern performance speedboat equipped with a professional, certified local captain. Zoom across the endless deep-blue waves of the Red Sea, bypassing slower passenger ships to reach premium marine parks before the crowds assemble. Head straight to the famous Dolphin House Reef (Shaab El Fanadir), where you can jump into the clear, warm waters to swim in peace with wild pods of dolphins. Zip past golden bays to dock directly on the secluded beach of Giftun Island or Magawish, feeling the white sand beneath your toes. The private tour is fully custom charter: choose to snorkel at various protected reefs, zoom around for sports, or simply sunbathe, all accompanied by premium fresh fruits, cold sodas, and full snorkeling gear.',
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1200&q=80',
    category: 'speedboat',
    categoryLabel: 'Speedboat Trips',
    duration: '4 hours',
    rating: 4.9,
    reviewCount: 680,
    pricePerPerson: 140,
    priceChild: 70,
    originalPrice: 175,
    highlights: [
      'Charter your own private modern speedboat with dedicated local captain',
      'Reach the remote Dolphin House corals quickly before large group boats arrive',
      'Design your own flexible route: stop on pristine sandy islands and private bays',
      'Snorkel across pristine, protected Red Sea coral reefs using premium masks',
      'Enjoy free fresh Egyptian mango, bananas, and unlimited cold sodas on board'
    ],
    whatsIncluded: [
      'Private modern performance speedboat charter booking',
      'Professional certified Red Sea captain and fuel',
      'High-grade snorkeling gear and sanitized life jackets',
      'Entrance coordinates and island entry permissions',
      'Unlimited ice-cold soft drinks, mineral water, and tropical fruit platters',
      'Complimentary hotel round-trip pickup and drop-off'
    ],
    whatsNotIncluded: [
      'Government environmental marine park tax (€5 per person, paid in cash)',
      'Onboard heavy lunch (can request on custom order)'
    ],
    pickupIncluded: true,
    pickupInfo: 'Quick pickup from any hotel/vessel deck in Hurghada is completely provided inside our private luxury vans.',
    mobileTicket: true,
    freeCancellation: true,
    reserveNowPayLater: true,
    languages: ['English', 'German', 'French', 'Russian', 'Arabic'],
    suitableFor: ['Families', 'Couples', 'Groups of friends', 'Adventure seekers'],
    availableTimes: ['09:00 AM', '11:00 AM', '01:30 PM', '03:30 PM'],
    reviews: [
      {
        id: 'r12_1',
        userName: 'Katarina V.',
        userCountry: 'Czech Republic',
        rating: 5,
        date: '2026-06-18',
        comment: 'Amazing experience! Chartering this speedboat privately is worth every single Euro. We had the dolphin reef completely to ourselves for an hour before the big tour boats arrived. Swim along 4 beautiful dolphins! Unforgettable.',
        helpfulCount: 22
      },
      {
        id: 'r12_2',
        userName: 'Alex O.',
        userCountry: 'Switzerland',
        rating: 5,
        date: '2026-06-12',
        comment: 'Speedboat is brand new and very fast. Our captain was extremely fun and took us to beautiful hidden snorkeling lagoons with orange sand. Fruit platter was fantastic.',
        helpfulCount: 18
      }
    ]
  },
  {
    id: '13',
    title: 'Semi-Submarine Red Sea Reef Sightseeing & Coral Snorkeling',
    description: 'Ideal for families! Descend into the comfortable underwater viewing deck of a semi-submarine to view coral gardens and vibrant marine life, with an option to snorkel.',
    longDescription: 'Observe the unparalleled beauty of the Red Sea without getting your hair wet! This semi-submarine excursion is the premium option for families with toddlers, elderly travelers, or non-swimmers who still want to witness Egypt\'s underwater coral ecosystems. Travel by boat from the marina, then descend into the fully air-conditioned underwater viewing deck, placed 5 feet (1.5 meters) below the surface. Gaze out through large, anti-glare panoramic windows at towering coral gardens, home to graceful stingrays, sea tortoises, clownfish, and sea anemones. After enjoying the glass-gallery reef tours, the ship will moor at a shallow conservation reef for 30 minutes, allowing brave guests to step out and enjoy guided coral snorkeling before returning with soft drinks.',
    image: 'https://images.unsplash.com/photo-1582967788606-a171c1080cb0?auto=format&fit=crop&w=1200&q=80',
    category: 'submarine',
    categoryLabel: 'Semi-Submarines',
    duration: '2 hours',
    rating: 4.7,
    reviewCount: 1540,
    pricePerPerson: 16,
    priceChild: 8,
    originalPrice: 22,
    highlights: [
      'Gaze through large panoramic visual windows in an underwater observatory deck',
      'Absolute family-friendly experience—non-swimmers and babies can see reefs safely',
      'Observe colorful Brain corals, sea grass turtle beds, and schools of blue surgeonfish',
      'Option to climb onto the top deck for a 30-minute open-water snorkeling stop',
      'Free life vests, snorkeling snorkels, and refreshing drinks included'
    ],
    whatsIncluded: [
      'Express transfer from your hotel to the marine departure marina',
      'Entry ticket to the modern air-conditioned semi-submarine observatory',
      'Guided view of Red Sea coral reefs with a marine bio guide',
      '30-minute coral snorkeling stop with complete gear provided',
      'Soft drink or clean bottled water on board',
      'Tourist security clearance permits'
    ],
    whatsNotIncluded: [
      'Government environmental marine park tax (€5 per person, paid in cash)',
      'Photographs of the cruise (available to purchase from boat staff)'
    ],
    pickupIncluded: true,
    pickupInfo: 'Comfortable pickup from any resort in Hurghada is completely secured inside our clean luxury transfer shuttles.',
    mobileTicket: true,
    freeCancellation: true,
    reserveNowPayLater: true,
    languages: ['English', 'German', 'French', 'Russian', 'Polish', 'Arabic'],
    suitableFor: ['Families with toddlers', 'Elderly travelers', 'Non-swimmers', 'All ages'],
    availableTimes: ['09:00 AM', '11:00 AM', '01:00 PM', '03:00 PM'],
    reviews: [
      {
        id: 'r13_1',
        userName: 'Sophie P.',
        userCountry: 'France',
        rating: 5,
        date: '2026-06-20',
        comment: 'Fabulous for kids! My 3 year old was absolutely mesmerized looking at all the clownfish and surgeonfish. Submarine deck has air-conditioning so it did not feel stuffy at all. Very safe.',
        helpfulCount: 26
      },
      {
        id: 'r13_2',
        userName: 'Arthur L.',
        userCountry: 'United Kingdom',
        rating: 4,
        date: '2026-06-02',
        comment: 'Great layout. Snorkeling stop was lovely for adults while my grandmother stayed safely downstairs in the observation windows. Highly recommended.',
        helpfulCount: 11
      }
    ]
  },
  {
    id: '14',
    title: 'Desert Sahara Astrophotography & Stargazing by 4x4 Jeep',
    description: 'Traverse the majestic Red Sea Desert canyons by 4x4 Jeep. Look through high-powered telescopes, learn from an astrophotographer guide, and enjoy Bedouin dinner.',
    longDescription: 'Journey deep into the desolate, majestic mountains of the Hurghada Sahara desert, far removed from any urban light pollution, to witness a sky containing millions of sparkling stars. Your adventure begins with an exciting off-road 4x4 Jeep safari through dramatic mountain canyons, reaching a cozy desert camp. Meet local Bedouins and enjoy a scenic camel ride as the sun sets, casting pink and golden hues over the peaks. Settle in for a traditional Bedouin dinner, freshly baked bread, and folkloric shows. As complete darkness envelopes the desert, look through professional, high-powered computerized telescopes to observe planetary rings, nebula clouds, and distant galaxies under the guidance of a trained local astrophotographer. Conclude the night with a specialized night sky photography session where we capture portraits of you framed by the Milky Way.',
    image: 'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=1200&q=80',
    category: 'stargazing',
    categoryLabel: 'Sahara Stargazing',
    duration: '6 hours',
    rating: 4.9,
    reviewCount: 1190,
    pricePerPerson: 35,
    priceChild: 17,
    originalPrice: 45,
    highlights: [
      'Travel in an off-road 4x4 Land Cruiser Jeep deep into private desert canyons',
      'Watch a dramatic golden hour sunset over towering Red Sea mountain ranges',
      'Be awe-struck by deep-space nebulas and planets using computerized telescopes',
      'Enjoy an authentic candlelight Bedouin feast and Tanoura folklore dances',
      'Receive professional portrait photos framed alongside the beautiful Milky Way'
    ],
    whatsIncluded: [
      'Fast hotel pickup and drop-off inside 4x4 Jeep transport',
      'Experienced local astrophotographer and stargazing guide',
      'Scenic camel ride experience at twilight',
      'Bedouin barbecue dinner buffet under candle lanterns',
      'Computerized high-powered astronomical telescopes use',
      'Warm Bedouin sage tea, flatbreads, and infinite bottled water',
      'Professional astrophotography portrait files sent digitally'
    ],
    whatsNotIncluded: [
      'Goggles or warm jackets (desert gets cooler at night—bring long sleeves!)'
    ],
    pickupIncluded: true,
    pickupInfo: 'Coordinated pickup is from all resort lobbies in Hurghada around 03:15 PM, returning perfectly before local hotel curfews.',
    mobileTicket: true,
    freeCancellation: true,
    reserveNowPayLater: true,
    languages: ['English', 'German', 'Russian', 'Arabic'],
    suitableFor: ['Couples', 'Families', 'Photographers', 'Nature fans'],
    availableTimes: ['03:00 PM', '03:30 PM'],
    reviews: [
      {
        id: 'r14_1',
        userName: 'Evelyn W.',
        userCountry: 'United Kingdom',
        rating: 5,
        date: '2026-06-21',
        comment: 'Mind-blowing sunset and night! Looking at Saturn\'s rings through the telescope was a bucket-list moment I will never forget. The sky was so dark we could see the Milky Way stripe with naked eyes. Astrophotography portrait was beautiful.',
        helpfulCount: 38
      },
      {
        id: 'r14_2',
        userName: 'Viktor R.',
        userCountry: 'Germany',
        rating: 5,
        date: '2026-06-14',
        comment: 'Outstanding organization. The Jeep ride was exciting, camel riding was peaceful, and astronomers were so knowledgeable. Best activity in Hurghada.',
        helpfulCount: 25
      }
    ]
  },
  {
    id: '15',
    title: 'VIP Pirates Premier Sailing Boat Sea Cruise with Seafood Buffet',
    description: 'Bask in premium comfort. Sail on a luxury wooden pirate yacht with a delicious seafood buffet, professional live entertainment, and snorkeling at coral reefs.',
    longDescription: 'Sail across the turquoise Red Sea in absolute leisure with Hurghada’s most iconic and premium wooden pirate sailing ship. This luxury VIP cruise offers a highly customized theatrical experience combined with first-class hospitality. Relax on the comfortable cushions of the spacious sun decks as you journey to selected offshore coral reefs. Immerse yourself in the warm waters alongside professional dive-masters to explore thriving coral gardens filled with colorful sea life. Settle in for an exceptional, multi-course open marine buffet lunch featuring fresh Gulf prawns, calamari, crabs, baked seasonal fish, grilled chicken, and diverse fresh salads. On your return trip, enjoy standard Egyptian live theatrical entertainment including spectacular Tanoura folk dances, live musical ensembles, and engaging acts for kids, keeping everyone onboard Smiling.',
    image: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1200&q=80',
    category: 'cruises',
    categoryLabel: 'Dolphin Cruises',
    duration: '6-7 hours',
    rating: 4.8,
    reviewCount: 340,
    pricePerPerson: 38,
    priceChild: 19,
    originalPrice: 48,
    highlights: [
      'Cruise on a beautiful, highly themed wooden pirate sailing ship',
      'Plentiful fresh seafood buffet lunch including grilled prawns and calamari',
      'Two guided open-water snorkeling stops in the best marine parks',
      'Theatrical live entertainment, magic shows, and traditional Tanoura dances',
      'All-inclusive ice cold soft drinks, juices, coffee, tea, and warm hospitality'
    ],
    whatsIncluded: [
      'Round-trip hotel pickup and drop-off in premium air-conditioned vans',
      'Entrance coordinates and sailing permits on the Pirates Ship',
      'Two stops for snorkelling with professional marine guides',
      'Full snorkeling equipment rental (masks, fins, snorkel, and life jacket)',
      'VIP Fresh seafood buffet lunch of prawns, crabs, Calamari, and grilled chicken',
      'Unlimited cold soft drinks, mineral water, high quality coffee, and herbal teas',
      'Theatrical shows and musical entertainment'
    ],
    whatsNotIncluded: [
      'Government environmental marine park tax (€5 per person, paid in cash)',
      'Optional photo and video pack service by marine photographers',
      'Tips for the sailing crew'
    ],
    pickupIncluded: true,
    pickupInfo: 'Coordinated pickup is from all resort lobbies across Hurghada around 08:15 AM inside our private vans.',
    mobileTicket: true,
    freeCancellation: true,
    reserveNowPayLater: true,
    languages: ['English', 'German', 'Russian', 'Arabic'],
    suitableFor: ['Families with kids', 'Couples', 'Group outings', 'Entertainment lovers'],
    availableTimes: ['08:30 AM'],
    reviews: [
      {
        id: 'r15_1',
        userName: 'Gerd K.',
        userCountry: 'Germany',
        rating: 5,
        date: '2026-06-19',
        comment: 'This was the highlight of our family holiday! The boat itself is a beautiful piece of art, children loved the pirate elements. The seafood lunch was genuinely top restaurant quality in Hurghada. Snorkeling was amazing too.',
        helpfulCount: 14
      },
      {
        id: 'r15_2',
        userName: 'Megan H.',
        userCountry: 'United Kingdom',
        rating: 5,
        date: '2026-06-11',
        comment: 'Extremely polite crew who made sure everyone was safe and fully catered for. The music and Tanoura dancer were fabulous. Strongly recommend!',
        helpfulCount: 9
      }
    ]
  },
  {
    id: '16',
    title: 'Bianca Island Premium Eco-Beach Getaway & Coral Snorkeling',
    description: 'Escape to a tropical paradise. Bask on the pure white sand dunes and shallow turquoise waters of Bianca Island with high-end sun loungers and lunch.',
    longDescription: 'Treat yourself to an exclusive luxury island getaway on Bianca Island—a high-end, tropical-style sandbank beach oasis located within the protected Giftun Island marine reserve. Board a premium twin-deck motor yacht and enjoy an easy cruise to this Maldives of Egypt. Step off directly onto untouched white sands where the shallow crystal-clear sea takes on deep pastel turquoise shades. Settle onto comfortable private beanbags, daybeds, and hammocks, enjoying the soothing island breeze. Walk out to photogenic sea swings and enjoy infinite snorkeling on adjacent shallow reefs home to vibrant clownfish and brain corals. Savor an elegant international beachfront buffet lunch of freshly grilled selections, salads, and fresh tropical fruit cuts at the island bar, accompanied by unlimited cold sodas.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    category: 'water',
    categoryLabel: 'Water & Islands',
    duration: '7-8 hours',
    rating: 4.9,
    reviewCount: 420,
    pricePerPerson: 70,
    priceChild: 35,
    originalPrice: 85,
    highlights: [
      'Relax in standard luxury on the white sand beaches of Bianca Island',
      'Swim in beautiful, crystal-clear shallow waters with photogenic swings',
      'Snorkel on pristine, healthy coral reefs under supervision of a divemaster',
      'Deluxe international open buffet beach lunch and tropical fruit platters',
      'Comfortable private beanbag sun loungers and sun parasols included'
    ],
    whatsIncluded: [
      'Round-trip hotel transfers in air-conditioned luxury tourist buses',
      'Premium motor cruise boat ride to and from Bianca Island',
      'Access and entry ticket fees to Bianca Island beachfront',
      'Comfortable beanbag or sun lounger lounge allocation',
      'Premium international open buffet island lunch',
      'Snorkeling equipment (masks, snorkels, fins, and life jackets)',
      'Professional certified snorkeling guide'
    ],
    whatsNotIncluded: [
      'Government environmental marine park tax (€5 per person, paid in cash)',
      'Island bar alcoholic cocktails (available for local cash)'
    ],
    pickupIncluded: true,
    pickupInfo: 'Pickup is from all hotels in Hurghada town (approx. 07:45 AM). Out-of-town resorts like El Gouna carry a small surcharge of €5 per guest.',
    mobileTicket: true,
    freeCancellation: true,
    reserveNowPayLater: true,
    languages: ['English', 'German', 'Russian', 'French', 'Italian', 'Arabic'],
    suitableFor: ['Couples on honeymoon', 'Beach lovers', 'Families', 'Luxury seekers'],
    availableTimes: ['08:00 AM'],
    reviews: [
      {
        id: 'r16_1',
        userName: 'Martina F.',
        userCountry: 'Italy',
        rating: 5,
        date: '2026-06-20',
        comment: 'Unbelievably beautiful island. The water is so clear and shallow, it feels like the Maldives! The beanbags are super comfy, outstanding food. Will absolutely return!',
        helpfulCount: 22
      },
      {
        id: 'r16_2',
        userName: 'Sven L.',
        userCountry: 'Sweden',
        rating: 5,
        date: '2026-06-05',
        comment: 'Very relaxed environment. Far less crowded than some other islands nearby. Beautiful marine coral right off the shore. Exceptional day in the sun.',
        helpfulCount: 16
      }
    ]
  },
  {
    id: '17',
    title: 'Mahmya Island Luxury Eco-Retreat & Coral Reef Snorkeling',
    description: 'The crown jewel of Giftun Island. Enjoy a premium day-long escape to Mahmya’s private ecological beach resort, featuring top-tier dining and pristine coral garden exploration.',
    longDescription: 'Embark on a high-end, ecologically conscious day trip to Mahmya Island—widely celebrated as the most pristine and upscale private sandy beach inside the Giftun Island National Park protectorate. Sail across the clear blue waters on a comfortable catamaran tender and be greeted by the stunning picture-postcard views of white powdery sands and deep green waters. Designed under sustainable principles, Mahmya offers luxurious shaded daybeds, rustic timber architectural shelters, and sun sails. Indulge in an exquisite, chef-curated buffet lunch at the gorgeous beachfront open-air restaurant. Spend your day sunbathing, swimming, or boarding our snorkeling shuttle boat that travels 10 minutes out to the spectacular Mahmya conservation reefs, famous for giant sea turtles, blue spotted stingrays, and crystal-clear visibility.',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
    category: 'water',
    categoryLabel: 'Water & Islands',
    duration: '8 hours',
    rating: 4.9,
    reviewCount: 780,
    pricePerPerson: 85,
    priceChild: 42,
    originalPrice: 105,
    highlights: [
      'Experience Egypt’s most exclusive, private eco-beach on Giftun Island',
      'Catamaran cruising with breathtaking panoramic marine deck views',
      'High-grade snorkeling shuttle trips directly to the protected offshore reefs',
      'Gourmet lunch buffet prepared by five-star chefs at the island restaurant',
      'Deluxe shaded wooden deck loungers, showers, and children’s play area'
    ],
    whatsIncluded: [
      'Door-to-door hotel round-trip transfers in air-conditioned vehicles',
      'Catamaran sea cruise to and from the Mahmya private reserve',
      'Mahmya Island national park entry tickets and beach access permissions',
      'Premium shaded beach lounge chair reservation with parasol shelter',
      'Gourmet international open-air island buffet lunch',
      'Boat-shuttle offshore snorkeling trips with expert marine guides',
      'Sanitized premium masks, fins, snorkels, and safety life vests'
    ],
    whatsNotIncluded: [
      'Government environmental marine park tax (€5 per person, paid in cash)',
      'Extra single drinks from the Mahmya Beach Bar',
      'On-island massage therapies (booked on-site if desired)'
    ],
    pickupIncluded: true,
    pickupInfo: 'Pickup is from hotel lobbies in Hurghada, Sahl Hasheesh, and Makadi Bay starting from 07:30 AM to 08:15 AM.',
    mobileTicket: true,
    freeCancellation: true,
    reserveNowPayLater: true,
    languages: ['English', 'German', 'French', 'Russian', 'Italian', 'Arabic'],
    suitableFor: ['Discerning travelers', 'Couples', 'Nature enthusiasts', 'Premium leisure guests'],
    availableTimes: ['08:00 AM'],
    reviews: [
      {
        id: 'r17_1',
        userName: 'Clara W.',
        userCountry: 'Switzerland',
        rating: 5,
        date: '2026-06-21',
        comment: 'Simply outstanding. Far superior in quality and cleanliness to other island trips in Hurghada. The food was spectacular, the wooden design is so elegant, and the offshore snorkeling spot was teeming with sea life.',
        helpfulCount: 42
      },
      {
        id: 'r17_2',
        userName: 'Tom B.',
        userCountry: 'United Kingdom',
        rating: 5,
        date: '2026-06-12',
        comment: 'Truly beautiful beach and great eco-conscious practices. Super clean toilets and excellent facilities. Worth every penny of the premium price.',
        helpfulCount: 29
      }
    ]
  }
];

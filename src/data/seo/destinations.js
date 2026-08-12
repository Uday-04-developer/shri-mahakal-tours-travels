const crumbs = (...items) => items;

export const destinationPages = {
  '/destinations': {
    path: '/destinations',
    title: 'Travel Destinations from Sehore',
    description:
      'Taxi and tour destinations from Sehore: Ujjain, Omkareshwar, Bhopal, Indore, and longer pilgrimage journeys across India. Plan a chauffeur-driven trip with Shri Mahakal Tours & Travels.',
    eyebrow: 'Destinations',
    h1: 'Destinations we drive to',
    intro:
      'These pages are for places we actually take families — starting with Madhya Pradesh, then the longer pilgrimage roads we already run. We are not publishing a page for every city in India.',
    breadcrumbs: crumbs(
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
    ),
    sections: [
      {
        heading: 'Start with Madhya Pradesh',
        blocks: [
          'If you are booking from Sehore, these are the destinations that come up every week. Each page explains the place in travel terms and how a taxi from Sehore fits, without invented distances or prices.',
          {
            type: 'list',
            items: [
              {
                type: 'rich',
                key: 'ujjain',
                parts: [
                  { text: 'Ujjain and Mahakaleshwar', to: '/destinations/ujjain' },
                  { text: ' — the closest major Jyotirlinga journey for most of our travellers.' },
                ],
              },
              {
                type: 'rich',
                key: 'omk',
                parts: [
                  { text: 'Omkareshwar', to: '/destinations/omkareshwar' },
                  { text: ' — Narmada-side darshan, often paired with Ujjain.' },
                ],
              },
              {
                type: 'rich',
                key: 'bhopal',
                parts: [
                  { text: 'Bhopal', to: '/destinations/bhopal' },
                  { text: ' — the neighbouring capital for city days, stations, and the airport.' },
                ],
              },
              {
                type: 'rich',
                key: 'indore',
                parts: [
                  { text: 'Indore', to: '/destinations/indore' },
                  { text: ' — commercial city, family functions, and Devi Ahilya Airport.' },
                ],
              },
            ],
          },
        ],
      },
      {
        heading: 'Longer journeys we already operate',
        blocks: [
          'The homepage destination strip includes Kedarnath, Badrinath, Vaishno Devi, Ayodhya, Varanasi, and other family pilgrimage roads we have driven for years. Dedicated SEO pages for those will be added only where we can write useful, specific guidance — not as a copy-paste city list.',
          {
            type: 'rich',
            parts: [
              { text: 'To book any of those now, use ' },
              { text: 'outstation taxi', to: '/services/outstation-taxi' },
              { text: ' or ' },
              { text: 'contact', to: '/contact' },
              { text: ' with the destination and month of travel.' },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Can you drive anywhere in India?',
        answer:
          'We take long-distance family and pilgrimage work we can staff with our own drivers. That is not the same as promising every city. Ask with the destination and dates.',
      },
    ],
    links: [
      { to: '/routes', label: 'Popular routes from Sehore' },
      { to: '/services', label: 'Taxi and cab services' },
      { to: '/locations/sehore', label: 'Taxi service in Sehore' },
      { to: '/contact', label: 'Plan a journey' },
    ],
    linksHeading: 'Book from here',
    whatsappMessage: 'Hello. I want to plan a destination trip. Place and dates: ',
  },

  '/destinations/ujjain': {
    path: '/destinations/ujjain',
    title: 'Ujjain & Mahakaleshwar Taxi from Sehore',
    description:
      'Plan a taxi to Ujjain and Mahakaleshwar from Sehore. Darshan-day travel, family pilgrimage pacing, and chauffeur-driven cars for Mahakaleshwar Temple. No invented timings or prices.',
    eyebrow: 'Ujjain',
    h1: 'Ujjain and Mahakaleshwar',
    intro:
      'Ujjain sits on the Shipra and is one of the most important Shaiva cities in India. For travellers from Sehore, Mahakaleshwar is usually the reason for the journey — a Jyotirlinga visit that can be a focused morning or a slower family day.',
    breadcrumbs: crumbs(
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Ujjain', path: '/destinations/ujjain' },
    ),
    sections: [
      {
        heading: 'Why families go',
        blocks: [
          'Mahakaleshwar Temple is the centre of most of our Ujjain bookings. Some groups add Harsiddhi, Kal Bhairav, or a Shipra-side stop if time and energy allow. We do not turn this into a checklist tour unless you ask for extra stops.',
        ],
      },
      {
        heading: 'How to reach from Sehore',
        blocks: [
          {
            type: 'rich',
            parts: [
              { text: 'The practical option for families is a chauffeur-driven car. See ' },
              { text: 'Sehore to Ujjain taxi', to: '/routes/sehore-to-ujjain' },
              { text: ' for one-way versus round-trip. Trains and buses exist; people still book a cab when elders, children, or a temple time slot make door-to-door travel easier.' },
            ],
          },
          {
            type: 'rich',
            parts: [
              { text: 'Coming from Bhopal instead? We can collect there when a car is free — start from ' },
              { text: 'taxi service for Bhopal', to: '/locations/bhopal' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        heading: 'Suggested trip shape',
        blocks: [
          {
            type: 'list',
            items: [
              'Same day: leave Sehore with a darshan window in mind, keep extra stops light, return the same evening.',
              'Overnight: useful during festivals or if you want morning aarti without a pre-dawn departure from Sehore.',
              'Two Jyotirlingas: Ujjain with Omkareshwar needs a longer day or a night halt — do not squeeze both if elders are travelling.',
            ],
          },
        ],
      },
      {
        heading: 'Travel tips',
        blocks: [
          'Carry a simple identity document if you expect temple entry checks. Wear what the temple requires that day. Keep a little cash for small local needs. Festival crowds change walking distance from any drop point — your driver can wait at an agreed place; they cannot park against local rules.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you arrange Mahakaleshwar VIP darshan?',
        answer:
          'We arrange the road journey. Temple passes and special darshan, if you want them, are separate. Do not treat a cab booking as a darshan ticket.',
      },
      {
        question: 'Is a one-day trip realistic?',
        answer:
          'For many Sehore families, yes, if the plan is Mahakaleshwar rather than a full city tour. Festival days are the exception — then an overnight stay is kinder.',
      },
    ],
    links: [
      { to: '/routes/sehore-to-ujjain', label: 'Sehore to Ujjain taxi' },
      { to: '/locations/ujjain', label: 'Taxi service for Ujjain' },
      { to: '/destinations/omkareshwar', label: 'Omkareshwar' },
      { to: '/services/outstation-taxi', label: 'Outstation taxi' },
    ],
    whatsappMessage: 'Hello. I want a taxi for Ujjain / Mahakaleshwar. Date: ',
  },

  '/destinations/omkareshwar': {
    path: '/destinations/omkareshwar',
    title: 'Omkareshwar Taxi from Sehore',
    description:
      'Taxi to Omkareshwar from Sehore. Chauffeur-driven cars for the Narmada Jyotirlinga, family pilgrimage pacing, and optional pairing with Ujjain. No invented travel times or fares.',
    eyebrow: 'Omkareshwar',
    h1: 'Omkareshwar',
    intro:
      'Omkareshwar is a Jyotirlinga town on the Narmada, reached by road from the Malwa side. The journey is longer and more winding than a Sehore–Ujjain darshan day, so it suits a slower plan — especially with elders.',
    breadcrumbs: crumbs(
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Omkareshwar', path: '/destinations/omkareshwar' },
    ),
    sections: [
      {
        heading: 'What the visit is like',
        blocks: [
          'The temple town is compact, but walking, ghats, and steps are part of the day. Families come for darshan, a look at the river, and a calm return. It is not a shopping destination in the way Indore is, and it is not as close as Bhopal.',
        ],
      },
      {
        heading: 'Taxi from Sehore',
        blocks: [
          {
            type: 'rich',
            parts: [
              { text: 'Book a dedicated car rather than chaining local taxis. The route page ' },
              { text: 'Sehore to Omkareshwar', to: '/routes/sehore-to-omkareshwar' },
              { text: ' covers one-way and round-trip choices. Start early if you want time at the temple without driving back in a rush.' },
            ],
          },
        ],
      },
      {
        heading: 'Pairing with Ujjain',
        blocks: [
          {
            type: 'rich',
            parts: [
              { text: 'Many pilgrims want both Mahakaleshwar and Omkareshwar. That is two different roads and two different energies of crowd. A single exhausting loop is possible for some groups and unwise for others. Tell us the ages in the car. Related: ' },
              { text: 'Ujjain destination', to: '/destinations/ujjain' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        heading: 'Travel tips',
        blocks: [
          'Carry water and a light layer — river-side weather can feel different from Sehore. Wear shoes you can remove easily. If anyone in the group finds steps difficult, say so when you book so we are not planning as if everyone is equally mobile.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is Omkareshwar a same-day trip from Sehore?',
        answer:
          'It can be, with an early start and limited extra stops. It is a longer day than Ujjain. We will not put a fake hour-count here; ask us for the date you have in mind.',
      },
      {
        question: 'Can you pick up from Indore for Omkareshwar?',
        answer:
          'Sometimes, if we can place a car. Indore is a different starting point from Sehore. Mention it clearly when you enquire.',
      },
    ],
    links: [
      { to: '/routes/sehore-to-omkareshwar', label: 'Sehore to Omkareshwar taxi' },
      { to: '/destinations/ujjain', label: 'Ujjain and Mahakaleshwar' },
      { to: '/locations/indore', label: 'Taxi service for Indore' },
      { to: '/services/outstation-taxi', label: 'Outstation taxi' },
    ],
    whatsappMessage: 'Hello. I want a taxi for Omkareshwar. Date: ',
  },

  '/destinations/bhopal': {
    path: '/destinations/bhopal',
    title: 'Bhopal Travel by Taxi from Sehore',
    description:
      'Visit Bhopal by taxi from Sehore. City days, lakeside stops, Raja Bhoj Airport, and railway stations with a chauffeur-driven car from Shri Mahakal Tours & Travels.',
    eyebrow: 'Bhopal',
    h1: 'Bhopal',
    intro:
      'Bhopal is the neighbouring capital: lakes, government offices, hospitals, markets, and the airport most Sehore flyers use. A day here is often practical rather than a holiday — and that is a valid reason to book a car.',
    breadcrumbs: crumbs(
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Bhopal', path: '/destinations/bhopal' },
    ),
    sections: [
      {
        heading: 'What people actually do in Bhopal',
        blocks: [
          'Hospital appointments, university or office work, shopping, visiting relatives, and catching a flight or train. Tourist stops such as the upper and lower lakes, tribal museum, or a viewpoint happen when there is spare time — they are not required to justify a cab.',
        ],
      },
      {
        heading: 'How to reach from Sehore',
        blocks: [
          {
            type: 'rich',
            parts: [
              { text: 'Road is the default. A ' },
              { text: 'Sehore to Bhopal taxi', to: '/routes/sehore-to-bhopal' },
              { text: ' avoids changing between bus and auto with luggage. Buses exist and are fine for some travellers; families with elders often still prefer a single car.' },
            ],
          },
        ],
      },
      {
        heading: 'Suggested duration',
        blocks: [
          'A half-day covers one or two city tasks. A full day is better if you are mixing an appointment with a station or airport. Overnight in Bhopal makes sense before an early flight — we can drop you the evening before as a one-way transfer.',
        ],
      },
      {
        heading: 'Nearby onward travel',
        blocks: [
          {
            type: 'rich',
            parts: [
              { text: 'From Bhopal, Ujjain is a common next spiritual stop. Indore is the other big city on this side of the state. Use ' },
              { text: 'taxi service for Bhopal', to: '/locations/bhopal' },
              { text: ' if your question is the cab itself rather than the visit.' },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Can the driver stay with us for several Bhopal stops?',
        answer:
          'Yes on a waiting or full-day plan. Give the stop list in order. A single drop to one address is a different booking.',
      },
    ],
    links: [
      { to: '/routes/sehore-to-bhopal', label: 'Sehore to Bhopal taxi' },
      { to: '/locations/bhopal', label: 'Taxi service for Bhopal' },
      { to: '/services/airport-transfer', label: 'Airport and railway transfers' },
      { to: '/destinations/ujjain', label: 'Ujjain' },
    ],
    whatsappMessage: 'Hello. I need a taxi for Bhopal. Stops and date: ',
  },

  '/destinations/indore': {
    path: '/destinations/indore',
    title: 'Indore Travel by Taxi from Sehore',
    description:
      'Visit Indore by taxi from Sehore. Family functions, city days, and Devi Ahilya Airport connections with a chauffeur-driven car from Shri Mahakal Tours & Travels.',
    eyebrow: 'Indore',
    h1: 'Indore',
    intro:
      'Indore is Madhya Pradesh’s commercial hub: food, markets, family functions, and an airport that some Sehore travellers use when Bhopal does not fit the flight. The road from Sehore is a proper outstation run, not a local hop.',
    breadcrumbs: crumbs(
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Indore', path: '/destinations/indore' },
    ),
    sections: [
      {
        heading: 'Why go',
        blocks: [
          'Weddings and family events, shopping, medical visits, and flights. Leisure travellers sometimes add a city food walk; that is optional. We pace the car around your event time, not around a sightseeing script.',
        ],
      },
      {
        heading: 'How to reach from Sehore',
        blocks: [
          {
            type: 'rich',
            parts: [
              { text: 'Book ' },
              { text: 'Sehore to Indore taxi', to: '/routes/sehore-to-indore' },
              { text: '. One-way suits airport drops and overnight stays. Round trip suits a function where you want the same driver back. Trains also run; a cab is the simpler door-to-door option with luggage.' },
            ],
          },
        ],
      },
      {
        heading: 'Suggested duration',
        blocks: [
          'A same-day return is a long day. Overnight is more comfortable for evening functions or morning flights. If you also want Ujjain or Omkareshwar on the same tour, say so — that becomes a small circuit, not a single city drop.',
        ],
      },
      {
        heading: 'Nearby destinations',
        blocks: [
          {
            type: 'rich',
            parts: [
              { text: 'Ujjain is the usual pilgrimage pairing. Omkareshwar is the longer Narmada option. See ' },
              { text: 'taxi service for Indore', to: '/locations/indore' },
              { text: ' for booking context from our Sehore base.' },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Is Indore a good pickup point for Omkareshwar?',
        answer:
          'It can be, geographically. Whether we can start there depends on vehicle position that day. Ask with the date.',
      },
    ],
    links: [
      { to: '/routes/sehore-to-indore', label: 'Sehore to Indore taxi' },
      { to: '/locations/indore', label: 'Taxi service for Indore' },
      { to: '/destinations/omkareshwar', label: 'Omkareshwar' },
      { to: '/destinations/ujjain', label: 'Ujjain' },
    ],
    whatsappMessage: 'Hello. I need a taxi for Indore. Date and plan: ',
  },
};

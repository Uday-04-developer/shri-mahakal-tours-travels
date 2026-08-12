const crumbs = (...items) => items;

export const routePages = {
  '/routes': {
    path: '/routes',
    title: 'Taxi Routes from Sehore',
    description:
      'Taxi routes from Sehore: Bhopal, Indore, Ujjain, and Omkareshwar. One-way and round-trip cabs from Shri Mahakal Tours & Travels. Useful route pages only — not a thin city list.',
    eyebrow: 'Routes',
    h1: 'Popular taxi routes from Sehore',
    intro:
      'These are the highway journeys we are asked for most from Sehore. Each page is a real route with booking notes — not a generated page for every town in the state.',
    breadcrumbs: crumbs(
      { name: 'Home', path: '/' },
      { name: 'Routes', path: '/routes' },
    ),
    sections: [
      {
        heading: 'Routes with dedicated pages',
        blocks: [
          {
            type: 'list',
            items: [
              {
                type: 'rich',
                key: 'bhopal',
                parts: [
                  { text: 'Sehore to Bhopal', to: '/routes/sehore-to-bhopal' },
                  { text: ' — neighbouring capital, stations, and Raja Bhoj Airport.' },
                ],
              },
              {
                type: 'rich',
                key: 'indore',
                parts: [
                  { text: 'Sehore to Indore', to: '/routes/sehore-to-indore' },
                  { text: ' — commercial city and Devi Ahilya Airport.' },
                ],
              },
              {
                type: 'rich',
                key: 'ujjain',
                parts: [
                  { text: 'Sehore to Ujjain', to: '/routes/sehore-to-ujjain' },
                  { text: ' — Mahakaleshwar darshan days.' },
                ],
              },
              {
                type: 'rich',
                key: 'omk',
                parts: [
                  { text: 'Sehore to Omkareshwar', to: '/routes/sehore-to-omkareshwar' },
                  { text: ' — Narmada Jyotirlinga road.' },
                ],
              },
            ],
          },
        ],
      },
      {
        heading: 'Other routes',
        blocks: [
          {
            type: 'rich',
            parts: [
              { text: 'Maheshwar, Pachmarhi, and longer pilgrimage roads are booked as ' },
              { text: 'outstation taxi', to: '/services/outstation-taxi' },
              { text: ' enquiries. We will add a dedicated page only when we can write something useful about that road.' },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you publish fares on these route pages?',
        answer:
          'No. Fares depend on vehicle, date, waiting, and whether the trip is one-way or return. Ask for a quote with those details.',
      },
    ],
    links: [
      { to: '/services/outstation-taxi', label: 'Outstation taxi service' },
      { to: '/services/one-way-cab', label: 'One-way cab' },
      { to: '/locations/sehore', label: 'Taxi service in Sehore' },
      { to: '/contact', label: 'Request a quote' },
    ],
    whatsappMessage: 'Hello. I want a quote for a route from Sehore. Route and date: ',
  },

  '/routes/sehore-to-bhopal': {
    path: '/routes/sehore-to-bhopal',
    title: 'Sehore to Bhopal Taxi',
    description:
      'Taxi from Sehore to Bhopal. One-way and round-trip cabs for Bhopal city, Raja Bhoj Airport, Bhopal Junction, and Rani Kamalapati station. Book with Shri Mahakal Tours & Travels.',
    eyebrow: 'Sehore → Bhopal',
    h1: 'Taxi from Sehore to Bhopal',
    intro:
      'Bhopal is Sehore’s neighbouring capital. This is the short outstation route we run most often: city appointments, hospital visits, shopping, and connections to the airport or the main railway stations.',
    breadcrumbs: crumbs(
      { name: 'Home', path: '/' },
      { name: 'Routes', path: '/routes' },
      { name: 'Sehore to Bhopal', path: '/routes/sehore-to-bhopal' },
    ),
    sections: [
      {
        heading: 'Route overview',
        blocks: [
          'You leave Sehore on the Bhopal-side highway and enter a much larger city. The useful part of planning is not a tourist narrative — it is which pin in Bhopal you need: a house, a hospital, MP Nagar, the airport, Bhopal Junction, or Rani Kamalapati.',
        ],
      },
      {
        heading: 'Why travellers book this cab',
        blocks: [
          'Luggage, elders, a fixed appointment, or a flight. A single chauffeur-driven car is simpler than a bus plus autos across Bhopal. People also book the return so they are not hunting a cab in the capital at the end of the day.',
        ],
      },
      {
        heading: 'Taxi options',
        blocks: [
          {
            type: 'list',
            items: [
              {
                type: 'rich',
                key: 'oneway',
                parts: [
                  { text: 'One-way', to: '/services/one-way-cab' },
                  { text: ' — drop in Bhopal, including airport and station drops.' },
                ],
              },
              {
                type: 'rich',
                key: 'rt',
                parts: [
                  { text: 'Round trip', to: '/services/outstation-taxi' },
                  { text: ' — the car stays with you for the return to Sehore.' },
                ],
              },
              {
                type: 'rich',
                key: 'air',
                parts: [
                  { text: 'Airport / railway transfer', to: '/services/airport-transfer' },
                  { text: ' — when the destination is Raja Bhoj Airport or a named station.' },
                ],
              },
            ],
          },
        ],
      },
      {
        heading: 'Planning notes',
        blocks: [
          'We do not list kilometres or a guaranteed drive time here. Traffic in Bhopal and the exact drop point change the day. Send the pin and the appointment or flight time. A sedan is usually enough; extra luggage or a larger family may need an SUV or Innova.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can you drop me at Raja Bhoj Airport from Sehore?',
        answer:
          'Yes. Treat it as an airport transfer: send the flight time and whether anyone is travelling with large bags.',
      },
      {
        question: 'Can I book Bhopal to Sehore in the other direction?',
        answer:
          'Yes, when a driver can collect you in Bhopal. That still goes through the Sehore office.',
      },
    ],
    links: [
      { to: '/locations/bhopal', label: 'Taxi service for Bhopal' },
      { to: '/destinations/bhopal', label: 'Visiting Bhopal' },
      { to: '/locations/sehore', label: 'Taxi service in Sehore' },
      { to: '/contact', label: 'Book this route' },
    ],
    whatsappMessage: 'Hello. I need Sehore to Bhopal taxi. Drop point and time: ',
  },

  '/routes/sehore-to-indore': {
    path: '/routes/sehore-to-indore',
    title: 'Sehore to Indore Taxi',
    description:
      'Taxi from Sehore to Indore. One-way and round-trip cabs for Indore city, family functions, and Devi Ahilya Airport. Chauffeur-driven cars from Shri Mahakal Tours & Travels, Sehore.',
    eyebrow: 'Sehore → Indore',
    h1: 'Taxi from Sehore to Indore',
    intro:
      'Indore is a full outstation journey from Sehore: longer than Bhopal, often tied to a function, a shopping day, or a flight. Book it as a planned highway trip, not as a local taxi.',
    breadcrumbs: crumbs(
      { name: 'Home', path: '/' },
      { name: 'Routes', path: '/routes' },
      { name: 'Sehore to Indore', path: '/routes/sehore-to-indore' },
    ),
    sections: [
      {
        heading: 'Route overview',
        blocks: [
          'The road links Sehore with Indore through the Malwa region. What matters for booking is your end pin — a home, a banquet, a hotel, the railway station, or Devi Ahilya Airport — and whether you need the car to wait.',
        ],
      },
      {
        heading: 'Why travellers use this route',
        blocks: [
          'Family weddings, business, medical visits, and flights that route through Indore instead of Bhopal. Groups also use it as a leg toward Ujjain or Omkareshwar when the itinerary is a small Madhya Pradesh circuit.',
        ],
      },
      {
        heading: 'Taxi options',
        blocks: [
          {
            type: 'list',
            items: [
              'One-way drop if you will stay in Indore or fly out',
              'Round trip if you want the same driver back to Sehore',
              'Airport transfer when the only stop is Devi Ahilya Airport',
              'Larger vehicles for wedding parties and extra luggage',
            ],
          },
        ],
      },
      {
        heading: 'Planning notes',
        blocks: [
          {
            type: 'rich',
            parts: [
              { text: 'Start times matter more than on the Bhopal route because the day is longer. We will not publish a fake duration. If you also want ' },
              { text: 'Ujjain', to: '/destinations/ujjain' },
              { text: ' or ' },
              { text: 'Omkareshwar', to: '/destinations/omkareshwar' },
              { text: ' on the same tour, say so up front so we do not quote a simple drop.' },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Is a same-day return realistic?',
        answer:
          'For a short city task, sometimes. For an evening function, overnight is usually kinder. Tell us the event time.',
      },
      {
        question: 'Do you wait at Devi Ahilya Airport?',
        answer:
          'For a booked airport pickup, yes, with the flight number. A city round trip with an unplanned airport wait is a different conversation.',
      },
    ],
    links: [
      { to: '/locations/indore', label: 'Taxi service for Indore' },
      { to: '/destinations/indore', label: 'Visiting Indore' },
      { to: '/services/one-way-cab', label: 'One-way cab' },
      { to: '/contact', label: 'Book this route' },
    ],
    whatsappMessage: 'Hello. I need Sehore to Indore taxi. Date and drop point: ',
  },

  '/routes/sehore-to-ujjain': {
    path: '/routes/sehore-to-ujjain',
    title: 'Sehore to Ujjain Taxi | Mahakaleshwar',
    description:
      'Taxi from Sehore to Ujjain and Mahakaleshwar. Same-day darshan round trips and one-way cabs for overnight stays. Chauffeur-driven pilgrimage travel from Sehore.',
    eyebrow: 'Sehore → Ujjain',
    h1: 'Taxi from Sehore to Ujjain',
    intro:
      'This is the pilgrimage route most of our Sehore families know: a chauffeur-driven car to Mahakaleshwar, time for darshan, and a return when you are ready. It is an outstation day with a spiritual purpose, not a city errand.',
    breadcrumbs: crumbs(
      { name: 'Home', path: '/' },
      { name: 'Routes', path: '/routes' },
      { name: 'Sehore to Ujjain', path: '/routes/sehore-to-ujjain' },
    ),
    sections: [
      {
        heading: 'Route overview',
        blocks: [
          {
            type: 'rich',
            parts: [
              { text: 'The destination that matters is usually the temple area in Ujjain, not a generic city centre pin. Read ' },
              { text: 'Ujjain and Mahakaleshwar', to: '/destinations/ujjain' },
              { text: ' for what the day feels like on the ground. The cab’s job is a calm road, a waiting plan, and a clear pickup after darshan.' },
            ],
          },
        ],
      },
      {
        heading: 'Why travellers book it',
        blocks: [
          'Elders who should not stand in bus changes. Families who have a preferred arrival window. Groups who want the same driver for the return instead of negotiating a local cab in a crowded temple town.',
        ],
      },
      {
        heading: 'Taxi options',
        blocks: [
          {
            type: 'list',
            items: [
              'Same-day round trip — the usual darshan booking',
              'One-way — if you are staying overnight in Ujjain',
              'Sedan or SUV for small families; tempo traveller for larger groups',
              'Add Omkareshwar only if the group can handle a longer plan',
            ],
          },
        ],
      },
      {
        heading: 'Important stops',
        blocks: [
          'Mahakaleshwar is the primary stop. Extra temples are optional and should be listed when you book, because waiting and parking change. We do not sell a fixed “package tour” on this page.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you guarantee a specific darshan time?',
        answer:
          'No. We can aim for an arrival window. Temple queues and local restrictions are outside a taxi operator’s control.',
      },
      {
        question: 'Can you start from Bhopal instead of Sehore?',
        answer:
          'If a car can collect you in Bhopal, yes. Mention the pickup city clearly.',
      },
    ],
    links: [
      { to: '/destinations/ujjain', label: 'Ujjain destination guide' },
      { to: '/locations/ujjain', label: 'Taxi service for Ujjain' },
      { to: '/routes/sehore-to-omkareshwar', label: 'Sehore to Omkareshwar' },
      { to: '/contact', label: 'Book this route' },
    ],
    whatsappMessage: 'Hello. I need Sehore to Ujjain / Mahakaleshwar taxi. Date: ',
  },

  '/routes/sehore-to-omkareshwar': {
    path: '/routes/sehore-to-omkareshwar',
    title: 'Sehore to Omkareshwar Taxi',
    description:
      'Taxi from Sehore to Omkareshwar. Round-trip and one-way cabs for the Narmada Jyotirlinga. Family pilgrimage travel from Shri Mahakal Tours & Travels, Sehore.',
    eyebrow: 'Sehore → Omkareshwar',
    h1: 'Taxi from Sehore to Omkareshwar',
    intro:
      'Omkareshwar is a longer pilgrimage road than Ujjain. Travellers book a dedicated car so the group can move together, rest when needed, and not piece the day together with multiple local vehicles.',
    breadcrumbs: crumbs(
      { name: 'Home', path: '/' },
      { name: 'Routes', path: '/routes' },
      { name: 'Sehore to Omkareshwar', path: '/routes/sehore-to-omkareshwar' },
    ),
    sections: [
      {
        heading: 'Route overview',
        blocks: [
          {
            type: 'rich',
            parts: [
              { text: 'The journey is a highway-and-ghat mix toward the Narmada island town. Details of the visit itself are on the ' },
              { text: 'Omkareshwar destination page', to: '/destinations/omkareshwar' },
              { text: '. The route booking is about start time, vehicle size, and whether you return the same night.' },
            ],
          },
        ],
      },
      {
        heading: 'Why travellers use a taxi',
        blocks: [
          'Steps and walking at the destination are easier when the road portion is not also exhausting. Families with elders often prefer a round trip with waiting, rather than hoping for a return cab in a small temple town at dusk.',
        ],
      },
      {
        heading: 'Taxi options',
        blocks: [
          {
            type: 'list',
            items: [
              'Round trip with waiting — the usual family plan',
              'One-way if you are staying overnight',
              'SUV or tempo traveller when the group is larger or less mobile',
              'Combined Ujjain + Omkareshwar only with an honest day plan',
            ],
          },
        ],
      },
      {
        heading: 'Planning notes',
        blocks: [
          'Leave earlier than you would for Ujjain. Carry water. Tell us if anyone cannot manage stairs. We will not invent a distance or a “fastest route” claim here.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can we do Ujjain and Omkareshwar in one day from Sehore?',
        answer:
          'Only for some groups, and it makes a very long day. We would rather hear the ages in the car before agreeing to that shape.',
      },
      {
        question: 'Do you know the exact fare?',
        answer:
          'Not as a public number on this page. Quote depends on vehicle, date, and waiting. Ask with those details.',
      },
    ],
    links: [
      { to: '/destinations/omkareshwar', label: 'Omkareshwar destination guide' },
      { to: '/routes/sehore-to-ujjain', label: 'Sehore to Ujjain' },
      { to: '/services/outstation-taxi', label: 'Outstation taxi' },
      { to: '/contact', label: 'Book this route' },
    ],
    whatsappMessage: 'Hello. I need Sehore to Omkareshwar taxi. Date: ',
  },
};

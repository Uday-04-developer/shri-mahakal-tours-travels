const crumbs = (...items) => items;

export const locationPages = {
  '/locations/sehore': {
    path: '/locations/sehore',
    title: 'Taxi Service in Sehore',
    description:
      'Taxi and cab service in Sehore, Madhya Pradesh. Local taxi, outstation cabs to Bhopal, Indore and Ujjain, airport transfers, and pilgrimage travel from opposite Sehore Bus Stand.',
    eyebrow: 'Sehore',
    h1: 'Taxi service in Sehore',
    intro:
      'Shri Mahakal Tours & Travels is based in Sehore, opposite the bus stand. This is our only listed office. From here we run local taxis, outstation cabs, station transfers, and chauffeur-driven tour cars for families.',
    breadcrumbs: crumbs(
      { name: 'Home', path: '/' },
      { name: 'Taxi in Sehore', path: '/locations/sehore' },
    ),
    sections: [
      {
        heading: 'A Sehore cab company, not a city-wide chain',
        blocks: [
          'If you search for a taxi in Sehore, you are usually looking for a local operator who can pick up in town the same day or the next morning. That is the work we do. We are not a national app cab fleet and we do not claim branches across Madhya Pradesh.',
          {
            type: 'rich',
            parts: [
              { text: 'Local trips stay in town. Highway trips become ' },
              { text: 'outstation taxi', to: '/services/outstation-taxi' },
              { text: ' bookings. Airport bags usually mean a ' },
              { text: 'transfer to Bhopal or Indore', to: '/services/airport-transfer' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        heading: 'Pickup points in Sehore',
        blocks: [
          'The easiest pickup is at our office opposite Sehore Bus Stand, or at your home if the driver can reach it. Guests arriving by bus often start from the stand itself. If you are staying with family in another neighbourhood, send a landmark — Sehore is small enough that a clear landmark works better than a vague area name.',
        ],
      },
      {
        heading: 'Where Sehore travellers go next',
        blocks: [
          {
            type: 'list',
            items: [
              {
                type: 'rich',
                key: 'bhopal',
                parts: [
                  { text: 'Bhopal', to: '/routes/sehore-to-bhopal' },
                  { text: ' for city work, hospitals, shopping, and the airport or major stations.' },
                ],
              },
              {
                type: 'rich',
                key: 'ujjain',
                parts: [
                  { text: 'Ujjain', to: '/routes/sehore-to-ujjain' },
                  { text: ' for Mahakaleshwar and family darshan days.' },
                ],
              },
              {
                type: 'rich',
                key: 'indore',
                parts: [
                  { text: 'Indore', to: '/routes/sehore-to-indore' },
                  { text: ' for business, family visits, and some flights.' },
                ],
              },
              {
                type: 'rich',
                key: 'omk',
                parts: [
                  { text: 'Omkareshwar', to: '/routes/sehore-to-omkareshwar' },
                  { text: ' for a Narmada Jyotirlinga journey.' },
                ],
              },
            ],
          },
        ],
      },
      {
        heading: 'How to book from Sehore',
        blocks: [
          'Call or WhatsApp with the date, pickup point, destination, and passenger count. We confirm the vehicle from the fleet we actually have — sedan, SUV, Innova, tempo traveller, or bus — rather than promising a model we cannot field that day.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are you available for a taxi near Sehore, not only in the town centre?',
        answer:
          'Yes, for nearby villages and outskirts, if the driver can reach the pin. Distances outside town may be treated as a short outstation run. Send the location when you enquire.',
      },
      {
        question: 'Do you offer 24-hour taxi service in Sehore?',
        answer:
          'We take early-morning and late-night transfers when a driver is free. We do not publish a 24×7 guarantee. Call for odd hours instead of assuming a car is waiting.',
      },
    ],
    links: [
      { to: '/services/local-taxi', label: 'Local taxi in Sehore' },
      { to: '/services', label: 'All taxi and cab services' },
      { to: '/destinations', label: 'Destinations' },
      { to: '/contact', label: 'Office, phone, and WhatsApp' },
    ],
    whatsappMessage: 'Hello. I need a taxi in Sehore. Details: ',
  },

  '/locations/bhopal': {
    path: '/locations/bhopal',
    title: 'Bhopal Taxi Service from Sehore',
    description:
      'Taxi and cab service for Bhopal from Shri Mahakal Tours & Travels, Sehore. Cabs for Bhopal city, Raja Bhoj Airport, Bhopal Junction, and Rani Kamalapati station. No Bhopal branch office.',
    eyebrow: 'Bhopal',
    h1: 'Taxi service for Bhopal',
    intro:
      'We serve Bhopal as a neighbouring city from our Sehore office — not as a second branch. That still covers a lot of real trips: Sehore families going into Bhopal, airport and railway pickups, and onward travel toward Ujjain or Indore.',
    breadcrumbs: crumbs(
      { name: 'Home', path: '/' },
      { name: 'Bhopal taxi', path: '/locations/bhopal' },
    ),
    sections: [
      {
        heading: 'What “Bhopal taxi service” means here',
        blocks: [
          'It means a chauffeur-driven car arranged by a Sehore operator for trips that start, end, or pass through Bhopal. It does not mean we have a public booking counter in the capital. If you need a car waiting in Bhopal, we check whether a driver can reach you from Sehore in time.',
          {
            type: 'rich',
            parts: [
              { text: 'The most common booking is still ' },
              { text: 'Sehore to Bhopal', to: '/routes/sehore-to-bhopal' },
              { text: '. Airport and station work is listed under ' },
              { text: 'airport and railway transfers', to: '/services/airport-transfer' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        heading: 'Bhopal trip types we handle',
        blocks: [
          {
            type: 'list',
            items: [
              'City appointments, hospitals, and family visits from Sehore',
              'Raja Bhoj Airport pickups and drops',
              'Bhopal Junction and Rani Kamalapati (Habibganj) station transfers',
              'Continue-from-Bhopal journeys toward Ujjain, Indore, or a longer tour',
            ],
          },
        ],
      },
      {
        heading: 'Pickup notes for Bhopal',
        blocks: [
          'Bhopal is spread out. A pin for MP Nagar, Arera Colony, the airport, or a specific station is more useful than “Bhopal” alone. If you are arriving by air, send the flight number. If you are staying in Bhopal and want a cab to Ujjain the next morning, say so — that is a different plan from a same-day Sehore–Bhopal drop.',
        ],
      },
      {
        heading: 'Onward destinations',
        blocks: [
          {
            type: 'rich',
            parts: [
              { text: 'From Bhopal, families often continue to ' },
              { text: 'Ujjain / Mahakaleshwar', to: '/destinations/ujjain' },
              { text: ' or use the city as a staging point for longer pilgrimage roads. We can also drive the ' },
              { text: 'Bhopal destination', to: '/destinations/bhopal' },
              { text: ' itself when guests want a local day in the lakeside capital before heading home to Sehore.' },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you have an office in Bhopal?',
        answer:
          'No. The listed office is opposite Sehore Bus Stand. Bhopal work is served from that base.',
      },
      {
        question: 'Can you pick me up at Raja Bhoj Airport?',
        answer:
          'Yes, when a driver is free. Share the flight details and whether you are going to Sehore, into Bhopal city, or onward to another town.',
      },
    ],
    links: [
      { to: '/routes/sehore-to-bhopal', label: 'Sehore to Bhopal taxi' },
      { to: '/destinations/bhopal', label: 'Visiting Bhopal' },
      { to: '/services/airport-transfer', label: 'Airport transfer' },
      { to: '/locations/sehore', label: 'Taxi service in Sehore' },
    ],
    whatsappMessage: 'Hello. I need a taxi for Bhopal. Pickup and destination: ',
  },

  '/locations/indore': {
    path: '/locations/indore',
    title: 'Indore Taxi Service from Sehore',
    description:
      'Taxi and cab service for Indore from Shri Mahakal Tours & Travels, Sehore. Outstation cabs, Devi Ahilya Airport transfers, and family trips between Sehore and Indore. No Indore branch office.',
    eyebrow: 'Indore',
    h1: 'Taxi service for Indore',
    intro:
      'Indore is a longer run from Sehore than Bhopal, and it is a different kind of city trip: business, family functions, shopping, and flights through Devi Ahilya Airport. We cover it as outstation work from Sehore, not as a local Indore taxi stand.',
    breadcrumbs: crumbs(
      { name: 'Home', path: '/' },
      { name: 'Indore taxi', path: '/locations/indore' },
    ),
    sections: [
      {
        heading: 'How we serve Indore',
        blocks: [
          {
            type: 'rich',
            parts: [
              { text: 'Bookings are made with the Sehore office. A typical trip is ' },
              { text: 'Sehore to Indore', to: '/routes/sehore-to-indore' },
              { text: ' as a one-way drop or a round trip. We can also collect you in Indore when a vehicle can be positioned in time — that needs more notice than a Sehore pickup.' },
            ],
          },
        ],
      },
      {
        heading: 'Trip types',
        blocks: [
          {
            type: 'list',
            items: [
              'Family visits and wedding-related travel between Sehore and Indore',
              'Devi Ahilya Airport pickups and drops',
              'Indore railway station connections',
              'Combine Indore with Ujjain or Omkareshwar on a planned multi-stop road trip',
            ],
          },
        ],
      },
      {
        heading: 'Indore is not a local-taxi market for us',
        blocks: [
          {
            type: 'rich',
            parts: [
              { text: 'If you already live in Indore and only need a short hop inside the city, a local Indore operator may be a better fit. If you need a trusted car from the Sehore side, with a driver used to our families and pilgrimage pacing, that is the work we take. For places to see once you arrive, use the ' },
              { text: 'Indore destination page', to: '/destinations/indore' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        heading: 'Planning notes',
        blocks: [
          'Indore traffic and airport timing vary by hour. Send the flight or function time, not only the city name. If elders are travelling, say whether you prefer fewer stops or a slower pace. We will not invent a fixed drive time on this page.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you have an Indore office?',
        answer:
          'No. Contact, booking, and dispatch run from Sehore.',
      },
      {
        question: 'Can you do Indore airport to Ujjain in one booking?',
        answer:
          'Yes, as a combined outstation journey. Mention both points so we plan the right vehicle and day length.',
      },
    ],
    links: [
      { to: '/routes/sehore-to-indore', label: 'Sehore to Indore taxi' },
      { to: '/destinations/indore', label: 'Visiting Indore' },
      { to: '/services/outstation-taxi', label: 'Outstation taxi' },
      { to: '/locations/sehore', label: 'Taxi service in Sehore' },
    ],
    whatsappMessage: 'Hello. I need a taxi for Indore. Details: ',
  },

  '/locations/ujjain': {
    path: '/locations/ujjain',
    title: 'Ujjain Taxi Service from Sehore',
    description:
      'Taxi and cab service for Ujjain from Sehore. Cabs for Mahakaleshwar darshan, family pilgrimage days, and Sehore to Ujjain one-way or round-trip travel. No Ujjain branch office.',
    eyebrow: 'Ujjain',
    h1: 'Taxi service for Ujjain',
    intro:
      'Ujjain is the pilgrimage city most closely tied to our name and our regular work. We take families from Sehore for Mahakaleshwar darshan, wait according to the plan you book, and return the same day or the next. We do not run a separate Ujjain booking office.',
    breadcrumbs: crumbs(
      { name: 'Home', path: '/' },
      { name: 'Ujjain taxi', path: '/locations/ujjain' },
    ),
    sections: [
      {
        heading: 'Darshan travel, not a temple package mill',
        blocks: [
          {
            type: 'rich',
            parts: [
              { text: 'We provide the car and driver. Temple tickets, aarti slots, and ritual arrangements are your own unless you have already organised them. What we can do is time the road around your slot, choose a vehicle that is easier for elders, and keep the day unhurried. Read the ' },
              { text: 'Ujjain destination guide', to: '/destinations/ujjain' },
              { text: ' for place context, and ' },
              { text: 'Sehore to Ujjain', to: '/routes/sehore-to-ujjain' },
              { text: ' for the route itself.' },
            ],
          },
        ],
      },
      {
        heading: 'How Ujjain bookings usually look',
        blocks: [
          {
            type: 'list',
            items: [
              'Same-day round trip from Sehore for Mahakaleshwar',
              'One-way drop if you are staying overnight in Ujjain',
              'Pickup in Ujjain after a train arrival, when we can position a car',
              'Ujjain combined with Omkareshwar on a two-Jyotirlinga road plan',
            ],
          },
        ],
      },
      {
        heading: 'Crowd days',
        blocks: [
          'Mondays, festivals, and peak darshan periods change how close a car can wait to the temple area. Send your preferred arrival window. We plan extra time; we cannot control queue lengths or local traffic restrictions.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can the taxi wait while we take darshan?',
        answer:
          'On a round-trip booking, yes, within the waiting plan we agree. Say roughly how long you expect to stay inside.',
      },
      {
        question: 'Do you operate local taxis inside Ujjain all day?',
        answer:
          'We are not an Ujjain city taxi stand. We take Sehore-based outstation work to Ujjain and related pickups we can reach.',
      },
    ],
    links: [
      { to: '/routes/sehore-to-ujjain', label: 'Sehore to Ujjain taxi' },
      { to: '/destinations/ujjain', label: 'Mahakaleshwar and Ujjain' },
      { to: '/destinations/omkareshwar', label: 'Omkareshwar' },
      { to: '/services/outstation-taxi', label: 'Outstation taxi' },
    ],
    whatsappMessage: 'Hello. I need a taxi for Ujjain / Mahakaleshwar. Date: ',
  },
};

const crumbs = (...items) => items;

export const servicePages = {
  '/services': {
    path: '/services',
    title: 'Taxi & Cab Services in Sehore',
    description:
      'Local taxi, outstation cab, one-way trips, airport and railway transfers, pilgrimage travel, and family tours from Sehore, Madhya Pradesh. Book with Shri Mahakal Tours & Travels.',
    eyebrow: 'Taxi & cab services',
    h1: 'Taxi and cab services from Sehore',
    intro:
      'We run chauffeur-driven cars from our office opposite Sehore Bus Stand. The same team handles short local trips, highway journeys, station pickups, and longer pilgrimage or family tours.',
    breadcrumbs: crumbs(
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
    ),
    sections: [
      {
        heading: 'What we can arrange',
        blocks: [
          'Tell us the pickup point, destination, date, and how many people are travelling. We match the trip to a sedan, SUV, Innova, tempo traveller, or bus from the fleet we actually operate.',
          {
            type: 'list',
            items: [
              {
                type: 'rich',
                key: 'local',
                parts: [
                  { text: 'Local taxi in Sehore', to: '/services/local-taxi' },
                  { text: ' — city errands, family visits, and same-day drops around town.' },
                ],
              },
              {
                type: 'rich',
                key: 'outstation',
                parts: [
                  { text: 'Outstation taxi', to: '/services/outstation-taxi' },
                  { text: ' — Bhopal, Indore, Ujjain, Omkareshwar, and longer Madhya Pradesh routes.' },
                ],
              },
              {
                type: 'rich',
                key: 'oneway',
                parts: [
                  { text: 'One-way cab', to: '/services/one-way-cab' },
                  { text: ' — drop-only journeys when you do not need a return car the same day.' },
                ],
              },
              {
                type: 'rich',
                key: 'airport',
                parts: [
                  { text: 'Airport and railway transfers', to: '/services/airport-transfer' },
                  { text: ' — timed pickups for Raja Bhoj Airport, Devi Ahilya Airport, and major stations we are asked to cover.' },
                ],
              },
            ],
          },
        ],
      },
      {
        heading: 'How booking works',
        blocks: [
          'Most bookings start on a phone call or WhatsApp. Share the route, travel date, luggage, and whether elders or children are travelling. We confirm the vehicle and driver details before pickup.',
          {
            type: 'rich',
            parts: [
              { text: 'Our base is Sehore. We regularly pick up in ' },
              { text: 'Bhopal', to: '/locations/bhopal' },
              { text: ', ' },
              { text: 'Indore', to: '/locations/indore' },
              { text: ', and ' },
              { text: 'Ujjain', to: '/locations/ujjain' },
              { text: ' when the schedule allows. We do not operate separate public offices in those cities.' },
            ],
          },
        ],
      },
      {
        heading: 'Vehicles',
        blocks: [
          'Family trips usually use a sedan or SUV. Airport runs often suit a compact sedan. Groups and wedding parties use a tempo traveller or bus. Exact availability depends on the date — ask before you assume a specific model is free.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you only operate in Sehore?',
        answer:
          'Sehore is our office and primary base. We also take outstation work and pickups in nearby cities when a vehicle and driver are available.',
      },
      {
        question: 'Can I book a round trip and a one-way cab?',
        answer:
          'Yes. Say whether you need the car to wait, return the same day, or only drop you. Pricing depends on the route and vehicle, so we quote after we know the plan.',
      },
    ],
    links: [
      { to: '/locations/sehore', label: 'Taxi service in Sehore' },
      { to: '/routes', label: 'Popular routes from Sehore' },
      { to: '/destinations', label: 'Destinations we drive to' },
      { to: '/contact', label: 'Contact and booking' },
    ],
    whatsappMessage:
      'Hello Shri Mahakal Tours & Travels. I would like to book a taxi from Sehore.',
  },

  '/services/local-taxi': {
    path: '/services/local-taxi',
    title: 'Local Taxi Service in Sehore',
    description:
      'Local taxi and cab service in Sehore for city travel, family visits, shopping, hospital drops, and same-day trips around town. Chauffeur-driven cars from Shri Mahakal Tours & Travels.',
    eyebrow: 'Local taxi',
    h1: 'Local taxi service in Sehore',
    intro:
      'A local taxi here is a chauffeur-driven car for trips that stay in and around Sehore — not a self-drive rental. Use it when you need a driver who knows the town, can wait, and can take the family without you handling parking and routes.',
    breadcrumbs: crumbs(
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Local taxi', path: '/services/local-taxi' },
    ),
    sections: [
      {
        heading: 'When a local cab is the right fit',
        blocks: [
          'Sehore is compact, but a car with a driver still helps for elders, small children, hospital visits, wedding-related hops, and days when you have several stops. It is also useful if you are visiting from another city and want pickup from the bus stand or a relative’s home.',
          {
            type: 'list',
            items: [
              'Pickup from home, the bus stand, or a hotel in Sehore',
              'Multiple stops in town during the same booking',
              'Waiting time when you need the car to stay with you',
              'Same-day drops to nearby places when they are not a full outstation tour',
            ],
          },
        ],
      },
      {
        heading: 'Areas we commonly cover',
        blocks: [
          {
            type: 'rich',
            parts: [
              { text: 'Our office is opposite Sehore Bus Stand, so bus-stand pickups are straightforward. From there we cover residential areas across town and the usual local destinations people ask for. If your stop is outside the municipal area, say so when you book — that trip may be priced as a short ' },
              { text: 'outstation taxi', to: '/services/outstation-taxi' },
              { text: ' instead.' },
            ],
          },
        ],
      },
      {
        heading: 'Local taxi vs outstation cab',
        blocks: [
          {
            type: 'rich',
            parts: [
              { text: 'Stay in Sehore for a few hours, and you want a local taxi. Leave for ' },
              { text: 'Bhopal', to: '/routes/sehore-to-bhopal' },
              { text: ', ' },
              { text: 'Ujjain', to: '/routes/sehore-to-ujjain' },
              { text: ', or a full-day highway route, and you want an outstation cab. If you are unsure, describe the stops — we will tell you which booking type fits.' },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Is this a self-drive car?',
        answer:
          'No. Local taxi service means a driver from our team. We do not advertise self-drive hire on this page.',
      },
      {
        question: 'Can I keep the taxi for half a day?',
        answer:
          'Yes, if a vehicle is free. Share the start time, likely finish time, and the list of stops so we can plan waiting time.',
      },
    ],
    links: [
      { to: '/locations/sehore', label: 'Taxi service in Sehore' },
      { to: '/services/outstation-taxi', label: 'Outstation taxi service' },
      { to: '/services/airport-transfer', label: 'Airport and railway transfers' },
      { to: '/contact', label: 'Book a local taxi' },
    ],
    whatsappMessage:
      'Hello. I need a local taxi in Sehore. Pickup point and time: ',
  },

  '/services/outstation-taxi': {
    path: '/services/outstation-taxi',
    title: 'Outstation Taxi from Sehore',
    description:
      'Outstation taxi and cab service from Sehore to Bhopal, Indore, Ujjain, Omkareshwar, and other Madhya Pradesh routes. One-way and round-trip chauffeur-driven cars.',
    eyebrow: 'Outstation taxi',
    h1: 'Outstation taxi from Sehore',
    intro:
      'Outstation work is the core of what we do: a driver, a maintained vehicle, and a planned highway journey from Sehore to another city or pilgrimage town. Families use this for darshan trips, weddings, and visits that are too long for a local taxi.',
    breadcrumbs: crumbs(
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Outstation taxi', path: '/services/outstation-taxi' },
    ),
    sections: [
      {
        heading: 'Routes people book most often',
        blocks: [
          'These are journeys we actually run from Sehore. They are not a complete map of India — if your destination is farther, ask and we will say whether we can take it.',
          {
            type: 'list',
            items: [
              {
                type: 'rich',
                key: 'bhopal',
                parts: [
                  { text: 'Sehore to Bhopal', to: '/routes/sehore-to-bhopal' },
                  { text: ' — neighbouring-city trips, station drops, and city appointments.' },
                ],
              },
              {
                type: 'rich',
                key: 'indore',
                parts: [
                  { text: 'Sehore to Indore', to: '/routes/sehore-to-indore' },
                  { text: ' — commercial-city travel and Devi Ahilya Airport connections when needed.' },
                ],
              },
              {
                type: 'rich',
                key: 'ujjain',
                parts: [
                  { text: 'Sehore to Ujjain', to: '/routes/sehore-to-ujjain' },
                  { text: ' — Mahakaleshwar darshan and family pilgrimage days.' },
                ],
              },
              {
                type: 'rich',
                key: 'omk',
                parts: [
                  { text: 'Sehore to Omkareshwar', to: '/routes/sehore-to-omkareshwar' },
                  { text: ' — Narmada-side Jyotirlinga travel at a steady pace.' },
                ],
              },
            ],
          },
        ],
      },
      {
        heading: 'One-way or round trip',
        blocks: [
          {
            type: 'rich',
            parts: [
              { text: 'A round trip keeps the same car with you for the return, which suits darshan days and family functions. A ' },
              { text: 'one-way cab', to: '/services/one-way-cab' },
              { text: ' is better when you will stay on, take a train, or do not need the vehicle back. We quote after we know which of those you need — we do not publish a public fare card on this site.' },
            ],
          },
        ],
      },
      {
        heading: 'Planning the day',
        blocks: [
          'Share whether elders are travelling, how much luggage you have, and whether you want night driving. For pilgrimage days, tell us if you have a temple slot or a preferred arrival window. We plan rest stops around the group, not around a marketing timetable.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you drive outside Madhya Pradesh?',
        answer:
          'Yes, for genuine long-distance family and pilgrimage trips we already operate, such as routes toward Ayodhya, Varanasi, or Himalayan shrines. Those need more planning than a Sehore–Bhopal drop. Ask before you assume a date is free.',
      },
      {
        question: 'Can the driver wait at the destination?',
        answer:
          'On a round trip, yes, within the plan we agree. Waiting all day without a prior arrangement is not automatic — mention it when you enquire.',
      },
    ],
    links: [
      { to: '/services/one-way-cab', label: 'One-way cab service' },
      { to: '/locations/sehore', label: 'Taxi service in Sehore' },
      { to: '/destinations/ujjain', label: 'Ujjain and Mahakaleshwar' },
      { to: '/contact', label: 'Enquire for an outstation cab' },
    ],
    whatsappMessage:
      'Hello. I need an outstation taxi from Sehore. Destination and date: ',
  },

  '/services/one-way-cab': {
    path: '/services/one-way-cab',
    title: 'One Way Cab from Sehore',
    description:
      'One-way cab and taxi from Sehore to Bhopal, Indore, Ujjain, and other destinations. Drop-only chauffeur-driven cars when you do not need a return trip.',
    eyebrow: 'One-way cab',
    h1: 'One-way cab service from Sehore',
    intro:
      'A one-way cab is a drop-only journey: we take you to the destination and the car does not stay for a return the same day. People use it for train or flight connections, moving between cities, or when family will bring them back later.',
    breadcrumbs: crumbs(
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'One-way cab', path: '/services/one-way-cab' },
    ),
    sections: [
      {
        heading: 'When one-way makes sense',
        blocks: [
          'Choose one-way if you are finishing the trip at the other end — for example a drop to Bhopal Junction, an Indore hotel, or a relative’s home in Ujjain. Choose a round-trip outstation taxi if you need darshan, shopping, and a ride home the same day.',
          {
            type: 'rich',
            parts: [
              { text: 'One-way is not automatically cheaper on every route. The quote depends on the vehicle, the destination, and whether we can pair the trip with other work. Ask for both options if you are unsure. Related: ' },
              { text: 'outstation taxi', to: '/services/outstation-taxi' },
              { text: ' and ' },
              { text: 'airport transfers', to: '/services/airport-transfer' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        heading: 'Typical one-way drops',
        blocks: [
          {
            type: 'list',
            items: [
              'Sehore to Bhopal city, railway stations, or Raja Bhoj Airport',
              'Sehore to Indore city or Devi Ahilya Airport',
              'Sehore to Ujjain for an overnight stay',
              'City-to-city drops we confirm after checking the date',
            ],
          },
        ],
      },
      {
        heading: 'What to send when you enquire',
        blocks: [
          'Pickup address in Sehore or nearby, drop pin, date, time, passenger count, and luggage. If you have a train or flight number, include it so the driver can plan buffer time. We still cannot promise traffic-free arrival.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I convert a one-way booking into a return later?',
        answer:
          'Sometimes, if the same vehicle is still free. Do not assume it. Message us as soon as your plan changes.',
      },
      {
        question: 'Do you offer one-way from Bhopal or Indore back to Sehore?',
        answer:
          'Yes, when a car and driver are available in that direction. These are still booked through the Sehore office, not a second branch.',
      },
    ],
    links: [
      { to: '/routes/sehore-to-bhopal', label: 'Sehore to Bhopal taxi' },
      { to: '/routes/sehore-to-indore', label: 'Sehore to Indore taxi' },
      { to: '/services/airport-transfer', label: 'Airport transfer' },
      { to: '/contact', label: 'Book a one-way cab' },
    ],
    whatsappMessage:
      'Hello. I need a one-way cab from Sehore. Drop point and date: ',
  },

  '/services/airport-transfer': {
    path: '/services/airport-transfer',
    title: 'Airport & Railway Taxi from Sehore',
    description:
      'Airport and railway station taxi from Sehore. Cab service for Raja Bhoj Airport (Bhopal), Devi Ahilya Airport (Indore), and major railway stations. Timed chauffeur-driven pickups.',
    eyebrow: 'Transfers',
    h1: 'Airport and railway transfers from Sehore',
    intro:
      'Sehore does not have its own civil airport. Most air travel goes through Bhopal’s Raja Bhoj Airport or Indore’s Devi Ahilya Airport. We provide chauffeur-driven pickups and drops for those airports, and for railway stations people actually use on this corridor.',
    breadcrumbs: crumbs(
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Airport transfer', path: '/services/airport-transfer' },
    ),
    sections: [
      {
        heading: 'Airports we drive to',
        blocks: [
          {
            type: 'rich',
            parts: [
              { text: 'Raja Bhoj Airport serves Bhopal and is the usual choice from Sehore. Devi Ahilya Airport in Indore is the other common option when your flight is routed there. Both are outstation transfers, not local Sehore hops. See also ' },
              { text: 'Sehore to Bhopal', to: '/routes/sehore-to-bhopal' },
              { text: ' and ' },
              { text: 'Sehore to Indore', to: '/routes/sehore-to-indore' },
              { text: '.' },
            ],
          },
          'Send the flight number, terminal if you know it, and whether you need pickup from arrivals or a drop to departures. We plan buffer time; we do not guarantee a specific travel duration.',
        ],
      },
      {
        heading: 'Railway stations',
        blocks: [
          'Families ask for Sehore station, Bhopal Junction, Rani Kamalapati (Habibganj), and sometimes Indore or Ujjain stations depending on the train. Tell us the station name and train time. If you are arriving with heavy luggage or elders, say so — we will suggest a vehicle with easier loading rather than the smallest sedan.',
        ],
      },
      {
        heading: 'Night and early-morning transfers',
        blocks: [
          'Early flights and late trains are normal on this route. Availability still depends on a driver being free. Book the day before when you can. For same-day requests, call — WhatsApp alone may be too slow if we are already on the road.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you wait if the flight is delayed?',
        answer:
          'Share the flight number so the driver can track it. Waiting is part of an airport pickup, but very long delays should be messaged as soon as you know, so we can adjust.',
      },
      {
        question: 'Can you pick up from the airport and continue to Ujjain?',
        answer:
          'Yes, that is a combined transfer plus outstation leg. Mention both stops when you enquire so we do not plan only an airport-to-Sehore drop.',
      },
    ],
    links: [
      { to: '/locations/bhopal', label: 'Taxi service for Bhopal' },
      { to: '/locations/indore', label: 'Taxi service for Indore' },
      { to: '/services/one-way-cab', label: 'One-way cab' },
      { to: '/contact', label: 'Book a transfer' },
    ],
    whatsappMessage:
      'Hello. I need an airport or railway transfer. Flight/train details: ',
  },
};

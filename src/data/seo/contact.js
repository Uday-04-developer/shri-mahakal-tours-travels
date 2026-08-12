import { CONTACT } from '../../config/contact';

export const contactPage = {
  path: '/contact',
  title: 'Contact | Taxi Booking in Sehore',
  description:
    'Contact Shri Mahakal Tours & Travels in Sehore. Phone, WhatsApp, email, and office opposite Sehore Bus Stand. Book a local taxi, outstation cab, or airport transfer.',
  eyebrow: 'Contact',
  h1: 'Contact and booking',
  intro:
    'Bookings are handled by the Sehore office. Call or WhatsApp with your pickup point, destination, date, and group size. We confirm the vehicle before pickup.',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
  ],
  sections: [
    {
      heading: 'Office',
      blocks: [
        `${CONTACT.address.line1}, ${CONTACT.address.line2}, ${CONTACT.address.line3} ${CONTACT.address.postalCode}. This is our listed address. We do not claim other city offices.`,
        {
          type: 'rich',
          parts: [
            { text: 'Map: ' },
            { text: 'Open in Google Maps', to: CONTACT.mapsUrl },
          ],
        },
      ],
    },
    {
      heading: 'Phone, WhatsApp, and email',
      blocks: [
        `Phone: ${CONTACT.phoneDisplay}. WhatsApp: ${CONTACT.whatsappDisplay}. Email: ${CONTACT.email}.`,
        `Instagram: ${CONTACT.instagram.url.replace('https://www.', '')}.`,
      ],
    },
    {
      heading: 'What to send in a booking message',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            'Pickup landmark or pin',
            'Destination and any extra stops',
            'Date and preferred time',
            'Number of passengers and luggage',
            'Whether you need one-way, waiting, or a round trip',
          ],
        },
      ],
    },
    {
      heading: 'Hours',
      blocks: [
        'We answer enquiries during the working day and take early or late transfers when a driver is free. Published opening hours for the office are not listed here until they are confirmed — please call rather than assuming a walk-in counter is staffed.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Can I walk in without an appointment?',
      answer:
        'The office is opposite Sehore Bus Stand, but a call or WhatsApp first is more reliable than arriving unannounced, especially if the team is on the road.',
    },
  ],
  links: [
    { to: '/services', label: 'Taxi and cab services' },
    { to: '/locations/sehore', label: 'Taxi service in Sehore' },
    { to: '/routes', label: 'Popular routes' },
    { to: '/destinations', label: 'Destinations' },
  ],
  ctaTitle: 'Message us now',
  ctaBody: 'WhatsApp is usually the fastest way to share a pin and a date. Call if you are travelling the same day.',
  whatsappMessage: 'Hello Shri Mahakal Tours & Travels. I would like to book a taxi.',
};

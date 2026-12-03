// Central configuration for the demo wedding invitation.
// Replace text, dates, venue coordinates, WhatsApp number, audio source, or photography paths here.

export const WEDDING_CONFIG = {
  couple: {
    groomFirst: 'Aarav',
    groomFull: 'Aarav Singhania',
    brideFirst: 'Kiara',
    brideFull: 'Kiara Malhotra',
    initials: 'A & K',
    monogram: 'AK',
    tagline: 'We are getting married',
    hashtag: '#AaravKiaraJaipur',
  },
  date: {
    display: '18 February 2027',
    shortDisplay: '18 · 02 · 2027',
    celebrationSpan: '16 – 19 February 2027',
    isoTarget: '2027-02-18T17:00:00+05:30',
  },
  location: {
    city: 'Jaipur, India',
    venueName: 'The Royal Palace',
    fullLocation: 'The Royal Palace, Jaipur, Rajasthan, India',
    addressLine1: 'Bhawani Singh Road, Rambagh Circle',
    addressLine2: 'Jaipur, Rajasthan 302005, India',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Rambagh+Palace+Jaipur+Rajasthan+India',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Rambagh+Palace+Jaipur+Rajasthan+India&t=&z=14&ie=UTF8&iwloc=&output=embed',
    airportNote: '25 minutes (11 km) from Jaipur International Airport (JAI)',
    railwayNote: '15 minutes (5 km) from Jaipur Junction Railway Station',
    arrivalNote:
      'Private palace golf carts await guests at the Surya Gate entrance throughout all four celebrations.',
  },
  music: {
    title: 'Eternal Vows · Romantic Theme',
    subtitle: 'Warm Piano, Strings & Harp Resonance',
    audioSrc: '',
  },
  scratchCard: {
    hiddenTitle: 'A Special Surprise Awaits You!',
    hiddenSubtitle: 'Private Sunset High Tea & Folk Welcome',
    hiddenDetails:
      'Join both families on 16 February at 4:30 PM in the Charbagh Rose Pavilion for saffron chai, Jaipur sweets, and an intimate acoustic manganiyar performance.',
    image: '/images/story-jaipur.jpg',
    alt: 'The Royal Palace Jaipur sandstone terrace at golden hour',
  },
  gift: {
    upiId: 'aaravkiara.demo@upi',
    payeeLabel: 'Aarav & Kiara (Configurable Demo Placeholder)',
    note: 'Your presence and blessings in Jaipur are our greatest treasure. For guests wishing to send a traditional Shagun from afar, a configurable placeholder is shared below.',
    image: '/images/gallery-2.jpg',
    alt: 'Bridal mehendi hands and joyful wedding celebration',
  },
  rsvp: {
    whatsappNumber: '919829000000',
    deadline: '10 January 2027',
    conciergePhone: '+91 98290 00000',
    conciergeEmail: 'concierge@aaravandkiara.example',
    image: '/images/story-met.jpg',
    alt: 'Aarav and Kiara smiling together under a heritage sandstone arch with an umbrella',
  },
};

export const HERO_MEDIA = {
  image: '/images/hero-couple.jpg',
  alt: 'Aarav and Kiara in traditional Indian royal wedding attire',
};

export const INVITATION_FAMILIES = {
  sacredInvocation: '॥ श्री गणेशाय नमः ॥',
  sacredSubtext: 'Vakratunda Mahakaya Suryakoti Samaprabha',
  headline:
    'With the blessings of our families, we joyfully invite you to celebrate the beginning of our forever.',
  groomSide: {
    label: 'The Groom',
    name: 'Aarav',
    grandparents: 'Grandson of Late Smt. Vasundhara & Shri Raghavendra Singhania',
    parents: 'Son of Mrs. Meera & Mr. Vikramaditya Singhania',
    city: 'New Delhi',
    image: '/images/gallery-4.jpg',
    alt: 'Aarav in ivory embroidered royal sherwani',
  },
  brideSide: {
    label: 'The Bride',
    name: 'Kiara',
    grandparents: 'Granddaughter of Smt. Kavita & Shri Devendra Malhotra',
    parents: 'Daughter of Mrs. Nandini & Mr. Harshvardhan Malhotra',
    city: 'Mumbai',
    image: '/images/gallery-1.jpg',
    alt: 'Kiara framed by historic Rajasthan sandstone arches',
  },
};

export const COUNTDOWN_MEDIA = {
  image: '/images/palace-towers.jpg',
  alt: 'Historic Rajasthani palace towers in warm sunlight',
};

export const SHARE_MEDIA = {
  image: '/images/story-proposal.jpg',
  alt: 'Aarav and Kiara in regal traditional wedding attire',
};

export const HORIZONTAL_SCENES = [
  {
    id: 'scene-1',
    index: '01',
    location: 'Mumbai · Monsoon 2022',
    title: 'Two Strangers, One Awning',
    caption:
      'Rain drummed against heritage basalt arches while a shared love for Rajasthani art sparked our very first conversation.',
    image: '/images/story-met.jpg',
    alt: 'Couple smiling beneath a heritage sandstone arch with a monsoon umbrella',
  },
  {
    id: 'scene-2',
    index: '02',
    location: 'Jaipur · Winter Journeys',
    title: 'Sandstone & Quiet Mornings',
    caption:
      'Weekend escapes through Pink City courtyards taught us that home is not an address—it is wherever we walk side by side.',
    image: '/images/story-jaipur.jpg',
    alt: 'Majestic Jaipur City Palace sandstone architecture',
  },
  {
    id: 'scene-3',
    index: '03',
    location: 'Udaipur · December 2025',
    title: 'A Promise by Lantern Light',
    caption:
      'As brass diyas reflected over Lake Pichola, an heirloom polki ring sealed a lifetime of laughter and grace.',
    image: '/images/story-proposal.jpg',
    alt: 'Aarav and Kiara in regal traditional wedding attire',
  },
  {
    id: 'scene-4',
    index: '04',
    location: 'The Royal Palace · Feb 2027',
    title: 'Written in Marigold & Fire',
    caption:
      'Four days of music, sacred mantras, and family blessings await beneath the arches of Jaipur.',
    image: '/images/gallery-6.jpg',
    alt: 'Outdoor Indian wedding ceremony in full bloom',
  },
];

export const STORY_CHAPTERS = [
  {
    id: 'how-we-met',
    number: '01',
    title: 'How We Met',
    date: 'October 2022 · Kala Ghoda, Mumbai',
    description:
      'An unscheduled monsoon downpour brought two strangers beneath the same sandstone gallery awning. What began as a shared umbrella and a quiet debate over contemporary Rajasthani miniatures turned into an evening neither wanted to end.',
    image: '/images/story-met.jpg',
    alt: 'Couple standing beneath a heritage sandstone gallery arch in warm monsoon light',
    orientation: 'portrait',
  },
  {
    id: 'first-conversation',
    number: '02',
    title: 'The First Conversation',
    date: 'November 2022 · Colaba Courtyard',
    description:
      'Three pots of first-flush Darjeeling, architectural sketches on linen napkins, and four effortless hours later, we realized we shared the same quiet language—from old Hindi cinema soundtracks to early-morning walks.',
    image: '/images/story-conversation.jpg',
    alt: 'Reflective portrait in traditional Indian bridal silhouette',
    orientation: 'landscape',
  },
  {
    id: 'the-proposal',
    number: '03',
    title: 'The Proposal',
    date: 'December 2025 · Udaipur Terrace',
    description:
      'At twilight on a lantern-lit marble jharokha overlooking still palace waters, Aarav knelt with an heirloom polki ring designed with Kiara’s grandmother’s blessing. Before the last brass diya flickered, she whispered yes.',
    image: '/images/story-proposal.jpg',
    alt: 'Indian wedding couple standing together in regal attire',
    orientation: 'portrait',
  },
  {
    id: 'forever-begins',
    number: '04',
    title: 'Forever Begins',
    date: '18 February 2027 · Jaipur',
    description:
      'Now we gather the people who shaped our lives under the open desert sky of Jaipur—to honour ancient vows, dance beneath the arches, and begin our next chapter surrounded by love.',
    image: '/images/story-jaipur.jpg',
    alt: 'Historic Jaipur sandstone palace architecture at golden hour',
    orientation: 'landscape',
  },
];

export const COUPLE_MEMORIES = [
  {
    id: 'mem-1',
    title: 'Heirloom Polki & Silk',
    year: '2025',
    caption: 'Choosing gold zari weaves in Jaipur’s old Johari Bazaar.',
    image: '/images/final-attire.jpg',
    alt: 'Close-up of traditional Indian wedding embroidery and hands',
  },
  {
    id: 'mem-2',
    title: 'Courtyard Shadows',
    year: '2026',
    caption: 'First venue walk-through as late-afternoon sun bathed the arches.',
    image: '/images/gallery-3.jpg',
    alt: 'Ornate Rajasthani palace archways in warm afternoon sunlight',
  },
  {
    id: 'mem-3',
    title: 'Henna & Family Laughter',
    year: '2026',
    caption: 'Testing traditional Rajasthani floral motifs with our cousins.',
    image: '/images/gallery-2.jpg',
    alt: 'Hands with henna surrounding smiling Indian bride',
  },
];

export const WEDDING_EVENTS = [
  {
    id: 'mehendi',
    dayLabel: 'Day One',
    shortDate: '16 Feb',
    name: 'Mehendi',
    date: '16 February 2027',
    time: '1:00 PM – 5:30 PM',
    startIso: '2027-02-16T13:00:00+05:30',
    endIso: '2027-02-16T17:30:00+05:30',
    venue: 'Charbagh Courtyard, The Royal Palace',
    description:
      'An afternoon of intricate bridal henna, artisanal lac bangle makers, folk sarangi melodies, and rosewater coolers amid blooming bougainvillea.',
    dressCode: 'Sage, Pistachio & Sunlit Ivory Indian',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Charbagh+Courtyard+Rambagh+Palace+Jaipur',
    image: '/images/event-mehendi.jpg',
    alt: 'Intricate bridal mehendi henna and heirloom bangles',
    variant: 'arch',
  },
  {
    id: 'haldi',
    dayLabel: 'Day Two',
    shortDate: '17 Feb',
    name: 'Haldi',
    date: '17 February 2027',
    time: '10:30 AM – 1:30 PM',
    startIso: '2027-02-17T10:30:00+05:30',
    endIso: '2027-02-17T13:30:00+05:30',
    venue: 'Surya Fountain Terrace, The Royal Palace',
    description:
      'Sacred turmeric paste, showers of fresh marigold and jasmine petals, brass dhol rhythms, and sunlit morning hospitality.',
    dressCode: 'Saffron, Marigold & Handloom White',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=The+Royal+Palace+Jaipur+Rajasthan',
    image: '/images/event-haldi.jpg',
    alt: 'Joyful Haldi ceremony surrounded by marigold blooms',
    variant: 'offset',
  },
  {
    id: 'ceremony',
    dayLabel: 'Day Three · The Sacred Union',
    shortDate: '18 Feb',
    name: 'Wedding Ceremony',
    date: '18 February 2027',
    time: '5:00 PM Baraat · 7:30 PM Pheras',
    startIso: '2027-02-18T17:00:00+05:30',
    endIso: '2027-02-18T23:00:00+05:30',
    venue: 'Royal Durbar Lawns, The Royal Palace',
    description:
      'A royal vintage Baraat procession at dusk, Varmala beneath cascading mogra garlands, and sacred Vedic Pheras around the ceremonial fire.',
    dressCode: 'Regal Heritage Silks, Bandhgalas & Leheriya',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Rambagh+Circle+Jaipur+Rajasthan',
    image: '/images/event-ceremony.jpg',
    alt: 'Traditional floral Indian wedding mandap at twilight',
    variant: 'featured',
  },
  {
    id: 'reception',
    dayLabel: 'Day Four',
    shortDate: '19 Feb',
    name: 'Reception',
    date: '19 February 2027',
    time: '8:00 PM Onwards',
    startIso: '2027-02-19T20:00:00+05:30',
    endIso: '2027-02-20T00:30:00+05:30',
    venue: 'Sheesh Mahal Pavilion, The Royal Palace',
    description:
      'Candlelit royal banquet, live sitar-jazz quartet, heartfelt toasts, and a starry finale celebrating Aarav & Kiara as newlyweds.',
    dressCode: 'Black Tie & Evening Couture',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Sheesh+Mahal+Jaipur+Rajasthan',
    image: '/images/event-reception.jpg',
    alt: 'Evening wedding reception celebration with music and dance',
    variant: 'evening',
  },
];

export const GALLERY_PHOTOS = [
  {
    id: 'gal-1',
    src: '/images/gallery-1.jpg',
    alt: 'Bride portrait framed by historic Rajasthan sandstone arches',
    caption: 'Grace beneath sandstone arches',
    size: 'tall',
    width: 1200,
    height: 1799,
  },
  {
    id: 'gal-2',
    src: '/images/gallery-2.jpg',
    alt: 'Smiling bride surrounded by henna-adorned hands',
    caption: 'Afternoon of Mehendi & laughter',
    size: 'wide',
    width: 1200,
    height: 800,
  },
  {
    id: 'gal-3',
    src: '/images/gallery-3.jpg',
    alt: 'Ornate carved Indian palace facade in golden light',
    caption: 'Heritage stonework of Rajasthan',
    size: 'arch',
    width: 1200,
    height: 1800,
  },
  {
    id: 'gal-4',
    src: '/images/gallery-4.jpg',
    alt: 'Indian groom in ivory embroidered sherwani',
    caption: 'Timeless ivory sherwani craftsmanship',
    size: 'landscape',
    width: 1200,
    height: 800,
  },
  {
    id: 'gal-5',
    src: '/images/gallery-5.jpg',
    alt: 'Floral wedding ritual surrounded by family blessings',
    caption: 'Sacred petals and family joy',
    size: 'portrait',
    width: 1200,
    height: 1800,
  },
  {
    id: 'gal-6',
    src: '/images/gallery-6.jpg',
    alt: 'Outdoor Indian wedding mandap celebration in full bloom',
    caption: 'Beneath the open Jaipur sky',
    size: 'wide',
    width: 1200,
    height: 800,
  },
];

export const INITIAL_DEMO_WISHES = [
  {
    id: 'wish-1',
    author: 'Ananya & Kabir Mehta',
    city: 'Mumbai',
    message:
      'May your pheras bring a lifetime of sunlit mornings, shared laughter, and quiet grace. Counting the days to Jaipur!',
  },
  {
    id: 'wish-2',
    author: 'Vikram & Tara Oberoi',
    city: 'New Delhi',
    message:
      'Two radiant souls coming together in the Pink City—wishing Aarav and Kiara endless warmth and blessings.',
  },
  {
    id: 'wish-3',
    author: 'Rhea Kapoor',
    city: 'London',
    message:
      'Already packed my leheriya and dancing shoes! Cannot wait to celebrate you both under the Royal Palace stars.',
  },
];

export const VENUE_MEDIA = {
  image: '/images/venue-palace.jpg',
  alt: 'The Royal Palace courtyard wedding venue in Jaipur',
};

export const FINAL_MEDIA = {
  image: '/images/final-attire.jpg',
  alt: 'Intimate detail of Aarav and Kiara in traditional Indian wedding couture',
};

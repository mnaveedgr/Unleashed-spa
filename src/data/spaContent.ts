export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  kicker: string;
  headline: string;
  subheadline: string;
  captionTitle: string;
  captionDetail: string;
  targetCategory: ServiceCategory;
}

export type ServiceCategory = 'all' | 'dog' | 'cat' | 'specialty';

export interface GroomingService {
  id: string;
  number: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  title: string;
  priceRange: string;
  summary: string;
  includes: string[];
  note?: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface GalleryPhoto {
  id: string;
  image: string;
  alt: string;
  title: string;
  category: 'dogs' | 'cats' | 'teddy-cuts';
  categoryLabel: string;
  breedOrService: string;
}

export interface ClientReview {
  id: string;
  author: string;
  petContext: string;
  dateLabel: string;
  rating: number;
  groomerMentioned?: string;
  quote: string;
  highlight: string;
}

export const SPA_INFO = {
  name: 'Unleashed Spa',
  logo: './images/unleashed/logo.png',
  addressLine1: '218 Avenue B (13th & 14th St.)',
  addressLine2: 'New York, NY 10009',
  neighborhood: 'East Village, Manhattan',
  phone: '(212) 533-9300',
  phoneHref: 'tel:+12125339300',
  email: 'contact@unleashedspa.com',
  emailHref: 'mailto:contact@unleashedspa.com',
  hours: 'Mon – Sun: 9:00 AM – 5:00 PM',
  walkInHours: 'Walk-Ins Daily: 9:00 AM – 3:00 PM',
  foundedYear: '2008',
  facebookPhotosUrl: 'https://www.facebook.com/profile.php?id=100064060772093&sk=photos',
  facebookPageUrl: 'http://www.facebook.com/pages/Unleashed-Spa-Full-Grooming-and-Self-Service-Dog-Wash/58312761198',
  instagramUrl: 'https://www.instagram.com/unleashedspa/',
  twitterUrl: 'https://twitter.com/unleashedspa1',
  googleMapsUrl: 'https://goo.gl/maps/cufuCU7cVPTojJoY8',
  googleReviewUrl: 'https://search.google.com/local/writereview?placeid=ChIJ5bV1vXZZwokRwyM8EbSa920',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-scissor-craft',
    image: './images/unleashed/hero_1.jpg',
    alt: 'Master groomer performing delicate precision scissoring around a cream Bichon face at Unleashed Spa',
    kicker: 'East Village, NYC · Serving Pets Since 2008',
    headline: 'The most experienced and versatile groomers in the East Village.',
    subheadline:
      'Cats or dogs, big or small, we groom them all. Every visit begins with a one-on-one consultation so your pet leaves calm, comfortable, and styled to perfection.',
    captionTitle: 'Precision Scissoring & Face Styling',
    captionDetail: 'Gentle, unhurried handwork tailored during your consultation',
    targetCategory: 'dog',
  },
  {
    id: 'slide-asian-fusion',
    image: './images/unleashed/home_hero_2026.jpg',
    alt: 'Smiling apricot teddy-bear doodle fresh from an Asian Fusion cut on Avenue B',
    kicker: '218 Avenue B · Most 5-Star Yelp Reviews in NYC',
    headline: 'Signature teddy-bear styling and gentle, stress-free care.',
    subheadline:
      'Performed by master stylists with over 15 years of scissoring experience—giving your dog a rounded, charming look while prioritizing comfort at every step.',
    captionTitle: 'Asian Fusion & Teddy Cuts',
    captionDetail: '15+ years of master scissoring craft',
    targetCategory: 'dog',
  },
  {
    id: 'slide-cat-grooming',
    image: './images/unleashed/svc_7.jpg',
    alt: 'Persian cat styled in a crisp Lion Clip at Unleashed Spa',
    kicker: 'Dedicated Feline Care · Manhattan, NYC',
    headline: 'Specialized cat grooming in a calm, respectful environment.',
    subheadline:
      'From gentle bath and blowout packages to classic Lion’s Clips and full scissor cuts, our certified team knows how to keep cats relaxed and dignified.',
    captionTitle: 'Cat Grooming & Lion’s Clip',
    captionDetail: 'Quiet, cat-savvy handling & precision clipping',
    targetCategory: 'cat',
  },
  {
    id: 'slide-puppy-care',
    image: './images/unleashed/about_1.jpeg',
    alt: 'Red Cavapoo puppy wearing a pink bow after a gentle first grooming session at Unleashed Spa',
    kicker: 'Open 7 Days · 9:00 AM – 5:00 PM',
    headline: 'Pampering your pets from head to paws, seven days a week.',
    subheadline:
      'A locally-owned, family-run East Village salon built so neighborhood pet parents always have a safe, welcoming salon for puppies, seniors, and sensitive coats.',
    captionTitle: 'First Puppy Grooms & Full Spa Days',
    captionDetail: 'Patience-first pacing for nervous & young pets',
    targetCategory: 'dog',
  },
];

export const SERVICES: GroomingService[] = [
  {
    id: 'bath-packages',
    number: '01',
    category: 'dog',
    categoryLabel: 'Dog Grooming',
    title: 'Bath Packages',
    priceRange: '$65 – $200',
    summary:
      'Complete hygiene refresh and skin-nourishing bath tailored to coat type, finished with our signature blueberry facial and fluff blowout.',
    includes: [
      'Nail clipping & paw pad cleaning',
      'Anal gland expression & sanitary clip',
      'Ear cleaning',
      'Choice of brightening, deep cleansing, oatmeal, or hypoallergenic shampoo',
      'Blueberry facial & full blowout',
    ],
    note: 'Ask about oral treatments (teeth brushing & dental spray). Final rate depends on size, coat & temperament.',
    image: './images/unleashed/svc_4.jpeg',
    imageAlt: 'Apricot Doodle with freshly washed and blown-out fluffy coat',
  },
  {
    id: 'mini-groom',
    number: '02',
    category: 'dog',
    categoryLabel: 'Dog Grooming',
    title: 'Mini Groom',
    priceRange: '$90 – $300',
    summary:
      'Ideal between full haircuts—combines our complete Bath Package with a neat face, feet, and sanitary tidy-up to keep eyes clear and contours fresh.',
    includes: [
      'Everything included in our Bath Package',
      'Nail clipping, paw pad cleaning & sanitary clip',
      'Ear cleaning & anal gland expression',
      'Blueberry facial & hand blowout',
      'Light trim around eyes, face, paws & hygiene zones',
    ],
    note: 'Be sure to ask about our oral treatments (teeth brushing and dental spray).',
    image: './images/unleashed/svc_3.jpeg',
    imageAlt: 'Shih Tzu wearing a teal harness after a clean face and foot Mini Groom',
  },
  {
    id: 'full-grooming',
    number: '03',
    category: 'dog',
    categoryLabel: 'Dog Grooming',
    title: 'Full Grooming Package',
    priceRange: '$110 – $300',
    summary:
      'Our comprehensive head-to-paw salon transformation: full spa bath essentials plus a custom haircut styled during your pre-groom consultation.',
    includes: [
      'Everything included in our Bath Package',
      'Full blowout and coat prep',
      'Haircut of your choice: standard breed cut or custom styling',
      'Detailed pre-groom consultation with your stylist',
      'Blueberry facial, ear cleaning & nail clipping',
    ],
    note: 'Oral care add-ons (teeth brushing & dental spray) available upon request.',
    image: './images/unleashed/svc_1.jpeg',
    imageAlt: 'Standard Poodle with sculpted crown and clean-shaven muzzle from Full Grooming Package',
    featured: true,
  },
  {
    id: 'asian-fusion',
    number: '04',
    category: 'dog',
    categoryLabel: 'Signature Styling',
    title: 'Asian Fusion Dog Grooming',
    priceRange: 'Starts at $200',
    summary:
      'A charming, sculptural cut giving your dog a soft teddy-bear or storybook silhouette—crafted exclusively by master groomers with 15+ years of scissoring mastery.',
    includes: [
      '15+ years mastered hand-scissoring technique',
      'Rounded teddy-bear muzzle & plush limb proportions',
      'Complete spa bath, conditioning & fluff blowout',
      'Blueberry facial, nail trim, paw pads & ear care',
    ],
    note: 'Recommended for Poodles, Bichons, Maltese, Shih Tzus, Pomeranians & Doodles.',
    image: './images/unleashed/about_2.jpeg',
    imageAlt: 'Pomeranian styled in a plush rounded Asian Fusion teddy-bear cut',
    featured: true,
  },
  {
    id: 'cat-grooming',
    number: '05',
    category: 'cat',
    categoryLabel: 'Cat Grooming',
    title: 'Cat Grooming Packages',
    priceRange: '$150 – $210',
    summary:
      'We take special pride in calm, feline-friendly grooming—offering full bath maintenance, classic Lion’s Clips, and precision scissor cuts.',
    includes: [
      'Cat Bath Package — $150 (nails, sanitary clip, ear cleaning & blowout)',
      'Cat Lion’s Clip Package — $180 (nails, sanitary clip, blowout & lion cut)',
      'Cat Scissor Cut Package — $210 (custom full-coat scissor styling & spa care)',
    ],
    note: 'Oral treatment (teeth brushing & dental spray) available as an add-on.',
    image: './images/unleashed/svc_7.jpg',
    imageAlt: 'Long-haired ginger and white Persian cat wearing a neat Lion Clip',
    featured: true,
  },
  {
    id: 'hand-stripping',
    number: '06',
    category: 'specialty',
    categoryLabel: 'Specialty Craft',
    title: 'Hand Stripping',
    priceRange: 'Starts at $400',
    summary:
      'Traditional hand-stripping technique for wire-haired and rough-coated breeds to preserve natural coat texture, rich color, and weather resistance.',
    includes: [
      'Manual removal of dead outer coat by hand',
      'Preserves authentic harsh wire texture & pigment',
      'Breed-appropriate shaping, nails & ear care',
    ],
    image: './images/unleashed/svc_2.jpeg',
    imageAlt: 'Wire-haired Brussels Griffon receiving careful hand stripping on the grooming table',
  },
  {
    id: 'deshedding',
    number: '07',
    category: 'specialty',
    categoryLabel: 'Coat Therapy',
    title: 'Deshedding Treatment',
    priceRange: 'Starts at $35',
    summary:
      'Highly effective undercoat release for heavy shedders—combining deshedding shampoo and conditioner with high-velocity blowout and specialized coat tools.',
    includes: [
      'Deshedding shampoo & deep conditioning soak',
      'Force-air blowout to release packed undercoat',
      'Specialized deshedding tools & thorough brushing finish',
    ],
    image: './images/unleashed/svc_5.jpg',
    imageAlt: 'Double-coated Siberian Husky following a thorough Deshedding Treatment',
  },
  {
    id: 'dematting',
    number: '08',
    category: 'specialty',
    categoryLabel: 'Gentle Care',
    title: 'Dematting Consultation',
    priceRange: 'Quoted on consult',
    summary:
      'Offered safely when coat condition allows. During consultation, your groomer evaluates comfort and enforces a strict 1-hour limit to protect your pet.',
    includes: [
      'Hands-on coat & skin assessment during check-in',
      'Strict 1-hour maximum time cap for pet safety & comfort',
      'Transparent guidance when a fresh reset trim is kinder',
    ],
    image: './images/unleashed/about_3.jpeg',
    imageAlt: 'Happy apricot Toy Poodle wearing a bandana after gentle coat care',
  },
];

export const WALK_IN_SERVICES = [
  'Dog nail clipping',
  'Cat nail clipping',
  'Anal gland expression',
  'Ear cleaning & plucking',
  'Oral treatment (tooth brushing & oral spray)',
  'Sanitary clip',
];

export const SPECIAL_FEES = [
  {
    title: 'Heavily matted handling fee',
    detail: 'Applied when dense matting requires extra time, specialized tools, or careful skin-safe clipping.',
  },
  {
    title: 'Aggression & special handling fee',
    detail: 'Covers dedicated one-on-one or two-person safe handling for reactive, anxious, or high-needs pets.',
  },
  {
    title: 'Late pick-up fee (after hours)',
    detail: 'Applies to pickups after our 5:00 PM closing time so staff can remain safely with your pet.',
  },
  {
    title: 'Less than 24-hour notice cancellation fee',
    detail: '24 hours cancellation notice is required so another neighborhood pet can fill the reserved slot.',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    image: './images/unleashed/hero_1.jpg',
    alt: 'Bichon Frise getting precision eye-area scissor detailing',
    title: 'Precision Scissor Work',
    category: 'dogs',
    categoryLabel: 'Dogs',
    breedOrService: 'Bichon · Full Grooming',
  },
  {
    id: 'gal-2',
    image: './images/unleashed/home_hero_2026.jpg',
    alt: 'Golden Teddy-Bear Poodle smiling outside Unleashed Spa on Avenue B',
    title: 'Avenue B Smile',
    category: 'teddy-cuts',
    categoryLabel: 'Teddy Cuts',
    breedOrService: 'Toy Poodle · Asian Fusion',
  },
  {
    id: 'gal-3',
    image: './images/unleashed/svc_7.jpg',
    alt: 'Persian cat with freshly sculpted Lion Clip',
    title: 'Feline Lion’s Clip',
    category: 'cats',
    categoryLabel: 'Cats',
    breedOrService: 'Persian · Cat Lion’s Clip',
  },
  {
    id: 'gal-4',
    image: './images/unleashed/about_1.jpeg',
    alt: 'Red Cavapoo puppy wearing pink bow after first spa groom',
    title: 'Puppy’s First Makeover',
    category: 'teddy-cuts',
    categoryLabel: 'Teddy Cuts',
    breedOrService: 'Cavapoo · Puppy Intro Groom',
  },
  {
    id: 'gal-5',
    image: './images/unleashed/about_2.jpeg',
    alt: 'Pomeranian before and after plush round teddy-bear trim',
    title: 'Plush Pomeranian Sculpt',
    category: 'teddy-cuts',
    categoryLabel: 'Teddy Cuts',
    breedOrService: 'Pomeranian · Scissor Cut',
  },
  {
    id: 'gal-6',
    image: './images/unleashed/svc_1.jpeg',
    alt: 'Standard Poodle with classic clean face and topknot',
    title: 'Classic Breed Profile',
    category: 'dogs',
    categoryLabel: 'Dogs',
    breedOrService: 'Standard Poodle · Breed Cut',
  },
  {
    id: 'gal-7',
    image: './images/unleashed/svc_2.jpeg',
    alt: 'Brussels Griffon wire coat hand stripping session',
    title: 'Artisan Hand Stripping',
    category: 'dogs',
    categoryLabel: 'Dogs',
    breedOrService: 'Brussels Griffon · Wire Coat',
  },
  {
    id: 'gal-8',
    image: './images/unleashed/svc_3.jpeg',
    alt: 'Shih Tzu looking fresh after a Mini Groom',
    title: 'Clean Eyes & Face',
    category: 'teddy-cuts',
    categoryLabel: 'Teddy Cuts',
    breedOrService: 'Shih Tzu · Mini Groom',
  },
  {
    id: 'gal-9',
    image: './images/unleashed/svc_4.jpeg',
    alt: 'Golden Doodle with bouncy blown-out coat',
    title: 'Blueberry Facial & Blowout',
    category: 'dogs',
    categoryLabel: 'Dogs',
    breedOrService: 'Doodle · Bath Package',
  },
  {
    id: 'gal-10',
    image: './images/unleashed/svc_5.jpg',
    alt: 'Siberian Husky with sleek deshedded double coat',
    title: 'Undercoat Release',
    category: 'dogs',
    categoryLabel: 'Dogs',
    breedOrService: 'Siberian Husky · Deshedding',
  },
  {
    id: 'gal-11',
    image: './images/unleashed/about_3.jpeg',
    alt: 'Apricot Poodle wearing festive bandana at Unleashed Spa',
    title: 'Ready for the East Village',
    category: 'teddy-cuts',
    categoryLabel: 'Teddy Cuts',
    breedOrService: 'Toy Poodle · Full Grooming',
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-jasmine',
    author: 'Jasmine Flake',
    petContext: 'Camper · Summer 1/2" Cut',
    dateLabel: 'Verified Google Review',
    rating: 5,
    groomerMentioned: 'Samantha',
    highlight: 'Timely, communicative & tailored consultation',
    quote:
      'We absolutely LOVED our pup’s haircut he got here today! They saw us on short notice and were super timely, communicative, and kind. Samantha was our groomer and she cut Camper’s hair to 1/2 inch length. She advised us on the cut, listened to exactly what we were hoping for, and made it even better. Camper left happy and will definitely be coming back.',
  },
  {
    id: 'rev-ava',
    author: 'Ava Randa',
    petContext: '2 lb, 16-Week-Old Puppy · First Groom',
    dateLabel: 'Verified Google Review',
    rating: 5,
    groomerMentioned: 'Kim & Karina',
    highlight: 'Patience-first care for tiny puppies',
    quote:
      'Just took my 2 lb 16-week-old puppy here for the first time. Kim the owner was so kind, and the groomer Karina was so gentle, patient, and lovely. I’m happy that they eased my dog into grooming—being transparent that if my puppy was too scared they’d trim her just a bit instead of traumatizing her. What more can you ask for!',
  },
  {
    id: 'rev-lisa',
    author: 'Lisa Z.',
    petContext: '8 lb Pomeranian · Regular Client',
    dateLabel: 'Verified Google Review',
    rating: 5,
    groomerMentioned: 'Michelle',
    highlight: 'Consistent breed styling & warm hospitality',
    quote:
      'Just took my 8 lb Pom to be groomed at this place which I go to regularly and I can tell you that I am really satisfied with the groomer Michelle. She did a beautiful job and I am happy my dog looks great with this haircut. I cannot wait to come back here—Michelle was kind and understanding.',
  },
  {
    id: 'rev-breanna',
    author: 'Breanna Holder',
    petContext: 'Updated 5-Star Resolution Review',
    dateLabel: 'Verified Google Review',
    rating: 5,
    groomerMentioned: 'Kim (Owner)',
    highlight: 'Accountable, genuine client care',
    quote:
      'Circling back to say that Unleashed Spa not only resolved the issues, but did so quickly and kindly. After speaking with Kim, I feel like I will 100 percent be giving this groomer another shot. Everyone I spoke to was so kind and genuine, and I was reassured that service would always meet their highest standard.',
  },
];

export const ABOUT_HIGHLIGHTS = [
  {
    number: '01',
    title: 'Certified & Experienced Groomers',
    body: 'We have been in business since 2008, and our groomers are all certified with years of experience. They have the expertise to give your dog or cat a safe, respectful environment while perfecting the cut you request during the consultation.',
  },
  {
    number: '02',
    title: 'Client-Focused Consultations',
    body: 'We pride ourselves on the highest standards of customer service—from receptionists and groomers to the owner, we are readily available to answer questions, concerns, or suggestions so grooming feels calm for pet and parent alike.',
  },
  {
    number: '03',
    title: 'Specialty Breed & Feline Mastery',
    body: 'From 15+ year mastered Asian Fusion teddy cuts and traditional wire-coat hand stripping to dedicated cat baths, Lion’s Clips, and scissor cuts, every coat receives tailored care.',
  },
];

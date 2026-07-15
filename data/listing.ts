export interface Photo {
  id: string;
  src: string;
  alt: string;
  room: string;
  caption: string;
}

export const listing = {
  title: "Romantic Jacuzzi 1BHK Candolim | Mirashya UG10",
  type: "Entire serviced apartment in Candolim, India",
  meta: "3 guests · 1 bedroom · 1 bed · 1 bathroom",
  rating: 4.95,
  reviewCount: 19,
  isGuestFavorite: true,
  host: {
    name: "Mirashya Homes",
    isSuperhost: true,
    yearsHosting: 2,
    totalReviews: 1463,
    hostRating: 4.68,
    responseRate: 100,
    responseTime: "within an hour",
    bio: ["Born in the 80s", "Where I went to school: NICMAR GOA"],
    avatar: "/images/host-avatar.svg",
  },
  coHosts: [
    { name: "Sharath" },
    { name: "Aman Dev Pahwa" },
    { name: "Maria Karen Priyanka" },
    { name: "Simran" },
    { name: "Pallavi" },
    { name: "Sanyukta" },
    { name: "Shruti" },
    { name: "Amisha" },
  ],
  location: "Candolim, Goa, India",
  price: 28499,
  nights: 5,
  serviceFee: 1200,
  currency: "₹",
  checkIn: "2026-10-18",
  checkOut: "2026-10-23",
  checkInLabel: "10/18/2026",
  checkOutLabel: "10/23/2026",
  cancellationDate: "17 October",
  cancellationNote: "Cancel before check-in on 18 October for a partial refund.",
  discountNote: "Get 10% off your next stay.",
  ratingBreakdown: {
    overallHistogram: [1, 1, 0, 0, 17], // 1,2,3,4,5 star counts (illustrative)
    cleanliness: 5.0,
    accuracy: 5.0,
    checkin: 5.0,
    communication: 5.0,
    location: 4.8,
    value: 4.8,
  },
  reviewTags: [
    { label: "Comfort", count: 6 },
    { label: "Accuracy", count: 5 },
    { label: "Hot tub", count: 5 },
    { label: "Condition", count: 4 },
    { label: "Hospitality", count: 8 },
    { label: "Cleanliness", count: 4 },
    { label: "Amenities", count: 2 },
  ],
  highlights: [
    {
      icon: "outdoor",
      title: "Outdoor entertainment",
      text: "The pool and alfresco dining are great for summer trips.",
    },
    {
      icon: "cool",
      title: "Designed for staying cool",
      text: "Beat the heat with the A/C and ceiling fan.",
    },
    {
      icon: "selfcheckin",
      title: "Self check-in",
      text: "You can check in with the building staff.",
    },
  ],
  thingsToKnow: {
    cancellation:
      "Free cancellation before 17 October. Cancel before check-in on 18 October for a partial refund.",
    houseRules: ["Check-in after 2:00 pm", "Checkout before 11:00 am", "3 guests maximum"],
    safety: [
      "Carbon monoxide alarm not reported",
      "Smoke alarm not reported",
      "Exterior security cameras on property",
    ],
  },
  sleepingAreas: [
    { room: "Bedroom", detail: "1 double bed", src: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=85" },
    { room: "Living room", detail: "1 sofa", src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85" },
  ],
};


export const photos: Photo[] = [
  { id: "p1", src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85", alt: "Bright modern living room with sofa", room: "Living room 1", caption: "Sofa · Air conditioning · Ceiling fan · TV" },
  { id: "p2", src: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85", alt: "Modern dining and living area", room: "Living room 2", caption: "Dining area with wooden table" },
  { id: "p3", src: "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1400&q=85", alt: "Modern full kitchen", room: "Full kitchen", caption: "Refrigerator · Stove · Microwave" },
  { id: "p4", src: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=85", alt: "Comfortable modern bedroom", room: "Bedroom", caption: "1 double bed · Air conditioning" },
  { id: "p5", src: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1400&q=85", alt: "Modern full bathroom", room: "Full bathroom", caption: "Bathtub · Hot water · Towels" },
  { id: "p6", src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1400&q=85", alt: "Resort style swimming pool", room: "Pool", caption: "Shared outdoor pool" },
  { id: "p7", src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85", alt: "Modern property exterior", room: "Exterior", caption: "Building exterior view" },
  { id: "p8", src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85", alt: "Private balcony relaxation area", room: "Jacuzzi", caption: "Private jacuzzi on balcony" },
];

export const amenities = [
  { icon: "utensils", label: "Kitchen" },
  { icon: "wifi", label: "Wifi" },
  { icon: "briefcase", label: "Dedicated workspace" },
  { icon: "car", label: "Free parking on premises" },
  { icon: "waves", label: "Pool" },
  { icon: "flame", label: "Hot tub" },
  { icon: "snowflake", label: "Air conditioning" },
  { icon: "tv", label: "TV" },
];

export const reviews = [
  { id: "r1", name: "Samiksha", meta: "8 months on Airbnb", date: "May 2026", rating: 5, text: "the host nitish was really great help" },
  { id: "r2", name: "Vedant", meta: "4 years on Airbnb", date: "May 2026", rating: 5, text: "We had an amazing stay at this property in Goa! The entire home was spotless and exceptionally well-maintained, making us feel comfortable from the moment we arrived. The cleanliness standards were truly impressive, with every corner of the house looking fresh and pristine…." },
  { id: "r3", name: "Vaibhav S", meta: "3 years on Airbnb", date: "May 2026", rating: 5, text: "Great great experience living out there , can't expect more , will always look for it in the future and will recommend my friends too." },
  { id: "r4", name: "Mohd", meta: "5 years on Airbnb", date: "May 2026", rating: 5, text: "Great place. Exactly as described in the listing." },
];

export const featuredReviews = [
  { id: "f1", name: "Amit", meta: "2 months on Airbnb", date: "1 week ago", rating: 5, text: "Very helpful and responsive team. Safe and peaceful stay. loved everything about the property." },
  { id: "f2", name: "Aheesh", meta: "3 years on Airbnb", date: "2 weeks ago", rating: 5, text: "We had a wonderful stay. The apartment was clean, comfortable, and exactly as shown in the photos. The host was very responsive and helpful throughout our stay. We would definitely recommend this place and would love to stay here again." },
];

export const nearbyStays = [
  { id: "n1", src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=82" },
  { id: "n2", src: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=82" },
  { id: "n3", src: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=82" },
  { id: "n4", src: "https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=900&q=82" },
  { id: "n5", src: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=900&q=82" },
];

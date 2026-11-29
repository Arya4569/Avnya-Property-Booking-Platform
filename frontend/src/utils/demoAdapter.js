import { assetUrl } from "./assetUrl";

const STORAGE_KEYS = {
  USER: "avanya_demo_user",
  LOGGED_OUT: "avanya_demo_logged_out",
  BOOKINGS: "avanya_demo_bookings",
  WISHLIST: "avanya_demo_wishlist",
  NOTIFICATIONS: "avanya_demo_notifications",
  ACCOMMODATIONS: "avanya_demo_accommodations",
};

const DEFAULT_USER = {
  _id: "demo_user_001",
  name: "Avanya Guest",
  email: "guest@avanya.in",
  phoneNumber: "9876543210",
  role: "user",
  avatar: { url: "/assets/avatar.png" },
};

const BASE_PROPERTIES = [
  {
    _id: "prop_pune_01",
    propertyName: "Koregaon Park Luxury Garden Suite",
    slug: "koregaon-park-luxury-garden-suite",
    description:
      "A serene and elegant 2-bedroom garden apartment nestled in prime Koregaon Park. Walking distance to popular cafes, lush parks, and nightlife. Features a modern kitchen, high-speed Wi-Fi, dedicated workspace, and peaceful patio.",
    extraInfo: "Free high-speed Wi-Fi, 24/7 security, cafe street access, check-in from 1:00 PM.",
    propertyType: "Flat",
    roomType: "Entire Home",
    maximumGuest: 4,
    bedrooms: 2,
    bathrooms: 2,
    rating: 4.9,
    reviewCount: 42,
    verificationStatus: "verified",
    deal: { tag: "Weekend Deal", discountPercent: 10, isActive: true },
    location: { lat: 18.5362, lng: 73.894 },
    amenities: [
      { name: "Wifi", icon: "wifi" },
      { name: "Ac", icon: "ac_unit" },
      { name: "Kitchen", icon: "kitchen" },
      { name: "Free Parking", icon: "local_parking" },
      { name: "Tv", icon: "tv" },
      { name: "Washing Machine", icon: "local_laundry_service" },
    ],
    images: [
      { public_id: "pune_1", url: "/assets/image1.jpeg" },
      { public_id: "pune_2", url: "/assets/image2.jpeg" },
      { public_id: "pune_3", url: "/assets/image3.jpeg" },
      { public_id: "pune_4", url: "/assets/image4.jpeg" },
      { public_id: "pune_5", url: "/assets/image5.jpeg" },
      { public_id: "pune_6", url: "/assets/property2.webp" },
    ],
    price: 3200,
    address: { area: "Koregaon Park", city: "pune", state: "Maharashtra", pincode: 411001 },
    nearbyPlaces: [
      { name: "German Bakery", category: "restaurant", distance: "350 m" },
      { name: "Osho Teerth Park", category: "attraction", distance: "500 m" },
      { name: "Pune Railway Station", category: "transport", distance: "4.5 km" },
    ],
    cancellationPolicy: "Flexible: Full refund up to 48 hours before check-in",
  },
  {
    _id: "prop_mumbai_02",
    propertyName: "Marine Drive Coastal View Residency",
    slug: "marine-drive-coastal-view-residency",
    description:
      "Stunning Arabian Sea-facing apartment on Marine Promenade. Enjoy golden sunsets from expansive bay windows, luxurious furnishings, 24-hour concierge, and convenient connectivity to South Mumbai business and culture hubs.",
    extraInfo: "Sea view master suite, elevator access, 24/7 security guard.",
    propertyType: "Flat",
    roomType: "Entire Home",
    maximumGuest: 3,
    bedrooms: 2,
    bathrooms: 2,
    rating: 4.8,
    reviewCount: 61,
    verificationStatus: "verified",
    deal: { tag: "15% OFF", discountPercent: 15, isActive: true },
    location: { lat: 18.9438, lng: 72.8232 },
    amenities: [
      { name: "Wifi", icon: "wifi" },
      { name: "Ac", icon: "ac_unit" },
      { name: "Tv", icon: "tv" },
      { name: "Kitchen", icon: "kitchen" },
      { name: "Washing Machine", icon: "local_laundry_service" },
      { name: "Free Parking", icon: "local_parking" },
    ],
    images: [
      { public_id: "mum_1", url: "/assets/property3.webp" },
      { public_id: "mum_2", url: "/assets/image6.jpeg" },
      { public_id: "mum_3", url: "/assets/image7.jpeg" },
      { public_id: "mum_4", url: "/assets/image8.jpeg" },
      { public_id: "mum_5", url: "/assets/image1.jpeg" },
      { public_id: "mum_6", url: "/assets/property4.webp" },
    ],
    price: 6800,
    address: { area: "Marine Drive", city: "mumbai", state: "Maharashtra", pincode: 400020 },
    nearbyPlaces: [
      { name: "Pizza By The Bay", category: "restaurant", distance: "200 m" },
      { name: "Churchgate Station", category: "transport", distance: "700 m" },
      { name: "Gateway of India", category: "attraction", distance: "2.8 km" },
    ],
    cancellationPolicy: "Flexible: Full refund up to 48 hours before check-in",
  },
  {
    _id: "prop_goa_03",
    propertyName: "Candolim Palms Private Pool Villa",
    slug: "candolim-palms-private-pool-villa",
    description:
      "A breathtaking 3-bedroom private Portuguese villa just 400 meters from Candolim Beach. Surrounded by lush coconut groves, complete with a sparkling private pool, sun loungers, outdoor dining, and dedicated housekeeping.",
    extraInfo: "Private pool, daily housekeeping, 5 min walk to the beach.",
    propertyType: "House",
    roomType: "Entire Home",
    maximumGuest: 6,
    bedrooms: 3,
    bathrooms: 3,
    rating: 4.95,
    reviewCount: 84,
    verificationStatus: "verified",
    deal: { tag: "Early Booking", discountPercent: 12, isActive: true },
    location: { lat: 15.5173, lng: 73.7634 },
    amenities: [
      { name: "Pool", icon: "pool" },
      { name: "Wifi", icon: "wifi" },
      { name: "Ac", icon: "ac_unit" },
      { name: "Kitchen", icon: "kitchen" },
      { name: "Free Parking", icon: "local_parking" },
      { name: "Tv", icon: "tv" },
    ],
    images: [
      { public_id: "goa_1", url: "/assets/property5.webp" },
      { public_id: "goa_2", url: "/assets/image4.jpeg" },
      { public_id: "goa_3", url: "/assets/image5.jpeg" },
      { public_id: "goa_4", url: "/assets/image2.jpeg" },
      { public_id: "goa_5", url: "/assets/image3.jpeg" },
      { public_id: "goa_6", url: "/assets/property6.webp" },
    ],
    price: 8500,
    address: { area: "Candolim Beach Road", city: "goa", state: "Goa", pincode: 403515 },
    nearbyPlaces: [
      { name: "Fisherman's Cove", category: "restaurant", distance: "400 m" },
      { name: "Aguada Fort", category: "attraction", distance: "3.2 km" },
    ],
    cancellationPolicy: "Moderate: Full refund up to 5 days before check-in",
  },
  {
    _id: "prop_blr_04",
    propertyName: "Indiranagar Urban Loft & Rooftop Terrace",
    slug: "indiranagar-urban-loft-rooftop-terrace",
    description:
      "Chic, sunlit designer loft situated in vibrant Indiranagar. Featuring exposed brickwork, ultra-fast fiber internet, modern workstation, artisanal coffee maker, and direct access to Bangalore's best microbreweries and tech campuses.",
    extraInfo: "Fiber 300 Mbps internet, self check-in smart lock, rooftop lounge.",
    propertyType: "Flat",
    roomType: "Entire Home",
    maximumGuest: 2,
    bedrooms: 1,
    bathrooms: 1,
    rating: 4.7,
    reviewCount: 29,
    verificationStatus: "verified",
    deal: { tag: "10% OFF", discountPercent: 10, isActive: true },
    location: { lat: 12.9784, lng: 77.6408 },
    amenities: [
      { name: "Wifi", icon: "wifi" },
      { name: "Ac", icon: "ac_unit" },
      { name: "Kitchen", icon: "kitchen" },
      { name: "Tv", icon: "tv" },
      { name: "Washing Machine", icon: "local_laundry_service" },
      { name: "Free Parking", icon: "local_parking" },
    ],
    images: [
      { public_id: "blr_1", url: "/assets/property7.webp" },
      { public_id: "blr_2", url: "/assets/image1.jpeg" },
      { public_id: "blr_3", url: "/assets/image7.jpeg" },
      { public_id: "blr_4", url: "/assets/image8.jpeg" },
      { public_id: "blr_5", url: "/assets/image6.jpeg" },
      { public_id: "blr_6", url: "/assets/image3.jpeg" },
    ],
    price: 2900,
    address: { area: "Indiranagar 100ft Road", city: "bengaluru", state: "Karnataka", pincode: 560038 },
    nearbyPlaces: [
      { name: "Toit Microbrewery", category: "restaurant", distance: "300 m" },
      { name: "Indiranagar Metro Station", category: "transport", distance: "650 m" },
    ],
    cancellationPolicy: "Flexible: Full refund up to 48 hours before check-in",
  },
  {
    _id: "prop_hyd_05",
    propertyName: "Banjara Hills Royal Heritage Guest House",
    slug: "banjara-hills-royal-heritage-guest-house",
    description:
      "Experience timeless Nizami hospitality in this grand heritage boutique guest house in prestigious Banjara Hills. High ceilings, handcrafted teakwood furnishings, serene courtyard garden, and delicious traditional Hyderabadi breakfast.",
    extraInfo: "Complimentary traditional breakfast, airport pickup available on request.",
    propertyType: "Guest House",
    roomType: "Room",
    maximumGuest: 2,
    bedrooms: 1,
    bathrooms: 1,
    rating: 4.6,
    reviewCount: 19,
    verificationStatus: "verified",
    deal: { tag: "Limited Offer", discountPercent: 8, isActive: false },
    location: { lat: 17.4156, lng: 78.4357 },
    amenities: [
      { name: "Wifi", icon: "wifi" },
      { name: "Ac", icon: "ac_unit" },
      { name: "Free Parking", icon: "local_parking" },
      { name: "Tv", icon: "tv" },
      { name: "Kitchen", icon: "kitchen" },
      { name: "Washing Machine", icon: "local_laundry_service" },
    ],
    images: [
      { public_id: "hyd_1", url: "/assets/image5.jpeg" },
      { public_id: "hyd_2", url: "/assets/image2.jpeg" },
      { public_id: "hyd_3", url: "/assets/image4.jpeg" },
      { public_id: "hyd_4", url: "/assets/property2.webp" },
      { public_id: "hyd_5", url: "/assets/property3.webp" },
      { public_id: "hyd_6", url: "/assets/property4.webp" },
    ],
    price: 2400,
    address: { area: "Banjara Hills Road No 12", city: "hyderabad", state: "Telangana", pincode: 500034 },
    nearbyPlaces: [
      { name: "Paradise Biryani", category: "restaurant", distance: "900 m" },
      { name: "Golconda Fort", category: "attraction", distance: "6.5 km" },
    ],
    cancellationPolicy: "Flexible: Full refund up to 48 hours before check-in",
  },
  {
    _id: "prop_nsk_06",
    propertyName: "Sula Vineyards Country Estate & Orchard",
    slug: "sula-vineyards-country-estate-orchard",
    description:
      "A peaceful rural retreat overlooking Gangapur Lake and surrounding vineyards. Ideal for wine tasting getaways and tranquil weekends. Features private balconies with hill views, campfire space, and organic farm meals.",
    extraInfo: "Vineyard tour assistance, organic farm breakfast, bonfire area.",
    propertyType: "House",
    roomType: "Entire Home",
    maximumGuest: 6,
    bedrooms: 3,
    bathrooms: 3,
    rating: 4.85,
    reviewCount: 37,
    verificationStatus: "verified",
    deal: { tag: "Weekend Deal", discountPercent: 10, isActive: true },
    location: { lat: 20.011, lng: 73.7903 },
    amenities: [
      { name: "Wifi", icon: "wifi" },
      { name: "Free Parking", icon: "local_parking" },
      { name: "Kitchen", icon: "kitchen" },
      { name: "Tv", icon: "tv" },
      { name: "Ac", icon: "ac_unit" },
      { name: "Washing Machine", icon: "local_laundry_service" },
    ],
    images: [
      { public_id: "nsk_1", url: "/assets/image8.jpeg" },
      { public_id: "nsk_2", url: "/assets/image7.jpeg" },
      { public_id: "nsk_3", url: "/assets/image6.jpeg" },
      { public_id: "nsk_4", url: "/assets/property5.webp" },
      { public_id: "nsk_5", url: "/assets/property6.webp" },
      { public_id: "nsk_6", url: "/assets/property7.webp" },
    ],
    price: 4800,
    address: { area: "Gangapur Dam Road", city: "nashik", state: "Maharashtra", pincode: 422222 },
    nearbyPlaces: [
      { name: "Little Italy at Sula", category: "restaurant", distance: "100 m" },
      { name: "Gangapur Dam View Point", category: "attraction", distance: "1.5 km" },
    ],
    cancellationPolicy: "Flexible: Full refund up to 48 hours before check-in",
  },
  {
    _id: "prop_goa_07",
    propertyName: "Baga Sunset Beachfront Cabana",
    slug: "baga-sunset-beachfront-cabana",
    description:
      "Wake up directly to the gentle sound of ocean waves. This beachfront cabana offers direct sand access, breezy outdoor lounge deck, chilled beach vibes, and immediate proximity to water sports and sea shacks.",
    extraInfo: "Steps to the sand, water sports bookings, beach loungers included.",
    propertyType: "Hotel",
    roomType: "Room",
    maximumGuest: 2,
    bedrooms: 1,
    bathrooms: 1,
    rating: 4.5,
    reviewCount: 53,
    verificationStatus: "verified",
    deal: { tag: "Beach Special", discountPercent: 10, isActive: true },
    location: { lat: 15.5553, lng: 73.7517 },
    amenities: [
      { name: "Wifi", icon: "wifi" },
      { name: "Ac", icon: "ac_unit" },
      { name: "Free Parking", icon: "local_parking" },
      { name: "Tv", icon: "tv" },
      { name: "Kitchen", icon: "kitchen" },
      { name: "Pool", icon: "pool" },
    ],
    images: [
      { public_id: "baga_1", url: "/assets/property2.webp" },
      { public_id: "baga_2", url: "/assets/property4.webp" },
      { public_id: "baga_3", url: "/assets/image1.jpeg" },
      { public_id: "baga_4", url: "/assets/image2.jpeg" },
      { public_id: "baga_5", url: "/assets/image3.jpeg" },
      { public_id: "baga_6", url: "/assets/image4.jpeg" },
    ],
    price: 2750,
    address: { area: "Baga Beach Lane", city: "goa", state: "Goa", pincode: 403516 },
    nearbyPlaces: [
      { name: "Britto's Beach Shack", category: "restaurant", distance: "150 m" },
      { name: "Baga Water Sports Center", category: "attraction", distance: "100 m" },
    ],
    cancellationPolicy: "Flexible: Full refund up to 48 hours before check-in",
  },
  {
    _id: "prop_pune_08",
    propertyName: "Hinjawadi Executive Studio Apartment",
    slug: "hinjawadi-executive-studio-apartment",
    description:
      "Modern and ergonomic studio apartment designed for business travelers and long stays in Pune's IT corridor. High-speed workstation, smart TV, kitchenette, gymnasium, and grocery store within the gated high-rise community.",
    extraInfo: "High-speed broadband, access to gym and clubhouse, biometric entry.",
    propertyType: "Flat",
    roomType: "Room",
    maximumGuest: 2,
    bedrooms: 1,
    bathrooms: 1,
    rating: 4.4,
    reviewCount: 24,
    verificationStatus: "verified",
    deal: { tag: "Workation Deal", discountPercent: 15, isActive: true },
    location: { lat: 18.5913, lng: 73.7389 },
    amenities: [
      { name: "Wifi", icon: "wifi" },
      { name: "Ac", icon: "ac_unit" },
      { name: "Kitchen", icon: "kitchen" },
      { name: "Free Parking", icon: "local_parking" },
      { name: "Tv", icon: "tv" },
      { name: "Washing Machine", icon: "local_laundry_service" },
    ],
    images: [
      { public_id: "hnj_1", url: "/assets/image3.jpeg" },
      { public_id: "hnj_2", url: "/assets/image4.jpeg" },
      { public_id: "hnj_3", url: "/assets/image5.jpeg" },
      { public_id: "hnj_4", url: "/assets/property2.webp" },
      { public_id: "hnj_5", url: "/assets/property3.webp" },
      { public_id: "hnj_6", url: "/assets/property6.webp" },
    ],
    price: 2600,
    address: { area: "Hinjawadi Phase 2", city: "pune", state: "Maharashtra", pincode: 411057 },
    nearbyPlaces: [
      { name: "Mezza9 Restaurant", category: "restaurant", distance: "500 m" },
      { name: "Rajiv Gandhi Infotech Park", category: "attraction", distance: "700 m" },
    ],
    cancellationPolicy: "Flexible: Full refund up to 48 hours before check-in",
  },
];

const DEMO_COUPONS = {
  WELCOME10: { discountType: "percentage", discountValue: 10, minBookingAmount: 1000, maxDiscount: 1500 },
  HOMELY500: { discountType: "fixed", discountValue: 500, minBookingAmount: 2000, maxDiscount: 500 },
  WEEKEND20: { discountType: "percentage", discountValue: 20, minBookingAmount: 3000, maxDiscount: 2500 },
  MONSOON15: { discountType: "percentage", discountValue: 15, minBookingAmount: 2000, maxDiscount: 2000 },
};

const readJson = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const writeJson = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota issues in demo mode
  }
};

const hydratePropertyImages = (prop) => ({
  ...prop,
  images: (prop.images || []).map((img) => ({
    ...img,
    url: assetUrl(img.url),
  })),
});

const getAllDemoPropertiesList = () => {
  const custom = readJson(STORAGE_KEYS.ACCOMMODATIONS, []);
  return [...custom, ...BASE_PROPERTIES].map(hydratePropertyImages);
};

const getDemoBookingsList = () => {
  const saved = readJson(STORAGE_KEYS.BOOKINGS, null);
  if (saved) {
    return saved.map((b) => ({
      ...b,
      property: b.property ? hydratePropertyImages(b.property) : b.property,
    }));
  }
  const initial = [
    {
      _id: "bkg_demo_seed_1",
      property: hydratePropertyImages(BASE_PROPERTIES[0]),
      fromDate: "2026-12-18",
      toDate: "2026-12-21",
      numberOfnights: 3,
      guests: 2,
      price: 11532,
      status: "confirmed",
      paymentId: "PAY_DEMO_SEED01",
      invoiceNumber: "AVN-SEED01",
      createdAt: "2026-11-20T10:00:00.000Z",
    },
  ];
  writeJson(STORAGE_KEYS.BOOKINGS, initial);
  return initial;
};

const getCurrentDemoUser = () => {
  if (localStorage.getItem(STORAGE_KEYS.LOGGED_OUT) === "true") {
    return null;
  }
  const user = readJson(STORAGE_KEYS.USER, DEFAULT_USER);
  return {
    ...user,
    avatar: { url: assetUrl(user.avatar?.url || "/assets/avatar.png") },
  };
};

const makeResponse = (config, data, status = 200) => ({
  data,
  status,
  statusText: status === 200 ? "OK" : "Created",
  headers: {},
  config,
});

const makeError = (config, message, status = 400) => {
  const err = new Error(message);
  err.response = { status, data: { status: "fail", message, error: message } };
  err.config = config;
  return Promise.reject(err);
};

const parseBody = (data) => {
  if (!data) return {};
  if (typeof data === "string") {
    try {
      return JSON.parse(data);
    } catch {
      return {};
    }
  }
  return data;
};

const calculateDemoDiscount = (code, subtotal) => {
  const clean = (code || "").trim().toUpperCase();
  const coupon = DEMO_COUPONS[clean];
  if (!coupon) return { error: `Invalid coupon "${clean}". Try WELCOME10, HOMELY500, or WEEKEND20.` };
  if (subtotal < coupon.minBookingAmount) {
    return { error: `Minimum booking amount for ${clean} is ₹${coupon.minBookingAmount}` };
  }
  const rawDiscount =
    coupon.discountType === "percentage"
      ? Math.round((subtotal * coupon.discountValue) / 100)
      : coupon.discountValue;
  const discountAmount = Math.min(rawDiscount, coupon.maxDiscount);
  return { code: clean, discountAmount, ...coupon };
};

export const isDemoMode = () => import.meta.env.VITE_DEMO_MODE === "true";

export const demoAdapter = async (config) => {
  const method = (config.method || "get").toLowerCase();
  const rawUrl = config.url || "";
  const url = rawUrl.replace(/^\/api/, "");
  const body = parseBody(config.data);
  const params = config.params || {};

  // 1. Listings & Property Details
  if (method === "get" && url === "/v1/rent/listing") {
    const all = getAllDemoPropertiesList();
    const filtered = all.filter((p) => {
      if (params.city) {
        const q = params.city.toLowerCase();
        const cityMatch = p.address?.city?.toLowerCase().includes(q);
        const areaMatch = p.address?.area?.toLowerCase().includes(q);
        const stateMatch = p.address?.state?.toLowerCase().includes(q);
        if (!cityMatch && !areaMatch && !stateMatch) return false;
      }
      if (params.guests && Number(p.maximumGuest) < Number(params.guests)) return false;
      if (params.minPrice && Number(p.price) < Number(params.minPrice)) return false;
      if (params.maxPrice && Number(p.price) > Number(params.maxPrice)) return false;
      if (params.propertyType) {
        const normalizedReq = params.propertyType.toLowerCase().replace("-", " ");
        if (p.propertyType?.toLowerCase() !== normalizedReq) return false;
      }
      if (params.roomType && p.roomType?.toLowerCase() !== params.roomType.toLowerCase()) return false;
      if (params.amenities) {
        const required = Array.isArray(params.amenities) ? params.amenities : [params.amenities];
        const propAmenityNames = (p.amenities || []).map((a) => a.name.toLowerCase());
        const hasAll = required.every((r) => propAmenityNames.some((n) => n.includes(r.toLowerCase())));
        if (!hasAll) return false;
      }
      return true;
    });
    return makeResponse(config, { data: filtered, all_properties: filtered.length });
  }

  const listingMatch = url.match(/^\/v1\/rent\/listing\/([^/]+)$/);
  if (method === "get" && listingMatch) {
    const id = listingMatch[1];
    const prop = getAllDemoPropertiesList().find((p) => p._id === id);
    if (!prop) return makeError(config, "Property not found", 404);
    const activeBookings = getDemoBookingsList()
      .filter((b) => b.property?._id === id && b.status !== "cancelled")
      .map((b) => ({ fromDate: b.fromDate, toDate: b.toDate }));
    return makeResponse(config, { data: { ...prop, currentBookings: activeBookings } });
  }

  // 2. Authentication & Profile
  if (method === "get" && url === "/v1/rent/user/me") {
    const user = getCurrentDemoUser();
    if (!user) return makeError(config, "Not logged in", 401);
    return makeResponse(config, { status: "Success", user });
  }

  if (method === "post" && url === "/v1/rent/user/login") {
    localStorage.removeItem(STORAGE_KEYS.LOGGED_OUT);
    const existing = readJson(STORAGE_KEYS.USER, DEFAULT_USER);
    const loggedInUser = {
      ...existing,
      email: body.email || existing.email,
      name: existing.name || (body.email ? body.email.split("@")[0] : "Avanya Guest"),
    };
    writeJson(STORAGE_KEYS.USER, loggedInUser);
    return makeResponse(config, { status: "Success", user: getCurrentDemoUser() });
  }

  if (method === "post" && url === "/v1/rent/user/signup") {
    localStorage.removeItem(STORAGE_KEYS.LOGGED_OUT);
    const newUser = {
      ...DEFAULT_USER,
      _id: `demo_user_${Date.now()}`,
      name: body.name || "Avanya Guest",
      email: body.email || "guest@avanya.in",
      phoneNumber: body.phoneNumber || "9876543210",
    };
    writeJson(STORAGE_KEYS.USER, newUser);
    return makeResponse(config, { status: "Success", user: getCurrentDemoUser() });
  }

  if (method === "get" && url === "/v1/rent/user/logout") {
    localStorage.setItem(STORAGE_KEYS.LOGGED_OUT, "true");
    return makeResponse(config, { status: "success" });
  }

  if (method === "patch" && url === "/v1/rent/user/updateMe") {
    const existing = readJson(STORAGE_KEYS.USER, DEFAULT_USER);
    const updated = {
      ...existing,
      ...body,
      avatar: body.avatar ? { url: body.avatar } : existing.avatar,
    };
    writeJson(STORAGE_KEYS.USER, updated);
    return makeResponse(config, { status: "success", user: getCurrentDemoUser() });
  }

  // 3. Coupons
  if (method === "post" && url === "/v1/rent/coupons/validate") {
    const result = calculateDemoDiscount(body.code, Number(body.bookingAmount || 0));
    if (result.error) return makeError(config, result.error, 400);
    return makeResponse(config, { status: "success", data: result });
  }

  // 4. Booking & Checkout Flow
  if (method === "get" && url === "/v1/rent/user/booking/stripe-config") {
    const pk = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || "";
    return makeResponse(config, {
      success: true,
      stripeEnabled: false,
      publishableKey: pk.startsWith("pk_") ? pk : "",
    });
  }

  if (method === "post" && url === "/v1/rent/user/booking/create-order") {
    const prop = getAllDemoPropertiesList().find((p) => p._id === body.propertyId);
    if (!prop) return makeError(config, "Property not found", 404);
    const checkIn = new Date(body.fromDate);
    const checkOut = new Date(body.toDate);
    const nights = Math.max(1, Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24)));
    const basePrice = prop.price * nights;
    const subtotal = basePrice + 300 + Math.round(basePrice * 0.05) + Math.round(basePrice * 0.12);
    let discount = 0;
    if (body.couponCode) {
      const couponRes = calculateDemoDiscount(body.couponCode, subtotal);
      if (!couponRes.error) discount = couponRes.discountAmount;
    }
    const amount = Math.max(0, subtotal - discount);
    return makeResponse(config, {
      status: "success",
      orderId: `ORD_${Date.now().toString().slice(-8)}`,
      amount,
      currency: "INR",
    });
  }

  if (method === "post" && url === "/v1/rent/user/booking/verify-payment") {
    const details = body.bookingDetails || body;
    const prop = getAllDemoPropertiesList().find((p) => p._id === details.propertyId);
    if (!prop) return makeError(config, "Property not found", 404);

    const checkIn = new Date(details.fromDate);
    const checkOut = new Date(details.toDate);
    const nights = Math.max(1, Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24)));
    const basePrice = prop.price * nights;
    const cleaningFee = 300;
    const serviceFee = Math.round(basePrice * 0.05);
    const taxes = Math.round(basePrice * 0.12);
    const subtotal = basePrice + cleaningFee + serviceFee + taxes;
    let discount = 0;
    if (details.couponCode) {
      const couponRes = calculateDemoDiscount(details.couponCode, subtotal);
      if (!couponRes.error) discount = couponRes.discountAmount;
    }
    const finalAmount = Math.max(0, subtotal - discount);
    const paymentId = body.paymentIntentId || `pi_${Date.now().toString().slice(-10)}`;

    const newBooking = {
      _id: `bkg_demo_${Date.now()}`,
      property: prop,
      user: getCurrentDemoUser() || DEFAULT_USER,
      fromDate: details.fromDate,
      toDate: details.toDate,
      numberOfnights: nights,
      guests: Number(details.guests || 1),
      price: finalAmount,
      originalPrice: subtotal,
      cleaningFee,
      serviceFee,
      taxes,
      discount,
      status: "confirmed",
      paymentId,
      invoiceNumber: `AVN-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
    };

    const currentBookings = getDemoBookingsList();
    writeJson(STORAGE_KEYS.BOOKINGS, [newBooking, ...currentBookings]);

    const notifications = readJson(STORAGE_KEYS.NOTIFICATIONS, []);
    writeJson(STORAGE_KEYS.NOTIFICATIONS, [
      {
        _id: `notif_${Date.now()}`,
        type: "booking_confirmed",
        title: "Booking Confirmed!",
        message: `Your stay at ${prop.propertyName} is confirmed for ${nights} night${nights > 1 ? "s" : ""}.`,
        isRead: false,
        createdAt: new Date().toISOString(),
      },
      ...notifications,
    ]);

    return makeResponse(config, {
      status: "success",
      message: "Booking confirmed!",
      data: { booking: newBooking },
    });
  }

  if (method === "get" && url === "/v1/rent/user/booking") {
    return makeResponse(config, {
      status: "success",
      data: { bookings: getDemoBookingsList() },
    });
  }

  const bookingCancelMatch = url.match(/^\/v1\/rent\/user\/booking\/([^/]+)\/cancel$/);
  if (method === "patch" && bookingCancelMatch) {
    const id = bookingCancelMatch[1];
    const updated = getDemoBookingsList().map((b) =>
      b._id === id ? { ...b, status: "cancelled" } : b
    );
    writeJson(STORAGE_KEYS.BOOKINGS, updated);
    return makeResponse(config, {
      status: "success",
      message: "Booking cancelled successfully",
    });
  }

  const bookingDetailMatch = url.match(/^\/v1\/rent\/user\/booking\/([^/]+)$/);
  if (method === "get" && bookingDetailMatch) {
    const id = bookingDetailMatch[1];
    const booking = getDemoBookingsList().find((b) => b._id === id);
    if (!booking) return makeError(config, "Booking not found", 404);
    return makeResponse(config, {
      status: "success",
      data: { bookings: booking },
    });
  }

  // 5. Wishlist
  if (method === "get" && url === "/v1/rent/wishlist") {
    const ids = readJson(STORAGE_KEYS.WISHLIST, []);
    const props = getAllDemoPropertiesList().filter((p) => ids.includes(p._id));
    return makeResponse(config, { status: "success", data: props });
  }

  const wishlistMatch = url.match(/^\/v1\/rent\/wishlist\/([^/]+)$/);
  if (wishlistMatch) {
    const id = wishlistMatch[1];
    const ids = readJson(STORAGE_KEYS.WISHLIST, []);
    const next =
      method === "post"
        ? Array.from(new Set([...ids, id]))
        : ids.filter((item) => item !== id);
    writeJson(STORAGE_KEYS.WISHLIST, next);
    return makeResponse(config, { status: "success" });
  }

  // 6. Notifications
  if (method === "get" && url === "/v1/rent/notifications") {
    const list = readJson(STORAGE_KEYS.NOTIFICATIONS, [
      {
        _id: "notif_welcome",
        type: "booking_confirmed",
        title: "Welcome to AVANYA Demo",
        message: "Use promo code WELCOME10 during checkout for 10% OFF!",
        isRead: false,
        createdAt: new Date().toISOString(),
      },
    ]);
    return makeResponse(config, { status: "success", data: { notifications: list } });
  }

  if (method === "patch" && url.startsWith("/v1/rent/notifications")) {
    const list = readJson(STORAGE_KEYS.NOTIFICATIONS, []);
    const updated = list.map((n) => ({ ...n, isRead: true }));
    writeJson(STORAGE_KEYS.NOTIFICATIONS, updated);
    return makeResponse(config, { status: "success" });
  }

  // 7. Host Accommodations & Earnings
  if (method === "get" && url === "/v1/rent/user/myAccommodation") {
    const custom = readJson(STORAGE_KEYS.ACCOMMODATIONS, []).map(hydratePropertyImages);
    return makeResponse(config, { status: "success", data: custom });
  }

  if (method === "post" && url === "/v1/rent/user/newAccommodation") {
    const custom = readJson(STORAGE_KEYS.ACCOMMODATIONS, []);
    const newProp = {
      ...body,
      _id: `prop_custom_${Date.now()}`,
      images:
        body.images?.length > 0
          ? body.images
          : [{ url: "/assets/image1.jpeg" }],
      verificationStatus: "verified",
      rating: 5.0,
      reviewCount: 0,
    };
    writeJson(STORAGE_KEYS.ACCOMMODATIONS, [newProp, ...custom]);
    return makeResponse(config, { status: "success", data: newProp });
  }

  if (method === "get" && url === "/v1/rent/user/host-earnings") {
    return makeResponse(config, {
      status: "success",
      data: {
        totalEarnings: 42500,
        pendingEarnings: 8500,
        completedEarnings: 34000,
        totalBookings: 4,
        monthlyBreakdown: [],
        bookings: getDemoBookingsList(),
      },
    });
  }

  // 8. AI Trip Planner & Chat & Reports fallbacks
  if (method === "post" && url === "/v1/rent/trip") {
    const days = Math.min(7, Math.max(1, Number(body.days || 3)));
    const dest = body.destination || "Goa";
    return makeResponse(config, {
      status: "success",
      data: {
        summary: `A curated ${days}-day ${dest} itinerary tailored for ${body.people || 2} travelers within ₹${Number(body.budget || 15000).toLocaleString("en-IN")}.`,
        days: Array.from({ length: days }, (_, idx) => ({
          day: idx + 1,
          title: `Day ${idx + 1}: Exploring ${dest}`,
          activities: [
            `Morning: Local heritage walk & breakfast in ${dest}`,
            `Afternoon: Scenic landmark tour and authentic regional lunch`,
            `Evening: Sunset views and dinner at a top-rated local spot`,
          ],
        })),
        tips: [
          "Book AVANYA Verified Stays with WELCOME10 for 10% instant savings.",
          "Start outdoor sightseeing early to beat midday crowds.",
          "Carry reusable water bottles and light breathable clothing.",
        ],
      },
    });
  }

  if (method === "post" && url === "/v1/rent/chat/start") {
    return makeResponse(config, {
      status: "success",
      data: { _id: `conv_${body.propertyId || "demo"}` },
    });
  }

  if (method === "post" && url === "/v1/rent/chat/send") {
    return makeResponse(config, {
      status: "success",
      data: {
        _id: `msg_${Date.now()}`,
        text: body.text || "",
        sender: getCurrentDemoUser() || DEFAULT_USER,
        createdAt: new Date().toISOString(),
      },
    });
  }

  if (url.startsWith("/v1/rent/chat") || url.startsWith("/v1/rent/reports")) {
    return makeResponse(config, { status: "success", data: [] });
  }

  return makeError(config, "Demo mode endpoint not implemented", 404);
};

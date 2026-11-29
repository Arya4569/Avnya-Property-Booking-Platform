import mongoose from "mongoose";
import dotenv from "dotenv";
import { Property } from "../Models/propertyModel.js";
import { User } from "../Models/userModel.js";

dotenv.config();

const properties = [
  {
    propertyName: "Koregaon Park Luxury Garden Suite",
    description:
      "A serene and elegant 2-bedroom garden apartment nestled in prime Koregaon Park. Walking distance to popular cafes, lush parks, and nightlife. Features a modern kitchen, high-speed Wi-Fi, dedicated workspace, and peaceful patio.",
    extraInfo: "Free high-speed Wi-Fi, 24/7 security, cafe street access, check-in from 1:00 PM.",
    propertyType: "Flat",
    roomType: "Entire Home",
    maximumGuest: 4,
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
    address: {
      area: "Koregaon Park",
      city: "pune",
      state: "Maharashtra",
      pincode: 411001,
    },
  },
  {
    propertyName: "Marine Drive Coastal View Residency",
    description:
      "Stunning Arabian Sea-facing apartment on Marine Promenade. Enjoy golden sunsets from expansive bay windows, luxurious furnishings, 24-hour concierge, and convenient connectivity to South Mumbai business and culture hubs.",
    extraInfo: "Sea view master suite, elevator access, 24/7 security guard.",
    propertyType: "Flat",
    roomType: "Entire Home",
    maximumGuest: 3,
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
    address: {
      area: "Marine Drive",
      city: "mumbai",
      state: "Maharashtra",
      pincode: 400020,
    },
  },
  {
    propertyName: "Candolim Palms Private Pool Villa",
    description:
      "A breathtaking 3-bedroom private Portuguese villa just 400 meters from Candolim Beach. Surrounded by lush coconut groves, complete with a sparkling private pool, sun loungers, outdoor dining, and dedicated housekeeping.",
    extraInfo: "Private pool, daily housekeeping, 5 min walk to the beach.",
    propertyType: "House",
    roomType: "Entire Home",
    maximumGuest: 6,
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
    address: {
      area: "Candolim Beach Road",
      city: "goa",
      state: "Goa",
      pincode: 403515,
    },
  },
  {
    propertyName: "Indiranagar Urban Loft & Rooftop Terrace",
    description:
      "Chic, sunlit designer loft situated in vibrant Indiranagar. Featuring exposed brickwork, ultra-fast fiber internet, modern workstation, artisanal coffee maker, and direct access to Bangalore's best microbreweries and tech campuses.",
    extraInfo: "Fiber 300 Mbps internet, self check-in smart lock, rooftop lounge.",
    propertyType: "Flat",
    roomType: "Entire Home",
    maximumGuest: 2,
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
    address: {
      area: "Indiranagar 100ft Road",
      city: "bengaluru",
      state: "Karnataka",
      pincode: 560038,
    },
  },
  {
    propertyName: "Banjara Hills Royal Heritage Guest House",
    description:
      "Experience timeless Nizami hospitality in this grand heritage boutique guest house in prestigious Banjara Hills. High ceilings, handcrafted teakwood furnishings, serene courtyard garden, and delicious traditional Hyderabadi breakfast.",
    extraInfo: "Complimentary traditional breakfast, airport pickup available on request.",
    propertyType: "Guest House",
    roomType: "Room",
    maximumGuest: 2,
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
    address: {
      area: "Banjara Hills Road No 12",
      city: "hyderabad",
      state: "Telangana",
      pincode: 500034,
    },
  },
  {
    propertyName: "Sula Vineyards Country Estate & Orchard",
    description:
      "A peaceful rural retreat overlooking Gangapur Lake and surrounding vineyards. Ideal for wine tasting getaways and tranquil weekends. Features private balconies with hill views, campfire space, and organic farm meals.",
    extraInfo: "Vineyard tour assistance, organic farm breakfast, bonfire area.",
    propertyType: "House",
    roomType: "Entire Home",
    maximumGuest: 6,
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
    address: {
      area: "Gangapur Dam Road",
      city: "nashik",
      state: "Maharashtra",
      pincode: 422222,
    },
  },
  {
    propertyName: "Baga Sunset Beachfront Cabana",
    description:
      "Wake up directly to the gentle sound of ocean waves. This beachfront cabana offers direct sand access, breezy outdoor lounge deck, chilled beach vibes, and immediate proximity to water sports and sea shacks.",
    extraInfo: "Steps to the sand, water sports bookings, beach loungers included.",
    propertyType: "Hotel",
    roomType: "Room",
    maximumGuest: 2,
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
    address: {
      area: "Baga Beach Lane",
      city: "goa",
      state: "Goa",
      pincode: 403516,
    },
  },
  {
    propertyName: "Hinjawadi Executive Studio Apartment",
    description:
      "Modern and ergonomic studio apartment designed for business travelers and long stays in Pune's IT corridor. High-speed workstation, smart TV, kitchenette, gymnasium, and grocery store within the gated high-rise community.",
    extraInfo: "High-speed broadband, access to gym and clubhouse, biometric entry.",
    propertyType: "Flat",
    roomType: "Room",
    maximumGuest: 2,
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
    address: {
      area: "Hinjawadi Phase 2",
      city: "pune",
      state: "Maharashtra",
      pincode: 411057,
    },
  },
  {
    propertyName: "Andheri West Designer Penthouse Suite",
    description:
      "Sleek luxury penthouse suite in vibrant Andheri West offering panoramic skyline views, a private terrace lounge, gourmet kitchen, and effortless access to studios, beaches, and nightlife.",
    extraInfo: "Private terrace lounge, smart home controls, covered parking included.",
    propertyType: "Flat",
    roomType: "Entire Home",
    maximumGuest: 4,
    amenities: [
      { name: "Wifi", icon: "wifi" },
      { name: "Ac", icon: "ac_unit" },
      { name: "Kitchen", icon: "kitchen" },
      { name: "Tv", icon: "tv" },
      { name: "Free Parking", icon: "local_parking" },
      { name: "Washing Machine", icon: "local_laundry_service" },
    ],
    images: [
      { public_id: "and_1", url: "/assets/property4.webp" },
      { public_id: "and_2", url: "/assets/property5.webp" },
      { public_id: "and_3", url: "/assets/image6.jpeg" },
      { public_id: "and_4", url: "/assets/image7.jpeg" },
      { public_id: "and_5", url: "/assets/image8.jpeg" },
      { public_id: "and_6", url: "/assets/image1.jpeg" },
    ],
    price: 7200,
    address: {
      area: "Lokhandwala, Andheri West",
      city: "mumbai",
      state: "Maharashtra",
      pincode: 400053,
    },
  },
  {
    propertyName: "Panchvati Heritage Courtyard Villa",
    description:
      "Peaceful heritage courtyard home near the sacred Godavari riverfront in Panchvati. Features traditional wooden veranda seating, serene garden courtyard, modern AC bedrooms, and warm home-cooked meals.",
    extraInfo: "5 min walk to Ramkund, family friendly, traditional Maharashtrian breakfast.",
    propertyType: "Villa",
    roomType: "Entire Home",
    maximumGuest: 6,
    amenities: [
      { name: "Wifi", icon: "wifi" },
      { name: "Ac", icon: "ac_unit" },
      { name: "Kitchen", icon: "kitchen" },
      { name: "Free Parking", icon: "local_parking" },
      { name: "Tv", icon: "tv" },
      { name: "Breakfast", icon: "free_breakfast" },
    ],
    images: [
      { public_id: "pan_1", url: "/assets/property6.webp" },
      { public_id: "pan_2", url: "/assets/property7.webp" },
      { public_id: "pan_3", url: "/assets/image2.jpeg" },
      { public_id: "pan_4", url: "/assets/image4.jpeg" },
      { public_id: "pan_5", url: "/assets/image5.jpeg" },
      { public_id: "pan_6", url: "/assets/image8.jpeg" },
    ],
    price: 4200,
    address: {
      area: "Panchvati, Near Ramkund",
      city: "nashik",
      state: "Maharashtra",
      pincode: 422003,
    },
  },
];

const seedDatabase = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is not configured in environment variables");
    }
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB for seeding...");

    let hostUser = await User.findOne({ email: "demohost@homelyhub.com" });
    if (!hostUser) {
      hostUser = await User.create({
        name: "Avanya Demo Host",
        email: "demohost@homelyhub.com",
        password: "Password@123",
        passwordConfirm: "Password@123",
        phoneNumber: "9999999999",
        role: "admin",
        isHostVerified: "verified",
      });
      console.log("Created demo host user:", hostUser.email);
    }

    for (const prop of properties) {
      const existing = await Property.findOne({ propertyName: prop.propertyName });
      if (!existing) {
        await Property.create({ ...prop, userId: hostUser._id });
        console.log(`Seeded property: ${prop.propertyName}`);
      }
    }

    console.log("Database seeding completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Database seeding failed:", error.message);
    process.exit(1);
  }
};

seedDatabase();

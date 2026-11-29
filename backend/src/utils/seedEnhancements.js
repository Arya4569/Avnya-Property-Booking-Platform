import mongoose from "mongoose";
import dotenv from "dotenv";
import { Property } from "../Models/propertyModel.js";
import { User } from "../Models/userModel.js";
import { Coupon } from "../Models/couponModel.js";

dotenv.config();

const propertyMeta = [
  {
    nameMatch: /Koregaon Park/i,
    lat: 18.5362,
    lng: 73.8940,
    deal: { tag: "Weekend Deal", discountPercent: 10, isActive: true },
    verificationStatus: "verified",
    nearbyPlaces: [
      { name: "German Bakery", category: "restaurant", distance: "350 m" },
      { name: "Inlaks & Budhrani Hospital", category: "hospital", distance: "1.2 km" },
      { name: "Nature's Basket Store", category: "store", distance: "600 m" },
      { name: "Pune Railway Station", category: "transport", distance: "4.5 km" },
      { name: "Osho Teerth Park", category: "attraction", distance: "500 m" },
    ],
  },
  {
    nameMatch: /Marine Drive/i,
    lat: 18.9438,
    lng: 72.8232,
    deal: { tag: "15% OFF", discountPercent: 15, isActive: true },
    verificationStatus: "verified",
    nearbyPlaces: [
      { name: "Pizza By The Bay", category: "restaurant", distance: "200 m" },
      { name: "Bombay Hospital", category: "hospital", distance: "1.5 km" },
      { name: "Churchgate Station", category: "transport", distance: "700 m" },
      { name: "Gateway of India", category: "attraction", distance: "2.8 km" },
      { name: "Colaba Causeway Market", category: "store", distance: "2.5 km" },
    ],
  },
  {
    nameMatch: /Candolim Palms/i,
    lat: 15.5173,
    lng: 73.7634,
    deal: { tag: "Early Booking", discountPercent: 12, isActive: true },
    verificationStatus: "verified",
    nearbyPlaces: [
      { name: "Fisherman's Cove", category: "restaurant", distance: "400 m" },
      { name: "Candolim Health Centre", category: "hospital", distance: "1.0 km" },
      { name: "Newton's Supermarket", category: "store", distance: "800 m" },
      { name: "Mopa International Airport", category: "transport", distance: "28 km" },
      { name: "Aguada Fort", category: "attraction", distance: "3.2 km" },
    ],
  },
  {
    nameMatch: /Indiranagar/i,
    lat: 12.9784,
    lng: 77.6408,
    deal: { tag: "10% OFF", discountPercent: 10, isActive: true },
    verificationStatus: "verified",
    nearbyPlaces: [
      { name: "Toit Microbrewery", category: "restaurant", distance: "300 m" },
      { name: "Manipal Hospital HAL", category: "hospital", distance: "2.1 km" },
      { name: "Indiranagar Metro Station", category: "transport", distance: "650 m" },
      { name: "100ft Road Shopping District", category: "store", distance: "150 m" },
      { name: "Ulsoor Lake", category: "attraction", distance: "3.0 km" },
    ],
  },
  {
    nameMatch: /Banjara Hills/i,
    lat: 17.4156,
    lng: 78.4357,
    deal: { tag: "Limited Offer", discountPercent: 8, isActive: false },
    verificationStatus: "verified",
    nearbyPlaces: [
      { name: "Paradise Biryani", category: "restaurant", distance: "900 m" },
      { name: "Care Hospitals Banjara", category: "hospital", distance: "1.1 km" },
      { name: "City Centre Mall", category: "store", distance: "1.3 km" },
      { name: "Khairatabad Metro", category: "transport", distance: "2.4 km" },
      { name: "Golconda Fort", category: "attraction", distance: "6.5 km" },
    ],
  },
  {
    nameMatch: /Sula Vineyards/i,
    lat: 20.0110,
    lng: 73.7903,
    deal: { tag: "Weekend Deal", discountPercent: 10, isActive: true },
    verificationStatus: "verified",
    nearbyPlaces: [
      { name: "Little Italy at Sula", category: "restaurant", distance: "100 m" },
      { name: "Sahyadri Hospital", category: "hospital", distance: "6.2 km" },
      { name: "Gangapur Village Market", category: "store", distance: "2.0 km" },
      { name: "Nashik Road Station", category: "transport", distance: "18 km" },
      { name: "Gangapur Dam View Point", category: "attraction", distance: "1.5 km" },
    ],
  },
  {
    nameMatch: /Baga Sunset/i,
    lat: 15.5553,
    lng: 73.7517,
    deal: { tag: "Beach Special", discountPercent: 10, isActive: true },
    verificationStatus: "verified",
    nearbyPlaces: [
      { name: "Britto's Beach Shack", category: "restaurant", distance: "150 m" },
      { name: "Calangute Clinic", category: "hospital", distance: "2.0 km" },
      { name: "Tibetan Market", category: "store", distance: "800 m" },
      { name: "Thivim Railway Station", category: "transport", distance: "19 km" },
      { name: "Baga Water Sports Center", category: "attraction", distance: "100 m" },
    ],
  },
  {
    nameMatch: /Hinjawadi/i,
    lat: 18.5913,
    lng: 73.7389,
    deal: { tag: "Workation Deal", discountPercent: 15, isActive: true },
    verificationStatus: "verified",
    nearbyPlaces: [
      { name: "Mezza9 Restaurant", category: "restaurant", distance: "500 m" },
      { name: "Ruby Hall Clinic Hinjawadi", category: "hospital", distance: "1.4 km" },
      { name: "D-Mart Hinjawadi", category: "store", distance: "1.8 km" },
      { name: "Shivaji Nagar Bus Terminal", category: "transport", distance: "14 km" },
      { name: "Rajiv Gandhi Infotech Park", category: "attraction", distance: "700 m" },
    ],
  },
  {
    nameMatch: /Andheri West/i,
    lat: 19.1415,
    lng: 72.8295,
    deal: { tag: "Luxury Stay", discountPercent: 10, isActive: true },
    verificationStatus: "verified",
    nearbyPlaces: [
      { name: "The Bombay Canteen", category: "restaurant", distance: "1.2 km" },
      { name: "Kokilaben Ambani Hospital", category: "hospital", distance: "850 m" },
      { name: "Infinity Mall Andheri", category: "store", distance: "600 m" },
      { name: "DN Nagar Metro Station", category: "transport", distance: "900 m" },
      { name: "Versova Beach", category: "attraction", distance: "2.3 km" },
    ],
  },
  {
    nameMatch: /Panchvati/i,
    lat: 20.0063,
    lng: 73.7956,
    deal: { tag: "Heritage Special", discountPercent: 10, isActive: true },
    verificationStatus: "verified",
    nearbyPlaces: [
      { name: "Sadhana Village Chulivarcha", category: "restaurant", distance: "900 m" },
      { name: "Civil Hospital Nashik", category: "hospital", distance: "2.5 km" },
      { name: "Main Bazar Panchvati", category: "store", distance: "400 m" },
      { name: "Nashik CBS Bus Stand", category: "transport", distance: "3.1 km" },
      { name: "Kalaram Temple & Ramkund", category: "attraction", distance: "450 m" },
    ],
  },
];

const sampleCoupons = [
  {
    code: "WELCOME10",
    title: "10% Welcome Discount for New Travelers",
    discountType: "percentage",
    discountValue: 10,
    minBookingAmount: 2000,
    maxDiscount: 1500,
    expiresAt: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000), // 6 months
    usageLimit: 1000,
    usedCount: 12,
    isActive: true,
  },
  {
    code: "HOMELY500",
    title: "Flat ₹500 OFF on bookings over ₹3,000",
    discountType: "fixed",
    discountValue: 500,
    minBookingAmount: 3000,
    maxDiscount: 500,
    expiresAt: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
    usageLimit: 500,
    usedCount: 28,
    isActive: true,
  },
  {
    code: "WEEKEND20",
    title: "20% Weekend Getaway Special",
    discountType: "percentage",
    discountValue: 20,
    minBookingAmount: 4000,
    maxDiscount: 2500,
    expiresAt: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
    usageLimit: 200,
    usedCount: 5,
    isActive: true,
  },
  {
    code: "MONSOON15",
    title: "15% Seasonal Monsoon Offer",
    discountType: "percentage",
    discountValue: 15,
    minBookingAmount: 2500,
    maxDiscount: 2000,
    expiresAt: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000),
    usageLimit: 300,
    usedCount: 19,
    isActive: true,
  },
];

async function runEnhancements() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB for enhancements seeding...");

    // 1. Update properties with coordinates, deals, verification status, and nearby places
    const properties = await Property.find();
    console.log(`Found ${properties.length} properties in database.`);

    for (const prop of properties) {
      const match = propertyMeta.find((m) => m.nameMatch.test(prop.propertyName));
      if (match) {
        prop.location = { lat: match.lat, lng: match.lng };
        prop.deal = match.deal;
        prop.verificationStatus = match.verificationStatus;
        prop.nearbyPlaces = match.nearbyPlaces;
        await prop.save();
        console.log(`Updated property: "${prop.propertyName}" with lat/lng (${match.lat}, ${match.lng})`);
      } else {
        // Fallback default city coords
        const cityCoords = {
          pune: { lat: 18.5204, lng: 73.8567 },
          mumbai: { lat: 19.0760, lng: 72.8777 },
          goa: { lat: 15.4989, lng: 73.8278 },
          bengaluru: { lat: 12.9716, lng: 77.5946 },
          hyderabad: { lat: 17.3850, lng: 78.4867 },
          nashik: { lat: 19.9975, lng: 73.7898 },
        };
        const c = cityCoords[prop.address?.city?.toLowerCase()] || { lat: 18.5204, lng: 73.8567 };
        prop.location = c;
        prop.verificationStatus = "verified";
        await prop.save();
        console.log(`Updated fallback coords for "${prop.propertyName}":`, c);
      }
    }

    // 2. Ensure an Admin user exists for Admin Dashboard & Verification testing
    await User.updateOne(
      { email: "karande@gmail.com" },
      { $set: { role: "admin", isHostVerified: "verified" } }
    );
    console.log("Assigned admin role to karande@gmail.com");

    await User.updateOne(
      { email: "demohost@homelyhub.com" },
      { $set: { role: "admin", isHostVerified: "verified" } }
    );
    console.log("Updated demo host as verified admin");

    // 3. Seed Coupons
    for (const c of sampleCoupons) {
      await Coupon.findOneAndUpdate({ code: c.code }, c, { upsert: true, new: true });
      console.log(`Seeded coupon: ${c.code} (${c.title})`);
    }

    console.log("✅ Enhancements seeding completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Enhancements failed:", error);
    process.exit(1);
  }
}

runEnhancements();

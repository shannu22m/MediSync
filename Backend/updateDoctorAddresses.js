/**
 * Migration script to update existing doctors with real Indian hospital addresses.
 * Run: node updateDoctorAddresses.js
 */
import mongoose from "mongoose";
import "dotenv/config";

const MONGODB_URI = process.env.MONGODB_URI + "/prescripto";

// Real Indian hospital data with accurate lat/lng
const HOSPITAL_DATA = [
  {
    address: { line1: "Apollo Hospitals, Jubilee Hills", line2: "Hyderabad, Telangana 500033" },
    city: "Hyderabad", state: "Telangana", pincode: "500033",
    lat: 17.4260, lng: 78.4075,
    phone: "+91 40 2360 7777"
  },
  {
    address: { line1: "Yashoda Hospitals, Somajiguda", line2: "Hyderabad, Telangana 500082" },
    city: "Hyderabad", state: "Telangana", pincode: "500082",
    lat: 17.4375, lng: 78.4680,
    phone: "+91 40 4567 4567"
  },
  {
    address: { line1: "AIIMS Hospital, Ansari Nagar East", line2: "New Delhi, Delhi 110029" },
    city: "New Delhi", state: "Delhi", pincode: "110029",
    lat: 28.5672, lng: 77.2100,
    phone: "+91 11 2658 8500"
  },
  {
    address: { line1: "Fortis Hospital, Bannerghatta Road", line2: "Bengaluru, Karnataka 560076" },
    city: "Bengaluru", state: "Karnataka", pincode: "560076",
    lat: 12.8890, lng: 77.5977,
    phone: "+91 80 6621 4444"
  },
  {
    address: { line1: "Apollo Hospitals, Greams Road", line2: "Chennai, Tamil Nadu 600006" },
    city: "Chennai", state: "Tamil Nadu", pincode: "600006",
    lat: 13.0611, lng: 80.2500,
    phone: "+91 44 2829 0200"
  },
  {
    address: { line1: "Max Super Speciality Hospital, Saket", line2: "New Delhi, Delhi 110017" },
    city: "New Delhi", state: "Delhi", pincode: "110017",
    lat: 28.5271, lng: 77.2153,
    phone: "+91 11 2651 5050"
  },
  {
    address: { line1: "Narayana Health City, Bommasandra", line2: "Bengaluru, Karnataka 560099" },
    city: "Bengaluru", state: "Karnataka", pincode: "560099",
    lat: 12.8165, lng: 77.6868,
    phone: "+91 80 7122 2222"
  },
  {
    address: { line1: "Manipal Hospital, HAL Airport Road", line2: "Bengaluru, Karnataka 560017" },
    city: "Bengaluru", state: "Karnataka", pincode: "560017",
    lat: 12.9591, lng: 77.6480,
    phone: "+91 80 2502 4444"
  },
  {
    address: { line1: "Kokilaben Dhirubhai Ambani Hospital, Andheri", line2: "Mumbai, Maharashtra 400053" },
    city: "Mumbai", state: "Maharashtra", pincode: "400053",
    lat: 19.1310, lng: 72.8265,
    phone: "+91 22 3066 6666"
  },
  {
    address: { line1: "Medanta – The Medicity, Sector 38", line2: "Gurugram, Haryana 122001" },
    city: "Gurugram", state: "Haryana", pincode: "122001",
    lat: 28.4395, lng: 77.0425,
    phone: "+91 124 414 1414"
  },
  {
    address: { line1: "KIMS Hospital, Minister Road", line2: "Secunderabad, Telangana 500003" },
    city: "Secunderabad", state: "Telangana", pincode: "500003",
    lat: 17.4400, lng: 78.4983,
    phone: "+91 40 4488 5000"
  },
  {
    address: { line1: "Yashoda Hospitals, Malakpet", line2: "Hyderabad, Telangana 500036" },
    city: "Hyderabad", state: "Telangana", pincode: "500036",
    lat: 17.3786, lng: 78.4977,
    phone: "+91 40 6777 7777"
  },
  {
    address: { line1: "Fortis Memorial Research Institute, Sector 44", line2: "Gurugram, Haryana 122002" },
    city: "Gurugram", state: "Haryana", pincode: "122002",
    lat: 28.4421, lng: 77.0727,
    phone: "+91 124 496 2222"
  },
  {
    address: { line1: "Apollo Hospitals, Banjara Hills", line2: "Hyderabad, Telangana 500034" },
    city: "Hyderabad", state: "Telangana", pincode: "500034",
    lat: 17.4165, lng: 78.4400,
    phone: "+91 40 2355 9090"
  },
  {
    address: { line1: "Lilavati Hospital & Research Centre, Bandra", line2: "Mumbai, Maharashtra 400050" },
    city: "Mumbai", state: "Maharashtra", pincode: "400050",
    lat: 19.0507, lng: 72.8288,
    phone: "+91 22 2675 1000"
  },
  {
    address: { line1: "Sir Ganga Ram Hospital, Rajinder Nagar", line2: "New Delhi, Delhi 110060" },
    city: "New Delhi", state: "Delhi", pincode: "110060",
    lat: 28.6381, lng: 77.1890,
    phone: "+91 11 2586 1245"
  },
  {
    address: { line1: "CMC Hospital, Ida Scudder Road", line2: "Vellore, Tamil Nadu 632004" },
    city: "Vellore", state: "Tamil Nadu", pincode: "632004",
    lat: 12.9249, lng: 79.1322,
    phone: "+91 416 228 1000"
  },
  {
    address: { line1: "Tata Memorial Hospital, Dr. Ernest Borges Rd", line2: "Mumbai, Maharashtra 400012" },
    city: "Mumbai", state: "Maharashtra", pincode: "400012",
    lat: 18.9989, lng: 72.8417,
    phone: "+91 22 2417 7000"
  },
  {
    address: { line1: "Global Hospitals, Lakdi-ka-Pul", line2: "Hyderabad, Telangana 500004" },
    city: "Hyderabad", state: "Telangana", pincode: "500004",
    lat: 17.4020, lng: 78.4670,
    phone: "+91 40 3044 4000"
  },
  {
    address: { line1: "Ruby Hall Clinic, Sassoon Road", line2: "Pune, Maharashtra 411001" },
    city: "Pune", state: "Maharashtra", pincode: "411001",
    lat: 18.5269, lng: 73.8769,
    phone: "+91 20 6645 5183"
  },
];

async function run() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("✅ Connected to MongoDB");

    const db = mongoose.connection.db;
    const doctorsCollection = db.collection("doctors");

    const doctors = await doctorsCollection.find({}).toArray();
    console.log(`📋 Found ${doctors.length} doctors in the database\n`);

    if (doctors.length === 0) {
      console.log("⚠️  No doctors found. Please add doctors first via the Admin panel.");
      process.exit(0);
    }

    for (let i = 0; i < doctors.length; i++) {
      const doc = doctors[i];
      const hospitalInfo = HOSPITAL_DATA[i % HOSPITAL_DATA.length];

      const updateResult = await doctorsCollection.updateOne(
        { _id: doc._id },
        {
          $set: {
            address: hospitalInfo.address,
            city: hospitalInfo.city,
            state: hospitalInfo.state,
            pincode: hospitalInfo.pincode,
            lat: hospitalInfo.lat,
            lng: hospitalInfo.lng,
            phone: hospitalInfo.phone,
          },
        }
      );

      console.log(
        `${updateResult.modifiedCount ? "✅" : "⚠️ "} ${doc.name || "Unknown"} → ${hospitalInfo.address.line1}, ${hospitalInfo.city}`
      );
    }

    console.log("\n🎉 All doctors updated with real hospital addresses!");
  } catch (err) {
    console.error("❌ Error:", err.message);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 Disconnected from MongoDB");
  }
}

run();

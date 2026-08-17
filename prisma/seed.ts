import { PrismaClient, Prisma } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const hashPassword = (password: string) => bcrypt.hash(password, 10);

async function main() {
  console.log("🌱 Seeding Lion Car Rental Dubai database...\n");

  // ─── 1. Clear all existing data ─────────────────────────
  console.log("🗑️  Clearing existing data...");
  await prisma.auditLog.deleteMany();
  await prisma.adminNote.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.review.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.carFeature.deleteMany();
  await prisma.carImage.deleteMany();
  await prisma.car.deleteMany();
  await prisma.category.deleteMany();
  await prisma.location.deleteMany();
  await prisma.promotion.deleteMany();
  await prisma.fAQ.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.companySetting.deleteMany();
  await prisma.user.deleteMany();
  console.log("   Done.\n");

  // ─── 2. Admin user ──────────────────────────────────────
  console.log("👤 Creating admin user...");
  const adminPassword = await hashPassword("admin123");
  const admin = await prisma.user.create({
    data: {
      email: "admin@lioncarrental.com",
      password: adminPassword,
      name: "Admin User",
      phone: "+971501234567",
      country: "UAE",
      role: "ADMIN",
      isActive: true,
    },
  });
  console.log(`   ✅ Admin: ${admin.email}\n`);

  // ─── 3. Sample customers ────────────────────────────────
  console.log("👥 Creating sample customers...");
  const customerPassword = await hashPassword("customer123");
  const customers = await Promise.all([
    prisma.user.create({
      data: {
        email: "ahmed.hassan@email.com",
        password: customerPassword,
        name: "Ahmed Hassan",
        phone: "+971559876543",
        country: "UAE",
        emiratesId: "784-1990-1234567-1",
        role: "CUSTOMER",
      },
    }),
    prisma.user.create({
      data: {
        email: "sarah.jones@email.com",
        password: customerPassword,
        name: "Sarah Jones",
        phone: "+447912345678",
        country: "United Kingdom",
        role: "CUSTOMER",
      },
    }),
    prisma.user.create({
      data: {
        email: "yuki.tanaka@email.com",
        password: customerPassword,
        name: "Yuki Tanaka",
        phone: "+819012345678",
        country: "Japan",
        role: "CUSTOMER",
      },
    }),
  ]);
  console.log(`   ✅ Created ${customers.length} customers\n`);

  // ─── 4. Categories ──────────────────────────────────────
  console.log("🚗 Creating categories...");
  const categoryData: { name: string; slug: string; description: string }[] = [
    { name: "Economy", slug: "economy", description: "Fuel-efficient and budget-friendly vehicles perfect for everyday use and city driving." },
    { name: "Sedan", slug: "sedan", description: "Comfortable and stylish sedans ideal for business trips and family outings." },
    { name: "SUV", slug: "suv", description: "Spacious and powerful SUVs built for adventure, off-road exploration, and family travel." },
    { name: "Luxury", slug: "luxury", description: "Premium high-end vehicles offering unmatched comfort, elegance, and sophisticated technology." },
    { name: "Sports", slug: "sports", description: "High-performance machines delivering thrilling speed, precision handling, and head-turning design." },
    { name: "Supercar", slug: "supercar", description: "The pinnacle of automotive engineering — exotic hypercars for the ultimate driving experience." },
    { name: "Convertible", slug: "convertible", description: "Open-top vehicles for an exhilarating al fresco driving experience under Dubai's sunny skies." },
    { name: "7-Seater", slug: "7-seater", description: "Spacious multi-passenger vehicles perfect for large families and group travel." },
  ];

  const categories: Record<string, string> = {};
  for (const cat of categoryData) {
    const created = await prisma.category.create({ data: cat });
    categories[cat.slug] = created.id;
  }
  console.log(`   ✅ Created ${categoryData.length} categories\n`);

  // ─── 5. Locations ───────────────────────────────────────
  console.log("📍 Creating Dubai locations...");
  const locationData = [
    { name: "Dubai Marina", slug: "dubai-marina", address: "Al Marsa St, Dubai Marina, Dubai", description: "Pickup and drop-off at the heart of Dubai Marina, near JBR and The Walk.", latitude: 25.0805, longitude: 55.1389, deliveryFee: 50 },
    { name: "Downtown Dubai", slug: "downtown-dubai", address: "Financial Center Rd, Downtown Dubai", description: "Conveniently located near Burj Khalifa and Dubai Mall.", latitude: 25.1972, longitude: 55.2744, deliveryFee: 50 },
    { name: "Dubai International Airport (DXB)", slug: "dubai-international-airport", address: "Dubai International Airport, Terminal 1, Dubai", description: "Airport pickup and drop-off available 24/7 at Terminal 1 and Terminal 3.", latitude: 25.2532, longitude: 55.3657, deliveryFee: 75 },
    { name: "Palm Jumeirah", slug: "palm-jumeirah", address: "The Palm Jumeirah, Crescent Rd, Dubai", description: "Exclusive pickup service at Palm Jumeirah hotels and residences.", latitude: 25.1124, longitude: 55.1390, deliveryFee: 100 },
    { name: "Deira", slug: "deira", address: "Al Maktoum Rd, Deira, Dubai", description: "Traditional Dubai hub with easy access to Gold Souk and Spice Souk.", latitude: 25.2631, longitude: 55.3005, deliveryFee: 40 },
    { name: "Jumeirah Beach Residence (JBR)", slug: "jbr", address: "The Walk, JBR, Dubai", description: "Steps from the beach and The Walk — perfect for holiday rentals.", latitude: 25.0797, longitude: 55.1340, deliveryFee: 50 },
    { name: "Dubai Silicon Oasis", slug: "silicon-oasis", address: "Dubai Silicon Oasis, Dubai", description: "Convenient location for residents of East Dubai and Dubai Silicon Oasis community.", latitude: 25.1288, longitude: 55.3883, deliveryFee: 60 },
    { name: "Al Barsha", slug: "al-barsha", address: "Sheikh Zayed Rd, Al Barsha, Dubai", description: "Central Dubai location near Mall of the Emirates and major highways.", latitude: 25.1134, longitude: 55.2002, deliveryFee: 45 },
    { name: "Business Bay", slug: "business-bay", address: "Business Bay, Dubai", description: "Modern business district hub with easy access to Downtown and Sheikh Zayed Road.", latitude: 25.1857, longitude: 55.2640, deliveryFee: 50 },
    { name: "Dubai Creek Harbour", slug: "dubai-creek-harbour", address: "Dubai Creek Harbour, Ras Al Khor, Dubai", description: "Scenic waterfront location near Dubai Creek Tower with stunning skyline views.", latitude: 25.2048, longitude: 55.3461, deliveryFee: 55 },
  ];

  const locations: string[] = [];
  for (const loc of locationData) {
    const created = await prisma.location.create({ data: loc });
    locations.push(created.id);
  }
  console.log(`   ✅ Created ${locationData.length} locations\n`);

  // ─── 6. Vehicles ────────────────────────────────────────
  console.log("🚙 Creating 20 vehicles...");
  const vehicles = [
    {
      brand: "BMW",
      model: "M4 Competition",
      year: 2024,
      slug: "bmw-m4-competition-2024",
      categoryId: categories.sports,
      description: "The BMW M4 Competition delivers a spine-tingling twin-turbo inline-six with 503 horsepower, aggressive styling, and razor-sharp handling that dominates both track and street.",
      dailyPrice: 800,
      deposit: 2400,
      engine: "3.0L Twin-Turbo Inline-6",
      horsepower: 503,
      transmission: "AUTOMATIC",
      fuel: "PETROL",
      seats: 4,
      doors: 2,
      driveType: "RWD",
      mileage: 12000,
      isFeatured: true,
      isLuxury: false,
      locationId: locations[0],
      plateNumber: "D-S 78901",
    },
    {
      brand: "Mercedes-Benz",
      model: "GLE 53 AMG",
      year: 2024,
      slug: "mercedes-gle-53-amg-2024",
      categoryId: categories.suv,
      description: "A performance SUV that blends AMG power with luxury comfort. The inline-6 turbo and EQ Boost mild hybrid system produce 429 horsepower for effortless highway cruising.",
      dailyPrice: 650,
      deposit: 1950,
      engine: "3.0L Turbo Inline-6 + EQ Boost",
      horsepower: 429,
      transmission: "AUTOMATIC",
      fuel: "PETROL",
      seats: 5,
      doors: 4,
      driveType: "AWD",
      mileage: 8500,
      isFeatured: true,
      isLuxury: false,
      locationId: locations[1],
      plateNumber: "D-S 23456",
    },
    {
      brand: "Porsche",
      model: "911 Carrera S",
      year: 2024,
      slug: "porsche-911-carrera-s-2024",
      categoryId: categories.sports,
      description: "The iconic Porsche 911 Carrera S combines timeless design with a 443-hp twin-turbo flat-six engine, delivering an unforgettable driving experience on every corner.",
      dailyPrice: 1200,
      deposit: 3600,
      engine: "3.0L Twin-Turbo Flat-6",
      horsepower: 443,
      transmission: "AUTOMATIC",
      fuel: "PETROL",
      seats: 4,
      doors: 2,
      driveType: "RWD",
      mileage: 6000,
      isFeatured: true,
      isLuxury: false,
      locationId: locations[2],
      plateNumber: "D-S 34567",
    },
    {
      brand: "Lamborghini",
      model: "Huracán EVO",
      year: 2023,
      slug: "lamborghini-huracan-evo-2023",
      categoryId: categories.supercar,
      description: "The Lamborghini Huracán EVO is a masterpiece of Italian engineering, featuring a naturally aspirated 5.2L V10 producing 631 horsepower and an unmistakable exhaust note.",
      dailyPrice: 3500,
      deposit: 10500,
      engine: "5.2L Naturally Aspirated V10",
      horsepower: 631,
      transmission: "AUTOMATIC",
      fuel: "PETROL",
      seats: 2,
      doors: 2,
      driveType: "AWD",
      mileage: 4200,
      isFeatured: true,
      isLuxury: true,
      locationId: locations[1],
      plateNumber: "D-S 45678",
    },
    {
      brand: "Range Rover",
      model: "Vogue",
      year: 2025,
      slug: "range-rover-vogue-2025",
      categoryId: categories.luxury,
      description: "The Range Rover Vogue epitomises British luxury with a commanding road presence, whisper-quiet cabin, and advanced air suspension that glides over any surface.",
      dailyPrice: 900,
      deposit: 2700,
      engine: "4.4L Twin-Turbo V8",
      horsepower: 523,
      transmission: "AUTOMATIC",
      fuel: "PETROL",
      seats: 5,
      doors: 4,
      driveType: "AWD",
      mileage: 3500,
      isFeatured: true,
      isLuxury: true,
      locationId: locations[3],
      plateNumber: "D-S 56789",
    },
    {
      brand: "Tesla",
      model: "Model S Plaid",
      year: 2025,
      slug: "tesla-model-s-plaid-2025",
      categoryId: categories.luxury,
      description: "The Tesla Model S Plaid is the fastest production sedan ever made, tri-motor AWD producing 1,020 hp and hitting 0–60 in under 2 seconds — all in near-silence.",
      dailyPrice: 500,
      deposit: 1500,
      engine: "Tri-Motor Electric",
      horsepower: 1020,
      transmission: "AUTOMATIC",
      fuel: "ELECTRIC",
      seats: 5,
      doors: 4,
      driveType: "AWD",
      mileage: 12000,
      isFeatured: true,
      isLuxury: true,
      locationId: locations[0],
      plateNumber: "D-S 67890",
    },
    {
      brand: "Rolls Royce",
      model: "Ghost",
      year: 2024,
      slug: "rolls-royce-ghost-2024",
      categoryId: categories.luxury,
      description: "The Rolls Royce Ghost is the ultimate expression of automotive luxury, with a 563-hp twin-turbo V12, magic carpet ride suspension, and handcrafted interior perfection.",
      dailyPrice: 4500,
      deposit: 13500,
      engine: "6.75L Twin-Turbo V12",
      horsepower: 563,
      transmission: "AUTOMATIC",
      fuel: "PETROL",
      seats: 5,
      doors: 4,
      driveType: "AWD",
      mileage: 2800,
      isFeatured: true,
      isLuxury: true,
      locationId: locations[1],
      plateNumber: "D-S 78901",
    },
    {
      brand: "Toyota",
      model: "Land Cruiser VX",
      year: 2024,
      slug: "toyota-land-cruiser-vx-2024",
      categoryId: categories.suv,
      description: "The legendary Toyota Land Cruiser VX is built to conquer any terrain with unshakeable reliability, a powerful V6 twin-turbo, and a spacious, comfortable cabin.",
      dailyPrice: 400,
      deposit: 1200,
      engine: "3.5L Twin-Turbo V6",
      horsepower: 409,
      transmission: "AUTOMATIC",
      fuel: "PETROL",
      seats: 7,
      doors: 4,
      driveType: "AWD",
      mileage: 15000,
      isFeatured: false,
      isLuxury: false,
      locationId: locations[4],
      plateNumber: "D-S 89012",
    },
    {
      brand: "BMW",
      model: "X7 xDrive40i",
      year: 2025,
      slug: "bmw-x7-xdrive40i-2025",
      categoryId: categories.suv,
      description: "The BMW X7 xDrive40i is a full-size luxury SUV with a turbocharged inline-6, three-row seating, and a tech-rich cabin loaded with premium features.",
      dailyPrice: 700,
      deposit: 2100,
      engine: "3.0L Turbo Inline-6",
      horsepower: 375,
      transmission: "AUTOMATIC",
      fuel: "PETROL",
      seats: 7,
      doors: 4,
      driveType: "AWD",
      mileage: 7000,
      isFeatured: false,
      isLuxury: false,
      locationId: locations[5],
      plateNumber: "D-S 90123",
    },
    {
      brand: "Mercedes-Benz",
      model: "S500",
      year: 2025,
      slug: "mercedes-s500-2025",
      categoryId: categories.luxury,
      description: "The Mercedes-Benz S500 sets the benchmark for luxury sedans with its EQ Boost hybrid powertrain, rear-wheel steering, and a cabin that feels like a five-star suite.",
      dailyPrice: 1100,
      deposit: 3300,
      engine: "3.0L Turbo Inline-6 + EQ Boost",
      horsepower: 496,
      transmission: "AUTOMATIC",
      fuel: "PETROL",
      seats: 5,
      doors: 4,
      driveType: "AWD",
      mileage: 5000,
      isFeatured: true,
      isLuxury: true,
      locationId: locations[2],
      plateNumber: "D-S 11234",
    },
    {
      brand: "Audi",
      model: "RS e-tron GT",
      year: 2025,
      slug: "audi-rs-etron-gt-2025",
      categoryId: categories.sports,
      description: "The Audi RS e-tron GT is an electric grand tourer with 637 hp, all-wheel-drive grip, and a sleek four-door design that blends performance with sustainability.",
      dailyPrice: 950,
      deposit: 2850,
      engine: "Dual-Motor Electric",
      horsepower: 637,
      transmission: "AUTOMATIC",
      fuel: "ELECTRIC",
      seats: 4,
      doors: 4,
      driveType: "AWD",
      mileage: 9000,
      isFeatured: false,
      isLuxury: false,
      locationId: locations[8],
      plateNumber: "D-S 22345",
    },
    {
      brand: "Ford",
      model: "Mustang GT",
      year: 2024,
      slug: "ford-mustang-gt-2024",
      categoryId: categories.sports,
      description: "The Ford Mustang GT delivers classic American muscle with a throaty 5.0L Coyote V8, aggressive styling, and an exhaust note that turns every head on the road.",
      dailyPrice: 550,
      deposit: 1650,
      engine: "5.0L Coyote V8",
      horsepower: 480,
      transmission: "AUTOMATIC",
      fuel: "PETROL",
      seats: 4,
      doors: 2,
      driveType: "RWD",
      mileage: 11000,
      isFeatured: false,
      isLuxury: false,
      locationId: locations[6],
      plateNumber: "D-S 33456",
    },
    {
      brand: "Nissan",
      model: "Patrol V8",
      year: 2024,
      slug: "nissan-patrol-v8-2024",
      categoryId: categories.suv,
      description: "The Nissan Patrol V8 is a Middle Eastern icon — a rugged, full-size SUV with a commanding 5.6L V8, spacious interior, and go-anywhere desert capability.",
      dailyPrice: 350,
      deposit: 1050,
      engine: "5.6L V8",
      horsepower: 400,
      transmission: "AUTOMATIC",
      fuel: "PETROL",
      seats: 7,
      doors: 4,
      driveType: "AWD",
      mileage: 18000,
      isFeatured: false,
      isLuxury: false,
      locationId: locations[4],
      plateNumber: "D-S 44567",
    },
    {
      brand: "Chevrolet",
      model: "Corvette Stingray",
      year: 2024,
      slug: "chevrolet-corvette-stingray-2024",
      categoryId: categories.sports,
      description: "The mid-engine Chevrolet Corvette Stingray offers supercar performance at a fraction of the price, with a 495-hp V8 and a cockpit designed around the driver.",
      dailyPrice: 750,
      deposit: 2250,
      engine: "6.2L LT2 V8",
      horsepower: 495,
      transmission: "AUTOMATIC",
      fuel: "PETROL",
      seats: 2,
      doors: 2,
      driveType: "RWD",
      mileage: 7500,
      isFeatured: false,
      isLuxury: false,
      locationId: locations[0],
      plateNumber: "D-S 55678",
    },
    {
      brand: "Bentley",
      model: "Continental GT",
      year: 2024,
      slug: "bentley-continental-gt-2024",
      categoryId: categories.luxury,
      description: "The Bentley Continental GT is handcrafted British grand touring at its finest, combining a twin-turbo W12 engine with lavish leather and wood interior appointments.",
      dailyPrice: 3800,
      deposit: 11400,
      engine: "6.0L Twin-Turbo W12",
      horsepower: 650,
      transmission: "AUTOMATIC",
      fuel: "PETROL",
      seats: 4,
      doors: 2,
      driveType: "AWD",
      mileage: 5500,
      isFeatured: true,
      isLuxury: true,
      locationId: locations[3],
      plateNumber: "D-S 66789",
    },
    {
      brand: "Aston Martin",
      model: "Vantage",
      year: 2024,
      slug: "aston-martin-vantage-2024",
      categoryId: categories.sports,
      description: "The Aston Martin Vantage is a stunning British sports car with a Mercedes-AMG sourced 4.0L twin-turbo V8, perfectly balanced chassis, and undeniable visual drama.",
      dailyPrice: 2800,
      deposit: 8400,
      engine: "4.0L Twin-Turbo V8",
      horsepower: 503,
      transmission: "AUTOMATIC",
      fuel: "PETROL",
      seats: 2,
      doors: 2,
      driveType: "RWD",
      mileage: 6200,
      isFeatured: false,
      isLuxury: false,
      locationId: locations[1],
      plateNumber: "D-S 77890",
    },
    {
      brand: "Maserati",
      model: "GranTurismo",
      year: 2025,
      slug: "maserati-gran-turismo-2025",
      categoryId: categories.luxury,
      description: "The Maserati GranTurismo blends Italian artistry with a Ferrari-derived Nettuno V6 engine, delivering a rich soundtrack and effortless grand touring performance.",
      dailyPrice: 1500,
      deposit: 4500,
      engine: "3.0L Twin-Turbo V6 Nettuno",
      horsepower: 489,
      transmission: "AUTOMATIC",
      fuel: "PETROL",
      seats: 4,
      doors: 2,
      driveType: "AWD",
      mileage: 4800,
      isFeatured: false,
      isLuxury: true,
      locationId: locations[5],
      plateNumber: "D-S 88901",
    },
    {
      brand: "Jeep",
      model: "Wrangler Rubicon",
      year: 2024,
      slug: "jeep-wrangler-rubicon-2024",
      categoryId: categories.suv,
      description: "The Jeep Wrangler Rubicon is the ultimate off-road machine with locking differentials, disconnecting sway bars, and removable doors and roof for open-air adventure.",
      dailyPrice: 450,
      deposit: 1350,
      engine: "6.4L HEMI V8",
      horsepower: 470,
      transmission: "AUTOMATIC",
      fuel: "PETROL",
      seats: 5,
      doors: 4,
      driveType: "4WD",
      mileage: 13000,
      isFeatured: false,
      isLuxury: false,
      locationId: locations[6],
      plateNumber: "D-S 99012",
    },
    {
      brand: "Dodge",
      model: "Charger SRT",
      year: 2024,
      slug: "dodge-charger-srt-2024",
      categoryId: categories.sports,
      description: "The Dodge Charger SRT is a four-door muscle car powerhouse with a supercharged HEMI V8 producing 797 horsepower — the definition of raw American performance.",
      dailyPrice: 600,
      deposit: 1800,
      engine: "6.2L Supercharged HEMI V8",
      horsepower: 797,
      transmission: "AUTOMATIC",
      fuel: "PETROL",
      seats: 5,
      doors: 4,
      driveType: "RWD",
      mileage: 10000,
      isFeatured: false,
      isLuxury: false,
      locationId: locations[7],
      plateNumber: "D-S 10123",
    },
    {
      brand: "Mercedes-AMG",
      model: "GT",
      year: 2024,
      slug: "mercedes-amg-gt-2024",
      categoryId: categories.supercar,
      description: "The Mercedes-AMG GT is a handcrafted front-mid-engine supercar with a hand-built 4.0L twin-turbo V8, race-derived aerodynamics, and a luxurious GT cabin.",
      dailyPrice: 3000,
      deposit: 9000,
      engine: "4.0L Twin-Turbo V8",
      horsepower: 577,
      transmission: "AUTOMATIC",
      fuel: "PETROL",
      seats: 2,
      doors: 2,
      driveType: "RWD",
      mileage: 5100,
      isFeatured: true,
      isLuxury: true,
      locationId: locations[2],
      plateNumber: "D-S 21234",
    },
  ];

  const createdCars: { id: string; brand: string; model: string; slug: string; categoryId: string }[] = [];

  for (const v of vehicles) {
    const weeklyPrice = Math.round(v.dailyPrice * 6.5 * 100) / 100;
    const monthlyPrice = Math.round(v.dailyPrice * 25 * 100) / 100;
    const created = await prisma.car.create({
      data: {
        brand: v.brand,
        model: v.model,
        year: v.year,
        slug: v.slug,
        categoryId: v.categoryId,
        description: v.description,
        dailyPrice: v.dailyPrice,
        weeklyPrice,
        monthlyPrice,
        deposit: v.deposit,
        extraMileageFee: 1.5,
        engine: v.engine,
        horsepower: v.horsepower,
        transmission: v.transmission as any,
        fuel: v.fuel as any,
        seats: v.seats,
        doors: v.doors,
        driveType: v.driveType,
        mileage: v.mileage,
        isFeatured: v.isFeatured,
        isLuxury: v.isLuxury,
        status: "AVAILABLE",
        locationId: v.locationId,
        plateNumber: v.plateNumber,
      },
    });
    createdCars.push({ id: created.id, brand: created.brand, model: created.model, slug: created.slug, categoryId: created.categoryId });
  }
  console.log(`   ✅ Created ${vehicles.length} vehicles\n`);

  // ─── 7. Car Features ────────────────────────────────────
  console.log("✨ Creating car features...");
  const featureSets: Record<string, string[]> = {
    "bmw-m4-competition-2024": ["Carbon Fiber Roof", "Adaptive M Suspension", "Harman Kardon Sound", "Wireless Apple CarPlay", "Heated M Sport Seats", "Head-Up Display", "M Drift Analyzer", "360° Camera"],
    "mercedes-gle-53-amg-2024": ["AMG Performance Exhaust", "Panoramic Sunroof", "Burmester Surround Sound", "Ambient Lighting 64 Colors", "Heated & Ventilated Seats", "MBUX Infotainment", "Air Suspension", "Blind Spot Assist"],
    "porsche-911-carrera-s-2024": ["PASM Sport Suspension", "Bose Surround Sound", "Sport Chrono Package", "Porsche Track Precision App", "Heated Steering Wheel", "Sport Exhaust System", "PDLS Plus Headlights", "Front Axle Lift"],
    "lamborghini-huracan-evo-2023": ["Carbon Ceramic Brakes", "Lamborghini Dinamica Veicolo Integrata", "Track Mode", "Sensonum Sound System", "Magnetic Ride", "Carbon Fiber Interior", "Rear-Wheel Steering", "Launch Control"],
    "range-rover-vogue-2025": ["Meridian Surround Sound", "Rear Seat Entertainment", "Terrain Response 2", "Configurable Ambient Lighting", "Executive Class Seats", "Pixel LED Headlights", "Activity Key", "Wireless Charging"],
    "tesla-model-s-plaid-2025": ["17\" Cinematic Display", "Autopilot Full Self-Driving", "Yoke Steering Wheel", "Heated All Seats", "Premium Audio 22 Speakers", "Glass Roof", "Track Mode", "OTA Updates"],
    "rolls-royce-ghost-2024": ["Starlight Headliner", "Bespoke Audio System", "Rear Theatre Configuration", "Champagne Cooler", "Lamb's Wool Floor Mats", "Spirit of Ecstasy Illuminated", "Magic Carpet Ride", "Coach Doors"],
    "toyota-land-cruiser-vx-2024": ["Multi-Terrain Select", "Crawl Control", "Kinetic Dynamic Suspension", "JBL Premium Audio", "Moonroof", "360° Multi-Terrain Monitor", "Cool Box", "Heated Second Row"],
    "bmw-x7-xdrive40i-2025": ["Panoramic Sky Lounge LED Roof", "Harman Kardon Surround", "3rd Row Seating", "Gesture Control", "Wireless Charging", "Soft-Close Doors", "Driving Assistant Professional", "Air Suspension"],
    "mercedes-s500-2025": ["Burmester 4D Surround Sound", "Rear Luxury Seat Package", "MBUX Rear Tablet", "E-Active Body Control", "Magic Body Control", "Heated Armrests", "Digital Light Headlights", "Belt Feeder"],
    "audi-rs-etron-gt-2025": ["Matrix LED Headlights", "Bang & Olufsen 3D Sound", "Adaptive Air Suspension", "Head-Up Display", "Wireless Charging", "Performance Mode", "Carbon Fiber Package", "Rear-Wheel Steering"],
    "ford-mustang-gt-2024": ["B&O Sound System", "MagneRide Damping", "Line Lock", "Electronic Line-Lock", "Track Apps", "Revolving LED Headlights", "Active Valve Performance Exhaust", "Drive Modes"],
    "nissan-patrol-v8-2024": ["Bose Premium Audio", "Hydraulic Body Motion Control", "Intelligent Rear View Mirror", "Moonroof", "Cool Box", "360° Around View Monitor", "Leather Seats", "Dual Zone Climate"],
    "chevrolet-corvette-stingray-2024": ["Performance Data Recorder", "Bose Performance Audio", "Magnetic Ride Control", "Front Lift", "Head-Up Display", "Performance Exhaust", "Wireless Apple CarPlay", "Carbon Fiber Trim"],
    "bentley-continental-gt-2024": ["Naim for Bentley Audio", "Rotating Dashboard", "Mulliner Driving Specification", "Diamond Knurling", "Heated Steering Wheel", "Massaging Seats", "LED Matrix Headlights", "Air Suspension"],
    "aston-martin-vantage-2024": ["Bang & Olufsen Sound", "Sports Plus Seats", "Carbon Fiber Pack", "Track Mode", "Electronic Rear Differential", "Adjustable Dampers", "Full LED Lighting", "360° Camera"],
    "maserati-gran-turismo-2025": ["Sonus Faber 3D Audio", "GT Sport Steering Wheel", "Pieno Fiore Leather", "Skyhook Suspension", "Head-Up Display", "Matrix LED Headlights", "Wireless Charging", "Harman Kardon"],
    "jeep-wrangler-rubicon-2024": ["Rock-Trac 4WD System", "Electronic Sway Bar Disconnect", "Tru-Lock Differentials", "Washable Interior", "Removable Doors & Roof", "Alpine Premium Audio", "Navigation", "Trail Cameras"],
    "dodge-charger-srt-2024": ["Harman Kardon Audio", "Launch Control", "Line Lock", "Performance Pages", "Adaptive Damping", "Widebody Kit", "Brembo Brakes", "Heated & Ventilated Seats"],
    "mercedes-amg-gt-2024": ["AMG Ride Control", "Burmester High-End 3D Sound", "AMG Performance Exhaust", "Carbon Fiber Body Kit", "RACESTRATOR", "Launch Control", "Active Aerodynamics", "Carbon Ceramic Brakes"],
  };

  let featureCount = 0;
  for (const car of createdCars) {
    const features = featureSets[car.slug] || ["Standard Features"];
    const featureData = features.map((name) => ({
      carId: car.id,
      name,
      value: null as string | null,
    }));
    await prisma.carFeature.createMany({ data: featureData });
    featureCount += featureData.length;
  }
  console.log(`   ✅ Created ${featureCount} car features\n`);

  // ─── 8. Testimonials ────────────────────────────────────
  console.log("💬 Creating testimonials...");
  await prisma.testimonial.createMany({
    data: [
      {
        name: "James Mitchell",
        role: "British Tourist",
        content: "Absolutely fantastic experience! Rented the Porsche 911 for a week cruising around Dubai. The car was immaculate and the pickup process was seamless. Lion Car Rental made our holiday unforgettable.",
        rating: 5,
        isActive: true,
      },
      {
        name: "Fatima Al-Rashid",
        role: "Dubai Resident",
        content: "I've been using Lion Car Rental monthly for my Range Rover Vogue. Their fleet quality is outstanding, the pricing is competitive, and the staff are always professional. Highly recommended for anyone in Dubai.",
        rating: 5,
        isActive: true,
      },
      {
        name: "Kenji Watanabe",
        role: "Japanese Businessman",
        content: "Needed a luxury car for client meetings during my stay in Dubai. The Mercedes S500 was perfect — pristine condition, fully loaded with features. Will definitely rent from Lion again on my next visit.",
        rating: 4,
        isActive: true,
      },
    ],
  });
  console.log("   ✅ Created 3 testimonials\n");

  // ─── 9. FAQs ────────────────────────────────────────────
  console.log("❓ Creating FAQs...");
  await prisma.fAQ.createMany({
    data: [
      {
        question: "What documents do I need to rent a car in Dubai?",
        answer: "You need a valid driving licence (International Driving Permit if your licence is not from the UAE or GCC), a valid passport or Emirates ID, and a credit card in the driver's name. Tourists should carry their passport and visit visa.",
        order: 1,
        isActive: true,
      },
      {
        question: "What is the minimum age to rent a car?",
        answer: "The minimum age to rent a car from Lion Car Rental is 21 years old. For luxury and supercar categories, the minimum age is 25 years old. A young driver surcharge may apply for drivers under 25.",
        order: 2,
        isActive: true,
      },
      {
        question: "Is insurance included in the rental?",
        answer: "Yes, basic comprehensive insurance is included with every rental. You can upgrade to full zero-excess insurance for complete peace of mind. We also offer optional coverage for tyres, windscreen, and personal belongings.",
        order: 3,
        isActive: true,
      },
      {
        question: "Do you offer delivery and pickup services?",
        answer: "Yes! We offer free delivery and pickup within Dubai. For locations outside Dubai (Abu Dhabi, Sharjah), a small delivery fee applies. Airport pickup and drop-off at DXB is also available 24/7.",
        order: 4,
        isActive: true,
      },
      {
        question: "What happens if I return the car late?",
        answer: "A grace period of 60 minutes is allowed. Beyond that, a late fee of 25% of the daily rate per extra hour applies. If you anticipate a late return, please contact us in advance so we can accommodate you.",
        order: 5,
        isActive: true,
      },
      {
        question: "Can I drive the rental car outside Dubai or the UAE?",
        answer: "Driving across Emirates within the UAE is permitted. Cross-border travel to Oman requires prior written approval and an additional insurance fee. Travel to other GCC countries is not permitted without special arrangement.",
        order: 6,
        isActive: true,
      },
    ],
  });
  console.log("   ✅ Created 6 FAQs\n");

  // ─── 10. Promotions ─────────────────────────────────────
  console.log("🎉 Creating promotions...");
  await prisma.promotion.createMany({
    data: [
      {
        code: "WELCOME20",
        description: "Get 20% off your first rental with Lion Car Rental Dubai. Minimum 2-day booking required.",
        discountType: "PERCENTAGE",
        discountValue: 20,
        minimumDays: 2,
        maximumDiscount: 500,
        startDate: new Date("2026-01-01"),
        endDate: new Date("2026-12-31"),
        usageLimit: 500,
        usedCount: 47,
        isActive: true,
      },
      {
        code: "SUMMER350",
        description: "Flat AED 350 off on weekly rentals of luxury and sports cars. Perfect for summer adventures.",
        discountType: "FIXED",
        discountValue: 350,
        minimumDays: 7,
        maximumDiscount: 350,
        startDate: new Date("2026-06-01"),
        endDate: new Date("2026-09-30"),
        usageLimit: 200,
        usedCount: 23,
        isActive: true,
      },
      {
        code: "LONGSTAY15",
        description: "15% off monthly rentals (30+ days). Great value for extended stays and long-term needs.",
        discountType: "PERCENTAGE",
        discountValue: 15,
        minimumDays: 30,
        maximumDiscount: 2000,
        startDate: new Date("2026-01-01"),
        endDate: new Date("2026-12-31"),
        usageLimit: 100,
        usedCount: 12,
        isActive: true,
      },
    ],
  });
  console.log("   ✅ Created 3 promotions\n");

  // ─── 11. Company Settings ───────────────────────────────
  console.log("⚙️  Creating company settings...");
  await prisma.companySetting.createMany({
    data: [
      { key: "company_name", value: "Lion Car Rental Dubai" },
      { key: "company_email", value: "info@lioncarrental.com" },
      { key: "company_phone", value: "+97141234567" },
      { key: "company_whatsapp", value: "+971501234567" },
      { key: "company_address", value: "Al Marsa St, Dubai Marina, Dubai, UAE" },
      { key: "company_website", value: "https://lioncarrental.com" },
      { key: "tax_rate", value: "5" },
      { key: "currency", value: "AED" },
      { key: "delivery_fee_default", value: "50" },
      { key: "free_delivery_radius_km", value: "15" },
      { key: "grace_period_minutes", value: "60" },
      { key: "late_fee_hourly_rate", value: "25" },
      { key: "security_deposit_multiplier", value: "3" },
      { key: "min_rental_age", value: "21" },
      { key: "min_luxury_age", value: "25" },
      { key: "business_hours", value: "08:00-22:00" },
      { key: "airport_pickup_enabled", value: "true" },
      { key: "cross_border_oman", value: "true" },
    ],
  });
  console.log("   ✅ Created 18 company settings\n");

  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("✅ Seed completed successfully!");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log(`
  📊 Summary:
  • 1 Admin user (admin@lioncarrental.com / admin123)
  • 3 Customer users (password: customer123)
  • ${categoryData.length} Categories
  • ${locationData.length} Locations in Dubai
  • ${vehicles.length} Vehicles with features
  • 3 Testimonials
  • 6 FAQs
  • 3 Promotions
  • 18 Company Settings
  `);
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

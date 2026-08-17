import { NextRequest } from "next/server";

interface MockCar {
  id: string;
  brand: string;
  model: string;
  year: number;
  slug: string;
  category: string;
  dailyPrice: number;
  weeklyPrice: number;
  monthlyPrice: number;
  deposit: number;
  transmission: string;
  fuel: string;
  seats: number;
  doors: number;
  engine: string;
  horsepower: number;
  driveType: string;
  mileage: string;
  isFeatured: boolean;
  isLuxury: boolean;
  status: string;
  description: string;
  images: string[];
  features: string[];
  locationId: string | null;
  plateNumber: string | null;
  createdAt: string;
  updatedAt: string;
}

const MOCK_CARS: MockCar[] = [
  {
    id: "1",
    brand: "BMW",
    model: "M4 Competition",
    year: 2024,
    slug: "bmw-m4-competition-2024",
    category: "Sports",
    dailyPrice: 1200,
    weeklyPrice: 7500,
    monthlyPrice: 28000,
    deposit: 5000,
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 4,
    doors: 2,
    engine: "3.0L Twin-Turbo I6",
    horsepower: 503,
    driveType: "RWD",
    mileage: "Unlimited",
    isFeatured: true,
    isLuxury: true,
    status: "AVAILABLE",
    description: "Experience the raw power and precision of the BMW M4 Competition.",
    images: ["/cars/bmw-m4-1.jpg", "/cars/bmw-m4-2.jpg"],
    features: ["Apple CarPlay", "Leather Seats", "Premium Sound", "360 Camera"],
    locationId: "loc1",
    plateNumber: "DUBAI-M4-001",
    createdAt: "2026-01-10T08:00:00Z",
    updatedAt: "2026-08-01T08:00:00Z",
  },
  {
    id: "2",
    brand: "Mercedes-Benz",
    model: "AMG GT",
    year: 2024,
    slug: "mercedes-amg-gt-2024",
    category: "Sports",
    dailyPrice: 1500,
    weeklyPrice: 9500,
    monthlyPrice: 35000,
    deposit: 8000,
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 2,
    doors: 2,
    engine: "4.0L Twin-Turbo V8",
    horsepower: 577,
    driveType: "RWD",
    mileage: "Unlimited",
    isFeatured: true,
    isLuxury: true,
    status: "AVAILABLE",
    description: "The Mercedes-AMG GT delivers breathtaking performance and luxury.",
    images: ["/cars/amg-gt-1.jpg", "/cars/amg-gt-2.jpg"],
    features: ["Apple CarPlay", "Ambient Lighting", "Heated Seats", "Adaptive Cruise"],
    locationId: "loc1",
    plateNumber: "DUBAI-AG-002",
    createdAt: "2026-01-10T08:00:00Z",
    updatedAt: "2026-08-01T08:00:00Z",
  },
  {
    id: "3",
    brand: "Porsche",
    model: "911 Carrera",
    year: 2024,
    slug: "porsche-911-carrera-2024",
    category: "Sports",
    dailyPrice: 1800,
    weeklyPrice: 11000,
    monthlyPrice: 42000,
    deposit: 10000,
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 4,
    doors: 2,
    engine: "3.0L Twin-Turbo Flat-6",
    horsepower: 379,
    driveType: "RWD",
    mileage: "Unlimited",
    isFeatured: true,
    isLuxury: true,
    status: "AVAILABLE",
    description: "Iconic design meets world-class engineering in the Porsche 911 Carrera.",
    images: ["/cars/porsche-911-1.jpg", "/cars/porsche-911-2.jpg"],
    features: ["Apple CarPlay", "GPS Navigation", "Leather Seats", "Cruise Control"],
    locationId: "loc2",
    plateNumber: "DUBAI-P9-003",
    createdAt: "2026-02-01T08:00:00Z",
    updatedAt: "2026-08-01T08:00:00Z",
  },
  {
    id: "4",
    brand: "Lamborghini",
    model: "Huracán EVO",
    year: 2024,
    slug: "lamborghini-huracan-evo-2024",
    category: "Supercar",
    dailyPrice: 3500,
    weeklyPrice: 22000,
    monthlyPrice: 85000,
    deposit: 25000,
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 2,
    doors: 2,
    engine: "5.2L V10",
    horsepower: 640,
    driveType: "AWD",
    mileage: "250 km/day",
    isFeatured: true,
    isLuxury: true,
    status: "AVAILABLE",
    description: "Unleash the fury of Italian engineering with the Lamborghini Huracán EVO.",
    images: ["/cars/huracan-1.jpg", "/cars/huracan-2.jpg"],
    features: ["Apple CarPlay", "Carbon Ceramic Brakes", "Launch Control", "Track Mode"],
    locationId: "loc2",
    plateNumber: "DUBAI-HR-004",
    createdAt: "2026-02-15T08:00:00Z",
    updatedAt: "2026-08-01T08:00:00Z",
  },
  {
    id: "5",
    brand: "Rolls-Royce",
    model: "Ghost",
    year: 2024,
    slug: "rolls-royce-ghost-2024",
    category: "Luxury",
    dailyPrice: 4000,
    weeklyPrice: 25000,
    monthlyPrice: 95000,
    deposit: 30000,
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 5,
    doors: 4,
    engine: "6.75L Twin-Turbo V12",
    horsepower: 563,
    driveType: "RWD",
    mileage: "Unlimited",
    isFeatured: false,
    isLuxury: true,
    status: "AVAILABLE",
    description: "The epitome of luxury, the Rolls-Royce Ghost offers an unmatched experience.",
    images: ["/cars/ghost-1.jpg", "/cars/ghost-2.jpg"],
    features: ["Starlight Headliner", "Champagne Cooler", "Lamb's Wool Floor Mats", "Suicide Doors"],
    locationId: "loc1",
    plateNumber: "DUBAI-RR-005",
    createdAt: "2026-03-01T08:00:00Z",
    updatedAt: "2026-08-01T08:00:00Z",
  },
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const status = searchParams.get("status");
    const category = searchParams.get("category");
    const brand = searchParams.get("brand");
    const q = searchParams.get("q");

    let filtered = [...MOCK_CARS];

    if (status) {
      filtered = filtered.filter(
        (car) => car.status.toLowerCase() === status.toLowerCase()
      );
    }

    if (category) {
      filtered = filtered.filter(
        (car) => car.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (brand) {
      filtered = filtered.filter(
        (car) => car.brand.toLowerCase() === brand.toLowerCase()
      );
    }

    if (q) {
      const query = q.toLowerCase();
      filtered = filtered.filter(
        (car) =>
          car.brand.toLowerCase().includes(query) ||
          car.model.toLowerCase().includes(query) ||
          car.description.toLowerCase().includes(query)
      );
    }

    return Response.json({
      cars: filtered,
      total: filtered.length,
    });
  } catch (error) {
    console.error("GET /api/admin/cars error:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      brand,
      model,
      year,
      category,
      dailyPrice,
      weeklyPrice,
      monthlyPrice,
      deposit,
      transmission,
      fuel,
      seats,
      doors,
      engine,
      horsepower,
      driveType,
      mileage,
      isFeatured,
      isLuxury,
      description,
      images,
      features,
      locationId,
      plateNumber,
    } = body;

    if (!brand || typeof brand !== "string") {
      return Response.json({ error: "brand is required" }, { status: 400 });
    }

    if (!model || typeof model !== "string") {
      return Response.json({ error: "model is required" }, { status: 400 });
    }

    if (!year || typeof year !== "number" || year < 1900 || year > 2100) {
      return Response.json({ error: "A valid year is required" }, { status: 400 });
    }

    if (!category || typeof category !== "string") {
      return Response.json({ error: "category is required" }, { status: 400 });
    }

    if (!dailyPrice || typeof dailyPrice !== "number" || dailyPrice <= 0) {
      return Response.json({ error: "A valid dailyPrice is required" }, { status: 400 });
    }

    if (!deposit || typeof deposit !== "number" || deposit <= 0) {
      return Response.json({ error: "A valid deposit is required" }, { status: 400 });
    }

    if (!transmission || typeof transmission !== "string") {
      return Response.json({ error: "transmission is required" }, { status: 400 });
    }

    if (!fuel || typeof fuel !== "string") {
      return Response.json({ error: "fuel is required" }, { status: 400 });
    }

    if (!seats || typeof seats !== "number" || seats <= 0) {
      return Response.json({ error: "A valid seats count is required" }, { status: 400 });
    }

    if (!doors || typeof doors !== "number" || doors <= 0) {
      return Response.json({ error: "A valid doors count is required" }, { status: 400 });
    }

    const slug = `${brand.toLowerCase()}-${model.toLowerCase().replace(/\s+/g, "-")}-${year}`;

    const newCar: MockCar = {
      id: `car-${Date.now()}`,
      brand: brand.trim(),
      model: model.trim(),
      year,
      slug,
      category: category.trim(),
      dailyPrice,
      weeklyPrice: weeklyPrice || dailyPrice * 7,
      monthlyPrice: monthlyPrice || dailyPrice * 30,
      deposit,
      transmission: transmission.trim(),
      fuel: fuel.trim(),
      seats,
      doors,
      engine: engine || null,
      horsepower: horsepower || null,
      driveType: driveType || null,
      mileage: mileage || "Unlimited",
      isFeatured: isFeatured || false,
      isLuxury: isLuxury || false,
      status: "AVAILABLE",
      description: description || "",
      images: images || [],
      features: features || [],
      locationId: locationId || null,
      plateNumber: plateNumber || null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    MOCK_CARS.push(newCar);

    return Response.json(
      { car: newCar, message: "Car created successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/admin/cars error:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

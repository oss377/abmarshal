import { NextRequest } from "next/server";
import { ITEMS_PER_PAGE } from "@/lib/constants";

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
  },
  {
    id: "6",
    brand: "Audi",
    model: "RS5 Sportback",
    year: 2024,
    slug: "audi-rs5-sportback-2024",
    category: "Sports",
    dailyPrice: 1100,
    weeklyPrice: 6800,
    monthlyPrice: 26000,
    deposit: 5000,
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 5,
    doors: 4,
    engine: "2.9L Twin-Turbo V6",
    horsepower: 444,
    driveType: "AWD",
    mileage: "Unlimited",
    isFeatured: false,
    isLuxury: false,
    status: "AVAILABLE",
    description: "The Audi RS5 Sportback combines everyday practicality with thrilling performance.",
    images: ["/cars/rs5-1.jpg", "/cars/rs5-2.jpg"],
    features: ["Apple CarPlay", "Android Auto", "Virtual Cockpit", "Bang & Olufsen Sound"],
  },
  {
    id: "7",
    brand: "Range Rover",
    model: "Sport SVR",
    year: 2024,
    slug: "range-rover-sport-svr-2024",
    category: "SUV",
    dailyPrice: 1600,
    weeklyPrice: 10000,
    monthlyPrice: 38000,
    deposit: 8000,
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 5,
    doors: 4,
    engine: "4.4L Twin-Turbo V8",
    horsepower: 523,
    driveType: "AWD",
    mileage: "Unlimited",
    isFeatured: false,
    isLuxury: true,
    status: "AVAILABLE",
    description: "Command the road with the Range Rover Sport SVR's blend of luxury and capability.",
    images: ["/cars/rr-sport-1.jpg", "/cars/rr-sport-2.jpg"],
    features: ["Meridian Sound", "Air Suspension", "Terrain Response 2", "Wade Sensing"],
  },
  {
    id: "8",
    brand: "Toyota",
    model: "Camry SE",
    year: 2024,
    slug: "toyota-camry-se-2024",
    category: "Sedan",
    dailyPrice: 250,
    weeklyPrice: 1500,
    monthlyPrice: 5000,
    deposit: 1500,
    transmission: "Automatic",
    fuel: "Hybrid",
    seats: 5,
    doors: 4,
    engine: "2.5L Hybrid",
    horsepower: 208,
    driveType: "FWD",
    mileage: "Unlimited",
    isFeatured: false,
    isLuxury: false,
    status: "AVAILABLE",
    description: "Reliable and efficient, the Toyota Camry SE is perfect for everyday driving.",
    images: ["/cars/camry-1.jpg", "/cars/camry-2.jpg"],
    features: ["Apple CarPlay", "Android Auto", "Lane Assist", "Adaptive Cruise"],
  },
  {
    id: "9",
    brand: "Nissan",
    model: "Patrol V6",
    year: 2024,
    slug: "nissan-patrol-v6-2024",
    category: "SUV",
    dailyPrice: 450,
    weeklyPrice: 2800,
    monthlyPrice: 10000,
    deposit: 3000,
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 7,
    doors: 4,
    engine: "3.5L Twin-Turbo V6",
    horsepower: 400,
    driveType: "AWD",
    mileage: "Unlimited",
    isFeatured: false,
    isLuxury: false,
    status: "AVAILABLE",
    description: "The Nissan Patrol V6 offers commanding presence and spacious comfort.",
    images: ["/cars/patrol-1.jpg", "/cars/patrol-2.jpg"],
    features: ["Bose Sound", "Around View Monitor", "Climate Control", "Cruise Control"],
  },
  {
    id: "10",
    brand: "Ferrari",
    model: "Roma",
    year: 2024,
    slug: "ferrari-roma-2024",
    category: "Supercar",
    dailyPrice: 4500,
    weeklyPrice: 28000,
    monthlyPrice: 110000,
    deposit: 40000,
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 2,
    doors: 2,
    engine: "3.9L Twin-Turbo V8",
    horsepower: 612,
    driveType: "RWD",
    mileage: "200 km/day",
    isFeatured: true,
    isLuxury: true,
    status: "AVAILABLE",
    description: "Elegant and powerful, the Ferrari Roma embodies Italian artistry on wheels.",
    images: ["/cars/roma-1.jpg", "/cars/roma-2.jpg"],
    features: ["Apple CarPlay", "Carbon Fiber Interior", "Manettino Dial", "Launch Control"],
  },
  {
    id: "11",
    brand: "Dodge",
    model: "Charger SRT Hellcat",
    year: 2024,
    slug: "dodge-charger-hellcat-2024",
    category: "Sports",
    dailyPrice: 900,
    weeklyPrice: 5500,
    monthlyPrice: 20000,
    deposit: 4000,
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 5,
    doors: 4,
    engine: "6.2L Supercharged V8",
    horsepower: 717,
    driveType: "RWD",
    mileage: "Unlimited",
    isFeatured: false,
    isLuxury: false,
    status: "AVAILABLE",
    description: "Raw American muscle at its finest with the Dodge Charger SRT Hellcat.",
    images: ["/cars/hellcat-1.jpg", "/cars/hellcat-2.jpg"],
    features: ["Uconnect", "Harman Kardon Sound", "Launch Control", "Brembo Brakes"],
  },
  {
    id: "12",
    brand: "Bentley",
    model: "Continental GT",
    year: 2024,
    slug: "bentley-continental-gt-2024",
    category: "Luxury",
    dailyPrice: 3200,
    weeklyPrice: 20000,
    monthlyPrice: 75000,
    deposit: 20000,
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 4,
    doors: 2,
    engine: "6.0L Twin-Turbo W12",
    horsepower: 650,
    driveType: "AWD",
    mileage: "Unlimited",
    isFeatured: false,
    isLuxury: true,
    status: "AVAILABLE",
    description: "The Bentley Continental GT defines grand touring luxury and performance.",
    images: ["/cars/continental-1.jpg", "/cars/continental-2.jpg"],
    features: ["Naim Audio", "Rotating Display", "Diamond Knurling", "Handcrafted Interior"],
  },
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;

    const category = searchParams.get("category");
    const brand = searchParams.get("brand");
    const transmission = searchParams.get("transmission");
    const fuel = searchParams.get("fuel");
    const seats = searchParams.get("seats");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const sort = searchParams.get("sort");
    const page = searchParams.get("page");
    const limit = searchParams.get("limit");
    const luxury = searchParams.get("luxury");
    const featured = searchParams.get("featured");
    const q = searchParams.get("q");

    let filtered = [...MOCK_CARS];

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

    if (transmission) {
      filtered = filtered.filter(
        (car) => car.transmission.toLowerCase() === transmission.toLowerCase()
      );
    }

    if (fuel) {
      filtered = filtered.filter(
        (car) => car.fuel.toLowerCase() === fuel.toLowerCase()
      );
    }

    if (seats) {
      const seatsNum = parseInt(seats, 10);
      if (!isNaN(seatsNum)) {
        filtered = filtered.filter((car) => car.seats >= seatsNum);
      }
    }

    if (minPrice) {
      const min = parseFloat(minPrice);
      if (!isNaN(min)) {
        filtered = filtered.filter((car) => car.dailyPrice >= min);
      }
    }

    if (maxPrice) {
      const max = parseFloat(maxPrice);
      if (!isNaN(max)) {
        filtered = filtered.filter((car) => car.dailyPrice <= max);
      }
    }

    if (luxury === "true") {
      filtered = filtered.filter((car) => car.isLuxury);
    }

    if (featured === "true") {
      filtered = filtered.filter((car) => car.isFeatured);
    }

    if (q) {
      const query = q.toLowerCase();
      filtered = filtered.filter(
        (car) =>
          car.brand.toLowerCase().includes(query) ||
          car.model.toLowerCase().includes(query) ||
          car.description.toLowerCase().includes(query) ||
          car.category.toLowerCase().includes(query)
      );
    }

    if (sort) {
      switch (sort) {
        case "price-asc":
          filtered.sort((a, b) => a.dailyPrice - b.dailyPrice);
          break;
        case "price-desc":
          filtered.sort((a, b) => b.dailyPrice - a.dailyPrice);
          break;
        case "year-desc":
          filtered.sort((a, b) => b.year - a.year);
          break;
        case "year-asc":
          filtered.sort((a, b) => a.year - b.year);
          break;
        case "name-asc":
          filtered.sort((a, b) =>
            `${a.brand} ${a.model}`.localeCompare(`${b.brand} ${b.model}`)
          );
          break;
        case "name-desc":
          filtered.sort((a, b) =>
            `${b.brand} ${b.model}`.localeCompare(`${a.brand} ${a.model}`)
          );
          break;
        default:
          break;
      }
    }

    const total = filtered.length;
    const currentPage = Math.max(1, parseInt(page || "1", 10) || 1);
    const perPage = Math.min(
      Math.max(1, parseInt(limit || String(ITEMS_PER_PAGE), 10) || ITEMS_PER_PAGE),
      50
    );
    const totalPages = Math.ceil(total / perPage);
    const startIndex = (currentPage - 1) * perPage;
    const paginatedCars = filtered.slice(startIndex, startIndex + perPage);

    return Response.json({
      cars: paginatedCars,
      total,
      page: currentPage,
      totalPages,
    });
  } catch (error) {
    console.error("GET /api/cars error:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

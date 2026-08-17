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
];

export async function GET(
  _request: NextRequest,
  ctx: RouteContext<"/api/admin/cars/[id]">
) {
  try {
    const { id } = await ctx.params;
    const car = MOCK_CARS.find((c) => c.id === id);

    if (!car) {
      return Response.json({ error: "Car not found" }, { status: 404 });
    }

    return Response.json(car);
  } catch (error) {
    console.error("GET /api/admin/cars/[id] error:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function PATCH(
  request: NextRequest,
  ctx: RouteContext<"/api/admin/cars/[id]">
) {
  try {
    const { id } = await ctx.params;
    const body = await request.json();

    const carIndex = MOCK_CARS.findIndex((c) => c.id === id);

    if (carIndex === -1) {
      return Response.json({ error: "Car not found" }, { status: 404 });
    }

    const allowedFields = [
      "brand",
      "model",
      "year",
      "category",
      "dailyPrice",
      "weeklyPrice",
      "monthlyPrice",
      "deposit",
      "transmission",
      "fuel",
      "seats",
      "doors",
      "engine",
      "horsepower",
      "driveType",
      "mileage",
      "isFeatured",
      "isLuxury",
      "status",
      "description",
      "images",
      "features",
      "locationId",
      "plateNumber",
    ];

    const updates: Partial<MockCar> = {};

    for (const key of allowedFields) {
      if (key in body) {
        (updates as Record<string, unknown>)[key] = body[key];
      }
    }

    if (updates.dailyPrice && typeof updates.dailyPrice === "number" && updates.dailyPrice <= 0) {
      return Response.json({ error: "dailyPrice must be positive" }, { status: 400 });
    }

    if (updates.status && typeof updates.status === "string") {
      const validStatuses = ["AVAILABLE", "RENTED", "MAINTENANCE", "ARCHIVED"];
      if (!validStatuses.includes(updates.status.toUpperCase())) {
        return Response.json(
          { error: `Invalid status. Must be one of: ${validStatuses.join(", ")}` },
          { status: 400 }
        );
      }
    }

    MOCK_CARS[carIndex] = {
      ...MOCK_CARS[carIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    return Response.json({
      car: MOCK_CARS[carIndex],
      message: "Car updated successfully",
    });
  } catch (error) {
    console.error("PATCH /api/admin/cars/[id] error:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  ctx: RouteContext<"/api/admin/cars/[id]">
) {
  try {
    const { id } = await ctx.params;
    const carIndex = MOCK_CARS.findIndex((c) => c.id === id);

    if (carIndex === -1) {
      return Response.json({ error: "Car not found" }, { status: 404 });
    }

    const [deleted] = MOCK_CARS.splice(carIndex, 1);

    return Response.json({
      message: "Car deleted successfully",
      car: deleted,
    });
  } catch (error) {
    console.error("DELETE /api/admin/cars/[id] error:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

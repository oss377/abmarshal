import { NextRequest } from "next/server";

interface MockLocation {
  id: string;
  name: string;
  slug: string;
  address: string;
  description: string | null;
  latitude: number | null;
  longitude: number | null;
  deliveryFee: number;
  isActive: boolean;
  createdAt: string;
}

const MOCK_LOCATIONS: MockLocation[] = [
  {
    id: "loc1",
    name: "Dubai Marina",
    slug: "dubai-marina",
    address: "Dubai Marina Walk, Dubai, UAE",
    description: "Main showroom with full fleet",
    latitude: 25.0806,
    longitude: 55.1389,
    deliveryFee: 0,
    isActive: true,
    createdAt: "2026-01-01T00:00:00Z",
  },
  {
    id: "loc2",
    name: "Downtown Dubai",
    slug: "downtown-dubai",
    address: "Burj Khalifa Boulevard, Downtown Dubai, UAE",
    description: "Premium location near Dubai Mall",
    latitude: 25.1972,
    longitude: 55.2744,
    deliveryFee: 50,
    isActive: true,
    createdAt: "2026-01-01T00:00:00Z",
  },
  {
    id: "loc3",
    name: "Dubai Airport (DXB)",
    slug: "dubai-airport-dxb",
    address: "Dubai International Airport, Terminal 3, Dubai, UAE",
    description: "Airport pickup and drop-off",
    latitude: 25.2532,
    longitude: 55.3657,
    deliveryFee: 100,
    isActive: true,
    createdAt: "2026-01-01T00:00:00Z",
  },
  {
    id: "loc4",
    name: "Palm Jumeirah",
    slug: "palm-jumeirah",
    address: "Palm Jumeirah, The Pointe, Dubai, UAE",
    description: "Island location for luxury vehicles",
    latitude: 25.1124,
    longitude: 55.139,
    deliveryFee: 75,
    isActive: true,
    createdAt: "2026-01-15T00:00:00Z",
  },
  {
    id: "loc5",
    name: "Business Bay",
    slug: "business-bay",
    address: "Business Bay, Marasi Drive, Dubai, UAE",
    description: "Corporate and business district",
    latitude: 25.1858,
    longitude: 55.2644,
    deliveryFee: 50,
    isActive: true,
    createdAt: "2026-02-01T00:00:00Z",
  },
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const active = searchParams.get("active");

    let filtered = [...MOCK_LOCATIONS];

    if (active !== null && active !== undefined && active !== "") {
      const isActive = active === "true";
      filtered = filtered.filter((l) => l.isActive === isActive);
    }

    return Response.json({
      locations: filtered,
      total: filtered.length,
    });
  } catch (error) {
    console.error("GET /api/admin/locations error:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { name, address, description, latitude, longitude, deliveryFee } = body;

    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return Response.json({ error: "name is required" }, { status: 400 });
    }

    if (!address || typeof address !== "string" || address.trim().length === 0) {
      return Response.json({ error: "address is required" }, { status: 400 });
    }

    if (deliveryFee !== undefined && (typeof deliveryFee !== "number" || deliveryFee < 0)) {
      return Response.json({ error: "deliveryFee must be a non-negative number" }, { status: 400 });
    }

    if (latitude !== undefined && (typeof latitude !== "number" || latitude < -90 || latitude > 90)) {
      return Response.json({ error: "Invalid latitude" }, { status: 400 });
    }

    if (longitude !== undefined && (typeof longitude !== "number" || longitude < -180 || longitude > 180)) {
      return Response.json({ error: "Invalid longitude" }, { status: 400 });
    }

    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .trim();

    const duplicate = MOCK_LOCATIONS.find((l) => l.slug === slug);
    if (duplicate) {
      return Response.json(
        { error: "A location with a similar name already exists" },
        { status: 409 }
      );
    }

    const newLocation: MockLocation = {
      id: `loc-${Date.now()}`,
      name: name.trim(),
      slug,
      address: address.trim(),
      description: description || null,
      latitude: latitude || null,
      longitude: longitude || null,
      deliveryFee: deliveryFee || 0,
      isActive: true,
      createdAt: new Date().toISOString(),
    };

    MOCK_LOCATIONS.push(newLocation);

    return Response.json(
      { location: newLocation, message: "Location created successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/admin/locations error:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

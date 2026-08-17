import { NextRequest } from "next/server";

interface MockCustomer {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  country: string | null;
  role: string;
  isActive: boolean;
  totalBookings: number;
  totalSpent: number;
  lastBookingDate: string | null;
  createdAt: string;
}

const MOCK_CUSTOMERS: MockCustomer[] = [
  {
    id: "user1",
    name: "Ahmed Al-Rashid",
    email: "ahmed@example.com",
    phone: "+971501234567",
    country: "UAE",
    role: "CUSTOMER",
    isActive: true,
    totalBookings: 2,
    totalSpent: 30030,
    lastBookingDate: "2026-08-10T08:30:00Z",
    createdAt: "2026-01-15T10:00:00Z",
  },
  {
    id: "user2",
    name: "Sarah Johnson",
    email: "sarah@example.com",
    phone: "+447911123456",
    country: "UK",
    role: "CUSTOMER",
    isActive: true,
    totalBookings: 1,
    totalSpent: 7717,
    lastBookingDate: "2026-08-12T14:20:00Z",
    createdAt: "2026-03-22T14:30:00Z",
  },
  {
    id: "user3",
    name: "Omar Hassan",
    email: "omar@example.com",
    phone: "+971559876543",
    country: "UAE",
    role: "CUSTOMER",
    isActive: true,
    totalBookings: 3,
    totalSpent: 15200,
    lastBookingDate: "2026-08-05T09:15:00Z",
    createdAt: "2026-02-10T08:00:00Z",
  },
  {
    id: "user4",
    name: "Lisa Chen",
    email: "lisa@example.com",
    phone: "+14155551234",
    country: "USA",
    role: "CUSTOMER",
    isActive: true,
    totalBookings: 1,
    totalSpent: 6300,
    lastBookingDate: "2026-08-08T17:45:00Z",
    createdAt: "2026-04-05T12:00:00Z",
  },
  {
    id: "user5",
    name: "Mohammed Al-Farsi",
    email: "mohammed@example.com",
    phone: "+971561112233",
    country: "UAE",
    role: "CUSTOMER",
    isActive: false,
    totalBookings: 1,
    totalSpent: 3780,
    lastBookingDate: "2026-05-20T10:00:00Z",
    createdAt: "2026-01-20T09:00:00Z",
  },
  {
    id: "user6",
    name: "Yuki Tanaka",
    email: "yuki@example.com",
    phone: "+81901234567",
    country: "Japan",
    role: "CUSTOMER",
    isActive: true,
    totalBookings: 4,
    totalSpent: 42500,
    lastBookingDate: "2026-07-15T08:00:00Z",
    createdAt: "2026-01-05T06:00:00Z",
  },
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;

    const search = searchParams.get("search");
    const isActive = searchParams.get("isActive");
    const page = searchParams.get("page");
    const limit = searchParams.get("limit");

    let filtered = [...MOCK_CUSTOMERS];

    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          (c.phone && c.phone.includes(q)) ||
          (c.country && c.country.toLowerCase().includes(q))
      );
    }

    if (isActive !== null && isActive !== undefined && isActive !== "") {
      const active = isActive === "true";
      filtered = filtered.filter((c) => c.isActive === active);
    }

    filtered.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    const total = filtered.length;
    const currentPage = Math.max(1, parseInt(page || "1", 10) || 1);
    const perPage = Math.min(
      Math.max(1, parseInt(limit || "20", 10) || 20),
      100
    );
    const totalPages = Math.ceil(total / perPage);
    const startIndex = (currentPage - 1) * perPage;
    const paginated = filtered.slice(startIndex, startIndex + perPage);

    return Response.json({
      customers: paginated,
      total,
      page: currentPage,
      totalPages,
    });
  } catch (error) {
    console.error("GET /api/admin/customers error:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, isActive } = body;

    if (!id || typeof id !== "string") {
      return Response.json({ error: "id is required" }, { status: 400 });
    }

    if (typeof isActive !== "boolean") {
      return Response.json({ error: "isActive must be a boolean" }, { status: 400 });
    }

    const customerIndex = MOCK_CUSTOMERS.findIndex((c) => c.id === id);

    if (customerIndex === -1) {
      return Response.json({ error: "Customer not found" }, { status: 404 });
    }

    MOCK_CUSTOMERS[customerIndex] = {
      ...MOCK_CUSTOMERS[customerIndex],
      isActive,
    };

    return Response.json({
      customer: MOCK_CUSTOMERS[customerIndex],
      message: `Customer ${isActive ? "activated" : "deactivated"} successfully`,
    });
  } catch (error) {
    console.error("PATCH /api/admin/customers error:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

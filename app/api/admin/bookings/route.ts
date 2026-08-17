import { NextRequest } from "next/server";

interface MockBooking {
  id: string;
  bookingReference: string;
  userId: string;
  carId: string;
  carName: string;
  pickupLocation: string;
  dropoffLocation: string;
  pickupDate: string;
  pickupTime: string;
  returnDate: string;
  returnTime: string;
  totalDays: number;
  basePrice: number;
  extrasPrice: number;
  deliveryFee: number;
  discount: number;
  tax: number;
  total: number;
  status: string;
  paymentStatus: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerCountry: string;
  additionalDriver: boolean;
  childSeat: boolean;
  gps: boolean;
  insuranceUpgrade: boolean;
  notes: string | null;
  createdAt: string;
}

const MOCK_BOOKINGS: MockBooking[] = [
  {
    id: "b1",
    bookingReference: "LCR-2026-10001",
    userId: "user1",
    carId: "1",
    carName: "BMW M4 Competition",
    pickupLocation: "Dubai Marina",
    dropoffLocation: "Dubai Marina",
    pickupDate: "2026-08-20",
    pickupTime: "10:00",
    returnDate: "2026-08-23",
    returnTime: "10:00",
    totalDays: 3,
    basePrice: 3600,
    extrasPrice: 0,
    deliveryFee: 0,
    discount: 0,
    tax: 180,
    total: 3780,
    status: "CONFIRMED",
    paymentStatus: "COMPLETED",
    customerName: "Ahmed Al-Rashid",
    customerEmail: "ahmed@example.com",
    customerPhone: "+971501234567",
    customerCountry: "UAE",
    additionalDriver: false,
    childSeat: false,
    gps: false,
    insuranceUpgrade: true,
    notes: null,
    createdAt: "2026-08-10T08:30:00Z",
  },
  {
    id: "b2",
    bookingReference: "LCR-2026-10002",
    userId: "user2",
    carId: "4",
    carName: "Lamborghini Huracán EVO",
    pickupLocation: "Downtown Dubai",
    dropoffLocation: "Dubai Airport (DXB)",
    pickupDate: "2026-08-25",
    pickupTime: "14:00",
    returnDate: "2026-08-27",
    returnTime: "18:00",
    totalDays: 2,
    basePrice: 7000,
    extrasPrice: 200,
    deliveryFee: 150,
    discount: 0,
    tax: 367,
    total: 7717,
    status: "PENDING",
    paymentStatus: "PENDING",
    customerName: "Sarah Johnson",
    customerEmail: "sarah@example.com",
    customerPhone: "+447911123456",
    customerCountry: "UK",
    additionalDriver: true,
    childSeat: false,
    gps: true,
    insuranceUpgrade: true,
    notes: "Airport drop-off requested",
    createdAt: "2026-08-12T14:20:00Z",
  },
  {
    id: "b3",
    bookingReference: "LCR-2026-10003",
    userId: "user1",
    carId: "5",
    carName: "Rolls-Royce Ghost",
    pickupLocation: "Palm Jumeirah",
    dropoffLocation: "Palm Jumeirah",
    pickupDate: "2026-07-01",
    pickupTime: "09:00",
    returnDate: "2026-07-08",
    returnTime: "09:00",
    totalDays: 7,
    basePrice: 25000,
    extrasPrice: 0,
    deliveryFee: 0,
    discount: 0,
    tax: 1250,
    total: 26250,
    status: "COMPLETED",
    paymentStatus: "COMPLETED",
    customerName: "Ahmed Al-Rashid",
    customerEmail: "ahmed@example.com",
    customerPhone: "+971501234567",
    customerCountry: "UAE",
    additionalDriver: false,
    childSeat: false,
    gps: false,
    insuranceUpgrade: false,
    notes: null,
    createdAt: "2026-06-20T11:00:00Z",
  },
  {
    id: "b4",
    bookingReference: "LCR-2026-10004",
    userId: "user3",
    carId: "3",
    carName: "Porsche 911 Carrera",
    pickupLocation: "Business Bay",
    dropoffLocation: "Dubai Marina",
    pickupDate: "2026-08-15",
    pickupTime: "11:00",
    returnDate: "2026-08-18",
    returnTime: "11:00",
    totalDays: 3,
    basePrice: 5400,
    extrasPrice: 100,
    deliveryFee: 0,
    discount: 0,
    tax: 275,
    total: 5775,
    status: "ACTIVE",
    paymentStatus: "COMPLETED",
    customerName: "Omar Hassan",
    customerEmail: "omar@example.com",
    customerPhone: "+971559876543",
    customerCountry: "UAE",
    additionalDriver: false,
    childSeat: false,
    gps: true,
    insuranceUpgrade: true,
    notes: null,
    createdAt: "2026-08-05T09:15:00Z",
  },
  {
    id: "b5",
    bookingReference: "LCR-2026-10005",
    userId: "user4",
    carId: "2",
    carName: "Mercedes-Benz AMG GT",
    pickupLocation: "Dubai Airport (DXB)",
    dropoffLocation: "Dubai Airport (DXB)",
    pickupDate: "2026-09-01",
    pickupTime: "16:00",
    returnDate: "2026-09-05",
    returnTime: "16:00",
    totalDays: 4,
    basePrice: 6000,
    extrasPrice: 0,
    deliveryFee: 0,
    discount: 0,
    tax: 300,
    total: 6300,
    status: "CANCELLED",
    paymentStatus: "REFUNDED",
    customerName: "Lisa Chen",
    customerEmail: "lisa@example.com",
    customerPhone: "+14155551234",
    customerCountry: "USA",
    additionalDriver: false,
    childSeat: false,
    gps: false,
    insuranceUpgrade: false,
    notes: "Customer requested cancellation",
    createdAt: "2026-08-08T17:45:00Z",
  },
];

const VALID_STATUSES = [
  "PENDING",
  "CONFIRMED",
  "PAYMENT_PENDING",
  "PAID",
  "ACTIVE",
  "COMPLETED",
  "CANCELLED",
  "REJECTED",
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;

    const status = searchParams.get("status");
    const dateFrom = searchParams.get("dateFrom");
    const dateTo = searchParams.get("dateTo");
    const search = searchParams.get("search");
    const page = searchParams.get("page");
    const limit = searchParams.get("limit");

    let filtered = [...MOCK_BOOKINGS];

    if (status) {
      filtered = filtered.filter(
        (b) => b.status.toLowerCase() === status.toLowerCase()
      );
    }

    if (dateFrom) {
      const from = new Date(dateFrom);
      if (!isNaN(from.getTime())) {
        filtered = filtered.filter(
          (b) => new Date(b.createdAt) >= from
        );
      }
    }

    if (dateTo) {
      const to = new Date(dateTo);
      if (!isNaN(to.getTime())) {
        filtered = filtered.filter(
          (b) => new Date(b.createdAt) <= to
        );
      }
    }

    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (b) =>
          b.customerName.toLowerCase().includes(q) ||
          b.customerEmail.toLowerCase().includes(q) ||
          b.bookingReference.toLowerCase().includes(q) ||
          b.carName.toLowerCase().includes(q) ||
          b.customerPhone.includes(q)
      );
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
      bookings: paginated,
      total,
      page: currentPage,
      totalPages,
    });
  } catch (error) {
    console.error("GET /api/admin/bookings error:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, status } = body;

    if (!id || typeof id !== "string") {
      return Response.json({ error: "id is required" }, { status: 400 });
    }

    if (!status || typeof status !== "string") {
      return Response.json({ error: "status is required" }, { status: 400 });
    }

    const newStatus = status.toUpperCase();

    if (!VALID_STATUSES.includes(newStatus)) {
      return Response.json(
        { error: `Invalid status. Must be one of: ${VALID_STATUSES.join(", ")}` },
        { status: 400 }
      );
    }

    const bookingIndex = MOCK_BOOKINGS.findIndex((b) => b.id === id);

    if (bookingIndex === -1) {
      return Response.json({ error: "Booking not found" }, { status: 404 });
    }

    MOCK_BOOKINGS[bookingIndex] = {
      ...MOCK_BOOKINGS[bookingIndex],
      status: newStatus,
    };

    return Response.json({
      booking: MOCK_BOOKINGS[bookingIndex],
      message: "Booking status updated successfully",
    });
  } catch (error) {
    console.error("PATCH /api/admin/bookings error:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

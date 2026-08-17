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
  adminNotes: string | null;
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
    adminNotes: null,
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
    adminNotes: null,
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
    adminNotes: "VIP customer - priority service",
    createdAt: "2026-06-20T11:00:00Z",
  },
];

const VALID_STATUS_TRANSITIONS: Record<string, string[]> = {
  PENDING: ["CONFIRMED", "CANCELLED", "REJECTED"],
  CONFIRMED: ["PAYMENT_PENDING", "CANCELLED"],
  PAYMENT_PENDING: ["PAID", "CANCELLED"],
  PAID: ["ACTIVE", "CANCELLED"],
  ACTIVE: ["COMPLETED"],
  COMPLETED: [],
  CANCELLED: [],
  REJECTED: [],
};

export async function GET(
  _request: NextRequest,
  ctx: RouteContext<"/api/admin/bookings/[id]">
) {
  try {
    const { id } = await ctx.params;
    const booking = MOCK_BOOKINGS.find((b) => b.id === id);

    if (!booking) {
      return Response.json({ error: "Booking not found" }, { status: 404 });
    }

    return Response.json(booking);
  } catch (error) {
    console.error("GET /api/admin/bookings/[id] error:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function PATCH(
  request: NextRequest,
  ctx: RouteContext<"/api/admin/bookings/[id]">
) {
  try {
    const { id } = await ctx.params;
    const body = await request.json();

    const bookingIndex = MOCK_BOOKINGS.findIndex((b) => b.id === id);

    if (bookingIndex === -1) {
      return Response.json({ error: "Booking not found" }, { status: 404 });
    }

    const booking = MOCK_BOOKINGS[bookingIndex];
    const updates: Partial<MockBooking> = {};

    if (body.status !== undefined) {
      const newStatus = String(body.status).toUpperCase();
      const allowed = VALID_STATUS_TRANSITIONS[booking.status] || [];

      if (!allowed.includes(newStatus)) {
        return Response.json(
          {
            error: `Invalid status transition from ${booking.status} to ${newStatus}. Allowed: ${allowed.join(", ") || "none"}`,
          },
          { status: 400 }
        );
      }

      updates.status = newStatus;
    }

    if (body.notes !== undefined) {
      updates.notes = body.notes;
    }

    if (body.adminNotes !== undefined) {
      updates.adminNotes = body.adminNotes;
    }

    if (body.paymentStatus !== undefined) {
      const validPaymentStatuses = ["PENDING", "COMPLETED", "FAILED", "REFUNDED"];
      const newPaymentStatus = String(body.paymentStatus).toUpperCase();

      if (!validPaymentStatuses.includes(newPaymentStatus)) {
        return Response.json(
          { error: `Invalid paymentStatus. Must be one of: ${validPaymentStatuses.join(", ")}` },
          { status: 400 }
        );
      }

      updates.paymentStatus = newPaymentStatus;
    }

    MOCK_BOOKINGS[bookingIndex] = {
      ...booking,
      ...updates,
    };

    return Response.json({
      booking: MOCK_BOOKINGS[bookingIndex],
      message: "Booking updated successfully",
    });
  } catch (error) {
    console.error("PATCH /api/admin/bookings/[id] error:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

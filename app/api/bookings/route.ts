import { NextRequest } from "next/server";
import { calculateRentalDays, calculateTotalPrice, generateBookingReference } from "@/lib/utils";
import { TAX_RATE, LOCATIONS } from "@/lib/constants";

interface MockCar {
  id: string;
  brand: string;
  model: string;
  slug: string;
  dailyPrice: number;
  status: string;
}

const MOCK_CARS: MockCar[] = [
  { id: "c1", brand: "BMW", model: "M4 Competition", slug: "bmw-m4-competition", dailyPrice: 800, status: "AVAILABLE" },
  { id: "c2", brand: "Mercedes-Benz", model: "GLE 53 AMG", slug: "mercedes-gle-53-amg", dailyPrice: 650, status: "AVAILABLE" },
  { id: "c3", brand: "Porsche", model: "911 Carrera S", slug: "porsche-911-carrera-s", dailyPrice: 1200, status: "AVAILABLE" },
  { id: "c4", brand: "Lamborghini", model: "Huracan EVO", slug: "lamborghini-huracan-evo", dailyPrice: 3500, status: "AVAILABLE" },
  { id: "c5", brand: "Range Rover", model: "Vogue", slug: "range-rover-vogue", dailyPrice: 900, status: "AVAILABLE" },
  { id: "c6", brand: "Tesla", model: "Model S Plaid", slug: "tesla-model-s-plaid", dailyPrice: 500, status: "AVAILABLE" },
  { id: "c7", brand: "Rolls Royce", model: "Ghost", slug: "rolls-royce-ghost", dailyPrice: 4500, status: "AVAILABLE" },
  { id: "c8", brand: "Toyota", model: "Land Cruiser VX", slug: "toyota-land-cruiser-vx", dailyPrice: 400, status: "AVAILABLE" },
];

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
];

const VALID_LOCATIONS = LOCATIONS as readonly string[];
const EXTRA_SERVICES_PRICES: Record<string, number> = {
  additionalDriver: 50,
  childSeat: 30,
  gps: 20,
  insuranceUpgrade: 100,
};

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;

    const userId = searchParams.get("userId");
    const status = searchParams.get("status");
    const page = searchParams.get("page");
    const limit = searchParams.get("limit");

    let filtered = [...MOCK_BOOKINGS];

    if (userId) {
      filtered = filtered.filter((b) => b.userId === userId);
    }

    if (status) {
      filtered = filtered.filter(
        (b) => b.status.toLowerCase() === status.toLowerCase()
      );
    }

    filtered.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    const total = filtered.length;
    const currentPage = Math.max(1, parseInt(page || "1", 10) || 1);
    const perPage = Math.min(
      Math.max(1, parseInt(limit || "10", 10) || 10),
      50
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
    console.error("GET /api/bookings error:", error);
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
      carId,
      pickupLocation,
      dropoffLocation,
      pickupDate,
      returnDate,
      pickupTime,
      returnTime,
      customerInfo,
      services,
    } = body;

    if (!carId || typeof carId !== "string") {
      return Response.json(
        { error: "carId is required" },
        { status: 400 }
      );
    }

    if (!pickupLocation || typeof pickupLocation !== "string") {
      return Response.json(
        { error: "pickupLocation is required" },
        { status: 400 }
      );
    }

    if (!dropoffLocation || typeof dropoffLocation !== "string") {
      return Response.json(
        { error: "dropoffLocation is required" },
        { status: 400 }
      );
    }

    if (!VALID_LOCATIONS.includes(pickupLocation)) {
      return Response.json(
        { error: `Invalid pickup location. Must be one of: ${VALID_LOCATIONS.join(", ")}` },
        { status: 400 }
      );
    }

    if (!VALID_LOCATIONS.includes(dropoffLocation)) {
      return Response.json(
        { error: `Invalid dropoff location. Must be one of: ${VALID_LOCATIONS.join(", ")}` },
        { status: 400 }
      );
    }

    if (!pickupDate || typeof pickupDate !== "string") {
      return Response.json(
        { error: "pickupDate is required" },
        { status: 400 }
      );
    }

    if (!returnDate || typeof returnDate !== "string") {
      return Response.json(
        { error: "returnDate is required" },
        { status: 400 }
      );
    }

    const pickup = new Date(pickupDate);
    const returnD = new Date(returnDate);

    if (isNaN(pickup.getTime())) {
      return Response.json(
        { error: "Invalid pickupDate format" },
        { status: 400 }
      );
    }

    if (isNaN(returnD.getTime())) {
      return Response.json(
        { error: "Invalid returnDate format" },
        { status: 400 }
      );
    }

    if (returnD <= pickup) {
      return Response.json(
        { error: "returnDate must be after pickupDate" },
        { status: 400 }
      );
    }

    if (pickup < new Date(new Date().setHours(0, 0, 0, 0))) {
      return Response.json(
        { error: "pickupDate cannot be in the past" },
        { status: 400 }
      );
    }

    if (!customerInfo || typeof customerInfo !== "object") {
      return Response.json(
        { error: "customerInfo is required" },
        { status: 400 }
      );
    }

    const { name, email, phone, country } = customerInfo;

    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return Response.json(
        { error: "customerInfo.name is required" },
        { status: 400 }
      );
    }

    if (!email || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json(
        { error: "A valid customerInfo.email is required" },
        { status: 400 }
      );
    }

    if (!phone || typeof phone !== "string" || phone.trim().length === 0) {
      return Response.json(
        { error: "customerInfo.phone is required" },
        { status: 400 }
      );
    }

    const carExists = MOCK_CARS.find((c) => c.id === carId && c.status === "AVAILABLE");
    if (!carExists) {
      return Response.json(
        { error: "Car not found or not available" },
        { status: 404 }
      );
    }

    const overlapping = MOCK_BOOKINGS.find(
      (b) =>
        b.carId === carId &&
        b.status !== "CANCELLED" &&
        b.status !== "REJECTED" &&
        new Date(b.returnDate) > pickup &&
        new Date(b.pickupDate) < returnD
    );

    if (overlapping) {
      return Response.json(
        { error: "Car is not available for the selected dates" },
        { status: 409 }
      );
    }

    const totalDays = calculateRentalDays(pickupDate, returnDate);
    const extras = services && typeof services === "object" ? services : {};

    let extrasPrice = 0;
    if (extras.additionalDriver) extrasPrice += EXTRA_SERVICES_PRICES.additionalDriver * totalDays;
    if (extras.childSeat) extrasPrice += EXTRA_SERVICES_PRICES.childSeat * totalDays;
    if (extras.gps) extrasPrice += EXTRA_SERVICES_PRICES.gps * totalDays;
    if (extras.insuranceUpgrade) extrasPrice += EXTRA_SERVICES_PRICES.insuranceUpgrade * totalDays;

    const priceBreakdown = calculateTotalPrice(
      carExists.dailyPrice,
      totalDays,
      extrasPrice,
      0,
      0,
      TAX_RATE
    );

    const bookingReference = generateBookingReference();

    const newBooking: MockBooking = {
      id: `b${Date.now()}`,
      bookingReference,
      userId: "guest",
      carId,
      carName: `${carExists.brand} ${carExists.model}`,
      pickupLocation,
      dropoffLocation,
      pickupDate,
      pickupTime: pickupTime || "10:00",
      returnDate,
      returnTime: returnTime || "10:00",
      totalDays,
      basePrice: priceBreakdown.basePrice,
      extrasPrice: priceBreakdown.extrasPrice,
      deliveryFee: priceBreakdown.deliveryFee,
      discount: priceBreakdown.discount,
      tax: priceBreakdown.tax,
      total: priceBreakdown.total,
      status: "PENDING",
      paymentStatus: "PENDING",
      customerName: name.trim(),
      customerEmail: email.trim().toLowerCase(),
      customerPhone: phone.trim(),
      customerCountry: country || "",
      additionalDriver: extras.additionalDriver || false,
      childSeat: extras.childSeat || false,
      gps: extras.gps || false,
      insuranceUpgrade: extras.insuranceUpgrade || false,
      notes: null,
      createdAt: new Date().toISOString(),
    };

    MOCK_BOOKINGS.push(newBooking);

    return Response.json(
      { booking: newBooking, message: "Booking created successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/bookings error:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

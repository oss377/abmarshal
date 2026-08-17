import { NextRequest } from "next/server";

interface MockReview {
  id: string;
  userId: string;
  carId: string;
  bookingId: string | null;
  rating: number;
  title: string | null;
  comment: string | null;
  isApproved: boolean;
  customerName: string;
  carName: string;
  createdAt: string;
}

const MOCK_REVIEWS: MockReview[] = [
  {
    id: "rev1",
    userId: "user1",
    carId: "1",
    bookingId: "b3",
    rating: 5,
    title: "Amazing experience!",
    comment: "The BMW M4 was in pristine condition. Staff was incredibly professional. Will rent again!",
    isApproved: true,
    customerName: "Ahmed Al-Rashid",
    carName: "BMW M4 Competition",
    createdAt: "2026-07-15T10:00:00Z",
  },
  {
    id: "rev2",
    userId: "user2",
    carId: "4",
    bookingId: null,
    rating: 5,
    title: "Dream car delivered",
    comment: "The Lamborghini Huracán exceeded all expectations. Perfect for a Dubai special occasion.",
    isApproved: true,
    customerName: "Sarah Johnson",
    carName: "Lamborghini Huracán EVO",
    createdAt: "2026-07-20T14:30:00Z",
  },
  {
    id: "rev3",
    userId: "user6",
    carId: "5",
    bookingId: null,
    rating: 4,
    title: "Luxurious but pricey",
    comment: "Rolls-Royce Ghost was absolutely stunning. Only giving 4 stars because the delivery was 15 minutes late.",
    isApproved: true,
    customerName: "Yuki Tanaka",
    carName: "Rolls-Royce Ghost",
    createdAt: "2026-07-25T09:15:00Z",
  },
  {
    id: "rev4",
    userId: "user3",
    carId: "3",
    bookingId: "b4",
    rating: 5,
    title: "Perfect 911 experience",
    comment: "Nothing beats a Porsche 911 on Sheikh Zayed Road. Flawless car, seamless booking process.",
    isApproved: true,
    customerName: "Omar Hassan",
    carName: "Porsche 911 Carrera",
    createdAt: "2026-08-01T11:00:00Z",
  },
  {
    id: "rev5",
    userId: "user4",
    carId: "2",
    bookingId: null,
    rating: 3,
    title: "Good car, average service",
    comment: "The AMG GT was great but the GPS was not working. Could improve on vehicle prep.",
    isApproved: false,
    customerName: "Lisa Chen",
    carName: "Mercedes-Benz AMG GT",
    createdAt: "2026-08-05T16:00:00Z",
  },
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const carId = searchParams.get("carId");
    const page = searchParams.get("page");
    const limit = searchParams.get("limit");

    let filtered = MOCK_REVIEWS.filter((r) => r.isApproved);

    if (carId) {
      filtered = filtered.filter((r) => r.carId === carId);
    }

    filtered.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    const total = filtered.length;
    const currentPage = Math.max(1, parseInt(page || "1", 10) || 1);
    const perPage = Math.min(
      Math.max(1, parseInt(limit || "20", 10) || 20),
      50
    );
    const totalPages = Math.ceil(total / perPage);
    const startIndex = (currentPage - 1) * perPage;
    const paginated = filtered.slice(startIndex, startIndex + perPage);

    return Response.json({
      reviews: paginated,
      total,
      page: currentPage,
      totalPages,
    });
  } catch (error) {
    console.error("GET /api/reviews error:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, carId, bookingId, rating, title, comment } = body;

    if (!userId || typeof userId !== "string") {
      return Response.json(
        { error: "userId is required" },
        { status: 400 }
      );
    }

    if (!carId || typeof carId !== "string") {
      return Response.json(
        { error: "carId is required" },
        { status: 400 }
      );
    }

    if (!rating || typeof rating !== "number" || rating < 1 || rating > 5 || !Number.isInteger(rating)) {
      return Response.json(
        { error: "rating must be an integer between 1 and 5" },
        { status: 400 }
      );
    }

    if (title && typeof title === "string" && title.length > 200) {
      return Response.json(
        { error: "title must be 200 characters or less" },
        { status: 400 }
      );
    }

    if (comment && typeof comment === "string" && comment.length > 2000) {
      return Response.json(
        { error: "comment must be 2000 characters or less" },
        { status: 400 }
      );
    }

    const newReview: MockReview = {
      id: `rev-${Date.now()}`,
      userId,
      carId,
      bookingId: bookingId || null,
      rating,
      title: title || null,
      comment: comment || null,
      isApproved: false,
      customerName: "Customer",
      carName: "Vehicle",
      createdAt: new Date().toISOString(),
    };

    MOCK_REVIEWS.push(newReview);

    return Response.json(
      {
        review: newReview,
        message: "Review submitted successfully. It will be visible after admin approval.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/reviews error:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

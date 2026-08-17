import { NextRequest } from "next/server";

interface MockPromotion {
  id: string;
  code: string;
  description: string | null;
  discountType: "PERCENTAGE" | "FIXED";
  discountValue: number;
  minimumDays: number | null;
  maximumDiscount: number | null;
  startDate: string | null;
  endDate: string | null;
  usageLimit: number | null;
  usedCount: number;
  isActive: boolean;
}

const MOCK_PROMOTIONS: MockPromotion[] = [
  {
    id: "promo1",
    code: "SUMMER2026",
    description: "Summer discount - 15% off all bookings",
    discountType: "PERCENTAGE",
    discountValue: 15,
    minimumDays: 3,
    maximumDiscount: 2000,
    startDate: "2026-06-01T00:00:00Z",
    endDate: "2026-08-31T23:59:59Z",
    usageLimit: 100,
    usedCount: 42,
    isActive: true,
  },
  {
    id: "promo2",
    code: "FIRST50",
    description: "First-time customer - AED 50 off",
    discountType: "FIXED",
    discountValue: 50,
    minimumDays: 1,
    maximumDiscount: null,
    startDate: null,
    endDate: null,
    usageLimit: null,
    usedCount: 28,
    isActive: true,
  },
  {
    id: "promo3",
    code: "WEEKLY10",
    description: "10% off weekly rentals (7+ days)",
    discountType: "PERCENTAGE",
    discountValue: 10,
    minimumDays: 7,
    maximumDiscount: 1500,
    startDate: "2026-01-01T00:00:00Z",
    endDate: "2026-12-31T23:59:59Z",
    usageLimit: 200,
    usedCount: 65,
    isActive: true,
  },
  {
    id: "promo4",
    code: "VIP2025",
    description: "Legacy VIP discount - expired",
    discountType: "PERCENTAGE",
    discountValue: 20,
    minimumDays: 2,
    maximumDiscount: 3000,
    startDate: "2025-01-01T00:00:00Z",
    endDate: "2025-12-31T23:59:59Z",
    usageLimit: 50,
    usedCount: 50,
    isActive: false,
  },
];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { code, rentalDays } = body;

    if (!code || typeof code !== "string") {
      return Response.json(
        { error: "code is required" },
        { status: 400 }
      );
    }

    if (rentalDays === undefined || rentalDays === null || typeof rentalDays !== "number" || rentalDays < 1) {
      return Response.json(
        { error: "rentalDays must be a positive number" },
        { status: 400 }
      );
    }

    const normalizedCode = code.trim().toUpperCase();
    const promotion = MOCK_PROMOTIONS.find(
      (p) => p.code === normalizedCode
    );

    if (!promotion) {
      return Response.json(
        { error: "Invalid promo code" },
        { status: 404 }
      );
    }

    if (!promotion.isActive) {
      return Response.json(
        { error: "This promo code is no longer active" },
        { status: 400 }
      );
    }

    if (promotion.startDate) {
      const now = new Date();
      if (now < new Date(promotion.startDate)) {
        return Response.json(
          { error: "This promo code is not yet valid" },
          { status: 400 }
        );
      }
    }

    if (promotion.endDate) {
      const now = new Date();
      if (now > new Date(promotion.endDate)) {
        return Response.json(
          { error: "This promo code has expired" },
          { status: 400 }
        );
      }
    }

    if (promotion.usageLimit !== null && promotion.usedCount >= promotion.usageLimit) {
      return Response.json(
        { error: "This promo code has reached its usage limit" },
        { status: 400 }
      );
    }

    if (promotion.minimumDays !== null && rentalDays < promotion.minimumDays) {
      return Response.json(
        {
          error: `Minimum ${promotion.minimumDays} rental day(s) required for this promo code`,
        },
        { status: 400 }
      );
    }

    return Response.json({
      valid: true,
      promotion: {
        id: promotion.id,
        code: promotion.code,
        description: promotion.description,
        discountType: promotion.discountType,
        discountValue: promotion.discountValue,
        maximumDiscount: promotion.maximumDiscount,
      },
      message: "Promo code is valid",
    });
  } catch (error) {
    console.error("POST /api/promotions/validate error:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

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
  createdAt: string;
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
    createdAt: "2026-05-15T00:00:00Z",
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
    createdAt: "2026-01-01T00:00:00Z",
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
    createdAt: "2026-01-01T00:00:00Z",
  },
  {
    id: "promo4",
    code: "VIP2025",
    description: "Legacy VIP discount - no longer active",
    discountType: "PERCENTAGE",
    discountValue: 20,
    minimumDays: 2,
    maximumDiscount: 3000,
    startDate: "2025-01-01T00:00:00Z",
    endDate: "2025-12-31T23:59:59Z",
    usageLimit: 50,
    usedCount: 50,
    isActive: false,
    createdAt: "2024-12-15T00:00:00Z",
  },
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const active = searchParams.get("active");

    let filtered = [...MOCK_PROMOTIONS];

    if (active !== null && active !== undefined && active !== "") {
      const isActive = active === "true";
      filtered = filtered.filter((p) => p.isActive === isActive);
    }

    filtered.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    return Response.json({
      promotions: filtered,
      total: filtered.length,
    });
  } catch (error) {
    console.error("GET /api/admin/promotions error:", error);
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
      code,
      description,
      discountType,
      discountValue,
      minimumDays,
      maximumDiscount,
      startDate,
      endDate,
      usageLimit,
    } = body;

    if (!code || typeof code !== "string" || code.trim().length === 0) {
      return Response.json({ error: "code is required" }, { status: 400 });
    }

    const normalizedCode = code.trim().toUpperCase();

    if (!/^[A-Z0-9_-]+$/.test(normalizedCode)) {
      return Response.json(
        { error: "Code must contain only uppercase letters, numbers, hyphens, and underscores" },
        { status: 400 }
      );
    }

    const duplicate = MOCK_PROMOTIONS.find(
      (p) => p.code === normalizedCode
    );
    if (duplicate) {
      return Response.json(
        { error: "A promotion with this code already exists" },
        { status: 409 }
      );
    }

    if (!discountType || !["PERCENTAGE", "FIXED"].includes(discountType)) {
      return Response.json(
        { error: "discountType must be PERCENTAGE or FIXED" },
        { status: 400 }
      );
    }

    if (!discountValue || typeof discountValue !== "number" || discountValue <= 0) {
      return Response.json(
        { error: "A valid discountValue is required" },
        { status: 400 }
      );
    }

    if (discountType === "PERCENTAGE" && (discountValue <= 0 || discountValue > 100)) {
      return Response.json(
        { error: "Percentage discount must be between 1 and 100" },
        { status: 400 }
      );
    }

    if (minimumDays !== undefined && minimumDays !== null) {
      if (typeof minimumDays !== "number" || minimumDays < 1) {
        return Response.json(
          { error: "minimumDays must be a positive integer" },
          { status: 400 }
        );
      }
    }

    if (maximumDiscount !== undefined && maximumDiscount !== null) {
      if (typeof maximumDiscount !== "number" || maximumDiscount <= 0) {
        return Response.json(
          { error: "maximumDiscount must be a positive number" },
          { status: 400 }
        );
      }
    }

    if (startDate && endDate) {
      if (new Date(endDate) <= new Date(startDate)) {
        return Response.json(
          { error: "endDate must be after startDate" },
          { status: 400 }
        );
      }
    }

    if (usageLimit !== undefined && usageLimit !== null) {
      if (typeof usageLimit !== "number" || usageLimit < 1) {
        return Response.json(
          { error: "usageLimit must be a positive integer" },
          { status: 400 }
        );
      }
    }

    const newPromotion: MockPromotion = {
      id: `promo-${Date.now()}`,
      code: normalizedCode,
      description: description || null,
      discountType,
      discountValue,
      minimumDays: minimumDays || null,
      maximumDiscount: maximumDiscount || null,
      startDate: startDate || null,
      endDate: endDate || null,
      usageLimit: usageLimit || null,
      usedCount: 0,
      isActive: true,
      createdAt: new Date().toISOString(),
    };

    MOCK_PROMOTIONS.push(newPromotion);

    return Response.json(
      { promotion: newPromotion, message: "Promotion created successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/admin/promotions error:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

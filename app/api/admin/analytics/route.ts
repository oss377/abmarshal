import { NextRequest } from "next/server";

export async function GET(_request: NextRequest) {
  try {
    const analytics = {
      overview: {
        totalRevenue: 178542,
        monthlyRevenue: 43200,
        totalBookings: 87,
        monthlyBookings: 22,
        totalCustomers: 156,
        activeRentals: 8,
        pendingBookings: 12,
        completedRentals: 67,
        cancelledBookings: 6,
        averageBookingValue: 2052,
      },
      revenueByMonth: [
        { month: "Jan", revenue: 12400, bookings: 8 },
        { month: "Feb", revenue: 15800, bookings: 10 },
        { month: "Mar", revenue: 18200, bookings: 12 },
        { month: "Apr", revenue: 21500, bookings: 14 },
        { month: "May", revenue: 19800, bookings: 13 },
        { month: "Jun", revenue: 24100, bookings: 16 },
        { month: "Jul", revenue: 23542, bookings: 15 },
        { month: "Aug", revenue: 43200, bookings: 22 },
      ],
      bookingsByStatus: [
        { status: "PENDING", count: 12 },
        { status: "CONFIRMED", count: 18 },
        { status: "ACTIVE", count: 8 },
        { status: "COMPLETED", count: 67 },
        { status: "CANCELLED", count: 6 },
        { status: "REJECTED", count: 2 },
      ],
      popularVehicles: [
        { carId: "1", brand: "BMW", model: "M4 Competition", totalBookings: 18, totalRevenue: 28800 },
        { carId: "4", brand: "Lamborghini", model: "Huracán EVO", totalBookings: 14, totalRevenue: 56000 },
        { carId: "5", brand: "Rolls-Royce", model: "Ghost", totalBookings: 11, totalRevenue: 48400 },
        { carId: "3", brand: "Porsche", model: "911 Carrera", totalBookings: 10, totalRevenue: 21600 },
        { carId: "2", brand: "Mercedes-Benz", model: "AMG GT", totalBookings: 9, totalRevenue: 16200 },
      ],
      topLocations: [
        { name: "Dubai Marina", bookings: 28 },
        { name: "Downtown Dubai", bookings: 22 },
        { name: "Dubai Airport (DXB)", bookings: 18 },
        { name: "Palm Jumeirah", bookings: 12 },
        { name: "Business Bay", bookings: 7 },
      ],
      customerCountries: [
        { country: "UAE", count: 82 },
        { country: "UK", count: 24 },
        { country: "USA", count: 18 },
        { country: "Saudi Arabia", count: 12 },
        { country: "Japan", count: 8 },
        { country: "Other", count: 12 },
      ],
      recentBookings: [
        {
          id: "b1",
          bookingReference: "LCR-2026-10001",
          customerName: "Ahmed Al-Rashid",
          carName: "BMW M4 Competition",
          total: 3780,
          status: "CONFIRMED",
          createdAt: "2026-08-10T08:30:00Z",
        },
        {
          id: "b2",
          bookingReference: "LCR-2026-10002",
          customerName: "Sarah Johnson",
          carName: "Lamborghini Huracán EVO",
          total: 7717,
          status: "PENDING",
          createdAt: "2026-08-12T14:20:00Z",
        },
        {
          id: "b4",
          bookingReference: "LCR-2026-10004",
          customerName: "Omar Hassan",
          carName: "Porsche 911 Carrera",
          total: 5775,
          status: "ACTIVE",
          createdAt: "2026-08-05T09:15:00Z",
        },
      ],
    };

    return Response.json(analytics);
  } catch (error) {
    console.error("GET /api/admin/analytics error:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

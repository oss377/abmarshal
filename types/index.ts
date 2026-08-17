import { Prisma } from "@prisma/client";

export type CarWithRelations = Prisma.CarGetPayload<{
  include: {
    category: true;
    images: { orderBy: { order: "asc" } };
    features: true;
    location: true;
  };
}>;

export type BookingWithRelations = Prisma.BookingGetPayload<{
  include: {
    car: { include: { category: true; images: true } };
    user: true;
    pickupLocation: true;
    dropoffLocation: true;
    payment: true;
  };
}>;

export type ReviewWithRelations = Prisma.ReviewGetPayload<{
  include: {
    user: { select: { name: true; avatar: true } };
    car: { select: { brand: true; model: true; slug: true } };
  };
}>;

export type UserWithBookings = Prisma.UserGetPayload<{
  include: {
    bookings: {
      include: {
        car: { include: { category: true; images: true } };
      };
      orderBy: { createdAt: "desc" };
    };
  };
}>;

export interface SearchParams {
  pickupLocation?: string;
  dropoffLocation?: string;
  pickupDate?: string;
  returnDate?: string;
  pickupTime?: string;
  returnTime?: string;
  category?: string;
  brand?: string;
  model?: string;
  transmission?: string;
  fuel?: string;
  seats?: number;
  minPrice?: number;
  maxPrice?: number;
  sort?: string;
  page?: string;
  limit?: string;
  luxury?: string;
  featured?: string;
}

export interface BookingCalculation {
  basePrice: number;
  extrasPrice: number;
  deliveryFee: number;
  discount: number;
  tax: number;
  total: number;
  days: number;
}

export interface DashboardStats {
  totalBookings: number;
  todayBookings: number;
  pendingBookings: number;
  activeRentals: number;
  completedRentals: number;
  totalCustomers: number;
  totalVehicles: number;
  totalRevenue: number;
  monthlyRevenue: number;
}

export interface ChartData {
  name: string;
  value: number;
  revenue?: number;
  bookings?: number;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

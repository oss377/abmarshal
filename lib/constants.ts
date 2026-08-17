export const SITE_NAME = "Lion Car Rental";
export const SITE_DESCRIPTION = "Premium car rental service in Dubai, UAE. Luxury vehicles, transparent pricing, exceptional service.";
export const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export const COMPANY = {
  name: "Lion Car Rental",
  location: "Dubai, United Arab Emirates",
  phone: "+971 50 123 4567",
  email: "info@lioncarrental.com",
  whatsapp: "+971501234567",
  address: "Sheikh Zayed Road, Dubai, UAE",
  workingHours: "24/7",
};

export const CATEGORIES = [
  { name: "Economy", slug: "economy", description: "Affordable and efficient" },
  { name: "Sedan", slug: "sedan", description: "Comfort and style" },
  { name: "SUV", slug: "suv", description: "Space and power" },
  { name: "Luxury", slug: "luxury", description: "Ultimate premium experience" },
  { name: "Sports", slug: "sports", description: "Speed and performance" },
  { name: "Supercar", slug: "supercar", description: "Exclusive hyper-performance" },
  { name: "Convertible", slug: "convertible", description: "Open-air driving" },
  { name: "7-Seater", slug: "7-seater", description: "Family and group travel" },
] as const;

export const LOCATIONS = [
  "Dubai Marina",
  "Downtown Dubai",
  "Dubai Airport (DXB)",
  "Business Bay",
  "Jumeirah",
  "Palm Jumeirah",
  "Dubai Mall",
  "Deira",
  "JBR",
  "Al Barsha",
] as const;

export const BOOKING_STATUSES = [
  "PENDING",
  "CONFIRMED",
  "PAYMENT_PENDING",
  "PAID",
  "ACTIVE",
  "COMPLETED",
  "CANCELLED",
  "REJECTED",
] as const;

export const BOOKING_STATUS_COLORS: Record<string, string> = {
  PENDING: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  CONFIRMED: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  PAYMENT_PENDING: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  PAID: "bg-green-500/20 text-green-400 border-green-500/30",
  ACTIVE: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  COMPLETED: "bg-gray-500/20 text-gray-400 border-gray-500/30",
  CANCELLED: "bg-red-500/20 text-red-400 border-red-500/30",
  REJECTED: "bg-red-500/20 text-red-400 border-red-500/30",
};

export const BRANDS = [
  "BMW", "Mercedes-Benz", "Audi", "Porsche", "Lamborghini", "Ferrari",
  "Rolls-Royce", "Bentley", "Range Rover", "Tesla", "Toyota", "Nissan",
  "Ford", "Chevrolet", "Dodge", "McLaren", "Aston Martin", "Maserati",
] as const;

export const CAR_FEATURES = [
  "Apple CarPlay", "Android Auto", "Bluetooth", "GPS Navigation",
  "Leather Seats", "Parking Sensors", "Rear Camera", "Cruise Control",
  "Sunroof", "Wireless Charging", "Heated Seats", "Ventilated Seats",
  "Premium Sound", "Ambient Lighting", "Keyless Entry", "Push Button Start",
  "Lane Assist", "Blind Spot Monitor", "360 Camera", "Adaptive Cruise",
] as const;

export const ITEMS_PER_PAGE = 12;

export const TAX_RATE = 0.05;

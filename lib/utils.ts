import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number, locale: string = "en-AE"): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "AED",
    minimumFractionDigits: 0,
  }).format(price);
}

export function formatDate(date: Date | string, locale: string = "en-AE"): string {
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}

export function formatDateShort(date: Date | string, locale: string = "en-AE"): string {
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(date));
}

export function generateBookingReference(): string {
  const year = new Date().getFullYear();
  const random = Math.floor(10000 + Math.random() * 90000);
  return `LCR-${year}-${random}`;
}

export function calculateRentalDays(
  pickupDate: string,
  returnDate: string
): number {
  const pickup = new Date(pickupDate);
  const returnD = new Date(returnDate);
  const diffTime = returnD.getTime() - pickup.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return Math.max(diffDays, 1);
}

export function calculateTotalPrice(
  dailyPrice: number,
  days: number,
  extras: number = 0,
  deliveryFee: number = 0,
  discount: number = 0,
  taxRate: number = 0.05
): {
  basePrice: number;
  extrasPrice: number;
  deliveryFee: number;
  discount: number;
  tax: number;
  total: number;
} {
  const basePrice = dailyPrice * days;
  const extrasPrice = extras;
  const subtotal = basePrice + extrasPrice + deliveryFee - discount;
  const tax = Math.round(subtotal * taxRate);
  const total = Math.round(subtotal + tax);
  return { basePrice, extrasPrice, deliveryFee, discount, tax, total };
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length) + "...";
}

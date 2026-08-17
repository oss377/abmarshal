"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Eye,
  Star,
  MoreHorizontal,
  Upload,
  ChevronDown,
  X,
  Loader2,
  Image as ImageIcon,
  Car,
} from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";
import { Modal } from "@/components/ui/modal";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";
import { CATEGORIES, BRANDS } from "@/lib/constants";

type CarStatus = "available" | "rented" | "maintenance" | "archived";
type ViewMode = "grid" | "list";
type SortOption = "name-asc" | "name-desc" | "price-asc" | "price-desc" | "year-desc" | "year-asc";
type FormTab = "basic" | "pricing" | "specs" | "features" | "images";

interface AdminCar {
  id: string;
  brand: string;
  model: string;
  year: number;
  category: string;
  dailyPrice: number;
  weeklyPrice: number;
  monthlyPrice: number;
  deposit: number;
  extraMileageFee: number;
  description: string;
  plateNumber: string;
  status: CarStatus;
  featured: boolean;
  images: string[];
  specs: {
    engine: string;
    horsepower: string;
    transmission: string;
    fuel: string;
    seats: number;
    doors: number;
    driveType: string;
    mileage: string;
  };
  features: string[];
}

const STATUS_LABELS: Record<CarStatus, string> = {
  available: "Available",
  rented: "Rented",
  maintenance: "Maintenance",
  archived: "Archived",
};

const STATUS_STYLES: Record<CarStatus, string> = {
  available: "bg-emerald-400/10 text-emerald-400 border-emerald-400/20",
  rented: "bg-amber-400/10 text-amber-400 border-amber-400/20",
  maintenance: "bg-orange-400/10 text-orange-400 border-orange-400/20",
  archived: "bg-zinc-400/10 text-zinc-400 border-zinc-400/20",
};

const MOCK_CARS: AdminCar[] = [
  {
    id: "CR-001",
    brand: "BMW",
    model: "M4 Competition",
    year: 2025,
    category: "Sports",
    dailyPrice: 1200,
    weeklyPrice: 7200,
    monthlyPrice: 25000,
    deposit: 5000,
    extraMileageFee: 5,
    description: "High-performance sports coupe with twin-turbo inline-6 engine delivering 503 hp.",
    plateNumber: "DUB-M-4421",
    status: "available",
    featured: true,
    images: ["/cars/bmw-m4-1.jpg", "/cars/bmw-m4-2.jpg"],
    specs: {
      engine: "3.0L Twin-Turbo I6",
      horsepower: "503 hp",
      transmission: "Automatic",
      fuel: "Petrol",
      seats: 4,
      doors: 2,
      driveType: "RWD",
      mileage: "12,400 km",
    },
    features: ["Apple CarPlay", "Leather Seats", "Parking Sensors", "Rear Camera", "Cruise Control", "Sunroof", "Premium Sound"],
  },
  {
    id: "CR-002",
    brand: "Mercedes-Benz",
    model: "GLE 53 AMG",
    year: 2025,
    category: "SUV",
    dailyPrice: 1500,
    weeklyPrice: 9000,
    monthlyPrice: 32000,
    deposit: 6000,
    extraMileageFee: 6,
    description: "Luxury performance SUV with AMG-tuned 3.0L inline-6 turbo engine.",
    plateNumber: "DUB-M-7788",
    status: "rented",
    featured: true,
    images: ["/cars/gle-53-1.jpg"],
    specs: {
      engine: "3.0L Turbo I6 + EQ Boost",
      horsepower: "429 hp",
      transmission: "Automatic",
      fuel: "Petrol",
      seats: 5,
      doors: 4,
      driveType: "AWD",
      mileage: "8,200 km",
    },
    features: ["Apple CarPlay", "Android Auto", "Leather Seats", "360 Camera", "Adaptive Cruise", "Ambient Lighting", "Heated Seats"],
  },
  {
    id: "CR-003",
    brand: "Porsche",
    model: "911 Carrera S",
    year: 2024,
    category: "Sports",
    dailyPrice: 2000,
    weeklyPrice: 12000,
    monthlyPrice: 42000,
    deposit: 8000,
    extraMileageFee: 8,
    description: "Iconic rear-engine sports car with twin-turbo flat-6 producing 443 hp.",
    plateNumber: "DUB-P-9912",
    status: "available",
    featured: false,
    images: ["/cars/porsche-911-1.jpg"],
    specs: {
      engine: "3.0L Twin-Turbo Flat-6",
      horsepower: "443 hp",
      transmission: "Automatic",
      fuel: "Petrol",
      seats: 4,
      doors: 2,
      driveType: "RWD",
      mileage: "5,600 km",
    },
    features: ["Apple CarPlay", "Leather Seats", "Parking Sensors", "Rear Camera", "Keyless Entry", "Push Button Start"],
  },
  {
    id: "CR-004",
    brand: "Lamborghini",
    model: "Huracán EVO",
    year: 2024,
    category: "Supercar",
    dailyPrice: 3500,
    weeklyPrice: 21000,
    monthlyPrice: 72000,
    deposit: 15000,
    extraMileageFee: 15,
    description: "Naturally aspirated V10 supercar with all-wheel-drive and track-focused dynamics.",
    plateNumber: "DUB-L-6677",
    status: "available",
    featured: true,
    images: ["/cars/huracan-1.jpg", "/cars/huracan-2.jpg"],
    specs: {
      engine: "5.2L V10",
      horsepower: "631 hp",
      transmission: "Automatic",
      fuel: "Petrol",
      seats: 2,
      doors: 2,
      driveType: "AWD",
      mileage: "3,100 km",
    },
    features: ["Apple CarPlay", "Leather Seats", "Rear Camera", "Premium Sound", "Ambient Lighting", "Keyless Entry"],
  },
  {
    id: "CR-005",
    brand: "Range Rover",
    model: "Vogue SE",
    year: 2025,
    category: "Luxury",
    dailyPrice: 1800,
    weeklyPrice: 10800,
    monthlyPrice: 38000,
    deposit: 7000,
    extraMileageFee: 7,
    description: "Flagship luxury SUV combining off-road capability with unmatched comfort.",
    plateNumber: "DUB-R-3344",
    status: "maintenance",
    featured: false,
    images: ["/cars/rr-vogue-1.jpg"],
    specs: {
      engine: "4.4L Twin-Turbo V8",
      horsepower: "523 hp",
      transmission: "Automatic",
      fuel: "Petrol",
      seats: 5,
      doors: 4,
      driveType: "AWD",
      mileage: "15,800 km",
    },
    features: ["Apple CarPlay", "Android Auto", "Leather Seats", "360 Camera", "Adaptive Cruise", "Heated Seats", "Ventilated Seats", "Premium Sound", "Sunroof", "Ambient Lighting"],
  },
  {
    id: "CR-006",
    brand: "Audi",
    model: "RS e-tron GT",
    year: 2025,
    category: "Luxury",
    dailyPrice: 1600,
    weeklyPrice: 9600,
    monthlyPrice: 34000,
    deposit: 6500,
    extraMileageFee: 6,
    description: "Electric grand tourer with dual motors producing 637 hp and 560 km range.",
    plateNumber: "DUB-A-1122",
    status: "available",
    featured: false,
    images: ["/cars/audi-gt-1.jpg"],
    specs: {
      engine: "Dual Electric Motors",
      horsepower: "637 hp",
      transmission: "Automatic",
      fuel: "Electric",
      seats: 4,
      doors: 4,
      driveType: "AWD",
      mileage: "2,300 km",
    },
    features: ["Apple CarPlay", "Android Auto", "Leather Seats", "360 Camera", "Wireless Charging", "Adaptive Cruise", "Lane Assist", "Blind Spot Monitor", "Premium Sound"],
  },
  {
    id: "CR-007",
    brand: "Toyota",
    model: "Land Cruiser VX-R",
    year: 2024,
    category: "SUV",
    dailyPrice: 800,
    weeklyPrice: 4800,
    monthlyPrice: 16000,
    deposit: 3000,
    extraMileageFee: 3,
    description: "Legendary off-road SUV with twin-turbo V6 and advanced terrain management.",
    plateNumber: "DUB-T-5566",
    status: "rented",
    featured: false,
    images: ["/cars/lc-1.jpg"],
    specs: {
      engine: "3.5L Twin-Turbo V6",
      horsepower: "409 hp",
      transmission: "Automatic",
      fuel: "Petrol",
      seats: 7,
      doors: 4,
      driveType: "AWD",
      mileage: "22,400 km",
    },
    features: ["Apple CarPlay", "Android Auto", "Bluetooth", "GPS Navigation", "Cruise Control", "Rear Camera", "Parking Sensors"],
  },
  {
    id: "CR-008",
    brand: "Mercedes-Benz",
    model: "S-Class S500",
    year: 2025,
    category: "Luxury",
    dailyPrice: 2200,
    weeklyPrice: 13200,
    monthlyPrice: 46000,
    deposit: 9000,
    extraMileageFee: 9,
    description: "The pinnacle of luxury sedans with MBUX AI, rear executive seating, and air suspension.",
    plateNumber: "DUB-M-8899",
    status: "available",
    featured: true,
    images: ["/cars/sclass-1.jpg", "/cars/sclass-2.jpg"],
    specs: {
      engine: "3.0L Turbo I6 + EQ Boost",
      horsepower: "496 hp",
      transmission: "Automatic",
      fuel: "Petrol",
      seats: 5,
      doors: 4,
      driveType: "RWD",
      mileage: "4,700 km",
    },
    features: ["Apple CarPlay", "Android Auto", "Leather Seats", "360 Camera", "Adaptive Cruise", "Heated Seats", "Ventilated Seats", "Premium Sound", "Sunroof", "Ambient Lighting", "Wireless Charging", "Lane Assist"],
  },
  {
    id: "CR-009",
    brand: "Ford",
    model: "Mustang GT",
    year: 2024,
    category: "Sports",
    dailyPrice: 900,
    weeklyPrice: 5400,
    monthlyPrice: 18000,
    deposit: 3500,
    extraMileageFee: 4,
    description: "American muscle icon with 5.0L Coyote V8 and track-tuned suspension.",
    plateNumber: "DUB-F-2233",
    status: "available",
    featured: false,
    images: ["/cars/mustang-1.jpg"],
    specs: {
      engine: "5.0L V8",
      horsepower: "480 hp",
      transmission: "Automatic",
      fuel: "Petrol",
      seats: 4,
      doors: 2,
      driveType: "RWD",
      mileage: "9,800 km",
    },
    features: ["Apple CarPlay", "Android Auto", "Bluetooth", "Leather Seats", "Rear Camera", "Cruise Control", "Keyless Entry"],
  },
  {
    id: "CR-010",
    brand: "Nissan",
    model: "Patrol Platinum",
    year: 2024,
    category: "7-Seater",
    dailyPrice: 700,
    weeklyPrice: 4200,
    monthlyPrice: 14000,
    deposit: 2500,
    extraMileageFee: 3,
    description: "Full-size 7-seat SUV with V8 power, perfect for family trips and desert adventures.",
    plateNumber: "DUB-N-4455",
    status: "available",
    featured: false,
    images: ["/cars/patrol-1.jpg"],
    specs: {
      engine: "5.6L V8",
      horsepower: "400 hp",
      transmission: "Automatic",
      fuel: "Petrol",
      seats: 7,
      doors: 4,
      driveType: "AWD",
      mileage: "18,200 km",
    },
    features: ["Apple CarPlay", "Android Auto", "Bluetooth", "GPS Navigation", "Leather Seats", "Rear Camera", "Cruise Control", "Sunroof", "360 Camera"],
  },
];

const FORM_TABS: { key: FormTab; label: string }[] = [
  { key: "basic", label: "Basic Info" },
  { key: "pricing", label: "Pricing" },
  { key: "specs", label: "Specifications" },
  { key: "features", label: "Features" },
  { key: "images", label: "Images" },
];

const TRANSMISSIONS = ["Automatic", "Manual", "CVT", "Dual-Clutch"];
const FUEL_TYPES = ["Petrol", "Diesel", "Electric", "Hybrid"];
const DRIVE_TYPES = ["FWD", "RWD", "AWD", "4WD"];
const YEARS = Array.from({ length: 7 }, (_, i) => 2026 - i);

const ALL_FEATURES = [
  "Apple CarPlay",
  "Android Auto",
  "Bluetooth",
  "GPS Navigation",
  "Leather Seats",
  "Parking Sensors",
  "Rear Camera",
  "Cruise Control",
  "Sunroof",
  "Wireless Charging",
  "Heated Seats",
  "Ventilated Seats",
  "Premium Sound",
  "Ambient Lighting",
  "Keyless Entry",
  "Push Button Start",
  "Lane Assist",
  "Blind Spot Monitor",
  "360 Camera",
  "Adaptive Cruise",
];

const emptyCar: AdminCar = {
  id: "",
  brand: "",
  model: "",
  year: 2025,
  category: "",
  dailyPrice: 0,
  weeklyPrice: 0,
  monthlyPrice: 0,
  deposit: 0,
  extraMileageFee: 0,
  description: "",
  plateNumber: "",
  status: "available",
  featured: false,
  images: [],
  specs: {
    engine: "",
    horsepower: "",
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 5,
    doors: 4,
    driveType: "RWD",
    mileage: "",
  },
  features: [],
};

function CarFormTabs({
  activeTab,
  onTabChange,
}: {
  activeTab: FormTab;
  onTabChange: (tab: FormTab) => void;
}) {
  return (
    <div className="flex gap-1 border-b border-[#2a2a2a] overflow-x-auto">
      {FORM_TABS.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onTabChange(tab.key)}
          className={cn(
            "relative whitespace-nowrap px-4 py-3 text-xs font-medium transition-colors",
            activeTab === tab.key
              ? "text-emerald-400"
              : "text-zinc-500 hover:text-zinc-300",
          )}
        >
          {tab.label}
          {activeTab === tab.key && (
            <motion.div
              layoutId="formTabIndicator"
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-400"
            />
          )}
        </button>
      ))}
    </div>
  );
}

function BasicTab({
  form,
  setForm,
}: {
  form: AdminCar;
  setForm: React.Dispatch<React.SetStateAction<AdminCar>>;
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Brand</label>
        <select
          value={form.brand}
          onChange={(e) => setForm((p) => ({ ...p, brand: e.target.value }))}
          className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
        >
          <option value="">Select brand</option>
          {BRANDS.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Model</label>
        <input
          type="text"
          value={form.model}
          onChange={(e) => setForm((p) => ({ ...p, model: e.target.value }))}
          placeholder="e.g. M4 Competition"
          className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-500 focus:outline-none"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Year</label>
        <select
          value={form.year}
          onChange={(e) => setForm((p) => ({ ...p, year: Number(e.target.value) }))}
          className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
        >
          {YEARS.map((y) => (
            <option key={y} value={y}>{y}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Category</label>
        <select
          value={form.category}
          onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
          className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
        >
          <option value="">Select category</option>
          {CATEGORIES.map((c) => (
            <option key={c.slug} value={c.name}>{c.name}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Plate Number</label>
        <input
          type="text"
          value={form.plateNumber}
          onChange={(e) => setForm((p) => ({ ...p, plateNumber: e.target.value }))}
          placeholder="e.g. DUB-M-4421"
          className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-500 focus:outline-none"
        />
      </div>
      <div className="sm:col-span-2">
        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Description</label>
        <textarea
          rows={3}
          value={form.description}
          onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
          placeholder="Brief description of the vehicle..."
          className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-500 focus:outline-none resize-none"
        />
      </div>
    </div>
  );
}

function PricingTab({
  form,
  setForm,
}: {
  form: AdminCar;
  setForm: React.Dispatch<React.SetStateAction<AdminCar>>;
}) {
  const fields = [
    { key: "dailyPrice" as const, label: "Daily Price (AED)", placeholder: "e.g. 1200" },
    { key: "weeklyPrice" as const, label: "Weekly Price (AED)", placeholder: "e.g. 7200" },
    { key: "monthlyPrice" as const, label: "Monthly Price (AED)", placeholder: "e.g. 25000" },
    { key: "deposit" as const, label: "Security Deposit (AED)", placeholder: "e.g. 5000" },
    { key: "extraMileageFee" as const, label: "Extra Mileage Fee (AED/km)", placeholder: "e.g. 5" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {fields.map((f) => (
        <div key={f.key}>
          <label className="block text-xs font-medium text-zinc-400 mb-1.5">{f.label}</label>
          <input
            type="number"
            value={form[f.key] || ""}
            onChange={(e) => setForm((p) => ({ ...p, [f.key]: Number(e.target.value) }))}
            placeholder={f.placeholder}
            className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-500 focus:outline-none"
          />
        </div>
      ))}
    </div>
  );
}

function SpecsTab({
  form,
  setForm,
}: {
  form: AdminCar;
  setForm: React.Dispatch<React.SetStateAction<AdminCar>>;
}) {
  const updateSpec = (key: string, value: string | number) => {
    setForm((p) => ({ ...p, specs: { ...p.specs, [key]: value } }));
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Engine</label>
        <input
          type="text"
          value={form.specs.engine}
          onChange={(e) => updateSpec("engine", e.target.value)}
          placeholder="e.g. 3.0L Twin-Turbo I6"
          className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-500 focus:outline-none"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Horsepower</label>
        <input
          type="text"
          value={form.specs.horsepower}
          onChange={(e) => updateSpec("horsepower", e.target.value)}
          placeholder="e.g. 503 hp"
          className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-500 focus:outline-none"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Transmission</label>
        <select
          value={form.specs.transmission}
          onChange={(e) => updateSpec("transmission", e.target.value)}
          className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
        >
          {TRANSMISSIONS.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Fuel Type</label>
        <select
          value={form.specs.fuel}
          onChange={(e) => updateSpec("fuel", e.target.value)}
          className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
        >
          {FUEL_TYPES.map((f) => (
            <option key={f} value={f}>{f}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Seats</label>
        <input
          type="number"
          value={form.specs.seats}
          onChange={(e) => updateSpec("seats", Number(e.target.value))}
          className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Doors</label>
        <input
          type="number"
          value={form.specs.doors}
          onChange={(e) => updateSpec("doors", Number(e.target.value))}
          className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Drive Type</label>
        <select
          value={form.specs.driveType}
          onChange={(e) => updateSpec("driveType", e.target.value)}
          className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
        >
          {DRIVE_TYPES.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Mileage</label>
        <input
          type="text"
          value={form.specs.mileage}
          onChange={(e) => updateSpec("mileage", e.target.value)}
          placeholder="e.g. 12,400 km"
          className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-500 focus:outline-none"
        />
      </div>
    </div>
  );
}

function FeaturesTab({
  form,
  setForm,
}: {
  form: AdminCar;
  setForm: React.Dispatch<React.SetStateAction<AdminCar>>;
}) {
  const toggleFeature = (feature: string) => {
    setForm((p) => ({
      ...p,
      features: p.features.includes(feature)
        ? p.features.filter((f) => f !== feature)
        : [...p.features, feature],
    }));
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
      {ALL_FEATURES.map((feature) => {
        const active = form.features.includes(feature);
        return (
          <button
            key={feature}
            onClick={() => toggleFeature(feature)}
            className={cn(
              "flex items-center gap-2 rounded-lg border px-3 py-2.5 text-xs font-medium transition-all",
              active
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
                : "border-[#2a2a2a] bg-[#0a0a0a] text-zinc-500 hover:border-[#3a3a3a] hover:text-zinc-300",
            )}
          >
            <div
              className={cn(
                "flex h-4 w-4 flex-shrink-0 items-center justify-center rounded border",
                active
                  ? "border-emerald-500 bg-emerald-500"
                  : "border-[#3a3a3a] bg-transparent",
              )}
            >
              {active && (
                <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
            {feature}
          </button>
        );
      })}
    </div>
  );
}

function ImagesTab({
  form,
  setForm,
}: {
  form: AdminCar;
  setForm: React.Dispatch<React.SetStateAction<AdminCar>>;
}) {
  const [dragOver, setDragOver] = useState(false);

  const simulateUpload = () => {
    const fakeIndex = form.images.length + 1;
    setForm((p) => ({
      ...p,
      images: [...p.images, `/cars/upload-${fakeIndex}.jpg`],
    }));
  };

  const removeImage = (index: number) => {
    setForm((p) => ({
      ...p,
      images: p.images.filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="space-y-4">
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => { e.preventDefault(); setDragOver(false); simulateUpload(); }}
        onClick={simulateUpload}
        className={cn(
          "flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-8 transition-all cursor-pointer",
          dragOver
            ? "border-emerald-500 bg-emerald-500/5"
            : "border-[#2a2a2a] bg-[#0a0a0a] hover:border-[#3a3a3a]",
        )}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1a1a1a]">
          <Upload className={cn("h-6 w-6", dragOver ? "text-emerald-400" : "text-zinc-500")} />
        </div>
        <div className="text-center">
          <p className="text-sm text-zinc-300">
            <span className="text-emerald-400 font-medium">Click to upload</span> or drag and drop
          </p>
          <p className="mt-1 text-xs text-zinc-600">PNG, JPG, WEBP up to 10MB</p>
        </div>
      </div>

      {form.images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {form.images.map((img, i) => (
            <div key={i} className="group relative overflow-hidden rounded-lg border border-[#2a2a2a] bg-[#111] aspect-[4/3]">
              <div className="flex h-full w-full items-center justify-center">
                <ImageIcon className="h-8 w-8 text-zinc-700" />
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <button
                  onClick={() => removeImage(i)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-full bg-red-500/80 text-white hover:bg-red-500"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-black/60 px-2 py-1">
                <p className="text-[10px] text-zinc-400 truncate">{img}</p>
              </div>
              {i === 0 && (
                <div className="absolute top-1.5 left-1.5">
                  <span className="px-1.5 py-0.5 text-[9px] font-bold uppercase bg-emerald-500/80 text-white rounded">
                    Primary
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function AdminCarsPage() {
  const { addToast } = useToast();
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";
  const [cars, setCars] = useState<AdminCar[]>(MOCK_CARS);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<CarStatus | "all">("all");
  const [sortBy, setSortBy] = useState<SortOption>("name-asc");
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [page, setPage] = useState(1);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingCar, setEditingCar] = useState<AdminCar | null>(null);
  const [form, setForm] = useState<AdminCar>({ ...emptyCar });
  const [formTab, setFormTab] = useState<FormTab>("basic");
  const [saving, setSaving] = useState(false);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deletingCar, setDeletingCar] = useState<AdminCar | null>(null);

  const ITEMS_PER_PAGE = 6;

  const filteredCars = useMemo(() => {
    let result = [...cars];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (c) =>
          c.brand.toLowerCase().includes(q) ||
          c.model.toLowerCase().includes(q) ||
          c.id.toLowerCase().includes(q),
      );
    }

    if (categoryFilter !== "all") {
      result = result.filter((c) => c.category === categoryFilter);
    }

    if (statusFilter !== "all") {
      result = result.filter((c) => c.status === statusFilter);
    }

    result.sort((a, b) => {
      switch (sortBy) {
        case "name-asc":
          return `${a.brand} ${a.model}`.localeCompare(`${b.brand} ${b.model}`);
        case "name-desc":
          return `${b.brand} ${b.model}`.localeCompare(`${a.brand} ${a.model}`);
        case "price-asc":
          return a.dailyPrice - b.dailyPrice;
        case "price-desc":
          return b.dailyPrice - a.dailyPrice;
        case "year-desc":
          return b.year - a.year;
        case "year-asc":
          return a.year - b.year;
        default:
          return 0;
      }
    });

    return result;
  }, [cars, search, categoryFilter, statusFilter, sortBy]);

  const totalPages = Math.ceil(filteredCars.length / ITEMS_PER_PAGE);
  const paginatedCars = filteredCars.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE,
  );

  const openAddModal = () => {
    setEditingCar(null);
    setForm({ ...emptyCar });
    setFormTab("basic");
    setModalOpen(true);
  };

  const openEditModal = (car: AdminCar) => {
    setEditingCar(car);
    setForm({ ...car });
    setFormTab("basic");
    setModalOpen(true);
    setOpenDropdown(null);
  };

  const handleSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 600));

    if (editingCar) {
      setCars((prev) =>
        prev.map((c) => (c.id === editingCar.id ? { ...form, id: editingCar.id } : c)),
      );
      addToast(`${form.brand} ${form.model} updated successfully`);
    } else {
      const newId = `CR-${String(cars.length + 1).padStart(3, "0")}`;
      setCars((prev) => [{ ...form, id: newId }, ...prev]);
      addToast(`${form.brand} ${form.model} added to fleet`);
    }

    setSaving(false);
    setModalOpen(false);
  };

  const confirmDelete = (car: AdminCar) => {
    setDeletingCar(car);
    setDeleteModalOpen(true);
    setOpenDropdown(null);
  };

  const handleDelete = () => {
    if (!deletingCar) return;
    setCars((prev) => prev.filter((c) => c.id !== deletingCar.id));
    addToast(`${deletingCar.brand} ${deletingCar.model} removed from fleet`, "info");
    setDeleteModalOpen(false);
    setDeletingCar(null);
  };

  const toggleFeatured = (carId: string) => {
    setCars((prev) =>
      prev.map((c) =>
        c.id === carId ? { ...c, featured: !c.featured } : c,
      ),
    );
  };

  return (
    <div className={`min-h-screen p-6 lg:p-8 ${isDark ? "bg-[#0a0a0a]" : "bg-gray-50"}`}>
      <div className="mx-auto max-w-[1600px] space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div>
            <h1 className={`text-2xl font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>{t.admin.carManagement}</h1>
            <p className={`mt-1 text-sm ${isDark ? "text-zinc-500" : "text-gray-500"}`}>
              {t.admin.fleetManage}
            </p>
          </div>
          <button
            onClick={openAddModal}
            className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-500"
          >
            <Plus className="h-4 w-4" />
            {t.admin.addNewCar}
          </button>
        </motion.div>

        {/* Toolbar */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="rounded-xl border border-[#2a2a2a] bg-[#111] p-4"
        >
          <div className="flex flex-col lg:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-600" />
              <input
                type="text"
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                placeholder="Search by name, brand, or ID..."
                className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] pl-9 pr-3 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-500 focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <div className="relative">
                <select
                  value={categoryFilter}
                  onChange={(e) => { setCategoryFilter(e.target.value); setPage(1); }}
                  className="appearance-none rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] pl-3 pr-8 py-2.5 text-sm text-zinc-300 focus:border-emerald-500 focus:outline-none"
                >
                  <option value="all">All Categories</option>
                  {CATEGORIES.map((c) => (
                    <option key={c.slug} value={c.name}>{c.name}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-600 pointer-events-none" />
              </div>

              <div className="relative">
                <select
                  value={statusFilter}
                  onChange={(e) => { setStatusFilter(e.target.value as CarStatus | "all"); setPage(1); }}
                  className="appearance-none rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] pl-3 pr-8 py-2.5 text-sm text-zinc-300 focus:border-emerald-500 focus:outline-none"
                >
                  <option value="all">All Status</option>
                  <option value="available">Available</option>
                  <option value="rented">Rented</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="archived">Archived</option>
                </select>
                <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-600 pointer-events-none" />
              </div>

              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="appearance-none rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] pl-3 pr-8 py-2.5 text-sm text-zinc-300 focus:border-emerald-500 focus:outline-none"
                >
                  <option value="name-asc">Name (A-Z)</option>
                  <option value="name-desc">Name (Z-A)</option>
                  <option value="price-asc">Price (Low to High)</option>
                  <option value="price-desc">Price (High to Low)</option>
                  <option value="year-desc">Year (Newest)</option>
                  <option value="year-asc">Year (Oldest)</option>
                </select>
                <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-600 pointer-events-none" />
              </div>

              <div className="flex rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-0.5">
                <button
                  onClick={() => setViewMode("list")}
                  className={cn(
                    "rounded-md px-3 py-2 text-xs font-medium transition-all",
                    viewMode === "list"
                      ? "bg-[#4B5320] text-white"
                      : "text-zinc-500 hover:text-zinc-300",
                  )}
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
                <button
                  onClick={() => setViewMode("grid")}
                  className={cn(
                    "rounded-md px-3 py-2 text-xs font-medium transition-all",
                    viewMode === "grid"
                      ? "bg-[#4B5320] text-white"
                      : "text-zinc-500 hover:text-zinc-300",
                  )}
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* List View */}
        {viewMode === "list" && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="rounded-xl border border-[#2a2a2a] bg-[#111]"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#2a2a2a]">
                    {["Car", "Year", "Category", "Daily Price", "Status", "Featured", ""].map(
                      (h) => (
                        <th
                          key={h}
                          className="px-5 py-3.5 text-left text-[10px] font-semibold uppercase tracking-wider text-zinc-600"
                        >
                          {h}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence>
                    {paginatedCars.map((car, i) => (
                      <motion.tr
                        key={car.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25, delay: i * 0.03 }}
                        className="border-b border-[#2a2a2a]/50 transition-colors hover:bg-[#0e0e0e]"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-lg border border-[#2a2a2a] bg-[#0a0a0a]">
                              <Car className="h-6 w-6 text-zinc-700" />
                            </div>
                            <div>
                              <p className="text-xs font-medium text-white">
                                {car.brand} {car.model}
                              </p>
                              <p className="text-[10px] text-zinc-600 font-mono">{car.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 text-xs text-zinc-400">
                          {car.year}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4">
                          <span className="inline-flex items-center rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-0.5 text-[10px] font-medium text-emerald-400">
                            {car.category}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 text-xs font-medium text-white">
                          {formatPrice(car.dailyPrice)}
                          <span className="text-zinc-600 font-normal">/day</span>
                        </td>
                        <td className="whitespace-nowrap px-5 py-4">
                          <span
                            className={cn(
                              "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-medium",
                              STATUS_STYLES[car.status],
                            )}
                          >
                            {STATUS_LABELS[car.status]}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-5 py-4">
                          <button
                            onClick={() => toggleFeatured(car.id)}
                            className="transition-colors"
                          >
                            <Star
                              className={cn(
                                "h-4 w-4",
                                car.featured
                                  ? "fill-amber-400 text-amber-400"
                                  : "text-zinc-600 hover:text-zinc-400",
                              )}
                            />
                          </button>
                        </td>
                        <td className="whitespace-nowrap px-5 py-4">
                          <div className="relative">
                            <button
                              onClick={() =>
                                setOpenDropdown(openDropdown === car.id ? null : car.id)
                              }
                              className="rounded-md border border-[#2a2a2a] bg-[#0a0a0a] p-1.5 text-zinc-500 transition-colors hover:border-[#4B5320]/40 hover:text-white"
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </button>
                            {openDropdown === car.id && (
                              <>
                                <div
                                  className="fixed inset-0 z-10"
                                  onClick={() => setOpenDropdown(null)}
                                />
                                <motion.div
                                  initial={{ opacity: 0, scale: 0.95 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  className="absolute right-0 top-full z-20 mt-1 w-40 rounded-lg border border-[#2a2a2a] bg-[#111] py-1 shadow-xl"
                                >
                                  <button
                                    onClick={() => openEditModal(car)}
                                    className="flex w-full items-center gap-2 px-3 py-2 text-xs text-zinc-300 hover:bg-[#1a1a1a]"
                                  >
                                    <Edit className="h-3.5 w-3.5" />
                                    Edit
                                  </button>
                                  <button
                                    onClick={() => setOpenDropdown(null)}
                                    className="flex w-full items-center gap-2 px-3 py-2 text-xs text-zinc-300 hover:bg-[#1a1a1a]"
                                  >
                                    <Eye className="h-3.5 w-3.5" />
                                    View Details
                                  </button>
                                  <button
                                    onClick={() => {
                                      setCars((prev) =>
                                        prev.map((c) =>
                                          c.id === car.id
                                            ? { ...c, status: c.status === "archived" ? ("available" as CarStatus) : ("archived" as CarStatus) }
                                            : c,
                                        ),
                                      );
                                      setOpenDropdown(null);
                                      addToast(
                                        car.status === "archived"
                                          ? `${car.brand} ${car.model} restored`
                                          : `${car.brand} ${car.model} archived`,
                                        "info",
                                      );
                                    }}
                                    className="flex w-full items-center gap-2 px-3 py-2 text-xs text-zinc-300 hover:bg-[#1a1a1a]"
                                  >
                                    <Filter className="h-3.5 w-3.5" />
                                    {car.status === "archived" ? "Restore" : "Archive"}
                                  </button>
                                  <div className="my-1 border-t border-[#2a2a2a]" />
                                  <button
                                    onClick={() => confirmDelete(car)}
                                    className="flex w-full items-center gap-2 px-3 py-2 text-xs text-red-400 hover:bg-red-500/5"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                    Delete
                                  </button>
                                </motion.div>
                              </>
                            )}
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
            {paginatedCars.length === 0 && (
              <div className="flex flex-col items-center justify-center py-16">
                <Car className="h-12 w-12 text-zinc-700 mb-3" />
                <p className="text-sm text-zinc-500">No cars found</p>
                <p className="text-xs text-zinc-600 mt-1">Try adjusting your filters</p>
              </div>
            )}
          </motion.div>
        )}

        {/* Grid View */}
        {viewMode === "grid" && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            <AnimatePresence>
              {paginatedCars.map((car, i) => (
                <motion.div
                  key={car.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                  className="group rounded-xl border border-[#2a2a2a] bg-[#111] overflow-hidden transition-colors hover:border-[#4B5320]/30"
                >
                  <div className="relative aspect-[16/10] bg-[#0a0a0a] flex items-center justify-center">
                    <Car className="h-16 w-16 text-zinc-800" />
                    <div className="absolute top-3 left-3 flex gap-2">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium",
                          STATUS_STYLES[car.status],
                        )}
                      >
                        {STATUS_LABELS[car.status]}
                      </span>
                      {car.featured && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/20 bg-amber-400/10 px-2 py-0.5 text-[10px] font-medium text-amber-400">
                          <Star className="h-2.5 w-2.5 fill-amber-400" />
                          Featured
                        </span>
                      )}
                    </div>
                    <div className="absolute top-3 right-3">
                      <button
                        onClick={() => toggleFeatured(car.id)}
                        className="rounded-full bg-black/50 p-1.5 backdrop-blur-sm transition-colors hover:bg-black/70"
                      >
                        <Star
                          className={cn(
                            "h-3.5 w-3.5",
                            car.featured
                              ? "fill-amber-400 text-amber-400"
                              : "text-zinc-400",
                          )}
                        />
                      </button>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs text-zinc-500">{car.brand}</p>
                        <h3 className="text-sm font-semibold text-white">{car.model}</h3>
                      </div>
                      <span className="text-[10px] text-zinc-600">{car.year}</span>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <span className="inline-flex items-center rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-0.5 text-[10px] font-medium text-emerald-400">
                        {car.category}
                      </span>
                      <p className="text-sm font-bold text-white">
                        {formatPrice(car.dailyPrice)}
                        <span className="text-[10px] font-normal text-zinc-600">/day</span>
                      </p>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <button
                        onClick={() => openEditModal(car)}
                        className="flex-1 flex items-center justify-center gap-1.5 rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] py-2 text-xs text-zinc-400 transition-colors hover:border-[#4B5320]/40 hover:text-white"
                      >
                        <Edit className="h-3 w-3" />
                        Edit
                      </button>
                      <button
                        onClick={() => confirmDelete(car)}
                        className="flex items-center justify-center rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2 text-xs text-zinc-500 transition-colors hover:border-red-500/30 hover:text-red-400"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {paginatedCars.length === 0 && (
              <div className="col-span-full flex flex-col items-center justify-center py-16">
                <Car className="h-12 w-12 text-zinc-700 mb-3" />
                <p className="text-sm text-zinc-500">No cars found</p>
                <p className="text-xs text-zinc-600 mt-1">Try adjusting your filters</p>
              </div>
            )}
          </motion.div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="flex items-center justify-between"
          >
            <p className="text-xs text-zinc-600">
              Showing {(page - 1) * ITEMS_PER_PAGE + 1}
              {" - "}
              {Math.min(page * ITEMS_PER_PAGE, filteredCars.length)} of{" "}
              {filteredCars.length} cars
            </p>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2 text-xs text-zinc-400 transition-colors hover:border-[#4B5320]/40 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Prev
              </button>
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={cn(
                    "h-9 w-9 rounded-lg text-xs font-medium transition-all",
                    page === i + 1
                      ? "bg-[#4B5320] text-white"
                      : "border border-[#2a2a2a] bg-[#0a0a0a] text-zinc-500 hover:border-[#4B5320]/40 hover:text-white",
                  )}
                >
                  {i + 1}
                </button>
              ))}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2 text-xs text-zinc-400 transition-colors hover:border-[#4B5320]/40 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </motion.div>
        )}

        {/* Add / Edit Modal */}
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editingCar ? `Edit ${editingCar.brand} ${editingCar.model}` : "Add New Car"}
          size="xl"
        >
          <div className="space-y-4">
            <CarFormTabs activeTab={formTab} onTabChange={setFormTab} />

            <div className="min-h-[320px] py-2">
              {formTab === "basic" && <BasicTab form={form} setForm={setForm} />}
              {formTab === "pricing" && <PricingTab form={form} setForm={setForm} />}
              {formTab === "specs" && <SpecsTab form={form} setForm={setForm} />}
              {formTab === "features" && <FeaturesTab form={form} setForm={setForm} />}
              {formTab === "images" && <ImagesTab form={form} setForm={setForm} />}
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-[#2a2a2a] pt-4">
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-4 py-2.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving || !form.brand || !form.model}
                className="flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                {editingCar ? "Save Changes" : "Add Car"}
              </button>
            </div>
          </div>
        </Modal>

        {/* Delete Confirmation Modal */}
        <Modal
          isOpen={deleteModalOpen}
          onClose={() => { setDeleteModalOpen(false); setDeletingCar(null); }}
          title="Delete Car"
          size="sm"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-center h-14 w-14 rounded-full bg-red-500/10 mx-auto">
              <Trash2 className="h-6 w-6 text-red-400" />
            </div>
            <div className="text-center">
              <p className="text-sm text-zinc-300">
                Are you sure you want to delete{" "}
                <span className="font-semibold text-white">
                  {deletingCar?.brand} {deletingCar?.model}
                </span>
                ?
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                This action cannot be undone. The car will be permanently removed from your fleet.
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => { setDeleteModalOpen(false); setDeletingCar(null); }}
                className="flex-1 rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] py-2.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 rounded-lg bg-red-600 py-2.5 text-xs font-medium text-white transition-colors hover:bg-red-500"
              >
                Delete
              </button>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
}

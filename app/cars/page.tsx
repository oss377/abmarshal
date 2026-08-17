"use client";

import { useState, useMemo, useCallback } from "react";
import Link from "next/link";
import {
  SlidersHorizontal,
  Search,
  ChevronDown,
  X,
  Filter,
  Car,
} from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import { CATEGORIES, BRANDS, LOCATIONS } from "@/lib/constants";
import CarCard from "@/components/car-card";
import { CarCardSkeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

const MOCK_CARS = [
  {
    id: "1",
    slug: "bmw-m4-competition-2024",
    brand: { name: "BMW" },
    brandName: "BMW",
    model: "M4 Competition",
    year: 2024,
    dailyPrice: 1200,
    category: { name: "Sports" },
    categoryName: "Sports",
    transmission: "Automatic",
    fuelType: "Petrol",
    seats: 4,
    horsepower: 503,
    featured: true,
    isFeatured: true,
    mainImage: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80",
  },
  {
    id: "2",
    slug: "mercedes-benz-gle-53-2024",
    brand: { name: "Mercedes-Benz" },
    brandName: "Mercedes-Benz",
    model: "GLE 53 AMG",
    year: 2024,
    dailyPrice: 1500,
    category: { name: "SUV" },
    categoryName: "SUV",
    transmission: "Automatic",
    fuelType: "Petrol",
    seats: 5,
    horsepower: 429,
    featured: true,
    isFeatured: true,
    mainImage: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=800&q=80",
  },
  {
    id: "3",
    slug: "porsche-911-carrera-2024",
    brand: { name: "Porsche" },
    brandName: "Porsche",
    model: "911 Carrera S",
    year: 2024,
    dailyPrice: 2200,
    category: { name: "Sports" },
    categoryName: "Sports",
    transmission: "Automatic",
    fuelType: "Petrol",
    seats: 2,
    horsepower: 443,
    featured: false,
    isFeatured: false,
    mainImage: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&q=80",
  },
  {
    id: "4",
    slug: "lamborghini-huracan-evo-2024",
    brand: { name: "Lamborghini" },
    brandName: "Lamborghini",
    model: "Huracán EVO",
    year: 2024,
    dailyPrice: 4500,
    category: { name: "Supercar" },
    categoryName: "Supercar",
    transmission: "Automatic",
    fuelType: "Petrol",
    seats: 2,
    horsepower: 640,
    luxury: true,
    isLuxury: true,
    featured: true,
    isFeatured: true,
    mainImage: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80",
  },
  {
    id: "5",
    slug: "range-rover-vogue-2024",
    brand: { name: "Range Rover" },
    brandName: "Range Rover",
    model: "Vogue Autobiography",
    year: 2024,
    dailyPrice: 2800,
    category: { name: "Luxury" },
    categoryName: "Luxury",
    transmission: "Automatic",
    fuelType: "Petrol",
    seats: 5,
    horsepower: 523,
    luxury: true,
    isLuxury: true,
    featured: false,
    isFeatured: false,
    mainImage: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=800&q=80",
  },
  {
    id: "6",
    slug: "tesla-model-s-plaid-2024",
    brand: { name: "Tesla" },
    brandName: "Tesla",
    model: "Model S Plaid",
    year: 2024,
    dailyPrice: 1800,
    category: { name: "Sedan" },
    categoryName: "Sedan",
    transmission: "Automatic",
    fuelType: "Electric",
    seats: 5,
    horsepower: 1020,
    featured: false,
    isFeatured: false,
    mainImage: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80",
  },
  {
    id: "7",
    slug: "rolls-royce-ghost-2024",
    brand: { name: "Rolls-Royce" },
    brandName: "Rolls-Royce",
    model: "Ghost Extended",
    year: 2024,
    dailyPrice: 6500,
    category: { name: "Luxury" },
    categoryName: "Luxury",
    transmission: "Automatic",
    fuelType: "Petrol",
    seats: 5,
    horsepower: 563,
    luxury: true,
    isLuxury: true,
    featured: true,
    isFeatured: true,
    mainImage: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=800&q=80",
  },
  {
    id: "8",
    slug: "toyota-land-cruiser-2024",
    brand: { name: "Toyota" },
    brandName: "Toyota",
    model: "Land Cruiser VX",
    year: 2024,
    dailyPrice: 800,
    category: { name: "SUV" },
    categoryName: "SUV",
    transmission: "Automatic",
    fuelType: "Petrol",
    seats: 7,
    horsepower: 409,
    featured: false,
    isFeatured: false,
    mainImage: "https://images.unsplash.com/photo-1594611396067-81f1e15e78ea?w=800&q=80",
  },
  {
    id: "9",
    slug: "bmw-x7-m60i-2024",
    brand: { name: "BMW" },
    brandName: "BMW",
    model: "X7 M60i",
    year: 2024,
    dailyPrice: 1800,
    category: { name: "7-Seater" },
    categoryName: "7-Seater",
    transmission: "Automatic",
    fuelType: "Petrol",
    seats: 7,
    horsepower: 523,
    featured: false,
    isFeatured: false,
    mainImage: "https://images.unsplash.com/photo-1656468014549-3b7eee1aee1e?w=800&q=80",
  },
  {
    id: "10",
    slug: "mercedes-amg-gt-2024",
    brand: { name: "Mercedes-Benz" },
    brandName: "Mercedes-Benz",
    model: "AMG GT 63 S",
    year: 2024,
    dailyPrice: 3200,
    category: { name: "Sports" },
    categoryName: "Sports",
    transmission: "Automatic",
    fuelType: "Petrol",
    seats: 4,
    horsepower: 630,
    featured: false,
    isFeatured: false,
    mainImage: "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=800&q=80",
  },
];

const ITEMS_PER_PAGE = 9;

interface FilterState {
  search: string;
  category: string;
  brand: string;
  transmission: string;
  priceMin: string;
  priceMax: string;
  sort: string;
}

export default function CarsPage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { t } = useI18n();

  const SORT_OPTIONS = useMemo(() => [
    { label: t.carsPage.sortFeatured, value: "featured" },
    { label: t.carsPage.sortPriceAsc, value: "price-asc" },
    { label: t.carsPage.sortPriceDesc, value: "price-desc" },
    { label: t.carsPage.sortYearDesc, value: "year-desc" },
    { label: t.carsPage.sortNameAsc, value: "name-asc" },
  ], [t]);

  const [filters, setFilters] = useState<FilterState>({
    search: "",
    category: "",
    brand: "",
    transmission: "",
    priceMin: "",
    priceMax: "",
    sort: "featured",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const updateFilter = useCallback((key: keyof FilterState, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({
      search: "",
      category: "",
      brand: "",
      transmission: "",
      priceMin: "",
      priceMax: "",
      sort: "featured",
    });
    setCurrentPage(1);
  }, []);

  const hasActiveFilters = useMemo(
    () =>
      filters.search !== "" ||
      filters.category !== "" ||
      filters.brand !== "" ||
      filters.transmission !== "" ||
      filters.priceMin !== "" ||
      filters.priceMax !== "",
    [filters]
  );

  const filteredCars = useMemo(() => {
    let result = [...MOCK_CARS];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (car) =>
          `${car.brandName} ${car.model}`.toLowerCase().includes(q) ||
          car.categoryName.toLowerCase().includes(q)
      );
    }

    if (filters.category) {
      result = result.filter(
        (car) => car.categoryName.toLowerCase() === filters.category.toLowerCase()
      );
    }

    if (filters.brand) {
      result = result.filter(
        (car) => car.brandName.toLowerCase() === filters.brand.toLowerCase()
      );
    }

    if (filters.transmission) {
      result = result.filter(
        (car) =>
          car.transmission.toLowerCase() === filters.transmission.toLowerCase()
      );
    }

    if (filters.priceMin) {
      const min = parseInt(filters.priceMin, 10);
      if (!isNaN(min)) result = result.filter((car) => car.dailyPrice >= min);
    }

    if (filters.priceMax) {
      const max = parseInt(filters.priceMax, 10);
      if (!isNaN(max)) result = result.filter((car) => car.dailyPrice <= max);
    }

    switch (filters.sort) {
      case "price-asc":
        result.sort((a, b) => a.dailyPrice - b.dailyPrice);
        break;
      case "price-desc":
        result.sort((a, b) => b.dailyPrice - a.dailyPrice);
        break;
      case "year-desc":
        result.sort((a, b) => b.year - a.year);
        break;
      case "name-asc":
        result.sort((a, b) =>
          `${a.brandName} ${a.model}`.localeCompare(`${b.brandName} ${b.model}`)
        );
        break;
      case "featured":
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return result;
  }, [filters]);

  const totalPages = Math.ceil(filteredCars.length / ITEMS_PER_PAGE);
  const paginatedCars = filteredCars.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const FilterPanel = ({ compact = false }: { compact?: boolean }) => (
    <div className={cn("space-y-4", compact && "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:block lg:space-y-4")}>
      {/* Category */}
      <div>
        <label className={cn("mb-1.5 block text-xs font-medium uppercase tracking-wider", isDark ? "text-gray-400" : "text-gray-500")}>
          {t.carsPage.allCategories.replace("All ", "")}
        </label>
        <div className="relative">
          <select
            value={filters.category}
            onChange={(e) => updateFilter("category", e.target.value)}
            className={cn(
              "w-full appearance-none rounded-lg border px-3 py-2.5 pr-8 text-sm transition-colors",
              isDark ? "border-[#2a2a2a] bg-[#111111] text-gray-200" : "border-gray-200 bg-white text-gray-800",
              "focus:border-[#4B5320] focus:outline-none focus:ring-1 focus:ring-[#4B5320]/40"
            )}
          >
            <option value="">{t.carsPage.allCategories}</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.slug} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
          <ChevronDown className={cn("pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2", isDark ? "text-gray-500" : "text-gray-400")} />
        </div>
      </div>

      {/* Brand */}
      <div>
        <label className={cn("mb-1.5 block text-xs font-medium uppercase tracking-wider", isDark ? "text-gray-400" : "text-gray-500")}>
          {t.carsPage.allBrands.replace("All ", "")}
        </label>
        <div className="relative">
          <select
            value={filters.brand}
            onChange={(e) => updateFilter("brand", e.target.value)}
            className={cn(
              "w-full appearance-none rounded-lg border px-3 py-2.5 pr-8 text-sm transition-colors",
              isDark ? "border-[#2a2a2a] bg-[#111111] text-gray-200" : "border-gray-200 bg-white text-gray-800",
              "focus:border-[#4B5320] focus:outline-none focus:ring-1 focus:ring-[#4B5320]/40"
            )}
          >
            <option value="">{t.carsPage.allBrands}</option>
            {BRANDS.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
          <ChevronDown className={cn("pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2", isDark ? "text-gray-500" : "text-gray-400")} />
        </div>
      </div>

      {/* Transmission */}
      <div>
        <label className={cn("mb-1.5 block text-xs font-medium uppercase tracking-wider", isDark ? "text-gray-400" : "text-gray-500")}>
          {t.carsPage.allTransmissions.replace("All ", "")}
        </label>
        <div className="relative">
          <select
            value={filters.transmission}
            onChange={(e) => updateFilter("transmission", e.target.value)}
            className={cn(
              "w-full appearance-none rounded-lg border px-3 py-2.5 pr-8 text-sm transition-colors",
              isDark ? "border-[#2a2a2a] bg-[#111111] text-gray-200" : "border-gray-200 bg-white text-gray-800",
              "focus:border-[#4B5320] focus:outline-none focus:ring-1 focus:ring-[#4B5320]/40"
            )}
          >
            <option value="">{t.carsPage.allTransmissions}</option>
            <option value="Automatic">Automatic</option>
            <option value="Manual">Manual</option>
          </select>
          <ChevronDown className={cn("pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2", isDark ? "text-gray-500" : "text-gray-400")} />
        </div>
      </div>

      {/* Price Range */}
      <div>
        <label className={cn("mb-1.5 block text-xs font-medium uppercase tracking-wider", isDark ? "text-gray-400" : "text-gray-500")}>
          {t.carsPage.priceRange}
        </label>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder={t.carsPage.min}
            value={filters.priceMin}
            onChange={(e) => updateFilter("priceMin", e.target.value)}
            className={cn(
              "w-full rounded-lg border px-3 py-2.5 text-sm transition-colors",
              isDark ? "border-[#2a2a2a] bg-[#111111] text-gray-200 placeholder:text-gray-600" : "border-gray-200 bg-white text-gray-800 placeholder:text-gray-400",
              "focus:border-[#4B5320] focus:outline-none focus:ring-1 focus:ring-[#4B5320]/40"
            )}
          />
          <input
            type="number"
            placeholder={t.carsPage.max}
            value={filters.priceMax}
            onChange={(e) => updateFilter("priceMax", e.target.value)}
            className={cn(
              "w-full rounded-lg border px-3 py-2.5 text-sm transition-colors",
              isDark ? "border-[#2a2a2a] bg-[#111111] text-gray-200 placeholder:text-gray-600" : "border-gray-200 bg-white text-gray-800 placeholder:text-gray-400",
              "focus:border-[#4B5320] focus:outline-none focus:ring-1 focus:ring-[#4B5320]/40"
            )}
          />
        </div>
      </div>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <button
          onClick={clearFilters}
          className={cn(
            "w-full rounded-lg border border-[#4B5320]/40 px-4 py-2.5 text-sm font-medium text-[#4B5320]",
            "hover:bg-[#4B5320]/10 transition-colors"
          )}
        >
          <X className="mr-1.5 inline h-3.5 w-3.5" />
          {t.carsPage.clearFilters}
        </button>
      )}
    </div>
  );

  return (
    <div className={cn("min-h-screen transition-colors", isDark ? "bg-[#0a0a0a]" : "bg-[#f8f9fa]")}>
      {/* Header */}
      <div className={cn("border-b transition-colors", isDark ? "border-[#1a1a1a] bg-[#0d0d0d]" : "border-gray-200 bg-[#f0f1f3]")}>
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className={cn("mb-4 flex items-center gap-2 text-sm", isDark ? "text-gray-500" : "text-gray-400")}>
            <Link href="/" className={cn("transition-colors", isDark ? "hover:text-gray-300" : "hover:text-gray-600")}>
              {t.carsPage.breadcrumbHome}
            </Link>
            <span>/</span>
            <span className={cn(isDark ? "text-gray-300" : "text-gray-600")}>{t.carsPage.breadcrumbFleet}</span>
          </nav>

          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className={cn("text-3xl font-bold tracking-tight sm:text-4xl", isDark ? "text-white" : "text-gray-900")}>
                {t.carsPage.fleetTitle}
              </h1>
              <p className={cn("mt-2 max-w-2xl", isDark ? "text-gray-400" : "text-gray-500")}>
                {t.carsPage.fleetSubtitle}
              </p>
            </div>
            <div className="hidden rounded-xl bg-[#4B5320]/10 p-4 sm:block">
              <Car className="h-8 w-8 text-[#4B5320]" />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Mobile filter toggle */}
        <div className="mb-6 flex items-center justify-between gap-3 lg:hidden">
          <div className="relative flex-1">
            <Search className={cn("absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2", isDark ? "text-gray-500" : "text-gray-400")} />
            <input
              type="text"
              placeholder={t.carsPage.searchPlaceholder}
              value={filters.search}
              onChange={(e) => updateFilter("search", e.target.value)}
              className={cn(
                "w-full rounded-lg border py-2.5 pl-10 pr-4 text-sm transition-colors",
                isDark ? "border-[#2a2a2a] bg-[#111111] text-gray-200 placeholder:text-gray-600" : "border-gray-200 bg-white text-gray-800 placeholder:text-gray-400",
                "focus:border-[#4B5320] focus:outline-none focus:ring-1 focus:ring-[#4B5320]/40"
              )}
            />
          </div>
          <button
            onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
            className={cn(
              "inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors",
              mobileFiltersOpen
                ? "border-[#4B5320] bg-[#4B5320]/10 text-[#4B5320]"
                : isDark ? "border-[#2a2a2a] bg-[#111111] text-gray-300 hover:border-[#3a3a3a]" : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
            )}
          >
            <Filter className="h-4 w-4" />
            {t.carsPage.filters}
            {hasActiveFilters && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#4B5320] text-[10px] font-bold text-white">
                !
              </span>
            )}
          </button>
        </div>

        {/* Mobile filter panel */}
        {mobileFiltersOpen && (
          <div className={cn("mb-6 rounded-xl border p-4 lg:hidden", isDark ? "border-[#2a2a2a] bg-[#111111]" : "border-gray-200 bg-white")}>
            <FilterPanel compact />
          </div>
        )}

        <div className="flex gap-8">
          {/* Desktop sidebar */}
          <aside className="hidden w-64 shrink-0 lg:block">
            <div className="sticky top-24 space-y-6">
              {/* Search */}
              <div>
                <label className={cn("mb-1.5 block text-xs font-medium uppercase tracking-wider", isDark ? "text-gray-400" : "text-gray-500")}>
                  {t.carsPage.searchPlaceholder.replace("...", "")}
                </label>
                <div className="relative">
                  <Search className={cn("absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2", isDark ? "text-gray-500" : "text-gray-400")} />
                  <input
                    type="text"
                    placeholder={t.carsPage.searchPlaceholder}
                    value={filters.search}
                    onChange={(e) => updateFilter("search", e.target.value)}
                    className={cn(
                      "w-full rounded-lg border py-2.5 pl-10 pr-4 text-sm transition-colors",
                      isDark ? "border-[#2a2a2a] bg-[#111111] text-gray-200 placeholder:text-gray-600" : "border-gray-200 bg-white text-gray-800 placeholder:text-gray-400",
                      "focus:border-[#4B5320] focus:outline-none focus:ring-1 focus:ring-[#4B5320]/40"
                    )}
                  />
                </div>
              </div>

              <FilterPanel />

              {/* Active filters */}
              {hasActiveFilters && (
                <div className={cn("rounded-xl border p-4", isDark ? "border-[#2a2a2a] bg-[#111111]" : "border-gray-200 bg-white")}>
                  <h4 className={cn("mb-3 text-xs font-medium uppercase tracking-wider", isDark ? "text-gray-400" : "text-gray-500")}>
                    {t.carsPage.activeFilters}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {filters.search && (
                      <FilterChip
                        label={`"${filters.search}"`}
                        onRemove={() => updateFilter("search", "")}
                      />
                    )}
                    {filters.category && (
                      <FilterChip
                        label={filters.category}
                        onRemove={() => updateFilter("category", "")}
                      />
                    )}
                    {filters.brand && (
                      <FilterChip
                        label={filters.brand}
                        onRemove={() => updateFilter("brand", "")}
                      />
                    )}
                    {filters.transmission && (
                      <FilterChip
                        label={filters.transmission}
                        onRemove={() => updateFilter("transmission", "")}
                      />
                    )}
                    {filters.priceMin && (
                      <FilterChip
                        label={`${t.carsPage.min} ${formatPrice(Number(filters.priceMin))}`}
                        onRemove={() => updateFilter("priceMin", "")}
                      />
                    )}
                    {filters.priceMax && (
                      <FilterChip
                        label={`${t.carsPage.max} ${formatPrice(Number(filters.priceMax))}`}
                        onRemove={() => updateFilter("priceMax", "")}
                      />
                    )}
                  </div>
                </div>
              )}
            </div>
          </aside>

          {/* Main content */}
          <div className="min-w-0 flex-1">
            {/* Toolbar */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <p className={cn("text-sm", isDark ? "text-gray-400" : "text-gray-500")}>
                {t.carsPage.showing}{" "}
                <span className={cn("font-semibold", isDark ? "text-white" : "text-gray-900")}>
                  {filteredCars.length}
                </span>{" "}
                {filteredCars.length === 1 ? t.carsPage.vehicle : t.carsPage.vehicles}
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="ml-2 text-[#4B5320] hover:underline"
                  >
                    ({t.carsPage.clearAll})
                  </button>
                )}
              </p>

              <div className="relative">
                <select
                  value={filters.sort}
                  onChange={(e) => updateFilter("sort", e.target.value)}
                  className={cn(
                    "appearance-none rounded-lg border px-4 py-2 pr-8 text-sm transition-colors",
                    isDark ? "border-[#2a2a2a] bg-[#111111] text-gray-200" : "border-gray-200 bg-white text-gray-800",
                    "focus:border-[#4B5320] focus:outline-none focus:ring-1 focus:ring-[#4B5320]/40"
                  )}
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className={cn("pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2", isDark ? "text-gray-500" : "text-gray-400")} />
              </div>
            </div>

            {/* Car grid */}
            {paginatedCars.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {paginatedCars.map((car) => (
                  <CarCard key={car.id} car={car} />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={<Car className="h-10 w-10" />}
                title={t.carsPage.noResults}
                description={t.carsPage.noResultsDesc}
                actionLabel={t.carsPage.clearFilters}
                onAction={clearFilters}
              />
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-2">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className={cn(
                    "rounded-lg border px-3 py-2 text-sm font-medium transition-colors",
                    currentPage === 1
                      ? isDark ? "cursor-not-allowed border-[#1a1a1a] text-gray-600" : "cursor-not-allowed border-gray-200 text-gray-400"
                      : isDark ? "border-[#2a2a2a] text-gray-300 hover:border-[#4B5320] hover:text-white" : "border-gray-200 text-gray-600 hover:border-[#4B5320] hover:text-gray-900"
                  )}
                >
                  {t.carsPage.previous}
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-lg text-sm font-medium transition-colors",
                        page === currentPage
                          ? "bg-[#4B5320] text-white shadow-lg shadow-[#4B5320]/20"
                          : isDark ? "border border-[#2a2a2a] text-gray-400 hover:border-[#4B5320] hover:text-white" : "border border-gray-200 text-gray-500 hover:border-[#4B5320] hover:text-gray-900"
                      )}
                    >
                      {page}
                    </button>
                  )
                )}
                <button
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  disabled={currentPage === totalPages}
                  className={cn(
                    "rounded-lg border px-3 py-2 text-sm font-medium transition-colors",
                    currentPage === totalPages
                      ? isDark ? "cursor-not-allowed border-[#1a1a1a] text-gray-600" : "cursor-not-allowed border-gray-200 text-gray-400"
                      : isDark ? "border-[#2a2a2a] text-gray-300 hover:border-[#4B5320] hover:text-white" : "border-gray-200 text-gray-600 hover:border-[#4B5320] hover:text-gray-900"
                  )}
                >
                  {t.carsPage.next}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterChip({
  label,
  onRemove,
}: {
  label: string;
  onRemove: () => void;
}) {
  return (
    <span className="inline-flex items-center gap-1 rounded-md bg-[#4B5320]/15 px-2.5 py-1 text-xs font-medium text-[#4B5320]">
      {label}
      <button
        onClick={onRemove}
        className="ml-0.5 rounded p-0.5 transition-colors hover:bg-[#4B5320]/20"
      >
        <X className="h-3 w-3" />
      </button>
    </span>
  );
}

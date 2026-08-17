"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Plus,
  Tag,
  Edit,
  Trash2,
  MoreHorizontal,
  Percent,
  DollarSign,
  Calendar,
  Users,
  Loader2,
  X,
  Check,
} from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";
import { Modal } from "@/components/ui/modal";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

type PromoStatus = "Active" | "Expired" | "Inactive";
type DiscountType = "percentage" | "fixed";

interface Promotion {
  id: string;
  code: string;
  description: string;
  discountType: DiscountType;
  discountValue: number;
  minDays: number;
  maxDiscount: number | null;
  startDate: string;
  endDate: string;
  usageLimit: number;
  usageCount: number;
  active: boolean;
}

const defaultPromotions: Promotion[] = [
  {
    id: "PROMO-001",
    code: "FIRST10",
    description: "10% off your first rental booking",
    discountType: "percentage",
    discountValue: 10,
    minDays: 2,
    maxDiscount: 500,
    startDate: "2026-01-01",
    endDate: "2026-06-30",
    usageLimit: 100,
    usageCount: 45,
    active: true,
  },
  {
    id: "PROMO-002",
    code: "WELCOME50",
    description: "AED 50 off for new customers",
    discountType: "fixed",
    discountValue: 50,
    minDays: 3,
    maxDiscount: null,
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    usageLimit: 50,
    usageCount: 23,
    active: true,
  },
  {
    id: "PROMO-003",
    code: "SUMMER2026",
    description: "20% off summer season rentals",
    discountType: "percentage",
    discountValue: 20,
    minDays: 5,
    maxDiscount: 1000,
    startDate: "2026-05-01",
    endDate: "2026-08-31",
    usageLimit: 200,
    usageCount: 156,
    active: true,
  },
  {
    id: "PROMO-004",
    code: "VIP30",
    description: "30% off for VIP members on weekly rentals",
    discountType: "percentage",
    discountValue: 30,
    minDays: 7,
    maxDiscount: 2000,
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    usageLimit: 50,
    usageCount: 12,
    active: true,
  },
];

const emptyForm: Omit<Promotion, "id" | "usageCount"> = {
  code: "",
  description: "",
  discountType: "percentage",
  discountValue: 10,
  minDays: 1,
  maxDiscount: null,
  startDate: "",
  endDate: "",
  usageLimit: 100,
  active: true,
};

function getPromoStatus(p: Promotion): PromoStatus {
  if (!p.active) return "Inactive";
  if (new Date(p.endDate) < new Date()) return "Expired";
  return "Active";
}

const statusStyles: Record<PromoStatus, string> = {
  Active: "bg-emerald-400/10 text-emerald-400 border-emerald-400/20",
  Expired: "bg-rose-400/10 text-rose-400 border-rose-400/20",
  Inactive: "bg-zinc-400/10 text-zinc-400 border-zinc-400/20",
};

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export default function PromotionManagementPage() {
  const { addToast } = useToast();
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";
  const [promotions, setPromotions] = useState<Promotion[]>(defaultPromotions);
  const [showFormModal, setShowFormModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editingPromo, setEditingPromo] = useState<Promotion | null>(null);
  const [deletingPromo, setDeletingPromo] = useState<Promotion | null>(null);
  const [form, setForm] = useState<Omit<Promotion, "id" | "usageCount">>(emptyForm);
  const [saving, setSaving] = useState(false);

  const handleAdd = () => {
    setEditingPromo(null);
    setForm(emptyForm);
    setShowFormModal(true);
  };

  const handleEdit = (promo: Promotion) => {
    setEditingPromo(promo);
    setForm({
      code: promo.code,
      description: promo.description,
      discountType: promo.discountType,
      discountValue: promo.discountValue,
      minDays: promo.minDays,
      maxDiscount: promo.maxDiscount,
      startDate: promo.startDate,
      endDate: promo.endDate,
      usageLimit: promo.usageLimit,
      active: promo.active,
    });
    setShowFormModal(true);
  };

  const handleSave = () => {
    if (!form.code.trim() || !form.description.trim()) {
      addToast("Please fill in all required fields", "error");
      return;
    }
    setSaving(true);
    setTimeout(() => {
      if (editingPromo) {
        setPromotions((prev) =>
          prev.map((p) =>
            p.id === editingPromo.id
              ? { ...p, ...form, code: form.code.toUpperCase() }
              : p
          )
        );
        addToast(`${form.code.toUpperCase()} updated successfully`);
      } else {
        const newPromo: Promotion = {
          ...form,
          id: `PROMO-${String(promotions.length + 1).padStart(3, "0")}`,
          usageCount: 0,
          code: form.code.toUpperCase(),
        };
        setPromotions((prev) => [...prev, newPromo]);
        addToast(`${form.code.toUpperCase()} created successfully`);
      }
      setSaving(false);
      setShowFormModal(false);
      setForm(emptyForm);
      setEditingPromo(null);
    }, 600);
  };

  const handleDelete = (promo: Promotion) => {
    setDeletingPromo(promo);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (!deletingPromo) return;
    setPromotions((prev) => prev.filter((p) => p.id !== deletingPromo.id));
    setShowDeleteModal(false);
    addToast(`${deletingPromo.code} has been deleted`, "error");
    setDeletingPromo(null);
  };

  return (
    <div className={`min-h-screen p-6 lg:p-8 ${isDark ? "bg-[#0a0a0a]" : "bg-gray-50"}`}>
      <div className="mx-auto max-w-[1600px] space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <div className="flex items-center gap-3">
              <Link
                href="/admin"
                className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
              >
                Admin
              </Link>
              <span className={`text-xs ${isDark ? "text-zinc-700" : "text-gray-300"}`}>/</span>
              <h1 className={`text-2xl font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>{t.admin.promotionManagement}</h1>
            </div>
            <p className={`mt-1 text-sm ${isDark ? "text-zinc-500" : "text-gray-500"}`}>
              {t.admin.managePromotions}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/admin"
              className={`rounded-lg border px-4 py-2 text-xs transition-colors hover:border-[#4B5320]/40 hover:text-white ${isDark ? "border-[#2a2a2a] bg-[#111] text-zinc-400" : "border-gray-200 bg-white text-gray-500"}`}
            >
              {t.admin.backToDashboard}
            </Link>
            <button
              onClick={handleAdd}
              className="flex items-center gap-2 rounded-lg bg-[#4B5320] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#5a6828]"
            >
              <Plus className="h-3.5 w-3.5" />
              {t.admin.createPromotion}
            </button>
          </div>
        </motion.div>

        {/* Table - Desktop */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="hidden rounded-xl border border-[#2a2a2a] bg-[#111] xl:block"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#2a2a2a]">
                  {[
                    "Code",
                    "Description",
                    "Type",
                    "Discount",
                    "Min Days",
                    "Usage",
                    "Validity",
                    "Status",
                    "Actions",
                  ].map((h) => (
                    <th
                      key={h}
                      className="whitespace-nowrap px-5 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-zinc-600"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {promotions.map((p) => {
                  const status = getPromoStatus(p);
                  const usagePct = Math.round((p.usageCount / p.usageLimit) * 100);
                  return (
                    <tr
                      key={p.id}
                      className="border-b border-[#2a2a2a]/50 transition-colors hover:bg-[#0e0e0e]"
                    >
                      <td className="whitespace-nowrap px-5 py-4">
                        <div className="flex items-center gap-2">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4B5320]/20">
                            <Tag className="h-3.5 w-3.5 text-[#4B5320]" />
                          </div>
                          <span className="text-xs font-mono font-bold text-[#D4A843]">
                            {p.code}
                          </span>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-xs text-zinc-400 max-w-[200px] truncate">
                        {p.description}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-medium",
                            p.discountType === "percentage"
                              ? "bg-sky-400/10 text-sky-400 border-sky-400/20"
                              : "bg-purple-400/10 text-purple-400 border-purple-400/20"
                          )}
                        >
                          {p.discountType === "percentage" ? (
                            <Percent className="h-2.5 w-2.5" />
                          ) : (
                            <DollarSign className="h-2.5 w-2.5" />
                          )}
                          {p.discountType === "percentage" ? "Percentage" : "Fixed"}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4">
                        <div>
                          <span className="text-xs font-medium text-white">
                            {p.discountType === "percentage"
                              ? `${p.discountValue}%`
                              : formatPrice(p.discountValue)}
                          </span>
                          {p.maxDiscount && (
                            <p className="text-[10px] text-zinc-600">
                              Max: {formatPrice(p.maxDiscount)}
                            </p>
                          )}
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-xs text-zinc-400">
                        {p.minDays} days
                      </td>
                      <td className="whitespace-nowrap px-5 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-zinc-300">
                              {p.usageCount}/{p.usageLimit}
                            </span>
                            <span className="text-[10px] text-zinc-600">{usagePct}%</span>
                          </div>
                          <div className="h-1.5 w-20 overflow-hidden rounded-full bg-[#2a2a2a]">
                            <div
                              className={cn(
                                "h-full rounded-full transition-all",
                                usagePct >= 90
                                  ? "bg-rose-400"
                                  : usagePct >= 60
                                    ? "bg-amber-400"
                                    : "bg-[#4B5320]"
                              )}
                              style={{ width: `${usagePct}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4">
                        <div className="text-xs text-zinc-400">
                          <p className="flex items-center gap-1">
                            <Calendar className="h-3 w-3 text-zinc-600" />
                            {new Date(p.startDate).toLocaleDateString("en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </p>
                          <p className="mt-0.5 pl-4 text-[10px] text-zinc-600">
                            to{" "}
                            {new Date(p.endDate).toLocaleDateString("en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </p>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4">
                        <span
                          className={cn(
                            "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-medium",
                            statusStyles[status]
                          )}
                        >
                          {status}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleEdit(p)}
                            className="rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-[#1a1a1a] hover:text-zinc-300"
                          >
                            <Edit className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => handleDelete(p)}
                            className="rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-rose-400/10 hover:text-rose-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Cards - Mobile/Tablet */}
        <div className="space-y-3 xl:hidden">
          {promotions.map((p) => {
            const status = getPromoStatus(p);
            const usagePct = Math.round((p.usageCount / p.usageLimit) * 100);
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl border border-[#2a2a2a] bg-[#111] p-4"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#4B5320]/20">
                      <Tag className="h-4 w-4 text-[#4B5320]" />
                    </div>
                    <div>
                      <p className="text-sm font-mono font-bold text-[#D4A843]">{p.code}</p>
                      <p className="text-[10px] text-zinc-600">{p.description}</p>
                    </div>
                  </div>
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-medium",
                      statusStyles[status]
                    )}
                  >
                    {status}
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-3 border-t border-[#2a2a2a] pt-3">
                  <div>
                    <p className="text-[10px] text-zinc-600">Discount</p>
                    <p className="text-xs font-medium text-white">
                      {p.discountType === "percentage"
                        ? `${p.discountValue}%`
                        : formatPrice(p.discountValue)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-600">Min Days</p>
                    <p className="text-xs font-medium text-white">{p.minDays}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-600">Type</p>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium",
                        p.discountType === "percentage"
                          ? "bg-sky-400/10 text-sky-400 border-sky-400/20"
                          : "bg-purple-400/10 text-purple-400 border-purple-400/20"
                      )}
                    >
                      {p.discountType === "percentage" ? "Percent" : "Fixed"}
                    </span>
                  </div>
                </div>

                {/* Usage Bar */}
                <div className="mt-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-zinc-600">
                      Usage: {p.usageCount}/{p.usageLimit}
                    </span>
                    <span className="text-[10px] text-zinc-600">{usagePct}%</span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[#2a2a2a]">
                    <div
                      className={cn(
                        "h-full rounded-full",
                        usagePct >= 90
                          ? "bg-rose-400"
                          : usagePct >= 60
                            ? "bg-amber-400"
                            : "bg-[#4B5320]"
                      )}
                      style={{ width: `${usagePct}%` }}
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-3 flex items-center justify-end gap-1 border-t border-[#2a2a2a] pt-3">
                  <button
                    onClick={() => handleEdit(p)}
                    className="rounded-md p-1.5 text-zinc-500 hover:text-zinc-300"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(p)}
                    className="rounded-md p-1.5 text-zinc-500 hover:text-rose-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Add/Edit Modal */}
        <Modal
          isOpen={showFormModal}
          onClose={() => {
            setShowFormModal(false);
            setEditingPromo(null);
          }}
          title={editingPromo ? "Edit Promotion" : "Create Promotion"}
          size="lg"
        >
          <div className="space-y-5">
            {/* Code */}
            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
                Promotion Code *
              </label>
              <input
                type="text"
                value={form.code}
                onChange={(e) => setForm((f) => ({ ...f, code: e.target.value.toUpperCase() }))}
                placeholder="e.g. SUMMER20"
                className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm font-mono text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#4B5320]/60 uppercase"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
                Description *
              </label>
              <input
                type="text"
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                placeholder="Brief description of this promotion"
                className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#4B5320]/60"
              />
            </div>

            {/* Discount Type + Value */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
                  Discount Type
                </label>
                <div className="flex rounded-lg border border-[#2a2a2a] overflow-hidden">
                  <button
                    onClick={() => setForm((f) => ({ ...f, discountType: "percentage" }))}
                    className={cn(
                      "flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium transition-colors",
                      form.discountType === "percentage"
                        ? "bg-[#4B5320] text-white"
                        : "bg-[#0a0a0a] text-zinc-500 hover:text-zinc-300"
                    )}
                  >
                    <Percent className="h-3 w-3" />
                    Percentage
                  </button>
                  <button
                    onClick={() => setForm((f) => ({ ...f, discountType: "fixed" }))}
                    className={cn(
                      "flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium transition-colors",
                      form.discountType === "fixed"
                        ? "bg-[#4B5320] text-white"
                        : "bg-[#0a0a0a] text-zinc-500 hover:text-zinc-300"
                    )}
                  >
                    <DollarSign className="h-3 w-3" />
                    Fixed Amount
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
                  Discount Value
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="1"
                    value={form.discountValue}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        discountValue: parseInt(e.target.value) || 1,
                      }))
                    }
                    className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 pr-8 text-sm text-white outline-none transition-colors focus:border-[#4B5320]/60"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-600">
                    {form.discountType === "percentage" ? "%" : "AED"}
                  </span>
                </div>
              </div>
            </div>

            {/* Min Days + Max Discount */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
                  Minimum Days
                </label>
                <input
                  type="number"
                  min="1"
                  value={form.minDays}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, minDays: parseInt(e.target.value) || 1 }))
                  }
                  className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white outline-none transition-colors focus:border-[#4B5320]/60"
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
                  Max Discount (AED)
                </label>
                <input
                  type="number"
                  min="0"
                  value={form.maxDiscount ?? ""}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      maxDiscount: e.target.value ? parseInt(e.target.value) : null,
                    }))
                  }
                  placeholder="No limit"
                  className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#4B5320]/60"
                />
              </div>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
                  Start Date
                </label>
                <input
                  type="date"
                  value={form.startDate}
                  onChange={(e) => setForm((f) => ({ ...f, startDate: e.target.value }))}
                  className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white outline-none transition-colors focus:border-[#4B5320]/60 [color-scheme:dark]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
                  End Date
                </label>
                <input
                  type="date"
                  value={form.endDate}
                  onChange={(e) => setForm((f) => ({ ...f, endDate: e.target.value }))}
                  className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white outline-none transition-colors focus:border-[#4B5320]/60 [color-scheme:dark]"
                />
              </div>
            </div>

            {/* Usage Limit + Active */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
                  Usage Limit
                </label>
                <input
                  type="number"
                  min="1"
                  value={form.usageLimit}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, usageLimit: parseInt(e.target.value) || 1 }))
                  }
                  className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white outline-none transition-colors focus:border-[#4B5320]/60"
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
                  Status
                </label>
                <div className="flex items-center gap-3 h-[42px]">
                  <button
                    onClick={() => setForm((f) => ({ ...f, active: !f.active }))}
                    className={cn(
                      "relative h-5 w-9 rounded-full transition-colors flex-shrink-0",
                      form.active ? "bg-[#4B5320]" : "bg-zinc-700"
                    )}
                  >
                    <div
                      className={cn(
                        "absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform",
                        form.active ? "translate-x-4" : "translate-x-0.5"
                      )}
                    />
                  </button>
                  <span className="text-xs text-zinc-400">
                    {form.active ? "Active" : "Inactive"}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-2 border-t border-[#2a2a2a] pt-4">
              <button
                onClick={() => {
                  setShowFormModal(false);
                  setEditingPromo(null);
                }}
                className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-4 py-2 text-xs text-zinc-400 transition-colors hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-2 rounded-lg bg-[#4B5320] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#5a6828] disabled:opacity-50"
              >
                {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                {editingPromo ? "Save Changes" : "Create Promotion"}
              </button>
            </div>
          </div>
        </Modal>

        {/* Delete Confirmation Modal */}
        <Modal
          isOpen={showDeleteModal}
          onClose={() => {
            setShowDeleteModal(false);
            setDeletingPromo(null);
          }}
          title="Delete Promotion"
          size="sm"
        >
          {deletingPromo && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 rounded-lg border border-rose-400/20 bg-rose-400/5 p-4">
                <Trash2 className="h-5 w-5 text-rose-400 flex-shrink-0" />
                <p className="text-xs text-zinc-300">
                  Are you sure you want to delete{" "}
                  <span className="font-mono font-semibold text-[#D4A843]">
                    {deletingPromo.code}
                  </span>
                  ? This action cannot be undone.
                </p>
              </div>
              <div className="flex items-center justify-end gap-2">
                <button
                  onClick={() => {
                    setShowDeleteModal(false);
                    setDeletingPromo(null);
                  }}
                  className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-4 py-2 text-xs text-zinc-400 transition-colors hover:text-white"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  className="rounded-lg bg-rose-500/20 px-4 py-2 text-xs font-medium text-rose-400 transition-colors hover:bg-rose-500/30"
                >
                  Delete Promotion
                </button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
}

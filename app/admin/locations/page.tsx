"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Plus,
  MapPin,
  Edit,
  Trash2,
  MoreHorizontal,
  Globe,
  DollarSign,
  Loader2,
  X,
} from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";
import { Modal } from "@/components/ui/modal";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

interface Location {
  id: string;
  name: string;
  address: string;
  description: string;
  latitude: number;
  longitude: number;
  deliveryFee: number;
  active: boolean;
}

const defaultLocations: Location[] = [
  {
    id: "LOC-001",
    name: "Dubai Marina",
    address: "Dubai Marina Walk, Dubai Marina, Dubai, UAE",
    description: "Premium waterfront location with easy access to JBR and Palm Jumeirah. Ideal for tourists and residents.",
    latitude: 25.0805,
    longitude: 55.1389,
    deliveryFee: 50,
    active: true,
  },
  {
    id: "LOC-002",
    name: "Downtown Dubai",
    address: "Financial Center Road, Downtown Dubai, UAE",
    description: "Located near Burj Khalifa and Dubai Mall. Our flagship showroom with the widest vehicle selection.",
    latitude: 25.1972,
    longitude: 55.2744,
    deliveryFee: 75,
    active: true,
  },
  {
    id: "LOC-003",
    name: "Dubai Airport (DXB)",
    address: "Dubai International Airport, Terminal 3, Dubai, UAE",
    description: "Airport pickup and drop-off service. Available 24/7 for arriving and departing passengers.",
    latitude: 25.2532,
    longitude: 55.3657,
    deliveryFee: 100,
    active: true,
  },
  {
    id: "LOC-004",
    name: "Business Bay",
    address: "Business Bay, Marasi Drive, Dubai, UAE",
    description: "Central business district location, perfect for corporate clients and business travelers.",
    latitude: 25.1858,
    longitude: 55.2640,
    deliveryFee: 60,
    active: true,
  },
  {
    id: "LOC-005",
    name: "Palm Jumeirah",
    address: "The Palm Jumeirah, Crescent Road, Dubai, UAE",
    description: "Exclusive island location serving luxury residences and five-star hotels on the Palm.",
    latitude: 25.1124,
    longitude: 55.1390,
    deliveryFee: 120,
    active: true,
  },
  {
    id: "LOC-006",
    name: "JBR (Jumeirah Beach Residence)",
    address: "JBR Walk, Jumeirah Beach Residence, Dubai, UAE",
    description: "Beachfront location on the vibrant JBR Walk. Popular with tourists and beachgoers.",
    latitude: 25.0797,
    longitude: 55.1333,
    deliveryFee: 50,
    active: false,
  },
];

const emptyForm: Omit<Location, "id"> = {
  name: "",
  address: "",
  description: "",
  latitude: 25.2,
  longitude: 55.3,
  deliveryFee: 50,
  active: true,
};

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function LocationManagementPage() {
  const { addToast } = useToast();
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";
  const [locations, setLocations] = useState<Location[]>(defaultLocations);
  const [showFormModal, setShowFormModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editingLocation, setEditingLocation] = useState<Location | null>(null);
  const [deletingLocation, setDeletingLocation] = useState<Location | null>(null);
  const [form, setForm] = useState<Omit<Location, "id">>(emptyForm);
  const [saving, setSaving] = useState(false);

  const handleAdd = () => {
    setEditingLocation(null);
    setForm(emptyForm);
    setShowFormModal(true);
  };

  const handleEdit = (loc: Location) => {
    setEditingLocation(loc);
    setForm({
      name: loc.name,
      address: loc.address,
      description: loc.description,
      latitude: loc.latitude,
      longitude: loc.longitude,
      deliveryFee: loc.deliveryFee,
      active: loc.active,
    });
    setShowFormModal(true);
  };

  const handleSave = () => {
    if (!form.name.trim() || !form.address.trim()) {
      addToast("Please fill in all required fields", "error");
      return;
    }
    setSaving(true);
    setTimeout(() => {
      if (editingLocation) {
        setLocations((prev) =>
          prev.map((l) =>
            l.id === editingLocation.id ? { ...l, ...form } : l
          )
        );
        addToast(`${form.name} updated successfully`);
      } else {
        const newLoc: Location = {
          ...form,
          id: `LOC-${String(locations.length + 1).padStart(3, "0")}`,
        };
        setLocations((prev) => [...prev, newLoc]);
        addToast(`${form.name} added successfully`);
      }
      setSaving(false);
      setShowFormModal(false);
      setForm(emptyForm);
      setEditingLocation(null);
    }, 600);
  };

  const handleDelete = (loc: Location) => {
    setDeletingLocation(loc);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (!deletingLocation) return;
    setLocations((prev) => prev.filter((l) => l.id !== deletingLocation.id));
    setShowDeleteModal(false);
    addToast(`${deletingLocation.name} has been deleted`, "error");
    setDeletingLocation(null);
  };

  const toggleActive = (locId: string) => {
    setLocations((prev) =>
      prev.map((l) => (l.id === locId ? { ...l, active: !l.active } : l))
    );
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
              <h1 className={`text-2xl font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>{t.admin.locationManagement}</h1>
            </div>
            <p className={`mt-1 text-sm ${isDark ? "text-zinc-500" : "text-gray-500"}`}>
              {t.admin.manageLocations}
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
              {t.admin.addLocation}
            </button>
          </div>
        </motion.div>

        {/* Location Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
        >
          {locations.map((loc) => (
            <motion.div
              key={loc.id}
              variants={item}
              className={cn(
                "group relative rounded-xl border bg-[#111] p-5 transition-colors",
                loc.active
                  ? "border-[#2a2a2a] hover:border-[#4B5320]/40"
                  : "border-[#2a2a2a]/50 opacity-60 hover:opacity-80"
              )}
            >
              {/* Top Row */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-lg",
                      loc.active
                        ? "bg-[#4B5320]/20 text-[#4B5320]"
                        : "bg-zinc-800 text-zinc-500"
                    )}
                  >
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">{loc.name}</h3>
                    <p className="text-[10px] text-zinc-600">{loc.id}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleEdit(loc)}
                    className="rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-[#1a1a1a] hover:text-zinc-300"
                  >
                    <Edit className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(loc)}
                    className="rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-rose-400/10 hover:text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Address */}
              <p className="mt-3 text-xs text-zinc-400 line-clamp-2">
                {loc.address}
              </p>

              {/* Description */}
              <p className="mt-2 text-[11px] text-zinc-500 line-clamp-2">
                {loc.description}
              </p>

              {/* Info Row */}
              <div className="mt-4 flex items-center gap-4 border-t border-[#2a2a2a] pt-3">
                <div className="flex items-center gap-1.5">
                  <DollarSign className="h-3.5 w-3.5 text-zinc-600" />
                  <span className="text-xs text-zinc-400">
                    Delivery:{" "}
                    <span className="font-medium text-white">
                      {formatPrice(loc.deliveryFee)}
                    </span>
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Globe className="h-3.5 w-3.5 text-zinc-600" />
                  <span className="text-xs text-zinc-500">
                    {loc.latitude.toFixed(4)}, {loc.longitude.toFixed(4)}
                  </span>
                </div>
              </div>

              {/* Active Toggle */}
              <div className="mt-3 flex items-center justify-between">
                <span className="text-[10px] text-zinc-600">
                  {loc.active ? "Active" : "Inactive"}
                </span>
                <button
                  onClick={() => toggleActive(loc.id)}
                  className={cn(
                    "relative h-5 w-9 rounded-full transition-colors",
                    loc.active ? "bg-[#4B5320]" : "bg-zinc-700"
                  )}
                >
                  <div
                    className={cn(
                      "absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform",
                      loc.active ? "translate-x-4" : "translate-x-0.5"
                    )}
                  />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Add/Edit Modal */}
        <Modal
          isOpen={showFormModal}
          onClose={() => {
            setShowFormModal(false);
            setEditingLocation(null);
          }}
          title={editingLocation ? "Edit Location" : "Add New Location"}
          size="lg"
        >
          <div className="space-y-5">
            {/* Name */}
            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
                Location Name *
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="e.g. Dubai Marina"
                className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#4B5320]/60"
              />
            </div>

            {/* Address */}
            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
                Address *
              </label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                placeholder="Full address"
                className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#4B5320]/60"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
                Description
              </label>
              <textarea
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                placeholder="Brief description of this location"
                rows={3}
                className="w-full resize-none rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#4B5320]/60"
              />
            </div>

            {/* Coordinates */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
                  Latitude
                </label>
                <input
                  type="number"
                  step="0.0001"
                  value={form.latitude}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, latitude: parseFloat(e.target.value) || 0 }))
                  }
                  className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white outline-none transition-colors focus:border-[#4B5320]/60"
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
                  Longitude
                </label>
                <input
                  type="number"
                  step="0.0001"
                  value={form.longitude}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, longitude: parseFloat(e.target.value) || 0 }))
                  }
                  className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white outline-none transition-colors focus:border-[#4B5320]/60"
                />
              </div>
            </div>

            {/* Delivery Fee + Active */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
                  Delivery Fee (AED)
                </label>
                <input
                  type="number"
                  min="0"
                  value={form.deliveryFee}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, deliveryFee: parseInt(e.target.value) || 0 }))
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
                  setEditingLocation(null);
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
                {editingLocation ? "Save Changes" : "Add Location"}
              </button>
            </div>
          </div>
        </Modal>

        {/* Delete Confirmation Modal */}
        <Modal
          isOpen={showDeleteModal}
          onClose={() => {
            setShowDeleteModal(false);
            setDeletingLocation(null);
          }}
          title="Delete Location"
          size="sm"
        >
          {deletingLocation && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 rounded-lg border border-rose-400/20 bg-rose-400/5 p-4">
                <Trash2 className="h-5 w-5 text-rose-400 flex-shrink-0" />
                <p className="text-xs text-zinc-300">
                  Are you sure you want to delete{" "}
                  <span className="font-semibold text-white">{deletingLocation.name}</span>?
                  This action cannot be undone.
                </p>
              </div>
              <div className="flex items-center justify-end gap-2">
                <button
                  onClick={() => {
                    setShowDeleteModal(false);
                    setDeletingLocation(null);
                  }}
                  className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-4 py-2 text-xs text-zinc-400 transition-colors hover:text-white"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  className="rounded-lg bg-rose-500/20 px-4 py-2 text-xs font-medium text-rose-400 transition-colors hover:bg-rose-500/30"
                >
                  Delete Location
                </button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
}

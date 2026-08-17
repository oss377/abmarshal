"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Star,
  CheckCircle,
  XCircle,
  Eye,
  Trash2,
  MoreHorizontal,
  Filter,
  MessageSquare,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";
import { Modal } from "@/components/ui/modal";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

type ReviewStatus = "Approved" | "Pending" | "Rejected";

interface Review {
  id: string;
  userName: string;
  userAvatar: string;
  carName: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  status: ReviewStatus;
}

const defaultReviews: Review[] = [
  {
    id: "REV-001",
    userName: "Ahmed Al M.",
    userAvatar: "AM",
    carName: "BMW M4",
    rating: 5,
    title: "Incredible car, amazing experience!",
    comment: "The BMW M4 was in pristine condition. The team was incredibly professional and the booking process was seamless. Would definitely rent again!",
    date: "2026-01-14",
    status: "Approved",
  },
  {
    id: "REV-002",
    userName: "Sarah J.",
    userAvatar: "SJ",
    carName: "Mercedes GLE",
    rating: 4,
    title: "Great SUV, very comfortable",
    comment: "Perfect family SUV for our Dubai trip. Spacious interior and smooth ride. Only minor issue was the pickup took a bit longer than expected.",
    date: "2026-01-12",
    status: "Approved",
  },
  {
    id: "REV-003",
    userName: "John D.",
    userAvatar: "JD",
    carName: "Porsche 911",
    rating: 5,
    title: "Dream car delivered perfectly",
    comment: "Always wanted to drive a 911 in Dubai. Lion Car Rental made it happen. The car was delivered to my hotel and the quality was outstanding.",
    date: "2026-01-11",
    status: "Pending",
  },
  {
    id: "REV-004",
    userName: "Lisa W.",
    userAvatar: "LW",
    carName: "Range Rover",
    rating: 3,
    title: "Good car but slow delivery",
    comment: "The Range Rover itself was great but delivery was delayed by about 2 hours. The car was clean and well-maintained though.",
    date: "2026-01-10",
    status: "Approved",
  },
  {
    id: "REV-005",
    userName: "Mohammed H.",
    userAvatar: "MH",
    carName: "Lamborghini Huracan",
    rating: 5,
    title: "Unforgettable experience!",
    comment: "Driving a Lamborghini through Dubai was the highlight of my trip. Lion Car Rental provided excellent service from start to finish.",
    date: "2026-01-09",
    status: "Pending",
  },
  {
    id: "REV-006",
    userName: "Anna K.",
    userAvatar: "AK",
    carName: "Tesla Model S",
    rating: 4,
    title: "Smooth drive, great tech",
    comment: "The Tesla was a fantastic choice for exploring Dubai. The autopilot feature was incredible on the highways. Charging stations were easy to find.",
    date: "2026-01-08",
    status: "Approved",
  },
  {
    id: "REV-007",
    userName: "David L.",
    userAvatar: "DL",
    carName: "Rolls Royce Ghost",
    rating: 5,
    title: "Ultimate luxury",
    comment: "The Rolls Royce Ghost exceeded all expectations. Pure luxury and elegance. The concierge service was top-notch.",
    date: "2026-01-07",
    status: "Rejected",
  },
  {
    id: "REV-008",
    userName: "Fatima A.",
    userAvatar: "FA",
    carName: "Toyota Land Cruiser",
    rating: 4,
    title: "Reliable and spacious",
    comment: "Perfect for our desert safari trips. The Land Cruiser handled everything we threw at it. Great value for money.",
    date: "2026-01-06",
    status: "Approved",
  },
];

const statusStyles: Record<ReviewStatus, string> = {
  Approved: "bg-emerald-400/10 text-emerald-400 border-emerald-400/20",
  Pending: "bg-amber-400/10 text-amber-400 border-amber-400/20",
  Rejected: "bg-rose-400/10 text-rose-400 border-rose-400/20",
};

const tabs = ["All", "Pending", "Approved", "Rejected"] as const;

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export default function ReviewManagementPage() {
  const { addToast } = useToast();
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";
  const [reviews, setReviews] = useState<Review[]>(defaultReviews);
  const [activeTab, setActiveTab] = useState<string>("All");
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deletingReview, setDeletingReview] = useState<Review | null>(null);

  const filtered = activeTab === "All" ? reviews : reviews.filter((r) => r.status === activeTab);

  const totalApproved = reviews.filter((r) => r.status === "Approved").length;
  const totalPending = reviews.filter((r) => r.status === "Pending").length;
  const totalRejected = reviews.filter((r) => r.status === "Rejected").length;

  const handleApprove = (review: Review) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === review.id ? { ...r, status: "Approved" as ReviewStatus } : r))
    );
    addToast(`${review.userName}'s review approved`);
  };

  const handleReject = (review: Review) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === review.id ? { ...r, status: "Rejected" as ReviewStatus } : r))
    );
    addToast(`${review.userName}'s review rejected`, "error");
  };

  const handleDelete = (review: Review) => {
    setDeletingReview(review);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (!deletingReview) return;
    setReviews((prev) => prev.filter((r) => r.id !== deletingReview.id));
    setShowDeleteModal(false);
    addToast(`Review from ${deletingReview.userName} has been deleted`, "error");
    setDeletingReview(null);
  };

  const handleViewDetail = (review: Review) => {
    setSelectedReview(review);
    setShowDetailModal(true);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={cn(
          "h-3.5 w-3.5",
          i < rating ? "fill-amber-400 text-amber-400" : "text-zinc-700"
        )}
      />
    ));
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
              <h1 className={`text-2xl font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>{t.admin.reviewManagement}</h1>
            </div>
            <p className={`mt-1 text-sm ${isDark ? "text-zinc-500" : "text-gray-500"}`}>
              {t.admin.manageReviews}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/admin"
              className={`rounded-lg border px-4 py-2 text-xs transition-colors hover:border-[#4B5320]/40 hover:text-white ${isDark ? "border-[#2a2a2a] bg-[#111] text-zinc-400" : "border-gray-200 bg-white text-gray-500"}`}
            >
              {t.admin.backToDashboard}
            </Link>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 gap-4 sm:grid-cols-4"
        >
          {[
            {
              label: "Total Reviews",
              value: reviews.length,
              icon: MessageSquare,
              color: "text-sky-400",
              bgColor: "bg-sky-400/10",
            },
            {
              label: "Pending Approval",
              value: totalPending,
              icon: Filter,
              color: "text-amber-400",
              bgColor: "bg-amber-400/10",
            },
            {
              label: "Approved",
              value: totalApproved,
              icon: CheckCircle,
              color: "text-emerald-400",
              bgColor: "bg-emerald-400/10",
            },
            {
              label: "Rejected",
              value: totalRejected,
              icon: XCircle,
              color: "text-rose-400",
              bgColor: "bg-rose-400/10",
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                variants={item}
                className="rounded-xl border border-[#2a2a2a] bg-[#111] p-5"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-2xl font-bold text-white">{stat.value}</p>
                  </div>
                  <div
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-lg",
                      stat.bgColor
                    )}
                  >
                    <Icon className={cn("h-5 w-5", stat.color)} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="flex gap-1 rounded-xl border border-[#2a2a2a] bg-[#111] p-1 w-fit"
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "rounded-lg px-4 py-2 text-xs font-medium transition-all",
                activeTab === tab
                  ? "bg-[#4B5320] text-white"
                  : "text-zinc-500 hover:text-zinc-300 hover:bg-[#1a1a1a]"
              )}
            >
              {tab}
            </button>
          ))}
        </motion.div>

        {/* Reviews List - Desktop */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="hidden space-y-3 lg:block"
        >
          {filtered.map((review) => (
            <motion.div
              key={review.id}
              variants={item}
              className="rounded-xl border border-[#2a2a2a] bg-[#111] p-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#4B5320]/20 text-xs font-bold text-[#4B5320] flex-shrink-0">
                    {review.userAvatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap">
                      <p className="text-sm font-medium text-white">{review.userName}</p>
                      <span className="text-[10px] text-zinc-600">|</span>
                      <p className="text-xs text-zinc-500">{review.carName}</p>
                      <span className="text-[10px] text-zinc-600">|</span>
                      <div className="flex items-center gap-0.5">{renderStars(review.rating)}</div>
                      <span className={cn(
                        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-medium ml-auto",
                        statusStyles[review.status]
                      )}>
                        {review.status}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-zinc-300">{review.title}</p>
                    <p className="mt-1 text-xs text-zinc-500 line-clamp-2">{review.comment}</p>
                    <p className="mt-2 text-[10px] text-zinc-600">
                      {new Date(review.date).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <button
                    onClick={() => handleViewDetail(review)}
                    className="rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-[#1a1a1a] hover:text-sky-400"
                    title="View Detail"
                  >
                    <Eye className="h-3.5 w-3.5" />
                  </button>
                  {review.status !== "Approved" && (
                    <button
                      onClick={() => handleApprove(review)}
                      className="rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-emerald-400/10 hover:text-emerald-400"
                      title="Approve"
                    >
                      <CheckCircle className="h-3.5 w-3.5" />
                    </button>
                  )}
                  {review.status !== "Rejected" && (
                    <button
                      onClick={() => handleReject(review)}
                      className="rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-rose-400/10 hover:text-rose-400"
                      title="Reject"
                    >
                      <XCircle className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(review)}
                    className="rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-rose-400/10 hover:text-rose-400"
                    title="Delete"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Reviews List - Mobile */}
        <div className="space-y-3 lg:hidden">
          {filtered.map((review) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-[#2a2a2a] bg-[#111] p-4"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#4B5320]/20 text-xs font-bold text-[#4B5320]">
                    {review.userAvatar}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{review.userName}</p>
                    <p className="text-[10px] text-zinc-600">{review.carName}</p>
                  </div>
                </div>
                <span className={cn(
                  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-medium",
                  statusStyles[review.status]
                )}>
                  {review.status}
                </span>
              </div>
              <div className="mt-3">
                <div className="flex items-center gap-0.5">{renderStars(review.rating)}</div>
                <p className="mt-1.5 text-xs font-medium text-zinc-300">{review.title}</p>
                <p className="mt-1 text-xs text-zinc-500 line-clamp-2">{review.comment}</p>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-[#2a2a2a] pt-3">
                <p className="text-[10px] text-zinc-600">
                  {new Date(review.date).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleViewDetail(review)}
                    className="rounded-md p-1.5 text-zinc-500 hover:text-sky-400"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  {review.status !== "Approved" && (
                    <button
                      onClick={() => handleApprove(review)}
                      className="rounded-md p-1.5 text-zinc-500 hover:text-emerald-400"
                    >
                      <CheckCircle className="h-4 w-4" />
                    </button>
                  )}
                  {review.status !== "Rejected" && (
                    <button
                      onClick={() => handleReject(review)}
                      className="rounded-md p-1.5 text-zinc-500 hover:text-rose-400"
                    >
                      <XCircle className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(review)}
                    className="rounded-md p-1.5 text-zinc-500 hover:text-rose-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="rounded-xl border border-[#2a2a2a] bg-[#111] p-12 text-center">
            <MessageSquare className="mx-auto h-8 w-8 text-zinc-700" />
            <p className="mt-3 text-sm text-zinc-500">No reviews found</p>
          </div>
        )}

        {/* Review Detail Modal */}
        <Modal
          isOpen={showDetailModal}
          onClose={() => setShowDetailModal(false)}
          title="Review Detail"
          size="lg"
        >
          {selectedReview && (
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#4B5320]/20 text-sm font-bold text-[#4B5320]">
                  {selectedReview.userAvatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="text-base font-semibold text-white">{selectedReview.userName}</h3>
                    <span className={cn(
                      "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-medium",
                      statusStyles[selectedReview.status]
                    )}>
                      {selectedReview.status}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500">Rented: {selectedReview.carName}</p>
                  <p className="mt-0.5 text-[10px] text-zinc-600">
                    {new Date(selectedReview.date).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-0.5">
                    {renderStars(selectedReview.rating)}
                  </div>
                  <span className="text-xs text-zinc-400">{selectedReview.rating}/5</span>
                </div>
                <div className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-4">
                  <p className="text-sm font-medium text-white">{selectedReview.title}</p>
                  <p className="mt-2 text-xs text-zinc-400 leading-relaxed">{selectedReview.comment}</p>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 border-t border-[#2a2a2a] pt-4">
                {selectedReview.status !== "Approved" && (
                  <button
                    onClick={() => {
                      handleApprove(selectedReview);
                      setShowDetailModal(false);
                    }}
                    className="flex items-center gap-2 rounded-lg bg-emerald-400/10 px-4 py-2 text-xs font-medium text-emerald-400 transition-colors hover:bg-emerald-400/20"
                  >
                    <CheckCircle className="h-3.5 w-3.5" />
                    Approve
                  </button>
                )}
                {selectedReview.status !== "Rejected" && (
                  <button
                    onClick={() => {
                      handleReject(selectedReview);
                      setShowDetailModal(false);
                    }}
                    className="flex items-center gap-2 rounded-lg bg-rose-400/10 px-4 py-2 text-xs font-medium text-rose-400 transition-colors hover:bg-rose-400/20"
                  >
                    <XCircle className="h-3.5 w-3.5" />
                    Reject
                  </button>
                )}
                <button
                  onClick={() => {
                    setShowDetailModal(false);
                    handleDelete(selectedReview);
                  }}
                  className="flex items-center gap-2 rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-4 py-2 text-xs text-zinc-400 transition-colors hover:border-rose-400/40 hover:text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            </div>
          )}
        </Modal>

        {/* Delete Confirmation Modal */}
        <Modal
          isOpen={showDeleteModal}
          onClose={() => {
            setShowDeleteModal(false);
            setDeletingReview(null);
          }}
          title="Delete Review"
          size="sm"
        >
          {deletingReview && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 rounded-lg border border-rose-400/20 bg-rose-400/5 p-4">
                <Trash2 className="h-5 w-5 text-rose-400 flex-shrink-0" />
                <p className="text-xs text-zinc-300">
                  Are you sure you want to delete the review from{" "}
                  <span className="font-semibold text-white">{deletingReview.userName}</span>?
                  This action cannot be undone.
                </p>
              </div>
              <div className="flex items-center justify-end gap-2">
                <button
                  onClick={() => {
                    setShowDeleteModal(false);
                    setDeletingReview(null);
                  }}
                  className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-4 py-2 text-xs text-zinc-400 transition-colors hover:text-white"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  className="rounded-lg bg-rose-500/20 px-4 py-2 text-xs font-medium text-rose-400 transition-colors hover:bg-rose-500/30"
                >
                  Delete Review
                </button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
}

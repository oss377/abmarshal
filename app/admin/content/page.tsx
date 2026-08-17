"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FileText,
  Image,
  MessageSquare,
  Star,
  Edit,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  Loader2,
  X,
  GripVertical,
  ChevronUp,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";
import { Modal } from "@/components/ui/modal";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

type TabType = "testimonials" | "faqs" | "blog";

interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  active: boolean;
}

interface FAQ {
  id: string;
  question: string;
  answer: string;
  order: number;
  active: boolean;
}

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  status: "Published" | "Draft";
}

const defaultTestimonials: Testimonial[] = [
  {
    id: "TEST-001",
    name: "Ahmed Al-Rashid",
    role: "Business Executive",
    content: "Absolutely phenomenal service. The BMW M5 was delivered to my hotel in perfect condition. Lion Car Rental has become my go-to choice for all Dubai trips.",
    rating: 5,
    active: true,
  },
  {
    id: "TEST-002",
    name: "Sarah Mitchell",
    role: "Travel Blogger",
    content: "I've rented cars all over the world and Lion Car Rental Dubai stands out. The Range Rover was immaculate and the customer service is world-class.",
    rating: 5,
    active: true,
  },
  {
    id: "TEST-003",
    name: "Omar Farooq",
    role: "Entrepreneur",
    content: "The Porsche 911 experience was unforgettable. Seamless booking, punctual delivery, and the car was in pristine condition. Highly recommended!",
    rating: 5,
    active: true,
  },
  {
    id: "TEST-004",
    name: "Layla Hassan",
    role: "Tourist from Egypt",
    content: "Family trip to Dubai was made perfect with the Toyota Land Cruiser. Spacious, comfortable, and reliable. Great value for money.",
    rating: 4,
    active: false,
  },
  {
    id: "TEST-005",
    name: "James Carter",
    role: "Photographer",
    content: "The Lamborghini Huracan was a dream to drive along Sheikh Zayed Road. Lion Car Rental made the whole process effortless. Will definitely be back!",
    rating: 5,
    active: true,
  },
];

const defaultFAQs: FAQ[] = [
  {
    id: "FAQ-001",
    question: "What documents do I need to rent a car?",
    answer: "You need a valid driving license (international license for non-UAE residents), passport or Emirates ID, and a valid credit card. Age requirement is 21 years minimum.",
    order: 1,
    active: true,
  },
  {
    id: "FAQ-002",
    question: "Is there a security deposit?",
    answer: "Yes, a security deposit is required ranging from AED 2,000 to AED 10,000 depending on the vehicle category. The deposit is fully refundable upon return of the vehicle in good condition.",
    order: 2,
    active: true,
  },
  {
    id: "FAQ-003",
    question: "Do you offer delivery and pickup services?",
    answer: "Yes, we offer free delivery and pickup within Dubai. Airport delivery and pickup is available for an additional fee. We also serve Abu Dhabi and other Emirates.",
    order: 3,
    active: true,
  },
  {
    id: "FAQ-004",
    question: "What is the cancellation policy?",
    answer: "Free cancellation up to 24 hours before pickup. Cancellations within 24 hours may incur a charge equal to one day's rental. No-show will be charged the full booking amount.",
    order: 4,
    active: true,
  },
  {
    id: "FAQ-005",
    question: "Are the cars insured?",
    answer: "All our vehicles come with comprehensive insurance coverage. Basic insurance is included in the rental price. You can upgrade to zero-excess coverage for additional peace of mind.",
    order: 5,
    active: false,
  },
  {
    id: "FAQ-006",
    question: "Can I drive to other Emirates?",
    answer: "Yes, you can drive to all Emirates within the UAE. For travel outside the UAE, you must obtain prior written approval and additional insurance documentation.",
    order: 6,
    active: true,
  },
];

const defaultBlogPosts: BlogPost[] = [
  {
    id: "BLOG-001",
    title: "Top 10 Luxury Cars to Rent in Dubai 2026",
    excerpt: "Discover the most sought-after luxury vehicles available for rent in Dubai, from Lamborghinis to Rolls Royces.",
    author: "Admin",
    date: "2026-01-15",
    status: "Published",
  },
  {
    id: "BLOG-002",
    title: "Complete Guide to Driving in Dubai",
    excerpt: "Everything you need to know about road rules, toll gates, and navigation tips for driving in Dubai.",
    author: "Admin",
    date: "2026-01-12",
    status: "Published",
  },
  {
    id: "BLOG-003",
    title: "Desert Safari Car Rental Tips",
    excerpt: "Planning a desert safari? Here are the best SUVs and off-road vehicles to rent for your adventure.",
    author: "Admin",
    date: "2026-01-18",
    status: "Draft",
  },
];

const tabs = [
  { id: "testimonials" as TabType, label: "Testimonials", icon: MessageSquare },
  { id: "faqs" as TabType, label: "FAQs", icon: FileText },
  { id: "blog" as TabType, label: "Blog Posts", icon: Image },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export default function ContentManagementPage() {
  const { addToast } = useToast();
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";
  const [activeTab, setActiveTab] = useState<TabType>("testimonials");
  const [testimonials, setTestimonials] = useState<Testimonial[]>(defaultTestimonials);
  const [faqs, setFAQs] = useState<FAQ[]>(defaultFAQs);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(defaultBlogPosts);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editingItem, setEditingItem] = useState<Testimonial | FAQ | BlogPost | null>(null);
  const [deletingItem, setDeletingItem] = useState<Testimonial | FAQ | BlogPost | null>(null);
  const [saving, setSaving] = useState(false);

  // Testimonial form
  const [testForm, setTestForm] = useState({ name: "", role: "", content: "", rating: 5 });
  // FAQ form
  const [faqForm, setFaqForm] = useState({ question: "", answer: "" });
  // Blog form
  const [blogForm, setBlogForm] = useState({ title: "", excerpt: "", author: "Admin" });

  const handleAdd = () => {
    setEditingItem(null);
    if (activeTab === "testimonials") setTestForm({ name: "", role: "", content: "", rating: 5 });
    if (activeTab === "faqs") setFaqForm({ question: "", answer: "" });
    if (activeTab === "blog") setBlogForm({ title: "", excerpt: "", author: "Admin" });
    setShowModal(true);
  };

  const handleEdit = (item: Testimonial | FAQ | BlogPost) => {
    setEditingItem(item);
    if ("role" in item) setTestForm({ name: item.name, role: item.role, content: item.content, rating: item.rating });
    if ("question" in item) setFaqForm({ question: item.question, answer: item.answer });
    if ("excerpt" in item) setBlogForm({ title: item.title, excerpt: item.excerpt, author: item.author });
    setShowModal(true);
  };

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      if (activeTab === "testimonials") {
        if (!testForm.name.trim() || !testForm.content.trim()) {
          addToast("Please fill in all required fields", "error");
          setSaving(false);
          return;
        }
        if (editingItem && "role" in editingItem) {
          setTestimonials((prev) =>
            prev.map((t) =>
              t.id === editingItem.id ? { ...t, ...testForm } : t
            )
          );
          addToast("Testimonial updated successfully");
        } else {
          const newItem: Testimonial = {
            ...testForm,
            id: `TEST-${String(testimonials.length + 1).padStart(3, "0")}`,
            active: true,
          };
          setTestimonials((prev) => [...prev, newItem]);
          addToast("Testimonial created successfully");
        }
      }

      if (activeTab === "faqs") {
        if (!faqForm.question.trim() || !faqForm.answer.trim()) {
          addToast("Please fill in all required fields", "error");
          setSaving(false);
          return;
        }
        if (editingItem && "question" in editingItem) {
          setFAQs((prev) =>
            prev.map((f) =>
              f.id === editingItem.id ? { ...f, question: faqForm.question, answer: faqForm.answer } : f
            )
          );
          addToast("FAQ updated successfully");
        } else {
          const newItem: FAQ = {
            ...faqForm,
            id: `FAQ-${String(faqs.length + 1).padStart(3, "0")}`,
            order: faqs.length + 1,
            active: true,
          };
          setFAQs((prev) => [...prev, newItem]);
          addToast("FAQ created successfully");
        }
      }

      if (activeTab === "blog") {
        if (!blogForm.title.trim() || !blogForm.excerpt.trim()) {
          addToast("Please fill in all required fields", "error");
          setSaving(false);
          return;
        }
        if (editingItem && "excerpt" in editingItem) {
          setBlogPosts((prev) =>
            prev.map((b) =>
              b.id === editingItem.id ? { ...b, title: blogForm.title, excerpt: blogForm.excerpt, author: blogForm.author } : b
            )
          );
          addToast("Blog post updated successfully");
        } else {
          const newItem: BlogPost = {
            ...blogForm,
            id: `BLOG-${String(blogPosts.length + 1).padStart(3, "0")}`,
            date: new Date().toISOString().split("T")[0],
            status: "Draft",
          };
          setBlogPosts((prev) => [...prev, newItem]);
          addToast("Blog post created successfully");
        }
      }

      setSaving(false);
      setShowModal(false);
      setEditingItem(null);
    }, 600);
  };

  const handleDelete = (item: Testimonial | FAQ | BlogPost) => {
    setDeletingItem(item);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (!deletingItem) return;
    if ("role" in deletingItem) {
      setTestimonials((prev) => prev.filter((t) => t.id !== deletingItem.id));
    }
    if ("question" in deletingItem) {
      setFAQs((prev) => prev.filter((f) => f.id !== deletingItem.id));
    }
    if ("excerpt" in deletingItem) {
      setBlogPosts((prev) => prev.filter((b) => b.id !== deletingItem.id));
    }
    setShowDeleteModal(false);
    addToast("Item deleted successfully", "error");
    setDeletingItem(null);
  };

  const toggleTestimonialActive = (id: string) => {
    setTestimonials((prev) =>
      prev.map((t) => (t.id === id ? { ...t, active: !t.active } : t))
    );
  };

  const toggleFAQActive = (id: string) => {
    setFAQs((prev) =>
      prev.map((f) => (f.id === id ? { ...f, active: !f.active } : f))
    );
  };

  const moveFAQ = (id: string, direction: "up" | "down") => {
    setFAQs((prev) => {
      const idx = prev.findIndex((f) => f.id === id);
      if (idx === -1) return prev;
      const newIdx = direction === "up" ? idx - 1 : idx + 1;
      if (newIdx < 0 || newIdx >= prev.length) return prev;
      const updated = [...prev];
      [updated[idx], updated[newIdx]] = [updated[newIdx], updated[idx]];
      return updated.map((f, i) => ({ ...f, order: i + 1 }));
    });
  };

  const toggleBlogStatus = (id: string) => {
    setBlogPosts((prev) =>
      prev.map((b) =>
        b.id === id ? { ...b, status: b.status === "Published" ? "Draft" : "Published" } : b
      )
    );
  };

  const getDeleteItemName = () => {
    if (!deletingItem) return "";
    if ("name" in deletingItem) return deletingItem.name;
    if ("question" in deletingItem) return deletingItem.question;
    if ("title" in deletingItem) return deletingItem.title;
    return "";
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={cn(
          "h-3 w-3",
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
              <h1 className={`text-2xl font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>{t.admin.contentManagement}</h1>
            </div>
            <p className={`mt-1 text-sm ${isDark ? "text-zinc-500" : "text-gray-500"}`}>
              {t.admin.manageContent}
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
              Add {tabs.find((t) => t.id === activeTab)?.label.slice(0, -1)}
            </button>
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex gap-1 rounded-xl border border-[#2a2a2a] bg-[#111] p-1 w-fit"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium transition-all",
                  activeTab === tab.id
                    ? "bg-[#4B5320] text-white"
                    : "text-zinc-500 hover:text-zinc-300 hover:bg-[#1a1a1a]"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </motion.div>

        {/* Testimonials Tab */}
        {activeTab === "testimonials" && (
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-3"
          >
            {testimonials.map((testimonial) => (
              <motion.div
                key={testimonial.id}
                variants={item}
                className="rounded-xl border border-[#2a2a2a] bg-[#111] p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap">
                      <p className="text-sm font-medium text-white">{testimonial.name}</p>
                      <span className="text-[10px] text-zinc-600">|</span>
                      <p className="text-xs text-zinc-500">{testimonial.role}</p>
                      <div className="flex items-center gap-0.5">{renderStars(testimonial.rating)}</div>
                    </div>
                    <p className="mt-2 text-xs text-zinc-400 leading-relaxed">{testimonial.content}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      onClick={() => toggleTestimonialActive(testimonial.id)}
                      className={cn(
                        "relative h-5 w-9 rounded-full transition-colors flex-shrink-0",
                        testimonial.active ? "bg-[#4B5320]" : "bg-zinc-700"
                      )}
                    >
                      <div
                        className={cn(
                          "absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform",
                          testimonial.active ? "translate-x-4" : "translate-x-0.5"
                        )}
                      />
                    </button>
                    <button
                      onClick={() => handleEdit(testimonial)}
                      className="rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-[#1a1a1a] hover:text-zinc-300"
                    >
                      <Edit className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(testimonial)}
                      className="rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-rose-400/10 hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* FAQs Tab */}
        {activeTab === "faqs" && (
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-3"
          >
            {faqs.map((faq) => (
              <motion.div
                key={faq.id}
                variants={item}
                className="rounded-xl border border-[#2a2a2a] bg-[#111] p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#4B5320]/20 text-[10px] font-bold text-[#4B5320] flex-shrink-0">
                      {faq.order}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white">{faq.question}</p>
                      <p className="mt-1.5 text-xs text-zinc-500 leading-relaxed line-clamp-2">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button
                      onClick={() => moveFAQ(faq.id, "up")}
                      disabled={faq.order === 1}
                      className="rounded-md p-1 text-zinc-600 transition-colors hover:text-zinc-300 disabled:opacity-30"
                    >
                      <ChevronUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => moveFAQ(faq.id, "down")}
                      disabled={faq.order === faqs.length}
                      className="rounded-md p-1 text-zinc-600 transition-colors hover:text-zinc-300 disabled:opacity-30"
                    >
                      <ChevronDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => toggleFAQActive(faq.id)}
                      className={cn(
                        "relative h-5 w-9 rounded-full transition-colors flex-shrink-0",
                        faq.active ? "bg-[#4B5320]" : "bg-zinc-700"
                      )}
                    >
                      <div
                        className={cn(
                          "absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform",
                          faq.active ? "translate-x-4" : "translate-x-0.5"
                        )}
                      />
                    </button>
                    <button
                      onClick={() => handleEdit(faq)}
                      className="rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-[#1a1a1a] hover:text-zinc-300"
                    >
                      <Edit className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(faq)}
                      className="rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-rose-400/10 hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Blog Posts Tab */}
        {activeTab === "blog" && (
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-3"
          >
            {blogPosts.map((post) => (
              <motion.div
                key={post.id}
                variants={item}
                className="rounded-xl border border-[#2a2a2a] bg-[#111] p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap">
                      <p className="text-sm font-medium text-white">{post.title}</p>
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-medium",
                          post.status === "Published"
                            ? "bg-emerald-400/10 text-emerald-400 border-emerald-400/20"
                            : "bg-amber-400/10 text-amber-400 border-amber-400/20"
                        )}
                      >
                        {post.status}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-zinc-500 line-clamp-2">{post.excerpt}</p>
                    <p className="mt-2 text-[10px] text-zinc-600">
                      By {post.author} |{" "}
                      {new Date(post.date).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button
                      onClick={() => toggleBlogStatus(post.id)}
                      className="rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-[#1a1a1a] hover:text-zinc-300"
                      title={post.status === "Published" ? "Unpublish" : "Publish"}
                    >
                      {post.status === "Published" ? (
                        <Eye className="h-3.5 w-3.5" />
                      ) : (
                        <EyeOff className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <button
                      onClick={() => handleEdit(post)}
                      className="rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-[#1a1a1a] hover:text-zinc-300"
                    >
                      <Edit className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(post)}
                      className="rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-rose-400/10 hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Add/Edit Modal */}
        <Modal
          isOpen={showModal}
          onClose={() => {
            setShowModal(false);
            setEditingItem(null);
          }}
          title={
            editingItem
              ? `Edit ${activeTab === "testimonials" ? "Testimonial" : activeTab === "faqs" ? "FAQ" : "Blog Post"}`
              : `Add ${activeTab === "testimonials" ? "Testimonial" : activeTab === "faqs" ? "FAQ" : "Blog Post"}`
          }
          size="lg"
        >
          <div className="space-y-5">
            {/* Testimonial Form */}
            {activeTab === "testimonials" && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
                      Name *
                    </label>
                    <input
                      type="text"
                      value={testForm.name}
                      onChange={(e) => setTestForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="Customer name"
                      className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#4B5320]/60"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
                      Role
                    </label>
                    <input
                      type="text"
                      value={testForm.role}
                      onChange={(e) => setTestForm((f) => ({ ...f, role: e.target.value }))}
                      placeholder="e.g. Business Executive"
                      className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#4B5320]/60"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
                    Content *
                  </label>
                  <textarea
                    value={testForm.content}
                    onChange={(e) => setTestForm((f) => ({ ...f, content: e.target.value }))}
                    placeholder="Testimonial content..."
                    rows={4}
                    className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#4B5320]/60 resize-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
                    Rating
                  </label>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((r) => (
                      <button
                        key={r}
                        onClick={() => setTestForm((f) => ({ ...f, rating: r }))}
                        className="p-0.5"
                      >
                        <Star
                          className={cn(
                            "h-5 w-5 transition-colors",
                            r <= testForm.rating
                              ? "fill-amber-400 text-amber-400"
                              : "text-zinc-700 hover:text-zinc-500"
                          )}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* FAQ Form */}
            {activeTab === "faqs" && (
              <>
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
                    Question *
                  </label>
                  <input
                    type="text"
                    value={faqForm.question}
                    onChange={(e) => setFaqForm((f) => ({ ...f, question: e.target.value }))}
                    placeholder="Enter the question"
                    className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#4B5320]/60"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
                    Answer *
                  </label>
                  <textarea
                    value={faqForm.answer}
                    onChange={(e) => setFaqForm((f) => ({ ...f, answer: e.target.value }))}
                    placeholder="Enter the answer"
                    rows={5}
                    className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#4B5320]/60 resize-none"
                  />
                </div>
              </>
            )}

            {/* Blog Post Form */}
            {activeTab === "blog" && (
              <>
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
                    Title *
                  </label>
                  <input
                    type="text"
                    value={blogForm.title}
                    onChange={(e) => setBlogForm((f) => ({ ...f, title: e.target.value }))}
                    placeholder="Blog post title"
                    className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#4B5320]/60"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
                    Excerpt *
                  </label>
                  <textarea
                    value={blogForm.excerpt}
                    onChange={(e) => setBlogForm((f) => ({ ...f, excerpt: e.target.value }))}
                    placeholder="Brief summary of the post"
                    rows={3}
                    className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#4B5320]/60 resize-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
                    Author
                  </label>
                  <input
                    type="text"
                    value={blogForm.author}
                    onChange={(e) => setBlogForm((f) => ({ ...f, author: e.target.value }))}
                    placeholder="Author name"
                    className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#4B5320]/60"
                  />
                </div>
              </>
            )}

            {/* Actions */}
            <div className="flex items-center justify-end gap-2 border-t border-[#2a2a2a] pt-4">
              <button
                onClick={() => {
                  setShowModal(false);
                  setEditingItem(null);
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
                {editingItem ? "Save Changes" : "Add"}
              </button>
            </div>
          </div>
        </Modal>

        {/* Delete Confirmation Modal */}
        <Modal
          isOpen={showDeleteModal}
          onClose={() => {
            setShowDeleteModal(false);
            setDeletingItem(null);
          }}
          title="Delete Item"
          size="sm"
        >
          {deletingItem && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 rounded-lg border border-rose-400/20 bg-rose-400/5 p-4">
                <Trash2 className="h-5 w-5 text-rose-400 flex-shrink-0" />
                <p className="text-xs text-zinc-300">
                  Are you sure you want to delete{" "}
                  <span className="font-semibold text-white">
                    {getDeleteItemName().slice(0, 60)}
                    {getDeleteItemName().length > 60 ? "..." : ""}
                  </span>
                  ? This action cannot be undone.
                </p>
              </div>
              <div className="flex items-center justify-end gap-2">
                <button
                  onClick={() => {
                    setShowDeleteModal(false);
                    setDeletingItem(null);
                  }}
                  className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-4 py-2 text-xs text-zinc-400 transition-colors hover:text-white"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  className="rounded-lg bg-rose-500/20 px-4 py-2 text-xs font-medium text-rose-400 transition-colors hover:bg-rose-500/30"
                >
                  Delete
                </button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
}

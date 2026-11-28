"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { adminApi } from "@/lib/adminApi";
import { AdminPageHeader } from "@/components/admin/AdminUI";
import StatCards, { type StatCard } from "@/components/admin/StatCards";

type Stats = { blogs: number; enquiries: number; newEnq: number; images: number };

const EMPTY_STATS: Stats = { blogs: 0, enquiries: 0, newEnq: 0, images: 0 };

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>(EMPTY_STATS);

  useEffect(() => {
    (async () => {
      try {
        const [blogs, enquiries, images] = await Promise.all([
          adminApi.getBlogs(),
          adminApi.getEnquiries(),
          adminApi.getImages(),
        ]);
        setStats({
          blogs: blogs.length,
          enquiries: enquiries.length,
          newEnq: enquiries.filter((item: { status?: string }) => item.status === "new").length,
          images: images.length,
        });
      } catch {
        // Leave the cards at zero when the API is unavailable.
      }
    })();
  }, []);

  const cards: StatCard[] = [
    { label: "Blog Posts", value: stats.blogs, color: "#c89d54" },
    { label: "Enquiries", value: stats.enquiries, color: "#0ea5e9" },
    { label: "New Enquiries", value: stats.newEnq, color: "#f59e0b" },
    { label: "Images", value: stats.images, color: "#10b981" },
  ];

  return (
    <div>
      <AdminPageHeader title="Dashboard Overview" />
      <StatCards cards={cards} />
      <div style={{ background: "#fff", borderRadius: 14, padding: 20, boxShadow: "0 4px 14px rgba(0,0,0,.05)" }}>
        <h2 style={{ fontSize: 16, fontWeight: 800, marginBottom: 8 }}>Welcome</h2>
        <p style={{ fontSize: 14, color: "#64748b", lineHeight: 1.6 }}>
          Manage blogs, enquiries and images. Project content lives in the website code and is edited there.
        </p>
        <p style={{ fontSize: 12, color: "#94a3b8", marginTop: 12 }}>
          Website: <Link href="/" style={{ color: "#d11141" }}>Home</Link> · API: http://localhost:5000
        </p>
      </div>
    </div>
  );
}

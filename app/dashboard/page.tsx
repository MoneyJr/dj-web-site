"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { FanDashboard } from "@/components/dashboard/FanDashboard";
import { DJDashboard } from "@/components/dashboard/DJDashboard";
import { PromoterDashboard } from "@/components/dashboard/PromoterDashboard";

export default function DashboardPage() {
  const { user } = useAppStore();
  const router = useRouter();

  useEffect(() => {
    if (!user) router.push("/login");
  }, [user, router]);

  if (!user) return null;

  return (
    <div className="min-h-screen">
      {user.role === "FAN" && <FanDashboard user={user} />}
      {user.role === "DJ" && <DJDashboard user={user} />}
      {user.role === "PROMOTER" && <PromoterDashboard user={user} />}
    </div>
  );
}

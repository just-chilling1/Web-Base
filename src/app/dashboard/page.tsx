"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { dashboardContent } from "@/config/dashboard.config";
import { getCachedClientUser } from "@/lib/auth-client-cache";
import { RouteLoading } from "@/components/ui/route-loading";

const DashboardVideoTrack = dynamic(
  () =>
    import("@/components/dashboard/DashboardVideoTrack").then((m) => ({
      default: m.DashboardVideoTrack,
    })),
  { loading: () => <RouteLoading /> }
);

export default function DashboardPage() {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");

  useEffect(() => {
    const hash = window.location.hash;
    if (
      hash &&
      hash.includes("error=") &&
      (hash.includes("otp_expired") || hash.includes("access_denied") || hash.includes("recovery"))
    ) {
      const hashParams = new URLSearchParams(hash.substring(1));
      const errorDesc =
        hashParams.get("error_description") || "This password reset link has expired or is invalid.";
      router.replace(`/reset-password?error=${encodeURIComponent(errorDesc.replace(/\+/g, " "))}`);
    }
  }, [router]);

  useEffect(() => {
    void getCachedClientUser().then((user) => {
      if (!user) return;
      const metaName = user.user_metadata?.full_name as string | undefined;
      if (metaName) {
        setFirstName(metaName.split(" ")[0] ?? "");
        return;
      }
      const emailPrefix = user.email?.split("@")[0];
      if (emailPrefix) setFirstName(emailPrefix);
    });
  }, []);

  const welcomeTitle = firstName
    ? `${dashboardContent.title}, ${firstName}`
    : dashboardContent.title;

  return (
    <div className="page-container mx-auto w-full max-w-7xl">
      <header className="flex min-w-0 flex-col gap-3 pt-1">
        {dashboardContent.eyebrow ? <span className="page-eyebrow">{dashboardContent.eyebrow}</span> : null}
        <h1 className="ds-h1">{welcomeTitle}</h1>
        <p className="ds-subtitle max-w-3xl" suppressHydrationWarning>
          {dashboardContent.subtitle}
        </p>
      </header>

      <div className="min-w-0 flex flex-col gap-6 lg:gap-8">
        <DashboardVideoTrack />
      </div>
    </div>
  );
}

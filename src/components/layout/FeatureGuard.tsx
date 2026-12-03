"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { isFeatureEnabled, type FeatureId } from "@/config/features.config";

interface FeatureGuardProps {
  feature: FeatureId;
  children: React.ReactNode;
}

export function FeatureGuard({ feature, children }: FeatureGuardProps) {
  const router = useRouter();
  const enabled = isFeatureEnabled(feature);

  useEffect(() => {
    if (!enabled) {
      router.replace("/dashboard");
    }
  }, [enabled, router]);

  if (!enabled) return null;

  return <>{children}</>;
}

"use client";

import { LicenseRightsPanel } from "@/features/premium-license-rights/components/LicenseRightsPanel";
import { PremiumWorkflowShell } from "@/components/premium/PremiumWorkflowShell";
import { getPremiumTrainingVideoByFeature } from "@/lib/training-content";

/** Reseller & License Rights — training video + activation form. */
export default function LicenseRightsPage() {
  const training = getPremiumTrainingVideoByFeature("premium-license-rights");

  return (
    <PremiumWorkflowShell
      title="Reseller & License Rights"
      subtitle={`Request activation from support — your ticket is filed as "License Rights".`}
      training={training ?? undefined}
    >
      <LicenseRightsPanel />
    </PremiumWorkflowShell>
  );
}

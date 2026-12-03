import { FeatureGuard } from "@/components/layout/FeatureGuard";
import { loadFeaturePage } from "@/lib/load-feature-page";

const AccountPage = loadFeaturePage(
  () => import("@/features/account/pages/AccountPage"),
  "Loading Reseller & License Rights..."
);

export default function Page() {
  return (
    <FeatureGuard feature="premium-license-rights">
      <AccountPage />
    </FeatureGuard>
  );
}

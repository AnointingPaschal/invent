import { AuthGate } from "@/components/auth/auth-gate";
import { DashboardLayout } from "@/components/layout/dashboard-layout";

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGate>
      <DashboardLayout>{children}</DashboardLayout>
    </AuthGate>
  );
}

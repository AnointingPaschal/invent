import { WorkerAuthGate } from "@/components/worker/worker-auth-gate";
import { WorkerLayout } from "@/components/worker/worker-layout";

export default function WorkerPortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <WorkerAuthGate>
      <WorkerLayout>{children}</WorkerLayout>
    </WorkerAuthGate>
  );
}

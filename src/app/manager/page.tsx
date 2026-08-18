import { AppHeader } from "@/components/layout/AppHeader";
import { ManagerDashboard } from "@/components/manager/ManagerDashboard";
import { currentManager } from "@/mocks/currentUser";

export const metadata = {
  title: "Manager view — AI CPQ",
};

export default function ManagerPage() {
  return (
    <>
      <AppHeader user={currentManager} />
      <main className="flex-1 bg-page">
        <ManagerDashboard />
      </main>
    </>
  );
}

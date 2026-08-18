import { AppHeader } from "@/components/layout/AppHeader";
import { IseDashboard } from "@/components/ise/IseDashboard";
import { cases } from "@/mocks/cases";
import { currentIse } from "@/mocks/currentUser";
import { getCasesForIse } from "@/lib/selectors";

export const metadata = {
  title: "ISE view — AI CPQ",
};

export default function IsePage() {
  const myCases = getCasesForIse(cases, currentIse.id);

  return (
    <>
      <AppHeader user={currentIse} />
      <main className="flex-1 bg-page">
        <IseDashboard user={currentIse} myCases={myCases} />
      </main>
    </>
  );
}

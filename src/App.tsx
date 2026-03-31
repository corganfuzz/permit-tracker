import { useState } from "react";
import { AppShell } from "./components/layout/AppShell";
import { FacilityView } from "./components/views/FacilityView";
import { PermitDatesView } from "./components/views/PermitDatesView";
import { ChecklistsView } from "./components/views/ChecklistsView";

export type ViewIndex = 0 | 1 | 2;

export default function App() {
  const [currentView, setCurrentView] = useState<ViewIndex>(0);

  const views = [
    <FacilityView key="facility" />,
    <PermitDatesView key="permits" />,
    <ChecklistsView key="checklists" />,
  ];

  return (
    <AppShell
      currentView={currentView}
      onNavigate={setCurrentView}
    >
      {views[currentView]}
    </AppShell>
  );
}
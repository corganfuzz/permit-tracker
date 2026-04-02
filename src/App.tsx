import { useState } from "react";
import { AppShell } from "./components/layout/AppShell";
import { FacilityView } from "./components/views/FacilityView";
import { PermitDatesView } from "./components/views/PermitDatesView";
import { ChecklistsView } from "./components/views/ChecklistsView";
import { Slide } from "@fluentui/react-motion-components-preview";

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
      {/* appear={true} is required to play the enter animation on mount.
          outY="20px" gives the slide offset — content enters from 20px below.
          key forces a fresh mount (and thus fresh animation) on every view change. */}
      <Slide
        key={currentView}
        appear={true}
        visible={true}
        duration={250}
        easing="cubic-bezier(0.33,0,0.1,1)"
        outY="20px"
      >
        <div>{views[currentView]}</div>
      </Slide>
    </AppShell>
  );
}
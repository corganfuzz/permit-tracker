import { type ReactNode } from "react";
import type { ViewIndex } from "../../../App";

export interface AppShellProps {
    currentView: ViewIndex;
    onNavigate: (v: ViewIndex) => void;
    children: ReactNode;
}

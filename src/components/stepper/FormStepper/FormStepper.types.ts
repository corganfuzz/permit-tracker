import type { ViewIndex } from "../../../App";

export interface FormStepperProps {
    currentView: ViewIndex;
    onNavigate: (v: ViewIndex) => void;
    stepLabels: string[];
    stepSubLabels: string[];
}

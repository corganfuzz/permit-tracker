import { type ReactNode } from "react";

export interface SectionCardProps {
    title: string;
    children: ReactNode;
    initiallyExpanded?: boolean;
    collapsible?: boolean;
    accentColor?: string;
    meta?: ReactNode;
}

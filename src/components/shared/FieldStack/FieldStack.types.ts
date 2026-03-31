import { type ReactNode } from "react";

export interface FieldStackProps {
    label: string;
    hint?: string;
    children: ReactNode;
    required?: boolean;
}

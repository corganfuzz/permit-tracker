import type { ChecklistItem } from "../../../types/permit";

export interface IdChecklistProps {
    items: ChecklistItem[];
    onChange: (items: ChecklistItem[]) => void;
}

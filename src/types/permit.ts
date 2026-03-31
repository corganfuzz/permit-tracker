export interface Facility {
    id: string;
    name: string;
    city: string;
    state: string;
    businessUnit: string;
    country: string;
    representative?: Representative;
}

export interface Representative {
    id: string;
    name: string;
    title: string;
    email: string;
    phone: string;
    tags: string[];
    initials: string;
    presence: "available" | "busy" | "away" | "offline";
}

export interface PermitEntry {
    id: string;
    permitNo: string;
    permitType: string;
    effectiveDate: string;
    expirationDate: string;
    files: UploadedFile[];
}

export interface UploadedFile {
    id: string;
    name: string;
    size: number;
    uploadedAt: Date;
}

export type OperationKey =
    | "painting" | "blasting" | "plating"
    | "solvent" | "welding" | "washing"
    | "pressure" | "hazwaste" | "engines"
    | "petroleum";

export interface Operation {
    key: OperationKey;
    label: string;
    note: string;
}

export interface ChecklistItem {
    key: string;
    label: string;
    checked: boolean;
    value: string;
    placeholder?: string;
}

export interface PermitFormState {
    facilities: Facility[];
    operations: Record<OperationKey, Operation>;
    airPermits: PermitEntry[];
    stormWaterPermit: PermitEntry;
    swpppPermit: PermitEntry;
    wasteWaterPermit: PermitEntry;
    permitChecklist: ChecklistItem[];
    planChecklist: ChecklistItem[];
    registrationChecklist: ChecklistItem[];
    idChecklist: ChecklistItem[];
    rcraStatus: string;
}
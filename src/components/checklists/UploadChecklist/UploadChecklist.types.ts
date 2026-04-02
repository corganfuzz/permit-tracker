export interface UploadChecklistItem {
    key: string;
    label: string;
}

export interface UploadChecklistProps {
    items: UploadChecklistItem[];
    categoryOptions: string[];
}

export interface UploadedFile {
    id: string;
    name: string;
    size: string;
    category: string;
    progress: number;
    done: boolean;
}

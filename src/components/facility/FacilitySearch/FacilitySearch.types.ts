import type { Facility } from "../../../types/permit";

export interface FacilitySearchProps {
    selected: Facility[];
    onChange: (f: Facility[]) => void;
}

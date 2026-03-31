import type { Facility, Representative } from "./types/permit";
import { appColors } from "./theme/theme";

export const MOCK_REPRESENTATIVES: Record<string, Representative> = {
    "1": {
        id: "1",
        name: "Jorge Martinez",
        title: "Environmental Health & Safety Lead",
        email: "j.martinez@energycorp.com",
        phone: "(713) 555-0142",
        tags: ["EHS Dept", "Houston, TX", "Upstream"],
        initials: "JM",
        presence: "available"
    },
    "2": {
        id: "2",
        name: "Sarah Jenkins",
        title: "Senior Compliance Officer",
        email: "s.jenkins@energycorp.com",
        phone: "(409) 555-0982",
        tags: ["Compliance", "Beaumont", "Midstream"],
        initials: "SJ",
        presence: "busy"
    },
    "3": {
        id: "3",
        name: "Michael Chen",
        title: "Terminal Operations Manager",
        email: "m.chen@energycorp.com",
        phone: "(361) 555-0321",
        tags: ["Operations", "Corpus Christi", "Logistics"],
        initials: "MC",
        presence: "away"
    }
};

export const MOCK_FACILITIES: Facility[] = [
    { 
        id: "1", 
        name: "Houston Plant 4", 
        city: "Houston", 
        state: "TX", 
        businessUnit: "Upstream", 
        country: "USA",
        representative: MOCK_REPRESENTATIVES["1"]
    },
    { 
        id: "2", 
        name: "Beaumont Facility 2", 
        city: "Beaumont", 
        state: "TX", 
        businessUnit: "Midstream", 
        country: "USA",
        representative: MOCK_REPRESENTATIVES["2"]
    },
    { 
        id: "3", 
        name: "Corpus Christi Terminal", 
        city: "Corpus Christi", 
        state: "TX", 
        businessUnit: "Downstream", 
        country: "USA",
        representative: MOCK_REPRESENTATIVES["3"]
    },
    { 
        id: "4", 
        name: "Midland Basin Station", 
        city: "Midland", 
        state: "TX", 
        businessUnit: "Upstream", 
        country: "USA",
        representative: MOCK_REPRESENTATIVES["1"]
    },
    { 
        id: "5", 
        name: "Laredo Processing Plant", 
        city: "Laredo", 
        state: "TX", 
        businessUnit: "Midstream", 
        country: "USA",
        representative: MOCK_REPRESENTATIVES["2"]
    },
];

export const MOCK_OPERATIONS = [
    { key: "painting", label: "Painting / Coatings" },
    { key: "blasting", label: "Abrasive blasting" },
    { key: "plating", label: "Metal plating" },
    { key: "solvent", label: "Solvent cleaning / Degreasing" },
    { key: "welding", label: "Welding" },
    { key: "washing", label: "Equipment washing" },
    { key: "pressure", label: "Pressure testing" },
    { key: "hazwaste", label: "Hazardous waste storage" },
    { key: "engines", label: "Non-electrical stationary engines" },
    { key: "petroleum", label: "Petroleum / oil storage >1000 gal." },
];

export const MOCK_PERMIT_TYPES = [
    { key: "air", label: "Air permit", accent: appColors.brand },
    { key: "sw", label: "Storm water", accent: appColors.teal },
    { key: "swppp", label: "SWPPP", accent: appColors.gray },
    { key: "ww", label: "Waste water", accent: appColors.brand },
];

export const MOCK_CHECKLIST_PERMITS = [
    { key: "air", label: "Air permit" },
    { key: "sw", label: "Storm water permit" },
    { key: "ww", label: "Waste water discharge permit", attached: true, fileName: "permit_ww_2024.pdf" },
];

export const MOCK_CHECKLIST_PLANS = [
    { key: "spcc", label: "Spill prevention control & countermeasures (SPCC)" },
    { key: "swppp", label: "Storm water pollution prevention (SWPPP)" },
    { key: "aei", label: "Annual emissions inventory report" },
];

export const MOCK_CHECKLIST_REG = [
    { key: "nec", label: "No exposure certification (PA)", checked: false, value: "", placeholder: "Date or certification ID…" },
    { key: "wmp", label: "Waste minimization plan / Annual progress report", checked: false, value: "", placeholder: "Date or report ID…" },
    { key: "aws", label: "Annual waste summary", checked: false, value: "", placeholder: "Date or report ID…" },
    { key: "sara", label: "SARA Title III Tier II", checked: false, value: "", placeholder: "Date or filing ID…" },
    { key: "wwp", label: "Water well permit", checked: false, value: "", placeholder: "Permit number…" },
    { key: "reg", label: "Registration / Reporting (other)", checked: false, value: "", placeholder: "ID or reference number…" },
];

export const MOCK_CHECKLIST_ID = [
    { key: "steers", label: "STEERS-SDID waste registration (TX)", checked: false, value: "", placeholder: "Registration number…" },
    { key: "sic", label: "Standard industrial classification (SIC)", checked: false, value: "", placeholder: "SIC code…" },
    { key: "naics", label: "NAICS code", checked: false, value: "", placeholder: "NAICS code…" },
    { key: "fepa", label: "Federal EPA ID#", checked: false, value: "", placeholder: "EPA ID number…" },
    { key: "sepa", label: "Federal state EPA ID#", checked: false, value: "", placeholder: "State EPA ID number…" },
    { key: "wepa", label: "Waste water EPA ID#", checked: false, value: "", placeholder: "EPA ID number…" },
    { key: "ain", label: "Agency interest / Registration number (AIN)", checked: false, value: "", placeholder: "AIN or registration number…" },
];

export const MOCK_STEP_LABELS = ["Facility info", "Permit dates", "Checklists"];
export const MOCK_STEP_SUBLABELS = ["Select & verify", "Dates & docs", "Compliance"];

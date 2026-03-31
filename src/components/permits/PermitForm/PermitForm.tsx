import { useState } from "react";
import { Input, tokens } from "@fluentui/react-components";
import { FieldStack } from "../../shared/FieldStack";
import { DropZone } from "../../shared/DropZone";
import { appColors } from "../../../theme/theme";
import { MOCK_PERMIT_TYPES } from "../../../mockData";
import { useStyles } from "./PermitForm.styles";
import { type PermitEntry } from "./PermitForm.types";

const emptyEntry = (): PermitEntry => ({
    permitNo: "", permitType: "", effectiveDate: "", expirationDate: "",
});

export function PermitForm() {
    const [activeTab, setActiveTab] = useState(0);
    const classes = useStyles();
    const [entries, setEntries] = useState<Record<string, PermitEntry[]>>({
        air: [emptyEntry()],
        sw: [emptyEntry()],
        swppp: [emptyEntry()],
        ww: [emptyEntry()],
    });

    function updateEntry(
        key: string,
        idx: number,
        field: keyof PermitEntry,
        value: string
    ) {
        setEntries(prev => ({
            ...prev,
            [key]: prev[key].map((e, i) => i === idx ? { ...e, [field]: value } : e),
        }));
    }

    function addEntry(key: string) {
        setEntries(prev => ({ ...prev, [key]: [...prev[key], emptyEntry()] }));
    }

    const activeKey = MOCK_PERMIT_TYPES[activeTab].key;

    return (
        <div>
            {/* ── Tabs ── */}
            <div className={classes.tabContainer}>
                {MOCK_PERMIT_TYPES.map((p, i) => {
                    const isActive = i === activeTab;
                    return (
                        <button
                            key={p.key}
                            onClick={() => setActiveTab(i)}
                            className={classes.tabButton}
                            style={{
                                borderBottom: isActive
                                    ? `3px solid ${appColors.brand}`
                                    : "3px solid transparent",
                                borderRight: i < MOCK_PERMIT_TYPES.length - 1
                                    ? `1px solid ${appColors.grayBorder}`
                                    : "none",
                                backgroundColor: isActive ? "#fff5f4" : "#fff",
                                color: isActive ? appColors.brand : appColors.textMuted,
                                fontWeight: isActive ? tokens.fontWeightSemibold : tokens.fontWeightRegular,
                            }}
                        >
                            {p.label}
                        </button>
                    );
                })}
            </div>

            {/* ── Active permit panel ── */}
            <div className={classes.panelContainer}>
                {entries[activeKey].map((entry, idx) => (
                    <div
                        key={idx}
                        style={{
                            marginBottom: idx < entries[activeKey].length - 1 ? 24 : 0,
                            paddingBottom: idx < entries[activeKey].length - 1 ? 24 : 0,
                            borderBottom: idx < entries[activeKey].length - 1
                                ? `1px solid ${appColors.grayBorder}`
                                : "none",
                        }}
                    >
                        {entries[activeKey].length > 1 && (
                            <span className={classes.subtitle}>
                                Entry {idx + 1}
                            </span>
                        )}

                        <FieldStack
                            label="Permit number"
                            hint="Assigned by the regulatory agency"
                            required
                        >
                            <Input
                                size="large"
                                placeholder="e.g. AIR-2024-001"
                                value={entry.permitNo}
                                onChange={(_, d) => updateEntry(activeKey, idx, "permitNo", d.value)}
                            />
                        </FieldStack>

                        <FieldStack label="Permit type">
                            <Input
                                size="large"
                                placeholder="e.g. Title V, Minor Source…"
                                value={entry.permitType}
                                onChange={(_, d) => updateEntry(activeKey, idx, "permitType", d.value)}
                            />
                        </FieldStack>

                        <div className={classes.dateInputContainer}>
                            <div className={classes.dateInputColumn}>
                                <FieldStack label="Effective date" required>
                                    <input
                                        type="date"
                                        value={entry.effectiveDate}
                                        onChange={e => updateEntry(activeKey, idx, "effectiveDate", e.target.value)}
                                        className={classes.dateInput}
                                    />
                                </FieldStack>
                            </div>

                            <div className={classes.dateInputColumn}>
                                <FieldStack label="Expiration date" required>
                                    <input
                                        type="date"
                                        value={entry.expirationDate}
                                        onChange={e => updateEntry(activeKey, idx, "expirationDate", e.target.value)}
                                        className={classes.dateInput}
                                    />
                                </FieldStack>
                            </div>
                        </div>

                        <FieldStack
                            label="Permit document"
                            hint="Upload the signed permit issued by the regulatory agency"
                        >
                            <DropZone />
                        </FieldStack>
                    </div>
                ))}

                {/* Add another */}
                <button
                    onClick={() => addEntry(activeKey)}
                    className={classes.addAnotherBtn}
                >
                    + Add another {MOCK_PERMIT_TYPES[activeTab].label.toLowerCase()}
                </button>
            </div>
        </div>
    );
}

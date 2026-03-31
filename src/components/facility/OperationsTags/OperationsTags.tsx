import { useState } from "react";
import { Textarea, Field } from "@fluentui/react-components";
import { MOCK_OPERATIONS } from "../../../mockData";
import { useStyles } from "./OperationsTags.styles";

export function OperationsTags() {
    const classes = useStyles();
    const [selected, setSelected] = useState<string[]>(["painting", "pressure"]);
    const [notes, setNotes] = useState<Record<string, string>>({});

    function toggleOp(key: string) {
        setSelected(prev =>
            prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]
        );
    }

    return (
        <div>
            {/* Tag pool */}
            <div className={classes.tagPool}>
                {MOCK_OPERATIONS.map(op => {
                    const on = selected.includes(op.key);
                    return (
                        <button
                            key={op.key}
                            onClick={() => toggleOp(op.key)}
                            className={`${classes.tagButton} ${on ? classes.tagButtonOn : classes.tagButtonOff}`}
                        >
                            <span className={classes.tagIcon}>{on ? "✕" : "+"}</span>
                            {op.label}
                        </button>
                    );
                })}
            </div>

            {/* Notes for selected */}
            {selected.length > 0 && (
                <div className={classes.notesContainer}>
                    <span className={classes.subHeader}>
                        Notes for selected operations
                    </span>
                    <div className={classes.notesStack}>
                        {selected.map(key => {
                            const op = MOCK_OPERATIONS.find(o => o.key === key)!;
                            return (
                                <div
                                    key={key}
                                    className={`${classes.fieldStack} ${classes.noteItem}`}
                                >
                                    <Field label={op.label}>
                                        <Textarea
                                            placeholder="Optional note for this operation…"
                                            value={notes[key] ?? ""}
                                            onChange={(_, d) => setNotes(prev => ({ ...prev, [key]: d.value }))}
                                            size="medium"
                                            resize="vertical"
                                        />
                                    </Field>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}

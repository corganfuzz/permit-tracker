import { useState } from "react";
import { Textarea, Field, InteractionTag, InteractionTagPrimary, InteractionTagSecondary } from "@fluentui/react-components";
import { Toolbox20Regular } from "@fluentui/react-icons";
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

    function removeOp(key: string) {
        setSelected(prev => prev.filter(k => k !== key));
    }

    return (
        <div>
            {/* Tag pool */}
            <div className={classes.tagPool} role="list">
                {MOCK_OPERATIONS.map(op => {
                    const isSelected = selected.includes(op.key);
                    return (
                        <InteractionTag
                            key={op.key}
                            selected={isSelected}
                            onClick={() => toggleOp(op.key)}
                            appearance={isSelected ? "brand" : "outline"}
                            shape="rounded"
                            size="medium"
                        >
                            <InteractionTagPrimary
                                icon={<Toolbox20Regular />}
                                hasSecondaryAction
                            >
                                {op.label}
                            </InteractionTagPrimary>
                            <InteractionTagSecondary
                                aria-label="remove"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    removeOp(op.key);
                                }}
                            />
                        </InteractionTag>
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

import { Textarea, Field, InteractionTag, InteractionTagPrimary, InteractionTagSecondary } from "@fluentui/react-components";
import { bundleIcon, CheckmarkCircle20Filled, CheckmarkCircle20Regular } from "@fluentui/react-icons";
import { useStyles } from "./IdChecklist.styles";
import { type IdChecklistProps } from "./IdChecklist.types";

const SelectionIcon = bundleIcon(CheckmarkCircle20Filled, CheckmarkCircle20Regular);

export function IdChecklist({ items, onChange }: IdChecklistProps) {
    const classes = useStyles();

    function update(key: string, checked: boolean, value: string) {
        onChange(items.map(it => it.key === key ? { ...it, checked, value } : it));
    }

    return (
        <div className={classes.container}>
            {/* Tag pool */}
            <div className={classes.tagPool} role="list">
                {items.map(item => {
                    const isSelected = item.checked;
                    return (
                        <InteractionTag
                            key={item.key}
                            selected={isSelected}
                            onClick={() => update(item.key, !isSelected, isSelected ? "" : item.value)}
                            appearance={isSelected ? "brand" : "outline"}
                            shape="rounded"
                            size="medium"
                        >
                            <InteractionTagPrimary
                                icon={<SelectionIcon />}
                                hasSecondaryAction
                            >
                                {item.label}
                            </InteractionTagPrimary>
                            <InteractionTagSecondary
                                aria-label="remove"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    update(item.key, false, "");
                                }}
                            />
                        </InteractionTag>
                    );
                })}
            </div>

            {/* Input fields for checked items */}
            {items.some(it => it.checked) && (
                <div style={{ marginTop: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
                    {items.filter(it => it.checked).map(item => (
                        <div key={item.key} className={classes.inputContainer}>
                            <Field label={item.label}>
                                <Textarea
                                    placeholder={item.placeholder || "Enter ID # or Type…"}
                                    value={item.value}
                                    onChange={(_, d) => update(item.key, true, d.value)}
                                    size="medium"
                                    resize="vertical"
                                />
                            </Field>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

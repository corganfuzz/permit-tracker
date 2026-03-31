import { Textarea, Field } from "@fluentui/react-components";
import { useStyles } from "./IdChecklist.styles";
import { type IdChecklistProps } from "./IdChecklist.types";

export function IdChecklist({ items, onChange }: IdChecklistProps) {
    const classes = useStyles();

    function update(key: string, checked: boolean, value: string) {
        onChange(items.map(it => it.key === key ? { ...it, checked, value } : it));
    }

    return (
        <div className={classes.container}>
            {/* Chip pool */}
            <div className={classes.tagPool}>
                {items.map(item => {
                    const on = item.checked;
                    return (
                        <button
                            key={item.key}
                            onClick={() => update(item.key, !on, on ? "" : item.value)}
                            className={`${classes.tagButton} ${on ? classes.tagButtonOn : classes.tagButtonOff}`}
                        >
                            <span className={classes.tagIcon}>{on ? "✕" : "+"}</span>
                            {item.label}
                        </button>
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

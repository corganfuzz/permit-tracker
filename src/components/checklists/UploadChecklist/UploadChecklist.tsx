import { useState } from "react";
import { DropZone } from "../../shared/DropZone";
import { useStyles } from "./UploadChecklist.styles";
import { type UploadChecklistProps } from "./UploadChecklist.types";

export function UploadChecklist({ items }: UploadChecklistProps) {
    const [expanded, setExpanded] = useState<Record<string, boolean>>({});
    const classes = useStyles();

    function toggle(key: string) {
        setExpanded(prev => ({ ...prev, [key]: !prev[key] }));
    }

    return (
        <div className={classes.container}>
            <span className={classes.instruction}>
                Select an item to attach the required document
            </span>

            {items.map(item => {
                const on = !!expanded[item.key];
                return (
                    <div
                        key={item.key}
                        className={`${classes.itemWrapper} ${on ? classes.itemWrapperOn : classes.itemWrapperOff}`}
                    >
                        {/* Row trigger */}
                        <div
                            onClick={() => toggle(item.key)}
                            className={`${classes.rowTrigger} ${on ? classes.rowTriggerOnHover : ""}`}
                        >
                            {/* chevron */}
                            <span className={`${classes.chevron} ${on ? classes.chevronOn : classes.chevronOff}`}>
                                ▾
                            </span>
                            <span
                                className={`${on ? classes.bodyStrong : classes.body} ${on ? classes.labelOn : classes.labelOff}`}
                            >
                                {item.label}
                            </span>
                            {!on && (
                                <span className={`${classes.body} ${classes.attachText}`}>
                                    Attach →
                                </span>
                            )}
                        </div>

                        {/* Expand — DropZone below label, newline pattern */}
                        <div className={`${classes.dropZoneContainer} ${on ? classes.dropZoneContainerOn : classes.dropZoneContainerOff}`}>
                            <div className={classes.dropZonePadding}>
                                <DropZone />
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

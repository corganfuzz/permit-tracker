import React from "react";
import { CheckmarkFilled } from "@fluentui/react-icons";
import type { ViewIndex } from "../../../App";
import { useStyles } from "./FormStepper.styles";
import { type FormStepperProps } from "./FormStepper.types";

export function FormStepper({ currentView, onNavigate, stepLabels, stepSubLabels }: FormStepperProps) {
    const classes = useStyles();
    return (
        <div className={classes.container}>
            {stepLabels.map((label, i) => {
                const done = i < currentView;
                const active = i === currentView;

                return (
                    <React.Fragment key={i}>
                        <button
                            onClick={() => onNavigate(i as ViewIndex)}
                            className={`${classes.stepButton} ${active ? classes.stepButtonActive : classes.stepButtonInactive}`}
                        >
                            {/* number / check */}
                            <div className={`${classes.iconCircle} ${done ? classes.iconDone : active ? classes.iconActive : classes.iconPending}`}>
                                {done ? <CheckmarkFilled fontSize={14} /> : i + 1}
                            </div>

                            {/* labels */}
                            <div className={classes.labelContainer}>
                                <span
                                    className={`${classes.stepLabel} ${done ? classes.stepLabelDone : active ? classes.stepLabelActive : classes.stepLabelPending}`}
                                >
                                    {label}
                                </span>
                                <span className={classes.stepSub}>
                                    {stepSubLabels[i]}
                                </span>
                            </div>
                        </button>
                        {i < stepLabels.length - 1 && (
                            <div className={classes.dividerContainer}>
                                <div className={classes.dividerLine} />
                            </div>
                        )}
                    </React.Fragment>
                );
            })}
        </div>
    );
}

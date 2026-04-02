import { useState, useEffect } from "react";
import { useStyles } from "./SectionCard.styles";
import { type SectionCardProps } from "./SectionCard.types";

export function SectionCard({ title, children, initiallyExpanded = true, collapsible = true, accentColor, meta }: SectionCardProps) {
    const classes = useStyles();
    const [expanded, setExpanded] = useState(initiallyExpanded);
    
    // Auto-expand if the prop changes to true (controlled-like behavior for initial state updates)
    useEffect(() => {
        if (initiallyExpanded) {
            setExpanded(true);
        }
    }, [initiallyExpanded]);

    const toggle = () => {
        if (collapsible) setExpanded(!expanded);
    };

    return (
        <section
            className={classes.sectionCard}
            style={accentColor ? { borderTop: `4px solid ${accentColor}` } : {}}
        >
            <div
                className={`${classes.sectionHeader} ${!collapsible ? classes.nonCollapsibleHeader : ""}`}
                onClick={toggle}
            >
                <div style={{ display: "flex", alignItems: "center", gap: "12px", flexGrow: 1 }}>
                    <h3 className={classes.sectionTitle}>{title}</h3>
                    {meta}
                </div>
                {collapsible && (
                    <span className={`${classes.chevron} ${expanded ? classes.chevronExpanded : classes.chevronCollapsed}`}>
                        ▼
                    </span>
                )}
            </div>
            <div className={`${classes.sectionContent} ${expanded ? classes.contentVisible : classes.contentHidden}`}>
                {children}
            </div>
        </section>
    );
}

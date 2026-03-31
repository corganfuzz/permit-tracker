import { Persona } from "@fluentui/react-components";
import { MailRegular, CallRegular } from "@fluentui/react-icons";
import { useStyles } from "./PersonaCard.styles";
import { type PersonaCardProps } from "./PersonaCard.types";

export function PersonaCard({ representative }: PersonaCardProps) {
    const classes = useStyles();
    if (!representative) {
        return (
            <div className={classes.emptyState}>
                <span className={`${classes.caption} ${classes.emptyStateText}`}>
                    Select a facility to see the assigned representative
                </span>
            </div>
        );
    }

    return (
        <div className={classes.container}>
            <div className={classes.cardContent}>
                <Persona
                    name={representative.name}
                    secondaryText={representative.title}
                    presence={{ status: representative.presence as any }}
                    avatar={{
                        initials: representative.initials,
                        color: "brand",
                    }}
                    size="huge"
                />

                {/* Tags */}
                <div className={classes.tagsContainer}>
                    {representative.tags.map(tag => (
                        <span key={tag} className={`${classes.caption} ${classes.tag}`}>
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Contacts */}
                <div className={classes.contactsContainer}>
                    {[
                        { icon: <MailRegular fontSize={14} />, value: representative.email },
                        { icon: <CallRegular fontSize={14} />, value: representative.phone },
                    ].map((c, i) => (
                        <div key={i} className={classes.contactRow}>
                            <span className={classes.contactIcon}>{c.icon}</span>
                            <span className={`${classes.body} ${classes.contactValue}`}>{c.value}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Footer */}
            <div className={classes.footerContainer}>
                <span className={`${classes.caption} ${classes.footerText}`}>
                    Verified from Microsoft 365
                </span>
            </div>
        </div>
    );
}

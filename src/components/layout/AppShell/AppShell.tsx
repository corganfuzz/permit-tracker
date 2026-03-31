import { Button } from "@fluentui/react-components";
import { FormStepper } from "../../stepper/FormStepper";
import { MOCK_STEP_LABELS, MOCK_STEP_SUBLABELS } from "../../../mockData";
import { useStyles } from "./AppShell.styles";
import { type AppShellProps } from "./AppShell.types";

export function AppShell({ currentView, onNavigate, children }: AppShellProps) {
    const classes = useStyles();
    const isLast = currentView === 2;

    return (
        <div className={classes.root}>
            {/* ── Page ── */}
            <main className={classes.main}>
                <div className={classes.container}>

                    {/* ── Sidebar (Stepper) ── */}
                    <aside className={classes.sidebar}>
                        <FormStepper
                            currentView={currentView}
                            onNavigate={onNavigate}
                            stepLabels={MOCK_STEP_LABELS}
                            stepSubLabels={MOCK_STEP_SUBLABELS}
                        />
                    </aside>

                    {/* ── Content Pane ── */}
                    <div className={classes.contentPane}>
                        <div className={classes.header}>
                            <h1 className={classes.pageTitle}>
                                Environmental Permit Tracker
                            </h1>

                            <div className={classes.savedBadge}>
                                <span className={classes.savedDot} />
                                <span className={classes.savedText}>Saved</span>
                            </div>
                        </div>

                        <div>{children}</div>
                    </div>

                </div>
            </main>

            {/* ── Footer ── */}
            {isLast && (
                <footer className={classes.footer}>
                    <div className={classes.footerContainer}>
                        {/* Empty spacer mapping to sidebar width */}
                        <div className={classes.footerSpacer} />
                        <div className={classes.footerContent}>
                            <Button
                                appearance="primary"
                                size="large"
                                style={{ minWidth: 160 }}
                                onClick={() => console.log("Submit Permit")}
                            >
                                Submit Permit application
                            </Button>
                        </div>
                    </div>
                </footer>
            )}
        </div>
    );
}

import { Select, makeStyles, typographyStyles } from "@fluentui/react-components";
import { SectionCard } from "../../shared/SectionCard";
import { FieldStack } from "../../shared/FieldStack";
import { UploadChecklist } from "../../checklists/UploadChecklist";
import { IdChecklist } from "../../checklists/IdChecklist";
import { appColors } from "../../../theme/theme";
import {
    MOCK_CHECKLIST_PERMITS,
    MOCK_CHECKLIST_PLANS,
    MOCK_CHECKLIST_REG,
    MOCK_CHECKLIST_ID
} from "../../../mockData";
import { useState } from "react";
import { type ChecklistItem } from "../../../types/permit";

const useStyles = makeStyles({
    caption: {
        ...typographyStyles.caption1,
        color: appColors.textMuted,
    },
});

export function ChecklistsView() {
    const classes = useStyles();
    const [regItems, setRegItems] = useState<ChecklistItem[]>(MOCK_CHECKLIST_REG);
    const [idItems, setIdItems] = useState<ChecklistItem[]>(MOCK_CHECKLIST_ID);

    return (
        <div>
            <SectionCard
                title="Permit checklist"
                collapsible
                accentColor={appColors.brand}
                meta={<span className={classes.caption}>Electronic copy required</span>}
            >
                <UploadChecklist 
                    items={MOCK_CHECKLIST_PERMITS} 
                    categoryOptions={[
                        "Air permit", 
                        "Storm water permit", 
                        "Waste water discharge permit"
                    ]}
                />
            </SectionCard>

            <SectionCard
                title="Plan checklist"
                collapsible
                accentColor={appColors.teal}
                meta={<span className={classes.caption}>Electronic copy required</span>}
            >
                <UploadChecklist 
                    items={MOCK_CHECKLIST_PLANS} 
                    categoryOptions={[
                        "SPCC Plan", 
                        "SWPPP Plan", 
                        "Annual emissions inventory"
                    ]}
                />
            </SectionCard>

            <SectionCard
                title="Registration / reporting checklist"
                collapsible
                accentColor={appColors.gray}
            >
                <IdChecklist items={regItems} onChange={setRegItems} />
            </SectionCard>

            <SectionCard
                title="ID / classification checklist"
                collapsible
                accentColor={appColors.brand}
            >
                <FieldStack label="RCRA generator status">
                    <Select>
                        <option value="">Select status…</option>
                        <option>LQG — Large quantity generator</option>
                        <option>SQG — Small quantity generator</option>
                        <option>VSQG — Very small quantity generator</option>
                    </Select>
                </FieldStack>

                <IdChecklist items={idItems} onChange={setIdItems} />
            </SectionCard>
        </div>
    );
}

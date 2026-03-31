import { useState } from "react";
import { makeStyles, typographyStyles } from "@fluentui/react-components";
import { SectionCard } from "../../shared/SectionCard";
import { FacilitySearch } from "../../facility/FacilitySearch";
import { OperationsTags } from "../../facility/OperationsTags";
import { PersonaCard } from "../../facility/PersonaCard";
import { type Facility } from "../../../types/permit";

const useStyles = makeStyles({
    instruction: {
        ...typographyStyles.body1,
        color: "#616161",
        marginBottom: "16px",
        display: "block",
    },
});

export function FacilityView() {
    const classes = useStyles();
    const [selectedFacs, setSelectedFacs] = useState<Facility[]>([]);

    return (
        <div>
            <SectionCard title="Facility Search" initiallyExpanded={true}>
                <span className={classes.instruction}>
                    Search and select the facilities associated with this permit tracker
                </span>
                <FacilitySearch
                    selected={selectedFacs}
                    onChange={setSelectedFacs}
                />
            </SectionCard>

            <SectionCard title="Facility Representative" initiallyExpanded={selectedFacs.length > 0}>
                <PersonaCard
                    representative={selectedFacs.length > 0 ? selectedFacs[0].representative : undefined}
                />
            </SectionCard>

            <SectionCard title="Facility Operations" initiallyExpanded={true}>
                <span className={classes.instruction}>
                    Select the operations active at this facility to determine permit requirements
                </span>
                <OperationsTags />
            </SectionCard>
        </div>
    );
}

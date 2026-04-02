import { makeStyles, typographyStyles } from "@fluentui/react-components";
import { appColors } from "../../../theme/theme";

export const useStyles = makeStyles({
    sectionCard: {
        backgroundColor: "#fff",
        borderRadius: "8px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.05), 0 0 1px rgba(0,0,0,0.1)",
        marginBottom: "24px",
        border: `1px solid ${appColors.grayBorder}`,
    },
    sectionHeader: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "16px 20px",
        cursor: "pointer",
        ":hover": { backgroundColor: "#faf9f8" },
        transition: "background .2s",
    },
    nonCollapsibleHeader: {
        cursor: "default",
        ":hover": { backgroundColor: "transparent" },
    },
    sectionTitle: {
        ...typographyStyles.subtitle1,
        color: appColors.text,
        margin: 0,
    },
    chevron: {
        fontSize: "12px",
        transition: "transform .2s ease",
        color: appColors.gray,
    },
    chevronExpanded: {
        transform: "rotate(0deg)",
    },
    chevronCollapsed: {
        transform: "rotate(-90deg)",
    },
    sectionContent: {
        padding: "0 24px 24px 24px",
        transition: "max-height .3s ease, opacity .3s",
    },
    contentVisible: {
        maxHeight: "2000px",
        opacity: 1,
        paddingTop: "4px",
        overflow: "visible",
    },
    contentHidden: {
        maxHeight: 0,
        opacity: 0,
        paddingBottom: 0,
        overflow: "hidden",
    },
});

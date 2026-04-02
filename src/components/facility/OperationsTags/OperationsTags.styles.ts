import { makeStyles, tokens, typographyStyles } from "@fluentui/react-components";
import { appColors } from "../../../theme/theme";

export const useStyles = makeStyles({
    fieldStack: {
        display: "flex",
        flexDirection: "column",
        rowGap: tokens.spacingVerticalMNudge,
    },
    instruction: {
        ...typographyStyles.subtitle1,
        color: appColors.textSubtle,
        marginBottom: "12px",
        display: "block",
    },
    subHeader: {
        ...typographyStyles.subtitle1,
        color: appColors.textMuted,
        marginBottom: "8px",
        display: "block",
    },
    tagPool: {
        display: "flex",
        flexWrap: "wrap",
        gap: "8px",
    },
    notesContainer: {
        marginTop: "16px",
    },
    notesStack: {
        display: "flex",
        flexDirection: "column",
        gap: "8px",
    },
    noteItem: {
        padding: "12px 14px",
        backgroundColor: "#fff5f4",
        border: `1px solid #f5c0bb`,
        borderRadius: "4px",
    },
});

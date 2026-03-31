import { makeStyles, tokens, typographyStyles } from "@fluentui/react-components";
import { appColors } from "../../../theme/theme";

export const useStyles = makeStyles({
    body1: typographyStyles.body1,
    container: {
        display: "flex",
        flexDirection: "column",
        gap: "12px",
    },
    tagPool: {
        display: "flex",
        flexWrap: "wrap",
        gap: "8px",
    },
    tagButton: {
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        padding: "6px 12px",
        borderRadius: "16px",
        fontSize: tokens.fontSizeBase300,
        cursor: "pointer",
        fontFamily: tokens.fontFamilyBase,
        transition: "all .15s",
    },
    tagButtonOn: {
        border: `1px solid ${appColors.brand}`,
        backgroundColor: appColors.brand,
        color: "#fff",
        fontWeight: tokens.fontWeightSemibold,
    },
    tagButtonOff: {
        border: `1px solid ${appColors.grayMed}`,
        backgroundColor: "#fff",
        color: appColors.textMuted,
        fontWeight: tokens.fontWeightRegular,
    },
    tagIcon: {
        fontSize: "14px",
        lineHeight: 1,
    },
    inputContainer: {
        marginTop: "12px",
        padding: "12px 14px",
        backgroundColor: "#fff5f4",
        border: `1px solid #f5c0bb`,
        borderRadius: "4px",
    },
    input: {
        width: "100%",
        backgroundColor: "transparent",
    },
});

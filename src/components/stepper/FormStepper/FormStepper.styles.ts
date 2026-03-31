import { makeStyles, typographyStyles, tokens } from "@fluentui/react-components";
import { appColors } from "../../../theme/theme";

export const useStyles = makeStyles({
    container: {
        display: "flex",
        flexDirection: "column",
        backgroundColor: "transparent",
    },
    stepButton: {
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "12px 16px",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        textAlign: "left",
        transition: "all 0.2s ease",
    },
    stepButtonActive: {
        backgroundColor: "#ffffff",
        boxShadow: "0 2px 4px rgba(0,0,0,0.05), 0 0 2px rgba(0,0,0,0.1)",
    },
    stepButtonInactive: {
        backgroundColor: "transparent",
        boxShadow: "none",
        ":hover": {
            backgroundColor: "rgba(255, 255, 255, 0.5)",
        },
    },
    iconCircle: {
        width: "24px",
        height: "24px",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        fontSize: tokens.fontSizeBase200,
        fontWeight: tokens.fontWeightSemibold,
    },
    iconDone: {
        backgroundColor: appColors.success,
        border: "none",
        color: "#fff",
    },
    iconActive: {
        backgroundColor: appColors.brand,
        border: "none",
        color: "#fff",
    },
    iconPending: {
        backgroundColor: "transparent",
        border: `2px solid ${appColors.grayMed}`,
        color: appColors.gray,
    },
    labelContainer: {
        display: "flex",
        flexDirection: "column",
        gap: "2px",
    },
    stepLabel: {
        ...typographyStyles.body1Strong,
        lineHeight: 1.2,
    },
    stepLabelDone: {
        color: appColors.success,
    },
    stepLabelActive: {
        color: appColors.brand,
    },
    stepLabelPending: {
        color: appColors.textMuted,
    },
    stepSub: {
        ...typographyStyles.caption1,
        color: appColors.textSubtle,
    },
    dividerContainer: {
        height: "20px",
        display: "flex",
        paddingLeft: "27px",
    },
    dividerLine: {
        width: "2px",
        minHeight: "100%",
        backgroundColor: "#aba8a8ff",
        borderRadius: "1px",
    },
});

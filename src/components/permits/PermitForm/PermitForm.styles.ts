import { makeStyles, typographyStyles, tokens } from "@fluentui/react-components";
import { appColors } from "../../../theme/theme";

export const useStyles = makeStyles({
    subtitle: {
        ...typographyStyles.subtitle1,
        color: appColors.textMuted,
        display: "block",
        marginBottom: "12px",
    },
    body: typographyStyles.body1,
    tabContainer: {
        display: "flex",
        backgroundColor: "#fff",
        border: `1px solid ${appColors.grayBorder}`,
        borderBottom: "none",
        borderRadius: "4px 4px 0 0",
        overflow: "hidden",
    },
    tabButton: {
        flexGrow: 1,
        padding: "10px 8px",
        border: "none",
        fontSize: tokens.fontSizeBase400,
        cursor: "pointer",
        fontFamily: tokens.fontFamilyBase,
        transition: "all .15s",
    },
    panelContainer: {
        backgroundColor: "#fff",
        border: `1px solid ${appColors.grayBorder}`,
        borderTop: "none",
        borderRadius: "0 0 4px 4px",
        padding: "20px",
        marginBottom: "12px",
    },
    dateInputContainer: {
        display: "flex",
        gap: "20px",
        flexWrap: "wrap",
    },
    dateInputColumn: {
        flexGrow: 1,
        minWidth: "200px",
    },
    dateInput: {
        width: "100%",
        boxSizing: "border-box",
        height: "40px",
        padding: "0 12px",
        border: `1px solid ${appColors.grayMed}`,
        borderRadius: "4px",
        fontSize: tokens.fontSizeBase400,
        fontFamily: tokens.fontFamilyBase,
        color: appColors.text,
        outline: "none",
    },
    addAnotherBtn: {
        background: "none",
        border: "none",
        cursor: "pointer",
        color: appColors.brand,
        fontSize: tokens.fontSizeBase400,
        marginTop: "12px",
        fontFamily: tokens.fontFamilyBase,
        padding: 0,
    },
});

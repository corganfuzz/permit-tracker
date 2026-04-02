import { makeStyles, typographyStyles } from "@fluentui/react-components";
import { appColors } from "../../../theme/theme";

export const useStyles = makeStyles({
    searchBox: {
        width: "100%",
        minWidth: "100%",
        maxWidth: "100%",
    },
    resultName: {
        ...typographyStyles.body1Strong,
        display: "block",
    },
    resultMeta: {
        ...typographyStyles.caption1,
        color: appColors.textMuted,
    },
    wrapper: {
        position: "relative",
        width: "100%",
        display: "flex",
        flexDirection: "column",
    },
    dropdown: {
        position: "absolute",
        top: "calc(100% + 4px)",
        left: 0,
        right: 0,
        backgroundColor: "#fff",
        border: `1px solid ${appColors.grayMed}`,
        borderRadius: "4px",
        zIndex: 100,
        boxShadow: "0 4px 16px rgba(0,0,0,.1)",
    },
    resultItem: {
        padding: "9px 14px",
        cursor: "pointer",
        borderBottom: `1px solid ${appColors.grayBorder}`,
        backgroundColor: "#fff",
        ":hover": {
            backgroundColor: appColors.grayLight,
        },
    },
    emptyResult: {
        padding: "12px 14px",
    },
    emptyResultText: {
        color: appColors.textSubtle,
    },
    chipsContainer: {
        display: "flex",
        flexWrap: "wrap",
        gap: "6px",
        marginTop: "10px",
    },
});

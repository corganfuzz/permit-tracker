import { makeStyles, typographyStyles } from "@fluentui/react-components";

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

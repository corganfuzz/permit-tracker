import { makeStyles, tokens } from "@fluentui/react-components";

export const useStyles = makeStyles({
    root: {
        display: "flex",
        flexDirection: "column",
        rowGap: tokens.spacingVerticalMNudge,
        marginBottom: "16px",
    },
});

import { makeStyles, typographyStyles } from "@fluentui/react-components";
import { appColors } from "../../../theme/theme";

export const useStyles = makeStyles({
    caption: typographyStyles.caption1,
    body: typographyStyles.body1,
    emptyState: {
        padding: "8px 0",
    },
    emptyStateText: {
        color: appColors.textSubtle,
        fontStyle: "italic",
    },
    container: {
        display: "flex",
        flexDirection: "column",
        gap: "16px",
    },
    cardContent: {
        display: "flex",
        flexDirection: "column",
        gap: "8px",
    },
    tagsContainer: {
        display: "flex",
        gap: "6px",
        flexWrap: "wrap",
        marginTop: "4px",
    },
    tag: {
        display: "inline-flex",
        alignItems: "center",
        gap: "4px",
        color: appColors.textMuted,
        backgroundColor: appColors.grayLight,
        border: `1px solid ${appColors.grayBorder}`,
        borderRadius: "2px",
        padding: "2px 8px",
    },
    contactsContainer: {
        display: "flex",
        flexDirection: "column",
        gap: "6px",
        marginTop: "10px",
        paddingTop: "14px",
        borderTop: `1px solid ${appColors.grayBorder}`,
    },
    contactRow: {
        display: "flex",
        alignItems: "center",
        gap: "8px",
    },
    contactIcon: {
        color: appColors.brand,
    },
    contactValue: {
        color: appColors.textMuted,
    },
    footerContainer: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        paddingTop: "12px",
        borderTop: `1px solid ${appColors.grayBorder}`,
    },
    footerText: {
        color: appColors.textSubtle,
    },
});

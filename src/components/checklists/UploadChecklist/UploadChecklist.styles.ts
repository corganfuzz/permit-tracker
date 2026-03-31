import { makeStyles, typographyStyles } from "@fluentui/react-components";
import { appColors } from "../../../theme/theme";

export const useStyles = makeStyles({
    body: typographyStyles.body1,
    bodyStrong: typographyStyles.body1Strong,
    container: {
        display: "flex",
        flexDirection: "column",
        gap: "3px",
    },
    instruction: {
        ...typographyStyles.body1,
        color: appColors.textSubtle,
        marginBottom: "8px",
        display: "block",
    },
    itemWrapper: {
        borderRadius: "4px",
        overflow: "hidden",
        transition: "border-color .15s, background .15s",
    },
    itemWrapperOff: {
        border: `1px solid ${appColors.grayBorder}`,
        backgroundColor: "#fff",
    },
    itemWrapperOn: {
        border: `1px solid #f5c0bb`,
        backgroundColor: "#fff5f4",
    },
    rowTrigger: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
        padding: "10px 12px",
        cursor: "pointer",
        ":hover": {
            backgroundColor: appColors.grayLight,
        },
    },
    rowTriggerOnHover: {
        backgroundColor: "transparent",
        ":hover": {
            backgroundColor: "transparent",
        },
    },
    chevron: {
        fontSize: "10px",
        transition: "transform .2s",
        display: "inline-block",
        flexShrink: 0,
    },
    chevronOff: {
        color: appColors.textSubtle,
        transform: "rotate(-90deg)",
    },
    chevronOn: {
        color: appColors.brand,
        transform: "rotate(0deg)",
    },
    labelOff: {
        flexGrow: 1,
        color: appColors.text,
    },
    labelOn: {
        flexGrow: 1,
        color: "#8b1a14",
    },
    attachText: {
        color: appColors.brand,
    },
    dropZoneContainer: {
        overflow: "hidden",
        transition: "max-height .3s ease",
    },
    dropZoneContainerOff: {
        maxHeight: 0,
    },
    dropZoneContainerOn: {
        maxHeight: "400px",
    },
    dropZonePadding: {
        padding: "0 12px 14px 32px",
    },
});

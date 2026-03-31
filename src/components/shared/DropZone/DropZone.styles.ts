import { makeStyles, typographyStyles, tokens } from "@fluentui/react-components";
import { appColors } from "../../../theme/theme";

export const useStyles = makeStyles({
    body1Strong: typographyStyles.body1Strong,
    body1: typographyStyles.body1,
    caption: typographyStyles.caption1,
    dropZoneArea: {
        border: `2px dashed ${appColors.grayMed}`,
        borderRadius: "4px",
        padding: "28px 20px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "8px",
        cursor: "pointer",
        textAlign: "center",
        backgroundColor: appColors.grayLight,
        transition: "all .2s",
    },
    dropZoneAreaDragging: {
        border: `2px dashed ${appColors.brand}`,
        backgroundColor: "#fff5f4",
    },
    iconCircle: {
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        backgroundColor: "#fde8e7",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    },
    uploadIcon: {
        color: appColors.brand,
    },
    clickToUploadText: {
        color: appColors.brand,
    },
    filesContainer: {
        border: `1px solid ${appColors.grayBorder}`,
        borderRadius: "4px",
        overflow: "hidden",
    },
    fileRow: {
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "10px 14px",
        borderBottom: `1px solid ${appColors.grayBorder}`,
    },
    fileRowDone: {
        backgroundColor: "#fafffe",
    },
    fileRowPending: {
        backgroundColor: "#fff",
    },
    fileRowLast: {
        borderBottom: "none",
    },
    docIconWrap: {
        width: "32px",
        height: "32px",
        borderRadius: "4px",
        backgroundColor: "#fde8e7",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
    },
    docIcon: {
        color: appColors.brand,
    },
    fileDetails: {
        flexGrow: 1,
        minWidth: 0,
    },
    fileName: {
        display: "block",
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
    },
    fileMeta: {
        color: appColors.textMuted,
    },
    progressTrack: {
        marginTop: "4px",
        height: "3px",
        backgroundColor: appColors.grayBorder,
        borderRadius: "2px",
    },
    progressBar: {
        height: "3px",
        borderRadius: "2px",
        transition: "width .3s ease, background .3s",
    },
    progressBarPending: {
        backgroundColor: appColors.brand,
    },
    progressBarDone: {
        backgroundColor: appColors.success,
    },
    fileActions: {
        display: "flex",
        alignItems: "center",
        gap: "6px",
        flexShrink: 0,
    },
    checkIcon: {
        color: appColors.success,
    },
    removeBtn: {
        backgroundColor: "none",
        background: "none",
        border: "none",
        cursor: "pointer",
        color: appColors.textSubtle,
        display: "flex",
        padding: "2px",
    },
    addBtn: {
        width: "100%",
        padding: "8px 14px",
        border: "none",
        borderTop: `1px solid ${appColors.grayBorder}`,
        backgroundColor: "#fff",
        cursor: "pointer",
        textAlign: "left",
        color: appColors.brand,
        fontSize: tokens.fontSizeBase300,
        fontFamily: tokens.fontFamilyBase,
    },
});

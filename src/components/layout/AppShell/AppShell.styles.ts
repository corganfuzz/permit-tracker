import { makeStyles, tokens, typographyStyles } from "@fluentui/react-components";
import { appColors } from "../../../theme/theme";

export const useStyles = makeStyles({
    pageTitle: {
        fontSize: tokens.fontSizeHero800,
        fontWeight: tokens.fontWeightRegular,
        lineHeight: tokens.lineHeightHero800,
        margin: 0,
        color: tokens.colorNeutralForeground1,
        letterSpacing: "-0.02em",
        "@media (min-width: 600px)": {
            fontSize: tokens.fontSizeHero900,
            lineHeight: tokens.lineHeightHero900,
        },
        "@media (min-width: 1024px)": {
            fontSize: "42px",
            lineHeight: "52px",
            fontWeight: tokens.fontWeightRegular,
        }
    },
    savedText: {
        ...typographyStyles.caption1Strong,
        color: appColors.success,
    },
    root: { display: "flex", flexDirection: "column", minHeight: "100vh" },
    main: { flexGrow: 1, backgroundColor: "#f3f2f1" },
    container: { maxWidth: "1600px", margin: "0 auto", display: "flex", minHeight: "100%" },
    sidebar: { width: "300px", padding: "48px 24px 48px 32px", position: "sticky", top: 0, height: "max-content", flexShrink: 0 },
    contentPane: { flexGrow: 1, padding: "48px 48px 80px 24px", maxWidth: "1000px" },
    header: { marginBottom: "32px", display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" },
    savedBadge: { display: "flex", alignItems: "center", gap: "6px", padding: "6px 12px", backgroundColor: appColors.successBg, borderRadius: "16px", marginBottom: "4px" },
    savedDot: { width: "7px", height: "7px", borderRadius: "50%", backgroundColor: appColors.success, display: "inline-block", flexShrink: 0 },
    footer: { backgroundColor: "#fff", borderTop: `1px solid ${appColors.grayBorder}`, padding: "16px 0", flexShrink: 0 },
    footerContainer: { maxWidth: "1600px", margin: "0 auto", display: "flex" },
    footerSpacer: { width: "300px", flexShrink: 0, padding: "0 24px 0 32px" },
    footerContent: { flexGrow: 1, padding: "0 48px 0 24px", maxWidth: "1000px", display: "flex", justifyContent: "flex-end" },
});

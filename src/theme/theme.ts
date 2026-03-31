import {
    createLightTheme,
    createDarkTheme,
    type BrandVariants,
    type Theme,
} from "@fluentui/react-components";

const brand: BrandVariants = {
    10: "#1a0300",
    20: "#3b0700",
    30: "#5e0c00",
    40: "#831100",
    50: "#a81600",
    60: "#ce1b00",
    70: "#DA291C",   // primary brand
    80: "#e14e43",
    90: "#e8726a",
    100: "#ee9390",
    110: "#f3b3b1",
    120: "#f7cece",
    130: "#fae4e4",
    140: "#fdf0f0",
    150: "#fef8f8",
    160: "#fff",
};

export const lightTheme: Theme = {
    ...createLightTheme(brand),
    fontFamilyBase: '"Segoe UI", system-ui, sans-serif',
};

export const darkTheme: Theme = {
    ...createDarkTheme(brand),
    fontFamilyBase: '"Segoe UI", system-ui, sans-serif',
};

// design tokens used throughout the app
export const appColors = {
    brand: "#DA291C",
    brandHover: "#b82217",
    teal: "#00a499",
    tealLight: "#e0f5f4",
    gray: "#78757B",
    grayLight: "#f3f2f1",
    grayBorder: "#edebe9",
    grayMed: "#d2d0ce",
    text: "#323130",
    textMuted: "#605e5c",
    textSubtle: "#a19f9d",
    success: "#107c10",
    successBg: "#dff6dd",
    white: "#ffffff",
} as const;
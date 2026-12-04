import { alpha, createTheme } from "@mui/material/styles";

import type { PaletteMode, Theme } from "@mui/material/styles";

const fontFamily = '"Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

const palettes = {
  light: {
    primary: "#6A2785",
    primaryContrast: "#FFFFFF",
    background: "#F6F7F9",
    paper: "#FFFFFF",
    divider: "#E5E7EB",
    text: "#111318",
    textSecondary: "#5F6672",
    success: "#14935B",
    error: "#D93636",
    warning: "#C57A00",
    info: "#0E86A8"
  },
  dark: {
    primary: "#A56CC1",
    primaryContrast: "#0E0F12",
    background: "#0E0F12",
    paper: "#16181C",
    divider: "#262931",
    text: "#F2F3F5",
    textSecondary: "#9AA1AD",
    success: "#34C77B",
    error: "#F06464",
    warning: "#F0A936",
    info: "#3BB7DA"
  }
};

export const createAppTheme = (mode: PaletteMode): Theme => {
  const colors = palettes[mode];

  return createTheme({
    palette: {
      mode,
      primary: { main: colors.primary, contrastText: colors.primaryContrast },
      success: { main: colors.success },
      error: { main: colors.error },
      warning: { main: colors.warning },
      info: { main: colors.info },
      background: { default: colors.background, paper: colors.paper },
      divider: colors.divider,
      text: { primary: colors.text, secondary: colors.textSecondary }
    },
    shape: { borderRadius: 12 },
    typography: {
      fontFamily,
      h4: { fontWeight: 700, fontSize: "1.625rem", letterSpacing: "-0.02em" },
      h5: { fontWeight: 700, fontSize: "1.25rem", letterSpacing: "-0.01em" },
      h6: { fontWeight: 600, fontSize: "1.0625rem" },
      subtitle1: { fontWeight: 600 },
      subtitle2: { fontWeight: 600, fontSize: "0.8125rem" },
      body2: { fontSize: "0.875rem" },
      caption: { fontSize: "0.75rem" },
      button: { textTransform: "none", fontWeight: 600, letterSpacing: 0 },
      overline: { fontWeight: 600, letterSpacing: "0.06em", fontSize: "0.6875rem" }
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: { colorScheme: mode },
          body: {
            backgroundColor: colors.background,
            WebkitFontSmoothing: "antialiased",
            WebkitTapHighlightColor: "transparent",
            fontFeatureSettings: '"tnum" 1, "cv11" 1'
          },
          "*": { scrollbarWidth: "thin", scrollbarColor: `${colors.divider} transparent` },
          ":focus-visible": { outline: `2px solid ${colors.primary}`, outlineOffset: 2 },
          "input::-webkit-calendar-picker-indicator": { cursor: "pointer", opacity: 0.7 }
        }
      },
      MuiPaper: {
        defaultProps: { elevation: 0 },
        styleOverrides: { root: { backgroundImage: "none" } }
      },
      MuiCard: {
        defaultProps: { variant: "outlined" },
        styleOverrides: { root: { borderColor: colors.divider } }
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: { borderRadius: 10, paddingInline: 16, minHeight: 40 },
          sizeSmall: { minHeight: 32, paddingInline: 12 },
          sizeLarge: { minHeight: 48 },
          outlined: { borderColor: colors.divider }
        }
      },
      MuiIconButton: {
        styleOverrides: { root: { borderRadius: 10 } }
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            backgroundColor: colors.paper,
            "& .MuiOutlinedInput-notchedOutline": { borderColor: colors.divider }
          },
          input: {
            "&:-webkit-autofill": {
              WebkitBoxShadow: `0 0 0 100px ${colors.paper} inset`,
              WebkitTextFillColor: colors.text,
              caretColor: colors.text,
              borderRadius: "inherit"
            }
          }
        }
      },
      MuiDialog: {
        defaultProps: { maxWidth: "sm", fullWidth: true },
        styleOverrides: {
          paper: { borderRadius: 16, margin: 16, width: "calc(100% - 32px)", border: `1px solid ${colors.divider}` }
        }
      },
      MuiDialogTitle: {
        styleOverrides: { root: { fontWeight: 700, fontSize: "1.25rem", padding: "24px 28px 8px" } }
      },
      MuiDialogContent: {
        styleOverrides: { root: { paddingLeft: 28, paddingRight: 28 } }
      },
      MuiDialogActions: {
        styleOverrides: { root: { padding: "16px 28px 24px", gap: 8 } }
      },
      MuiChip: {
        styleOverrides: {
          root: { fontWeight: 500, borderRadius: 8 },
          outlined: { borderColor: colors.divider }
        }
      },
      MuiToggleButton: {
        styleOverrides: {
          root: {
            textTransform: "none",
            fontWeight: 600,
            borderColor: colors.divider,
            borderRadius: 10,
            "&.Mui-selected": { borderColor: "transparent" }
          }
        }
      },
      MuiTab: {
        styleOverrides: { root: { textTransform: "none", fontWeight: 600, minHeight: 44 } }
      },
      MuiTabs: {
        styleOverrides: { root: { minHeight: 44 }, indicator: { height: 2, borderRadius: 2 } }
      },
      MuiLinearProgress: {
        styleOverrides: {
          root: { height: 8, borderRadius: 8, backgroundColor: alpha(colors.primary, 0.12) },
          bar: { borderRadius: 8 }
        }
      },
      MuiTooltip: {
        styleOverrides: { tooltip: { fontSize: "0.75rem", borderRadius: 8 } }
      },
      MuiMenu: {
        styleOverrides: { paper: { border: `1px solid ${colors.divider}`, borderRadius: 12 } }
      },
      MuiSkeleton: {
        styleOverrides: { rounded: { borderRadius: 12 } }
      }
    }
  });
};

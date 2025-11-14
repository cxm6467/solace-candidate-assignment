import { createTheme, ThemeOptions } from "@mui/material/styles";

/**
 * Common theme options shared between light and dark modes
 */
const commonTheme: ThemeOptions = {
  typography: {
    fontFamily: [
      "-apple-system",
      "BlinkMacSystemFont",
      '"Segoe UI"',
      "Roboto",
      '"Helvetica Neue"',
      "Arial",
      "sans-serif",
    ].join(","),
    h1: {
      fontSize: "2.5rem",
      fontWeight: 600,
      lineHeight: 1.2,
    },
    h2: {
      fontSize: "2rem",
      fontWeight: 600,
      lineHeight: 1.3,
    },
    h3: {
      fontSize: "1.75rem",
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h6: {
      fontSize: "1.25rem",
      fontWeight: 500,
      lineHeight: 1.5,
    },
    button: {
      textTransform: "none",
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 500,
          paddingLeft: 20,
          paddingRight: 20,
        },
        outlined: {
          borderWidth: 2,
          "&:hover": {
            borderWidth: 2,
          },
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: "outlined",
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          padding: "12px 16px",
          fontSize: "0.875rem",
          lineHeight: 1.5,
        },
        head: {
          fontWeight: 600,
          fontSize: "0.875rem",
          padding: "16px",
          lineHeight: 1.43,
        },
      },
    },
  },
};

/**
 * Light theme configuration with Solace Health brand colors
 */
export const lightTheme = createTheme({
  ...commonTheme,
  palette: {
    mode: "light",
    primary: {
      main: "#265b4e", // Solace Health brand teal
      light: "#4a7f72",
      dark: "#1a3f35",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#2d6a5f", // Complementary teal variant
      light: "#518e82",
      dark: "#1f4a42",
      contrastText: "#ffffff",
    },
    success: {
      main: "#2e7d32", // Green for success
      light: "#4caf50",
      dark: "#1b5e20",
    },
    warning: {
      main: "#ed6c02",
      light: "#ff9800",
      dark: "#e65100",
    },
    error: {
      main: "#d32f2f",
      light: "#ef5350",
      dark: "#c62828",
    },
    background: {
      default: "#f5f7f6", // Subtle green-tinted gray
      paper: "#ffffff",
    },
    text: {
      primary: "#1a1a1a", // Near-black for better readability
      secondary: "rgba(26, 26, 26, 0.65)",
      disabled: "rgba(26, 26, 26, 0.38)",
    },
    divider: "rgba(38, 91, 78, 0.08)", // Subtle teal tint
    action: {
      hover: "rgba(38, 91, 78, 0.04)",
      selected: "rgba(38, 91, 78, 0.08)",
    },
  },
});

/**
 * Dark theme configuration with Solace Health dark mode colors
 */
export const darkTheme = createTheme({
  ...commonTheme,
  palette: {
    mode: "dark",
    primary: {
      main: "#4a9a87", // Brighter teal for dark mode
      light: "#6db3a3",
      dark: "#347566",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#52a896", // Complementary teal for dark mode
      light: "#75bfaf",
      dark: "#3a7d6d",
      contrastText: "#ffffff",
    },
    success: {
      main: "#66bb6a", // Green for success
      light: "#81c784",
      dark: "#388e3c",
    },
    warning: {
      main: "#ffa726",
      light: "#ffb74d",
      dark: "#f57c00",
    },
    error: {
      main: "#f44336",
      light: "#e57373",
      dark: "#d32f2f",
    },
    background: {
      default: "#0d1412", // Dark with green tint
      paper: "#1a2320", // Slightly lighter with green tint
    },
    text: {
      primary: "#ffffff",
      secondary: "rgba(255, 255, 255, 0.75)",
      disabled: "rgba(255, 255, 255, 0.45)",
    },
    divider: "rgba(74, 154, 135, 0.12)", // Teal-tinted divider
    action: {
      hover: "rgba(74, 154, 135, 0.08)",
      selected: "rgba(74, 154, 135, 0.16)",
    },
  },
});

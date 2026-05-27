import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 600 },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },
  palette: {
    primary: {
      main: "#1CA7A6", // Teal
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#0B3C5D", // Deep Blue
      contrastText: "#ffffff",
    },
    brand: {
      main: "#f97316", // Tailwind orange-500
      contrastText: "#ffffff",
    },
    background: {
      default: "#ffffff", // White background
      paper: "#ffffff",
    },
    text: {
      primary: "#333333", // Dark Grey
      secondary: "#6b7280", // Gray 500
    },
    error: {
      main: "#ef4444", // Red 500
    },
    success: {
      main: "#22c55e", // Green 500
    },
    warning: {
      main: "#f59e0b", // Amber 500
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          boxShadow: "none",
          "&:hover": {
            boxShadow: "none",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
          border: "1px solid #e5e7eb", // border-gray-200
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)", // shadow-xl
          border: "1px solid #f3f4f6", // border-gray-100
        },
      },
    },
  },
});

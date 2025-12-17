"use client";

import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#9c27b0",
    },
    background: {
      default: "#424242",
      paper: "#ffffff",
    },
  },
  components: {
    MuiSlider: {
      styleOverrides: {
        thumb: {
          backgroundColor: "#9c27b0",
        },
        track: {
          backgroundColor: "#9c27b0",
        },
        rail: {
          backgroundColor: "#e0e0e0",
        },
      },
    },
  },
});


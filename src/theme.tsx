import { createTheme } from "@mui/material/styles";
import colors from "tailwindcss/colors";

export const theme = createTheme({
  palette: {
    primary: {
      main: colors.red[500],
      light: colors.red[300],
      dark: colors.red[700],
      contrastText: "#ffffff",
    },
    secondary: {
      main: colors.pink[500],
    },
  },
});

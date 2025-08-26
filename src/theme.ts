import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    background: { default: "#0b0b0f", paper: "#101014" },
    primary: { main: "#4f8cff" },
  },
  shape: { borderRadius: 20 },
});

export default theme;

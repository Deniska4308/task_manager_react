import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        mode: "light",

        primary: {
            light: "#9FA8DAFF",
            main: "#3f51b5",
            dark: "#1a237e",
            contrastText: "#FFFFFF",
        },

        secondary: {
            light: "#dcd8e6",
            main: "#673ab7",
            dark: "#311b92",
            contrastText: "#FFFFFF",
        },

        success: {
            main: "#4CAF50",
        },

        warning: {
            main: "#FB8C00",
        },

        error: {
            main: "#E53935",
        },

        info: {
            main: "#1E88E5",
        },

        background: {
            default: "#602fda",
            paper: "#FFFFFF",
        },

        text: {
            primary: "#1F1B24",
            secondary: "#5F5B66",
        },

        divider: "#D7D2E3",
    },
});

export default theme;
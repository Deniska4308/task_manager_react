import "./style/App.css"
import theme from "./themes/theme"
import { GlobalStyles } from "@mui/material";

import { ThemeProvider } from "@mui/material/styles";
import AuthPage from "./pages/AuthPage";
import HomePage from "./pages/HomePage";
import {useState} from "react";


function App() {
    const [page, setPage] = useState('home');

    const navigate = (pageName) => {
        setPage(pageName);
    }

  return (
      <ThemeProvider theme={theme}>
          < div className="App">
              <GlobalStyles
                  styles={(theme) => ({
                      ":root": {
                          "--primary": theme.palette.primary.main,
                          "--primary-light": theme.palette.primary.light,
                          "--text": theme.palette.text.primary,
                          "--text-secondary": theme.palette.text.secondary,
                          "--text-link": theme.palette.info.main,
                      },
                  })}
              />
              {page === 'home' && (
                  <HomePage navigate={navigate}/>
              )}
              {page === 'auth' && (
                  <AuthPage navigate={navigate}/>
              )}
          </div>
      </ThemeProvider>
  );
}

export default App;

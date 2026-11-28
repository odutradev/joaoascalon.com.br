import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { ToastContainer } from "react-toastify";
import { createRoot } from "react-dom/client";
import { StrictMode, useMemo } from "react";

import { toastContainerConfig } from "@assets/data/toast";
import { createAppTheme } from "@styles/muiBaseTheme";
import useSystemTheme from "@hooks/useSystemTheme";
import defaultConfig from "@assets/config/default";
import Router from "@routes/index";

const App = () => {
  const theme = useSystemTheme();
  const muiTheme = useMemo(() => createAppTheme(theme), [theme]);

  return (
    <ThemeProvider theme={muiTheme}>
      <title>{defaultConfig.title}</title>
      <CssBaseline />
      <ToastContainer {...toastContainerConfig} theme={theme} />
      <Router />
    </ThemeProvider>
  );
};

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

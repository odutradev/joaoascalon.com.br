import { Button } from "@mui/material";
import { useRegisterSW } from "virtual:pwa-register/react";
import { toast } from "react-toastify";

import { UpdateSnackbar } from "./styles";

const updateInterval = 60 * 60 * 1000;

const UpdatePrompt = () => {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker
  } = useRegisterSW({
    onOfflineReady: () => toast.info("App pronto para uso offline"),
    onRegisteredSW: (_, registration) => {
      if (!registration) return;
      setInterval(() => {
        if (navigator.onLine) registration.update();
      }, updateInterval);
    }
  });

  return (
    <UpdateSnackbar
      open={needRefresh}
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      message="Nova versão disponível"
      action={
        <>
          <Button color="inherit" size="small" onClick={() => setNeedRefresh(false)}>
            Depois
          </Button>
          <Button color="primary" variant="contained" size="small" onClick={() => updateServiceWorker(true)}>
            Atualizar
          </Button>
        </>
      }
    />
  );
};

export default UpdatePrompt;

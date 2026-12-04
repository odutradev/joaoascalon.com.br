import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from "@mui/material";
import { AddBoxOutlined, IosShare } from "@mui/icons-material";

import { Step, Steps } from "./styles";

import type { InstallGuideDialogProps } from "./types";

const InstallGuideDialog = ({ open, onClose }: InstallGuideDialogProps) => (
  <Dialog open={open} onClose={onClose} maxWidth="xs">
    <DialogTitle>Instalar o app</DialogTitle>
    <DialogContent>
      <DialogContentText>No Safari, adicione o app à tela de início:</DialogContentText>
      <Steps>
        <Step>
          <span>
            Toque em <IosShare fontSize="small" aria-label="Compartilhar" /> na barra do navegador
          </span>
        </Step>
        <Step>
          <span>
            Escolha <AddBoxOutlined fontSize="small" aria-hidden /> <strong>Adicionar à Tela de Início</strong>
          </span>
        </Step>
        <Step>
          <span>
            Toque em <strong>Adicionar</strong>
          </span>
        </Step>
      </Steps>
    </DialogContent>
    <DialogActions>
      <Button variant="contained" onClick={onClose}>
        Entendi
      </Button>
    </DialogActions>
  </Dialog>
);

export default InstallGuideDialog;

import { useState } from "react";
import { Button, IconButton, ListItemIcon, Menu, MenuItem, Typography } from "@mui/material";
import { DeleteOutline, FileDownloadOutlined, FileUploadOutlined, MoreVert, TableChartOutlined } from "@mui/icons-material";

import { ListRow, RowText } from "@components/listCard/styles";
import SectionHeader from "@components/sectionHeader";
import ConfirmDialog from "@components/confirmDialog";
import PageHeader from "@components/pageHeader";
import PageSection from "@components/pageSection";
import CardGrid from "@components/cardGrid";
import ListCard from "@components/listCard";
import Loading from "@components/loading";
import Errors from "@components/errors";
import useDataManagementPage from "./hook";
import { ActionCard, DangerCard } from "./styles";

import type { MouseEvent } from "react";
import type { CollectionInfo } from "@actions/dataManagement/types";

const DataManagement = () => {
  const {
    collections,
    totalDocuments,
    isLoading,
    error,
    pendingConfirm,
    loadCollections,
    handleExportProject,
    handleExportCollection,
    handleImportFile,
    handleAskClearCollection,
    handleAskDeleteAll,
    handleCloseConfirm,
    handleConfirm
  } = useDataManagementPage();

  const [menu, setMenu] = useState<{ anchor: HTMLElement; collection: CollectionInfo } | null>(null);

  if (isLoading) return <Loading />;
  if (error) return <Errors message={error} onRetry={loadCollections} />;

  const handleOpenMenu = (collection: CollectionInfo) => (event: MouseEvent<HTMLElement>) =>
    setMenu({ anchor: event.currentTarget, collection });

  const handleMenuAction = (action: (collection: CollectionInfo) => void) => () => {
    if (menu) action(menu.collection);
    setMenu(null);
  };

  const confirmMessage =
    pendingConfirm?.kind === "project"
      ? "Apagar todos os dados do caixa, eventos e pessoas? Baixe um backup antes. Isso não pode ser desfeito."
      : `Apagar todos os registros de "${pendingConfirm?.kind === "collection" ? pendingConfirm.label : ""}"? Isso não pode ser desfeito.`;

  return (
    <>
      <PageHeader title="Dados" subtitle={`${totalDocuments} registros salvos no PocketRun`} />

      <PageSection>
        <CardGrid maxColumns={2}>
          <ActionCard>
            <Typography fontWeight={600}>Backup completo</Typography>
            <Typography variant="body2" color="text.secondary">
              Baixa tudo em um arquivo JSON para guardar.
            </Typography>
            <Button variant="contained" startIcon={<FileDownloadOutlined />} onClick={handleExportProject}>
              Baixar backup
            </Button>
          </ActionCard>
          <ActionCard>
            <Typography fontWeight={600}>Restaurar backup</Typography>
            <Typography variant="body2" color="text.secondary">
              Adiciona os registros do arquivo. Não substitui o que já existe.
            </Typography>
            <Button variant="outlined" color="inherit" component="label" startIcon={<FileUploadOutlined />}>
              Escolher arquivo
              <input hidden type="file" accept="application/json,.json" onChange={handleImportFile} />
            </Button>
          </ActionCard>
        </CardGrid>
      </PageSection>

      <PageSection aria-labelledby="collections-title">
        <SectionHeader id="collections-title" title="Coleções" />
        <ListCard>
          {collections.map((collection) => (
            <ListRow key={collection.name}>
              <RowText>
                <Typography fontWeight={500}>{collection.label}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {collection.count} registro{collection.count === 1 ? "" : "s"} · {collection.name}
                </Typography>
              </RowText>
              <IconButton onClick={handleOpenMenu(collection)} aria-label={`Opções de ${collection.label}`} aria-haspopup="menu">
                <MoreVert />
              </IconButton>
            </ListRow>
          ))}
        </ListCard>
      </PageSection>

      <DangerCard>
        <div>
          <Typography fontWeight={600} color="error.main">
            Apagar tudo
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Remove todas as coleções do projeto. Sem volta.
          </Typography>
        </div>
        <Button variant="outlined" color="error" onClick={handleAskDeleteAll} disabled={totalDocuments === 0}>
          Apagar tudo
        </Button>
      </DangerCard>

      <Menu anchorEl={menu?.anchor} open={!!menu} onClose={() => setMenu(null)}>
        <MenuItem onClick={handleMenuAction((collection) => handleExportCollection(collection.name, "json"))}>
          <ListItemIcon>
            <FileDownloadOutlined fontSize="small" />
          </ListItemIcon>
          Baixar JSON
        </MenuItem>
        <MenuItem onClick={handleMenuAction((collection) => handleExportCollection(collection.name, "csv"))}>
          <ListItemIcon>
            <TableChartOutlined fontSize="small" />
          </ListItemIcon>
          Baixar CSV
        </MenuItem>
        <MenuItem onClick={handleMenuAction(handleAskClearCollection)} sx={{ color: "error.main" }} disabled={menu?.collection.count === 0}>
          <ListItemIcon>
            <DeleteOutline fontSize="small" color="error" />
          </ListItemIcon>
          Limpar coleção
        </MenuItem>
      </Menu>

      <ConfirmDialog
        open={!!pendingConfirm}
        title={pendingConfirm?.kind === "project" ? "Apagar todos os dados" : "Limpar coleção"}
        message={confirmMessage}
        confirmText="Apagar"
        onConfirm={handleConfirm}
        onClose={handleCloseConfirm}
      />
    </>
  );
};

export default DataManagement;

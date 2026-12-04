import { Button, IconButton, Typography } from "@mui/material";
import { Add, DeleteOutline, EditOutlined } from "@mui/icons-material";

import { ListRow, RowText } from "@components/listCard/styles";
import { categoryScopeOptions, categoryTypeLabels } from "@assets/data/categories";
import SectionHeader from "@components/sectionHeader";
import ConfirmDialog from "@components/confirmDialog";
import PageSection from "@components/pageSection";
import FilterGroup from "@components/filterGroup";
import PageHeader from "@components/pageHeader";
import ListCard from "@components/listCard";
import CategoryFormDialog from "./subcomponents/categoryFormDialog";
import useCategoriesPage from "./hook";

import type { CategoryType } from "@utils/types/models/category";

const categoryTypes: CategoryType[] = ["entry", "exit"];

const CategoriesPage = () => {
  const {
    scope,
    groups,
    dialog,
    deleteTarget,
    handleScopeChange,
    handleOpenCreate,
    handleOpenEdit,
    handleCloseDialog,
    handleSubmit,
    handleAskDelete,
    handleCloseDelete,
    handleConfirmDelete
  } = useCategoriesPage();

  const dialogTitle = dialog?.category ? "Renomear categoria" : `Nova categoria de ${dialog?.type === "exit" ? "saída" : "entrada"}`;

  return (
    <>
      <PageHeader
        title="Categorias"
        actions={<FilterGroup value={scope} options={categoryScopeOptions} onChange={handleScopeChange} ariaLabel="Onde a categoria é usada" />}
      />

      {categoryTypes.map((type) => {
        const list = groups[type];
        const titleId = `categories-${type}-title`;
        return (
          <PageSection key={type} aria-labelledby={titleId}>
            <SectionHeader
              id={titleId}
              title={categoryTypeLabels[type]}
              action={
                <Button size="small" startIcon={<Add />} onClick={() => handleOpenCreate(type)}>
                  Adicionar
                </Button>
              }
            />
            <ListCard>
              {list.map((category) => (
                <ListRow key={category.key}>
                  <RowText>
                    <Typography fontWeight={500} noWrap>
                      {category.label}
                    </Typography>
                  </RowText>
                  <IconButton size="small" onClick={() => handleOpenEdit(type, category)} aria-label={`Renomear ${category.label}`}>
                    <EditOutlined fontSize="small" />
                  </IconButton>
                  <IconButton
                    size="small"
                    onClick={() => handleAskDelete(type, category)}
                    disabled={list.length === 1}
                    aria-label={`Excluir ${category.label}`}
                  >
                    <DeleteOutline fontSize="small" />
                  </IconButton>
                </ListRow>
              ))}
            </ListCard>
          </PageSection>
        );
      })}

      <CategoryFormDialog
        open={!!dialog}
        title={dialogTitle}
        initialLabel={dialog?.category?.label}
        onClose={handleCloseDialog}
        onSubmit={handleSubmit}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        title="Excluir categoria"
        message={`Excluir "${deleteTarget?.category?.label ?? ""}"? Os lançamentos que já usam essa categoria passam a aparecer como "Sem categoria".`}
        onConfirm={handleConfirmDelete}
        onClose={handleCloseDelete}
      />
    </>
  );
};

export default CategoriesPage;

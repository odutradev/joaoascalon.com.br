import { Avatar, Button, InputAdornment, TextField, Typography } from "@mui/material";
import { GroupsOutlined, PersonAdd, Search } from "@mui/icons-material";

import { ListRow, RowText } from "@components/listCard/styles";
import ConfirmDialog from "@components/confirmDialog";
import PageHeader from "@components/pageHeader";
import EmptyState from "@components/emptyState";
import ListCard from "@components/listCard";
import Errors from "@components/errors";
import { formatDate, getAge, getInitials } from "@utils/functions/format";
import { formatCpf } from "@utils/functions/cpf";
import MemberFormDialog from "./subcomponents/memberFormDialog";
import MembersSkeleton from "./skeleton";
import useMembersPage from "./hook";
import { Details, SearchBar } from "./styles";

import type { MemberRecord } from "@utils/types/models/member";

const describeMember = ({ data }: MemberRecord) => {
  const age = getAge(data.birthDate);
  return [
    data.scoutRegistration && `Registro ${data.scoutRegistration}`,
    data.cpf && `CPF ${formatCpf(data.cpf)}`,
    data.birthDate && `${formatDate(data.birthDate)}${age !== null ? ` (${age} anos)` : ""}`
  ].filter(Boolean);
};

const MembersPage = () => {
  const {
    members,
    filteredMembers,
    isLoading,
    error,
    search,
    canEdit,
    isFormOpen,
    editingMember,
    deleteTarget,
    loadMembers,
    handleSearch,
    handleOpenCreate,
    handleOpenEdit,
    handleCloseForm,
    handleSubmit,
    handleAskDelete,
    handleCloseDelete,
    handleConfirmDelete
  } = useMembersPage();

  if (isLoading) return <MembersSkeleton />;
  if (error) return <Errors message={error} onRetry={loadMembers} />;

  return (
    <>
      <PageHeader
        title="Pessoas"
        subtitle={`${members.length} cadastrada${members.length === 1 ? "" : "s"} · a lista usada em todos os eventos`}
        actions={
          canEdit && (
            <Button variant="contained" startIcon={<PersonAdd />} onClick={handleOpenCreate}>
              Nova pessoa
            </Button>
          )
        }
      />

      {members.length > 0 && (
        <SearchBar>
          <TextField
            value={search}
            onChange={handleSearch}
            placeholder="Buscar por nome, CPF ou registro"
            size="small"
            fullWidth
            slotProps={{
              input: { startAdornment: <InputAdornment position="start"><Search fontSize="small" /></InputAdornment> },
              htmlInput: { "aria-label": "Buscar pessoas" }
            }}
          />
        </SearchBar>
      )}

      {filteredMembers.length === 0 ? (
        <EmptyState
          icon={GroupsOutlined}
          title={members.length === 0 ? "Ninguém cadastrado ainda" : "Ninguém encontrado"}
          description={members.length === 0 ? "Só o nome é obrigatório. CPF, nascimento e registro são opcionais." : "Tente outro termo de busca."}
          action={
            members.length === 0 &&
            canEdit && (
              <Button variant="outlined" startIcon={<PersonAdd />} onClick={handleOpenCreate}>
                Cadastrar pessoa
              </Button>
            )
          }
        />
      ) : (
        <ListCard aria-label="Pessoas cadastradas">
          {filteredMembers.map((member) => {
            const details = describeMember(member);
            const handleClick = canEdit ? () => handleOpenEdit(member) : undefined;
            return (
              <ListRow
                key={member.id}
                $clickable={canEdit}
                onClick={handleClick}
                onKeyDown={(event) => event.key === "Enter" && handleClick?.()}
                tabIndex={canEdit ? 0 : undefined}
                aria-label={canEdit ? `Editar ${member.data.name}` : undefined}
              >
                <Avatar sx={{ width: 36, height: 36, fontSize: "0.8125rem", fontWeight: 600 }}>{getInitials(member.data.name)}</Avatar>
                <RowText>
                  <Typography fontWeight={500} noWrap>
                    {member.data.name}
                  </Typography>
                  <Details>
                    {details.length > 0 ? details.map((detail) => <span key={detail as string}>{detail}</span>) : <span>Só o nome</span>}
                  </Details>
                </RowText>
              </ListRow>
            );
          })}
        </ListCard>
      )}

      {canEdit && (
        <MemberFormDialog
          open={isFormOpen}
          initialValues={editingMember?.data}
          onClose={handleCloseForm}
          onSubmit={handleSubmit}
          onDelete={editingMember ? () => handleAskDelete(editingMember) : undefined}
        />
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        title="Excluir pessoa"
        message={`Excluir ${deleteTarget?.data.name ?? ""} do cadastro? Nos eventos em que estiver, aparecerá como "cadastro removido".`}
        onConfirm={handleConfirmDelete}
        onClose={handleCloseDelete}
      />
    </>
  );
};

export default MembersPage;

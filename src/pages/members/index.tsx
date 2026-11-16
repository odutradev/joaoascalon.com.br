import { Button, IconButton, InputAdornment, TextField, Tooltip, Typography } from "@mui/material";
import { Delete, Edit, PersonAdd, Groups, Search } from "@mui/icons-material";

import ConfirmDialog from "@components/confirmDialog";
import PageHeader from "@components/pageHeader";
import EmptyState from "@components/emptyState";
import Errors from "@components/errors";
import { formatCpf } from "@utils/functions/cpf";
import { formatDate, getAge } from "@utils/functions/format";
import MemberFormDialog from "./subcomponents/memberFormDialog";
import MembersSkeleton from "./skeleton";
import useMembersPage from "./hook";
import { Container, MemberDetails, MemberInfo, MemberList, MemberRow } from "./styles";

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
    handleSearch,
    handleOpenCreate,
    handleOpenEdit,
    handleCloseForm,
    handleSubmit,
    handleAskDelete,
    handleCloseDelete,
    handleConfirmDelete
  } = useMembersPage();

  if (isLoading && members.length === 0) return <MembersSkeleton />;
  if (error) return <Errors title="Erro" message={error} />;

  return (
    <Container>
      <PageHeader
        title="Participantes"
        subtitle={`${members.length} cadastrado${members.length === 1 ? "" : "s"} · lista usada por todos os eventos`}
        actions={
          canEdit && (
            <Button variant="contained" startIcon={<PersonAdd />} onClick={handleOpenCreate}>
              Novo participante
            </Button>
          )
        }
      />

      <TextField
        value={search}
        onChange={handleSearch}
        placeholder="Buscar por nome, CPF ou registro"
        size="small"
        fullWidth
        slotProps={{
          input: { startAdornment: <InputAdornment position="start"><Search /></InputAdornment> },
          htmlInput: { "aria-label": "Buscar participantes" }
        }}
      />

      {filteredMembers.length === 0 ? (
        <EmptyState
          icon={Groups}
          title={members.length === 0 ? "Nenhum participante cadastrado" : "Nenhum participante encontrado"}
          description={members.length === 0 ? "Cadastre o primeiro participante para usá-lo nos eventos" : "Tente outro termo de busca"}
        />
      ) : (
        <MemberList>
          {filteredMembers.map((member) => {
            const { scoutRegistration, cpf, birthDate } = member.data;
            const age = getAge(birthDate);
            const hasDetails = !!(scoutRegistration || cpf || birthDate);
            return (
              <MemberRow key={member._id}>
                <MemberInfo>
                  <Typography fontWeight={600} noWrap>
                    {member.data.name}
                  </Typography>
                  <MemberDetails>
                    {scoutRegistration && <span>Registro {scoutRegistration}</span>}
                    {cpf && <span>CPF {formatCpf(cpf)}</span>}
                    {birthDate && (
                      <span>
                        {formatDate(birthDate)}
                        {age !== null && ` (${age} anos)`}
                      </span>
                    )}
                    {!hasDetails && <span>Sem dados complementares</span>}
                  </MemberDetails>
                </MemberInfo>
                {canEdit && (
                  <>
                    <Tooltip title="Editar">
                      <IconButton aria-label={`Editar ${member.data.name}`} onClick={() => handleOpenEdit(member)}>
                        <Edit />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Excluir">
                      <IconButton aria-label={`Excluir ${member.data.name}`} color="error" onClick={() => handleAskDelete(member)}>
                        <Delete />
                      </IconButton>
                    </Tooltip>
                  </>
                )}
              </MemberRow>
            );
          })}
        </MemberList>
      )}

      {canEdit && (
        <MemberFormDialog
          open={isFormOpen}
          initialValues={editingMember?.data}
          onClose={handleCloseForm}
          onSubmit={handleSubmit}
        />
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        title="Excluir participante"
        message={`Excluir ${deleteTarget?.data.name ?? ""} do cadastro? Nos eventos em que ele estiver, aparecerá como "cadastro removido".`}
        onConfirm={handleConfirmDelete}
        onClose={handleCloseDelete}
      />
    </Container>
  );
};

export default MembersPage;

import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";

import { createMember, deleteMember, getAllMembers, updateMember } from "@actions/members";
import { normalizeSearch } from "@utils/functions/format";
import runAction from "@hooks/useAction";
import useAuthStore from "@stores/auth";

import type { ChangeEvent } from "react";
import type { UseMembersPage } from "./types";
import type { MemberFormData } from "@utils/validations/member";
import type { MemberRecord } from "@utils/types/models/member";

const sortByName = (members: MemberRecord[]) =>
  [...members].sort((a, b) => a.data.name.localeCompare(b.data.name, "pt-BR"));

const useMembersPage = (): UseMembersPage => {
  const { canEdit } = useAuthStore();

  const [members, setMembers] = useState<MemberRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<MemberRecord>();
  const [deleteTarget, setDeleteTarget] = useState<MemberRecord>();

  const loadMembers = useCallback(async () => {
    const result = await getAllMembers();
    if ("error" in result) setError(result.error);
    else {
      setError(null);
      setMembers(sortByName(result));
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadMembers();
  }, [loadMembers]);

  const filteredMembers = useMemo(() => {
    const term = normalizeSearch(search);
    if (!term) return members;
    const digits = term.replace(/\D/g, "");
    return members.filter(({ data }) =>
      normalizeSearch(data.name).includes(term) ||
      (digits.length > 0 && (!!data.scoutRegistration?.includes(digits) || !!data.cpf?.includes(digits)))
    );
  }, [members, search]);

  const handleSearch = (event: ChangeEvent<HTMLInputElement>) => setSearch(event.target.value);

  const handleOpenCreate = () => {
    setEditingMember(undefined);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (member: MemberRecord) => {
    setEditingMember(member);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingMember(undefined);
  };

  const findDuplicate = (data: MemberFormData) =>
    members.find(
      (member) =>
        member.id !== editingMember?.id &&
        ((!!data.cpf && member.data.cpf === data.cpf) ||
          (!!data.scoutRegistration && member.data.scoutRegistration === data.scoutRegistration))
    );

  const handleSubmit = async (data: MemberFormData) => {
    const duplicate = findDuplicate(data);
    if (duplicate) {
      toast.warning(`CPF ou registro já cadastrado para ${duplicate.data.name}`);
      return;
    }

    const memberId = editingMember?.id;
    await runAction({
      action: async () => (memberId ? await updateMember(memberId, data) : await createMember(data)),
      toastMessages: {
        pending: "Salvando participante...",
        success: memberId ? "Participante atualizado" : "Participante cadastrado",
        error: "Erro ao salvar participante"
      },
      callback: () => {
        handleCloseForm();
        loadMembers();
      }
    }).catch(() => undefined);
  };

  const handleAskDelete = (member: MemberRecord) => {
    setIsFormOpen(false);
    setDeleteTarget(member);
  };

  const handleCloseDelete = () => setDeleteTarget(undefined);

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    const memberId = deleteTarget.id;
    runAction({
      action: async () => await deleteMember(memberId),
      toastMessages: {
        pending: "Excluindo participante...",
        success: "Participante excluído",
        error: "Erro ao excluir participante"
      },
      callback: () => {
        setEditingMember(undefined);
        loadMembers();
      }
    }).catch(() => undefined);
  };

  return {
    members,
    filteredMembers,
    isLoading,
    error,
    search,
    canEdit: canEdit(),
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
  };
};

export default useMembersPage;

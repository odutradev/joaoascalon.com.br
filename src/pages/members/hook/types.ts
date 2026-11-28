import type { ChangeEvent } from "react";

import type { MemberFormData } from "@utils/validations/member";
import type { MemberRecord } from "@utils/types/models/member";

export interface UseMembersPage {
  members: MemberRecord[];
  filteredMembers: MemberRecord[];
  isLoading: boolean;
  error: string | null;
  search: string;
  canEdit: boolean;
  isFormOpen: boolean;
  editingMember?: MemberRecord;
  deleteTarget?: MemberRecord;
  loadMembers: () => Promise<void>;
  handleSearch: (event: ChangeEvent<HTMLInputElement>) => void;
  handleOpenCreate: () => void;
  handleOpenEdit: (member: MemberRecord) => void;
  handleCloseForm: () => void;
  handleSubmit: (data: MemberFormData) => Promise<void>;
  handleAskDelete: (member: MemberRecord) => void;
  handleCloseDelete: () => void;
  handleConfirmDelete: () => void;
}

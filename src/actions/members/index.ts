import { manageActionError } from "@utils/functions/action";
import api from "@utils/functions/api";

import type { Member, MemberRecord } from "@utils/types/models/member";
import type { TypeOrError, DeletedOrError, PaginationResponse } from "@utils/types/action";

const collection = "members";

export const getAllMembers = async (): TypeOrError<MemberRecord[]> => {
  try {
    const response = await api.get<PaginationResponse<MemberRecord>>(`/kv/${collection}/get-all`, {
      params: { pagination: false }
    });
    return response.data.data;
  } catch (error) {
    return manageActionError(error);
  }
};

export const createMember = async (data: Member): TypeOrError<MemberRecord> => {
  try {
    const response = await api.post<MemberRecord>(`/kv/${collection}/create`, { data });
    return response.data;
  } catch (error) {
    return manageActionError(error);
  }
};

export const updateMember = async (id: string, data: Member): TypeOrError<MemberRecord> => {
  try {
    const response = await api.patch<MemberRecord>(`/kv/${collection}/update/${id}`, { data });
    return response.data;
  } catch (error) {
    return manageActionError(error);
  }
};

export const deleteMember = async (id: string): DeletedOrError => {
  try {
    const response = await api.delete(`/kv/${collection}/delete/${id}`);
    return response.data;
  } catch (error) {
    return manageActionError(error);
  }
};

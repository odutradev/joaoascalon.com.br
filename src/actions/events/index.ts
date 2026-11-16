import { manageActionError } from "@utils/functions/action";
import api from "@utils/functions/api";

import type { EventRecord, ScoutEvent } from "@utils/types/models/event";
import type { TypeOrError, DeletedOrError, PaginationResponse } from "@utils/types/action";

const collection = "events";

export const getAllEvents = async (): TypeOrError<EventRecord[]> => {
  try {
    const response = await api.get<PaginationResponse<EventRecord>>(`/kv/${collection}/get-all`, {
      params: { pagination: false }
    });
    return response.data.data;
  } catch (error) {
    return manageActionError(error);
  }
};

export const getEventById = async (id: string): TypeOrError<EventRecord> => {
  try {
    const response = await api.get<EventRecord>(`/kv/${collection}/get/${id}`);
    return response.data;
  } catch (error) {
    return manageActionError(error);
  }
};

export const createEvent = async (data: ScoutEvent): TypeOrError<EventRecord> => {
  try {
    const response = await api.post<EventRecord>(`/kv/${collection}/create`, { data });
    return response.data;
  } catch (error) {
    return manageActionError(error);
  }
};

// Sempre envia o evento completo: participantes e caixa ficam embutidos no documento
export const updateEvent = async (id: string, data: ScoutEvent): TypeOrError<EventRecord> => {
  try {
    const response = await api.patch<EventRecord>(`/kv/${collection}/update/${id}`, { data });
    return response.data;
  } catch (error) {
    return manageActionError(error);
  }
};

export const deleteEvent = async (id: string): DeletedOrError => {
  try {
    const response = await api.delete(`/kv/${collection}/delete/${id}`);
    return response.data;
  } catch (error) {
    return manageActionError(error);
  }
};

import { createDocument, deleteDocument, getDocument, listDocuments, replaceDocument } from "@actions/kv";

import type { ScoutEvent } from "@utils/types/models/event";

const collection = "events";

export const getAllEvents = () => listDocuments<ScoutEvent>(collection);

export const getEventById = (id: string) => getDocument<ScoutEvent>(collection, id);

export const createEvent = (data: ScoutEvent) => createDocument(collection, data);

// Sempre envia o evento completo: participantes e caixa ficam embutidos no documento
export const updateEvent = (id: string, data: ScoutEvent) => replaceDocument(collection, id, data);

export const deleteEvent = (id: string) => deleteDocument(collection, id);

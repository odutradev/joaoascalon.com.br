import { createDocument, deleteDocument, listDocuments, replaceDocument } from "@actions/kv";

import type { Member } from "@utils/types/models/member";

const collection = "members";

export const getAllMembers = () => listDocuments<Member>(collection);

export const createMember = (data: Member) => createDocument(collection, data);

export const updateMember = (id: string, data: Member) => replaceDocument(collection, id, data);

export const deleteMember = (id: string) => deleteDocument(collection, id);

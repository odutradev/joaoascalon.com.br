import { create } from "zustand";

import type { EventDetailsStore } from "./types";

// Estado da página compartilhado entre o index, as seções e os subcomponentes.
// Sem persistência: os dados sempre vêm da API ao abrir a página.
const useEventDetailsStore = create<EventDetailsStore>()((set) => ({
  event: null,
  members: [],
  isLoading: true,
  error: null,
  setEvent: (event) => set({ event }),
  setMembers: (members) => set({ members }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  reset: () => set({ event: null, members: [], isLoading: true, error: null })
}));

export default useEventDetailsStore;

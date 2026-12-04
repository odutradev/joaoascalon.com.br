import { create } from "zustand";

import type { EventDetailsStore } from "./types";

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

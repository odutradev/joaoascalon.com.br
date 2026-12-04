import { createId } from "@utils/functions/id";

import type { EventActivityInput, ScoutEvent } from "@utils/types/models/event";

export const addActivity = (event: ScoutEvent, activity: EventActivityInput): ScoutEvent => ({
  ...event,
  history: [...(event.history ?? []), { ...activity, id: createId(), at: new Date().toISOString() }]
});

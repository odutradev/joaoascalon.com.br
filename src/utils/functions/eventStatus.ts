import type { EventStatus, ScoutEvent } from "@utils/types/models/event";

export const getEventStatus = (event: ScoutEvent): EventStatus => event.status ?? "fundraising";

export const splitAmount = (amount: number, count: number): number => (count > 0 ? Math.floor((amount * 100) / count) / 100 : 0);

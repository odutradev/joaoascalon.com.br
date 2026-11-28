import type { EventRecord, EventSummary } from "@utils/types/models/event";

export interface EventCardProps {
  record: EventRecord;
  summary: EventSummary;
}

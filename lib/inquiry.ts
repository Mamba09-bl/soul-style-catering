export const EVENT_TYPES = ["Wedding", "Birthday", "Corporate", "Other"] as const;

export type EventType = (typeof EVENT_TYPES)[number];

/** JSON body sent to the n8n webhook. Key names must not change. */
export type InquiryPayload = {
  name: string;
  email: string;
  phone: string;
  eventDate: string; // YYYY-MM-DD
  guests: number;
  eventType: EventType;
  message: string; // empty string if not filled
};

// Pendo Track Events. The Pendo agent attaches the visitor and account to every event,
// so the properties here describe the event only.

type TrackProperties = Record<string, string | number | boolean>;

declare global {
  interface Window {
    pendo?: {
      track: (event: string, properties?: TrackProperties) => void;
    };
  }
}

/** Event names registered in Pendo. Keep them exactly as written. */
export const TrackEvents = {
  signedIn: "Signed in",
  signedOut: "Signed out",
  tripCreated: "Trip created",
  tripUpdated: "Trip updated",
  tripRemoved: "Trip removed",
  profileSaved: "Profile saved",
  assistantReplyReceived: "Assistant reply received",
} as const;

export type TrackEventName = (typeof TrackEvents)[keyof typeof TrackEvents];

/** Sends a Track Event to Pendo. Does nothing when the Pendo agent isn't loaded, and never throws. */
export function trackEvent(event: TrackEventName, properties?: TrackProperties): void {
  try {
    window.pendo?.track(event, properties);
  } catch {
    // Tracking must never break the app.
  }
}

/** The number of days a trip covers, counting both the start and end dates. */
export function tripLengthDays(startDate: string, endDate: string): number {
  const days = (Date.parse(endDate) - Date.parse(startDate)) / 86_400_000;
  return Number.isFinite(days) ? Math.round(days) + 1 : 0;
}

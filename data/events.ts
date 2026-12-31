// ---------------------------------------------------------------------------
// Edit everything about the event here: dates, copy, venue, prize.
// All dates are ISO strings with an explicit timezone (IST by default).
// ---------------------------------------------------------------------------

export type EventStatus = "open" | "upcoming" | "closed";

export type EventItem = {
  id: string;
  name: string;
  tagline: string;
  status: EventStatus;
  statusLabel: string;
  /** When the event itself begins — this drives the main countdown. */
  eventStart: string;
  /** When the event ends. */
  eventEnd: string;
  tags: string[];
  mode: string;
  venue: string;
  prize: string;
};

export const events: EventItem[] = [
  {
    id: "bio-conclave",
    name: "Bio-Conclave",
    tagline:
      "A 48-hour sprint at the intersection of biology and engineering — computational biology, medtech and synthetic bio.",
    status: "upcoming",
    statusLabel: "Registrations opening soon",
    eventStart: "2027-02-13T09:00:00+05:30",
    eventEnd: "2027-02-15T09:00:00+05:30",
    tags: ["Computational Biology", "MedTech", "SynBio"],
    mode: "Hybrid",
    venue: "Biotech Dept. Auditorium",
    prize: "₹1,00,000",
  },
];

// First upcoming (or open) event is the default featured one on the homepage.
export const featuredEvent: EventItem =
  events.find((e) => e.status === "upcoming" || e.status === "open") ??
  events[0];

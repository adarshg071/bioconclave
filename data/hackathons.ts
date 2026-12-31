// ---------------------------------------------------------------------------
// Edit everything about the event here: dates, links, copy.
// All dates are ISO strings with an explicit timezone (IST by default).
// ---------------------------------------------------------------------------

export type HackathonStatus = "open" | "upcoming" | "closed";

export type Hackathon = {
  id: string;
  name: string;
  tagline: string;
  status: HackathonStatus;
  statusLabel: string;
  registrationEnd: string;
  submissionEnd: string;
  registrationUrl: string;
  submissionUrl: string;
  tags: string[];
  mode: string;
  venue: string;
  prize: string;
};

export const hackathons: Hackathon[] = [
  {
    id: "bio-conclave",
    name: "Bio-Conclave",
    tagline:
      "A 48-hour sprint at the intersection of biology and engineering — computational biology, medtech and synthetic bio.",
    status: "open",
    statusLabel: "Registrations Open",
    registrationEnd: "2027-01-15T17:00:00+05:30",
    submissionEnd: "2027-02-15T23:59:59+05:30",
    registrationUrl: "#",
    submissionUrl: "#",
    tags: ["Computational Biology", "MedTech", "SynBio"],
    mode: "Hybrid",
    venue: "Biotech Dept. Auditorium",
    prize: "₹1,00,000",
  },
];

// First open hackathon is the default featured one on the homepage.
export const featured: Hackathon =
  hackathons.find((h) => h.status === "open") ?? hackathons[0];

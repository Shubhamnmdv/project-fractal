import type { IseAvailability } from "@/types/quotes";

export interface IseRosterEntry {
  id: string;
  name: string;
  availability: IseAvailability;
}

export const iseRoster: IseRosterEntry[] = [
  { id: "priya-raman", name: "Priya Raman", availability: "Active" },
  { id: "marco-silva", name: "Marco Silva", availability: "Active" },
  { id: "aisha-khan", name: "Aisha Khan", availability: "Pending" },
  { id: "tom-becker", name: "Tom Becker", availability: "Active" },
];

import type { BookingStaff } from "./booking-flow";
import type { TeamMember } from "@/lib/schema";

/** The slice of data/team.json the booking UI needs in the browser (keeps bios out of client props). */
export function staffSchedules(team: TeamMember[]): BookingStaff[] {
  return team.map((m) => ({
    slug: m.slug,
    name: m.name,
    role: m.role,
    qualifications: m.qualifications,
    image: m.image,
    services: m.services,
    schedule: m.schedule,
  }));
}

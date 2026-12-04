export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: Project[] = [
  {
    slug: "personal-portfolio",
    name: "Personal Portfolio Website",
    description:
      "A personal website introducing myself as a BSIT student from Mater Dei College. It contains my background, interests, and projects.",
  },
  {
    slug: "planova-system",
    name: "Planova Planning and Scheduling System",
    description:
      "A planning and scheduling system designed to help users organize activities, manage schedules, and monitor their tasks.",
  },
  {
    slug: "personal-organizer",
    name: "Personal Organizer System",
    description:
      "A web application that helps users manage their personal schedules and organize important activities.",
  },
];

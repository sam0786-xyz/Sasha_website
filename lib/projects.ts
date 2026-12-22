// Real projects shown under "Recent work" on the home page. The section stays hidden while this list is empty.
//
// To add one: put a photo in /public/projects (landscape, at least 1600px wide) and add an entry, e.g.
//   {
//     name: "Warehouse, Mussafah",
//     scope: "Blockwork and plaster",
//     when: "2026",
//     image: "/projects/mussafah-warehouse.jpg",
//     alt: "SASHA masons laying blockwork at the Mussafah warehouse",
//   }
// Use only projects SASHA worked on, with the client's permission to show them.

export type Project = { name: string; scope: string; when: string; image: string; alt: string };

export const PROJECTS: Project[] = [];

import { SECTIONS as ARCTIC_COMPUTE_SECTIONS } from "../projects/arctic-compute/content";

/**
 * Projects are complete sites built on the catalog, rather than single
 * components. Each one keeps its own internal sections and renders inside the
 * ThreeUI pane.
 */
export type ProjectSection = {
  id: string;
  label: string;
  title: string;
  description: string;
};

export type Project = {
  slug: string;
  name: string;
  summary: string;
  status: string;
  /** Catalog components the project is assembled from. */
  components: readonly string[];
  tags: readonly string[];
  sections: readonly ProjectSection[];
};

export const PROJECTS: readonly Project[] = [
  {
    slug: "arctic-compute",
    name: "Arctic Compute",
    summary:
      "A six-page launch site for a sovereign AI compute company — instrument-panel layout, decode headings, and eleven catalog renderers used as rationed imagery.",
    status: "Live",
    components: [
      "energy-orb",
      "predictive-arc",
      "portal-field",
      "structure-flow",
      "matrix-field",
      "hypnotic-loops",
      "warp-field",
      "semantic-bloom",
      "liquid-form",
      "recursive-erosion",
      "article-headings",
    ],
    tags: ["landing page", "multi-page", "infrastructure", "dark + light"],
    sections: ARCTIC_COMPUTE_SECTIONS as readonly ProjectSection[],
  },
];

export function getProject(slug: string) {
  return PROJECTS.find((project) => project.slug === slug);
}

export function projectSection(project: Project, sectionId?: string) {
  if (!sectionId) return project.sections[0];
  return project.sections.find((section) => section.id === sectionId);
}

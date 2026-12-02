import type { PortfolioProject, ProjectCategory } from '../data/portfolioData';

/**
 * Splits a heading string into non-empty trimmed words for word-by-word reveal animations.
 */
export function splitHeadingWords(text: string): string[] {
  return text
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0);
}

/**
 * Filters portfolio projects by the active category tab.
 */
export function filterProjectsByCategory(
  projects: PortfolioProject[],
  category: ProjectCategory
): PortfolioProject[] {
  if (category === 'Semua') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

/**
 * Formats a human-readable Indonesian count label for the project grid.
 */
export function formatProjectCountLabel(count: number, category: ProjectCategory): string {
  if (category === 'Semua') {
    return `Menampilkan ${count} karya pilihan`;
  }
  return `Menampilkan ${count} karya di kategori ${category}`;
}

/**
 * Normalizes a section anchor hash or ID into a clean DOM element ID.
 */
export function extractSectionId(hrefOrId: string): string {
  return hrefOrId.replace(/^#/, '').trim();
}

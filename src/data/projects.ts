export interface ProjectCase {
  id: string;
  title: string;
}

/** No published cases until the owner supplies them. */
export const projects: ProjectCase[] = [];

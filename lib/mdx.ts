import fs from "fs";
import path from "path";
import matter from "gray-matter";

const projectsDirectory = path.join(process.cwd(), "content/projects");

export interface ProjectMetadata {
  title: string;
  one_liner: string;
  year: number;
  stack: string[];
  status: string;
  tags: string[];
  links?: {
    demo?: string;
    repo?: string;
    docs?: string;
  };
  slug: string;
}

export interface Project extends ProjectMetadata {
  content: string;
}

export function getAllProjects(): ProjectMetadata[] {
  const fileNames = fs.readdirSync(projectsDirectory);
  
  const projects = fileNames
    .filter((fileName) => fileName.endsWith(".mdx"))
    .map((fileName) => {
      const slug = fileName.replace(/\.mdx$/, "");
      const fullPath = path.join(projectsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data } = matter(fileContents);

      return {
        slug,
        title: data.title,
        one_liner: data.one_liner,
        year: data.year,
        stack: data.stack || [],
        status: data.status,
        tags: data.tags || [],
        links: data.links || {},
      } as ProjectMetadata;
    })
    .sort((a, b) => {
      if (a.status === "In Production" && b.status !== "In Production") return -1;
      if (a.status !== "In Production" && b.status === "In Production") return 1;
      return b.year - a.year;
    });

  return projects;
}

export function getProjectBySlug(slug: string): Project | null {
  try {
    const fullPath = path.join(projectsDirectory, `${slug}.mdx`);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);

    return {
      slug,
      title: data.title,
      one_liner: data.one_liner,
      year: data.year,
      stack: data.stack || [],
      status: data.status,
      tags: data.tags || [],
      links: data.links || {},
      content,
    } as Project;
  } catch (error) {
    return null;
  }
}

export function getProjectsByTag(tag: string): ProjectMetadata[] {
  const allProjects = getAllProjects();
  
  if (tag === "all") {
    return allProjects;
  }
  
  return allProjects.filter((project) => project.tags.includes(tag));
}

export function getAllTags(): string[] {
  const projects = getAllProjects();
  const tagsSet = new Set<string>();
  
  projects.forEach((project) => {
    project.tags.forEach((tag) => tagsSet.add(tag));
  });
  
  return Array.from(tagsSet).sort();
}

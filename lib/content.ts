import fs from "fs/promises";
import path from "path";
import matter from "gray-matter";

const contentDir = path.join(process.cwd(), "content");

// ---------- Types ----------

export interface Project {
  title: string;
  slug: string;
  summary: string;
  tags: string[];
  github: string;
  live: string;
  thumbnail: string;
  gallery?: string[];
  featured: boolean;
  order: number;
  content: string;
}

export interface SkillItem {
  name: string;
  level: number;
}

export interface SkillCategory {
  name: string;
  items: SkillItem[];
}

export interface Skills {
  categories: SkillCategory[];
  content: string;
}

export interface Social {
  platform: string;
  url: string;
}

export interface About {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  resume: string;
  socials: Social[];
  content: string;
}

// ---------- Helpers ----------

function getLocalizedDir(locale: string = "en"): string {
  // English files live in content/, French in content/fr/
  return locale === "en" ? contentDir : path.join(contentDir, locale);
}

// ---------- Projects ----------

export async function getProjects(locale: string = "en"): Promise<Project[]> {
  const projectsDir = path.join(getLocalizedDir(locale), "projects");
  const files = await fs.readdir(projectsDir);
  const mdFiles = files.filter((f) => f.endsWith(".md"));

  const projects = await Promise.all(
    mdFiles.map(async (file) => {
      const filePath = path.join(projectsDir, file);
      const raw = await fs.readFile(filePath, "utf-8");
      const { data, content } = matter(raw);
      return {
        title: data.title ?? "",
        slug: data.slug ?? file.replace(".md", ""),
        summary: data.summary ?? "",
        tags: data.tags ?? [],
        github: data.github ?? "",
        live: data.live ?? "",
        thumbnail: data.thumbnail ?? "",
        gallery: data.gallery ?? [],
        featured: data.featured ?? false,
        order: data.order ?? 99,
        content,
      } satisfies Project;
    })
  );

  return projects.sort((a, b) => a.order - b.order);
}

export async function getFeaturedProjects(locale: string = "en"): Promise<Project[]> {
  const all = await getProjects(locale);
  return all.filter((p) => p.featured);
}

export async function getProjectBySlug(
  slug: string,
  locale: string = "en"
): Promise<Project | undefined> {
  const all = await getProjects(locale);
  return all.find((p) => p.slug === slug);
}

// ---------- Skills ----------

export async function getSkills(locale: string = "en"): Promise<Skills> {
  const filePath = path.join(getLocalizedDir(locale), "skills.md");
  const raw = await fs.readFile(filePath, "utf-8");
  const { data, content } = matter(raw);
  return {
    categories: data.categories ?? [],
    content,
  };
}

// ---------- About ----------

export async function getAbout(locale: string = "en"): Promise<About> {
  const filePath = path.join(getLocalizedDir(locale), "about.md");
  const raw = await fs.readFile(filePath, "utf-8");
  const { data, content } = matter(raw);
  return {
    name: data.name ?? "",
    role: data.role ?? "",
    bio: data.bio ?? "",
    avatar: data.avatar ?? "",
    resume: data.resume ?? "",
    socials: data.socials ?? [],
    content,
  };
}

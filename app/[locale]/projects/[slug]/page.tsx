import { getProjectBySlug, getProjects } from "@/lib/content";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Github, ExternalLink } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { routing } from "@/i18n/routing";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];

  for (const locale of routing.locales) {
    const projects = await getProjects(locale);
    for (const project of projects) {
      params.push({ locale, slug: project.slug });
    }
  }

  return params;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = await getProjectBySlug(slug, locale);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale });
  const project = await getProjectBySlug(slug, locale);

  if (!project) {
    notFound();
  }

  return (
    <div className="py-20 px-6">
      <div className="mx-auto max-w-4xl">
        {/* Back Button */}
        <AnimatedSection>
          <Link
            href={`/${locale}/projects`}
            className="inline-flex items-center gap-2 text-sm font-mono text-muted hover:text-accent transition-colors mb-8"
          >
            <ArrowLeft size={14} />
            {t("projects.backToProjects")}
          </Link>
        </AnimatedSection>

        {/* Project Header */}
        <AnimatedSection delay={0.1}>
          <h1 className="text-4xl md:text-5xl font-mono font-bold text-foreground mb-4">
            {project.title}
          </h1>
          <p className="text-lg text-muted mb-6">{project.summary}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs font-mono rounded-md bg-surface border border-border text-accent"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex gap-4 mb-12">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-surface text-foreground font-mono hover:bg-accent hover:text-background hover:border-accent transition-all"
              >
                <Github size={18} />
                {t("projects.source")}
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-accent bg-accent text-background font-mono hover:bg-transparent hover:text-accent transition-all"
              >
                <ExternalLink size={18} />
                {t("projects.live")}
              </a>
            )}
          </div>
        </AnimatedSection>

        {/* Project Image */}
        {project.thumbnail && (
          <AnimatedSection delay={0.2}>
            <div className="relative w-full h-64 md:h-96 rounded-xl overflow-hidden border border-border mb-12">
              <Image
                src={project.thumbnail}
                alt={project.title}
                fill
                className="object-cover"
              />
            </div>
          </AnimatedSection>
        )}

        {/* Project Content */}
        <AnimatedSection delay={0.3}>
          <div className="prose prose-invert max-w-none">
            <MarkdownRenderer content={project.content} />
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}

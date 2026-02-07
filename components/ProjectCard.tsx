"use client";

import Link from "next/link";
import { ExternalLink, Github } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

interface ProjectCardProps {
  title: string;
  slug: string;
  summary: string;
  tags: string[];
  github?: string;
  live?: string;
}

export default function ProjectCard({
  title,
  slug,
  summary,
  tags,
  github,
  live,
}: ProjectCardProps) {
  const locale = useLocale();
  const t = useTranslations("projects");
  return (
    <div className="group card-glow rounded-xl border border-border bg-surface p-6 transition-all duration-300 hover:border-accent/30 hover:bg-surface-hover">
      <Link href={`/${locale}/projects/${slug}`} className="block">
        {/* Title */}
        <h3 className="text-xl font-bold font-mono text-foreground group-hover:text-accent transition-colors">
          {title}
        </h3>

        {/* Summary */}
        <p className="mt-3 text-muted text-sm leading-relaxed line-clamp-3">
          {summary}
        </p>

        {/* Tags */}
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-xs font-mono rounded-md bg-accent/10 text-accent border border-accent/20"
            >
              {tag}
            </span>
          ))}
        </div>
      </Link>

      {/* Links */}
      <div className="mt-5 flex items-center gap-3 pt-4 border-t border-border">
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-mono text-muted hover:text-accent transition-colors"
          >
            <Github size={14} />
            {t("source")}
          </a>
        )}
        {live && (
          <a
            href={live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-mono text-muted hover:text-accent-secondary transition-colors"
          >
            <ExternalLink size={14} />
            {t("live")}
          </a>
        )}
      </div>
    </div>
  );
}

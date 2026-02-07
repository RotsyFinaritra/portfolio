import { getProjects } from "@/lib/content";
import ProjectCard from "@/components/ProjectCard";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return {
    title: t("nav.projects"),
    description: t("projects.description"),
  };
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const projects = await getProjects(locale);

  return (
    <div className="py-20 px-6">
      <div className="mx-auto max-w-6xl">
        <AnimatedSection>
          <SectionHeading
            title={t("nav.projects").toLowerCase()}
            subtitle={t("projects.subtitle")}
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <AnimatedSection key={project.slug} delay={i * 0.1}>
              <ProjectCard
                title={project.title}
                slug={project.slug}
                summary={project.summary}
                tags={project.tags}
                github={project.github}
                live={project.live}
              />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  );
}

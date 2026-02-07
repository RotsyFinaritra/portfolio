import HeroSection from "@/components/HeroSection";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import SkillBadge from "@/components/SkillBadge";
import { getFeaturedProjects, getSkills, getAbout } from "@/lib/content";
import { getTranslations } from "next-intl/server";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function Home({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  const [featuredProjects, skills, about] = await Promise.all([
    getFeaturedProjects(locale),
    getSkills(locale),
    getAbout(locale),
  ]);

  return (
    <>
      <HeroSection />

      {/* Featured Projects */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-6xl">
          <AnimatedSection>
            <SectionHeading
              title={t("nav.projects").toLowerCase()}
              subtitle={t("home.projectsSubtitle")}
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project, i) => (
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

          <AnimatedSection className="mt-8 text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-mono text-muted hover:text-accent transition-colors"
            >
              {t("home.seeAllProjects")}
              <ArrowRight size={14} />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Skills Snapshot */}
      <section className="py-20 px-6 border-t border-border">
        <div className="mx-auto max-w-6xl">
          <AnimatedSection>
            <SectionHeading
              title={t("nav.skills").toLowerCase()}
              subtitle={t("home.skillsSubtitle")}
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {skills.categories.slice(0, 2).map((category, ci) => (
              <AnimatedSection key={category.name} delay={ci * 0.1}>
                <h3 className="text-lg font-mono font-semibold mb-4 text-foreground">
                  <span className="text-accent mr-2">$</span>
                  {category.name}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {category.items.slice(0, 4).map((skill) => (
                    <SkillBadge
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                    />
                  ))}
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="mt-8 text-center">
            <Link
              href="/skills"
              className="inline-flex items-center gap-2 text-sm font-mono text-muted hover:text-accent transition-colors"
            >
              {t("home.allSkills")}
              <ArrowRight size={14} />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-20 px-6 border-t border-border">
        <div className="mx-auto max-w-6xl">
          <AnimatedSection>
            <SectionHeading
              title={t("nav.about").toLowerCase()}
              subtitle={t("home.aboutSubtitle")}
            />
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="max-w-2xl rounded-xl border border-border bg-surface p-8">
              <p className="text-lg font-mono text-foreground">{about.name}</p>
              <p className="text-sm font-mono text-accent mt-1">{about.role}</p>
              <p className="mt-4 text-muted leading-relaxed">{about.bio}</p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 mt-6 text-sm font-mono text-muted hover:text-accent transition-colors"
              >
                {t("home.readMore")}
                <ArrowRight size={14} />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}

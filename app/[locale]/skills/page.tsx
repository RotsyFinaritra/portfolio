import { getSkills } from "@/lib/content";
import SkillBadge from "@/components/SkillBadge";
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
    title: t("nav.skills"),
    description: t("skills.description"),
  };
}

export default async function SkillsPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const skills = await getSkills(locale);

  return (
    <div className="py-20 px-6">
      <div className="mx-auto max-w-6xl">
        <AnimatedSection>
          <SectionHeading
            title={t("nav.skills").toLowerCase()}
            subtitle={t("skills.subtitle")}
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {skills.categories.map((category, ci) => (
            <AnimatedSection key={category.name} delay={ci * 0.1}>
              <h3 className="text-lg font-mono font-semibold mb-4 text-foreground">
                <span className="text-accent mr-2">$</span>
                {category.name}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {category.items.map((skill) => (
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
      </div>
    </div>
  );
}

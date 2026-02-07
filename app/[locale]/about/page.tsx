import { getAbout } from "@/lib/content";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import { Github, Linkedin, Mail } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return {
    title: t("nav.about"),
    description: t("about.description"),
  };
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const about = await getAbout(locale);

  return (
    <div className="py-20 px-6">
      <div className="mx-auto max-w-4xl">
        <AnimatedSection>
          <SectionHeading
            title={t("nav.about").toLowerCase()}
            subtitle={t("about.subtitle")}
          />
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="rounded-xl border border-border bg-surface p-8 mb-8">
            <h2 className="text-2xl font-mono font-bold text-foreground mb-2">
              {about.name}
            </h2>
            <p className="text-lg font-mono text-accent mb-4">{about.role}</p>
            <p className="text-muted leading-relaxed">{about.bio}</p>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="prose prose-invert max-w-none mb-8">
            <MarkdownRenderer content={about.content} />
          </div>
        </AnimatedSection>

        {/* Contact Section */}
        <AnimatedSection delay={0.3}>
          <div className="rounded-xl border border-border bg-surface p-8">
            <h3 className="text-xl font-mono font-bold text-foreground mb-6">
              {t("about.contact")}
            </h3>
            <div className="space-y-4">
              {/* <a
                href="mailto:rotsyfinaritra0@gmail.com"
                className="flex items-center gap-3 text-muted hover:text-accent transition-colors"
              >
                <Mail size={20} />
                <span className="font-mono text-sm">rotsyfinaritra0@gmail.com</span>
              </a> */}
              <a
                href="mailto:rotsyfinaritra0@gmail.com"
                className="flex items-center gap-3 text-muted hover:text-accent transition-colors"
              >
                <Mail size={20} />
                <span className="font-mono text-sm">rotsyfinaritra0@gmail.com</span>
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted hover:text-accent transition-colors"
              >
                <Github size={20} />
                <span className="font-mono text-sm">github.com/RotsyFinaritra</span>
              </a>
              <a
                href="https://www.linkedin.com/in/rotsy-finaritra-randriamifidisoa-9573a53a3"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted hover:text-accent transition-colors"
              >
                <Linkedin size={20} />
                <span className="font-mono text-sm">https://www.linkedin.com/in/rotsy-finaritra-randriamifidisoa-9573a53a3</span>
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}

"use client";

import { Github, Linkedin, Mail, Heart } from "lucide-react";
import { useTranslations } from "next-intl";

const socials = [
  { icon: Github, href: "https://github.com/RotsyFinaritra", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/rotsy-finaritra-randriamifidisoa-9573a53a3", label: "LinkedIn" },
  { icon: Mail, href: "mailto:rotsyfinaritra0@gmail.com", label: "Email" },
];

export default function Footer() {
  const t = useTranslations("footer");
  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left: copyright */}
        <p className="text-sm text-muted font-mono">
          &copy; {new Date().getFullYear()}{" "}
          <span className="text-foreground">~/portfolio</span>
        </p>

        {/* Center: social icons */}
        <div className="flex items-center gap-4">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-muted hover:text-accent transition-colors p-2 rounded-lg hover:bg-surface-hover"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>

        {/* Right: built with */}
        <p className="text-sm text-muted font-mono flex items-center gap-1">
          {t("builtWith")} <Heart size={14} className="text-accent" /> & Next.js
        </p>
      </div>
    </footer>
  );
}

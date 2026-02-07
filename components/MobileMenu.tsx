"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sun, Moon, Languages } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "next/navigation";

interface MobileMenuProps {
  links: { href: string; label: string }[];
  pathname: string;
  onClose: () => void;
}

export default function MobileMenu({ links, pathname: propPathname, onClose }: MobileMenuProps) {
  const { theme, toggleTheme } = useTheme();
  const locale = useLocale();
  const t = useTranslations();
  const pathname = usePathname();

  const switchLocale = () => {
    const newLocale = locale === "en" ? "fr" : "en";
    const pathWithoutLocale = pathname.replace(/^\/(en|fr)/, "");
    return `/${newLocale}${pathWithoutLocale}`;
  };
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-40 md:hidden"
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Drawer */}
      <motion.nav
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="absolute right-0 top-0 h-full w-72 bg-surface border-l border-border p-6 pt-20"
      >
        <ul className="flex flex-col gap-2">
          {links.map((link, i) => {
            const isActive =
              link.href === `/${locale}`
                ? pathname === `/${locale}` || pathname === `/`
                : pathname.startsWith(link.href);
            return (
              <motion.li
                key={link.href}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
              >
                <Link
                  href={link.href}
                  onClick={onClose}
                  className={`block px-4 py-3 text-base font-mono rounded-lg transition-colors ${
                    isActive
                      ? "text-accent bg-accent/10"
                      : "text-muted hover:text-foreground hover:bg-surface-hover"
                  }`}
                >
                  <span className="text-accent mr-2">{">"}</span>
                  {link.label}
                </Link>
              </motion.li>
            );
          })}
        </ul>
        
        <div className="mt-6 pt-6 border-t border-border flex flex-col gap-2">
          <button
            onClick={toggleTheme}
            className="flex items-center gap-3 px-4 py-3 font-mono text-sm text-muted hover:text-accent transition-colors rounded-lg hover:bg-surface-hover"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            <span>{t("theme.toggle")}</span>
          </button>
          
          <Link
            href={switchLocale()}
            onClick={onClose}
            className="flex items-center gap-3 px-4 py-3 font-mono text-sm text-muted hover:text-accent transition-colors rounded-lg hover:bg-surface-hover"
          >
            <Languages size={18} />
            <span>{locale === "en" ? "Français" : "English"}</span>
          </Link>
        </div>
      </motion.nav>
    </motion.div>
  );
}

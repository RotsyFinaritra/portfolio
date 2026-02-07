"use client";

import { motion } from "framer-motion";

interface SkillBadgeProps {
  name: string;
  level: number;
}

export default function SkillBadge({ name, level }: SkillBadgeProps) {
  return (
    <div className="group rounded-lg border border-border bg-surface p-4 hover:border-accent/30 hover:bg-surface-hover transition-all duration-300">
      {/* Name + level */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-mono text-foreground group-hover:text-accent transition-colors">
          {name}
        </span>
        <span className="text-xs font-mono text-muted">{level}%</span>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 w-full rounded-full bg-border overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-accent to-accent-secondary"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        />
      </div>
    </div>
  );
}

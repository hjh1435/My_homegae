import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

// 统一的区块标题：eyebrow 前加主色竖线，标题下加细分隔线，信息分层清晰
export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn("space-y-3", className)}
    >
      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-primary">
        <span className="h-3 w-0.5 rounded-full bg-primary" />
        {eyebrow}
      </span>
      <h2 className="text-balance text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
        {title}
      </h2>
      {description ? (
        <p className="text-pretty text-sm text-muted-foreground md:text-base">
          {description}
        </p>
      ) : null}
      {/* 细分隔线，强化区块感 */}
      <div className="h-px w-full bg-border" />
    </motion.div>
  );
}

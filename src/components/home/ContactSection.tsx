import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "./SectionHeading";
import { contacts } from "@/data/profile";

// 联系方式区：轻量卡片列表，风格与其他 section 统一
export function ContactSection() {
  return (
    <section className="space-y-6">
      <SectionHeading
        eyebrow="联系方式"
        title="直接联系我"
        description="如果数字分身没能帮到你，可以试试下面这些方式。"
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="grid gap-3 sm:grid-cols-3"
      >
        {contacts.map((item) => {
          const Icon = item.icon;
          const content = (
            <Card className="tech-card shadow-none transition-shadow hover:shadow-hover">
              <CardContent className="flex items-center gap-3 p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary text-muted-foreground transition-colors group-hover:border-primary/30 group-hover:text-primary">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 space-y-0.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground/80">
                    {item.label}
                  </p>
                  <p className="truncate text-sm font-medium text-foreground">
                    {item.value}
                  </p>
                </div>
              </CardContent>
            </Card>
          );

          // 有 href（电话/邮箱）时让整块可点击
          return item.href ? (
            <a
              key={item.label}
              href={item.href}
              className="group block transition-colors"
            >
              {content}
            </a>
          ) : (
            <div key={item.label}>{content}</div>
          );
        })}
      </motion.div>
    </section>
  );
}

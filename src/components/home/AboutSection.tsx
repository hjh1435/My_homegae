import { motion } from "framer-motion";
import { Briefcase, Wrench } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "./SectionHeading";
import { profile } from "@/data/profile";

// 个人信息展示区：身份 + 最近在做的事
export function AboutSection() {
  return (
    <section className="space-y-6">
      <SectionHeading eyebrow="关于我" title="简单的自我介绍" />

      <div className="grid gap-4 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <Card className="tech-card h-full bg-card shadow-none transition-shadow hover:shadow-hover">
            <CardContent className="flex h-full items-start gap-4 p-6">
              <span className="flex h-10 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary text-primary">
                <Briefcase className="h-5 w-5" />
              </span>
              <div className="min-w-0 space-y-1">
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">身份</p>
                <p className="text-base font-semibold text-foreground md:text-lg">
                  {profile.role}
                </p>
                <p className="text-pretty text-sm text-muted-foreground">
                  正在学习 AI 产品，并热衷于投身 AI 产品行业。
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.08 }}
        >
          <Card className="tech-card h-full bg-card shadow-none transition-shadow hover:shadow-hover">
            <CardContent className="flex h-full items-start gap-4 p-6">
              <span className="flex h-10 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary text-primary">
                <Wrench className="h-5 w-5" />
              </span>
              <div className="min-w-0 space-y-2">
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">最近在做</p>
                <ul className="space-y-1.5">
                  {profile.current.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-base text-foreground"
                    >
                      <span className="h-1 w-3 shrink-0 rounded-sm bg-primary/70" />
                      <span className="min-w-0">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

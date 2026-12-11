import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "./SectionHeading";
import { skills } from "@/data/profile";

// 特长与技能区
export function SkillsSection() {
  return (
    <section className="space-y-6">
      <SectionHeading
        eyebrow="特长与技能"
        title="我擅长与关心的方向"
        description="围绕 AI 产品从想法到落地的完整链路展开。"
      />

      <div className="grid gap-4 md:grid-cols-3">
        {skills.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.08 }}
            >
              <Card className="tech-card h-full bg-card shadow-none transition-shadow hover:shadow-hover">
                <CardContent className="flex h-full flex-col gap-3 p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-secondary text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-balance text-base font-semibold tracking-tight text-foreground md:text-lg">
                    {skill.title}
                  </h3>
                  <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                    {skill.desc}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

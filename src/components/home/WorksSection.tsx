import { motion } from "framer-motion";
import { FolderOpen } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "./SectionHeading";
import { works } from "@/data/profile";

// 作品展示区
export function WorksSection() {
  return (
    <section id="works" className="space-y-6">
      <SectionHeading
        eyebrow="作品集"
        title="我的作品"
        description="持续整理中，记录我在 AI 产品方向上的思考与实践。"
      />

      <div className="grid gap-4 md:grid-cols-2">
        {works.map((work, index) => (
          <motion.div
            key={work.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.08 }}
          >
            <Card className="tech-card h-full bg-card shadow-none transition-shadow hover:shadow-hover">
              <CardContent className="flex h-full flex-col gap-3 p-6">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-10 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary text-primary">
                    <FolderOpen className="h-5 w-5" />
                  </span>
                  <Badge
                    variant="secondary"
                    className="shrink-0 rounded-md border border-border bg-transparent text-xs font-medium text-muted-foreground hover:bg-transparent"
                  >
                    {work.tag}
                  </Badge>
                </div>
                <h3 className="text-balance text-base font-semibold tracking-tight text-foreground md:text-lg">
                  {work.title}
                </h3>
                <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                  {work.desc}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

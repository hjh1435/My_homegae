import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "./SectionHeading";
import { interests, signatureTrait } from "@/data/profile";

// 兴趣与特点区
export function InterestsSection() {
  const TraitIcon = signatureTrait.icon;
  return (
    <section className="space-y-6">
      <SectionHeading
        eyebrow="生活与兴趣"
        title="工作之外的我"
        description="运动、港乐港剧与人文社科，滋养着我对产品与人的理解。"
      />

      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {interests.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.span
                key={item.label}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, ease: "easeOut", delay: index * 0.05 }}
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/30 hover:text-primary"
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </motion.span>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <Card className="tech-card border-primary/20 bg-primary/[0.03] shadow-none transition-shadow hover:shadow-hover">
            <CardContent className="flex items-start gap-4 p-6">
              <span className="flex h-10 w-11 shrink-0 items-center justify-center rounded-lg border border-primary/25 bg-primary text-primary-foreground shadow-card">
                <TraitIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0 space-y-1">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">记忆点</p>
                <h3 className="text-balance text-base font-semibold tracking-tight text-foreground md:text-lg">
                  {signatureTrait.title}
                </h3>
                <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                  {signatureTrait.desc}
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

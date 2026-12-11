import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { profile } from "@/data/profile";

// 头部信息区：头像（配角）+ 姓名（主视觉）+ 身份标签 + 一句话介绍 + CTA
export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 flex items-start gap-4 md:gap-6"
      >
        {/* 头像：缩小到配角尺寸，不再抢主视觉 */}
        <Avatar className="h-14 w-14 shrink-0 border border-border bg-card md:h-16 md:w-16">
          <AvatarImage src={profile.avatar} alt={profile.name} className="object-cover" />
          <AvatarFallback className="bg-secondary text-base font-semibold text-secondary-foreground">
            {profile.name.slice(0, 1)}
          </AvatarFallback>
        </Avatar>

        {/* 右侧信息组 */}
        <div className="min-w-0 flex-1 space-y-2.5">
          {/* 名字 + 身份标签同一行，名字是绝对主视觉 */}
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h1 className="text-4xl font-bold leading-none tracking-tight text-foreground md:text-5xl">
              {profile.name}
            </h1>
            <span className="inline-flex items-center gap-1 rounded-md border border-primary/25 bg-primary/5 px-2 py-0.5 text-[11px] font-medium tracking-wide text-primary">
              <Sparkles className="h-3 w-3" />
              {profile.role}
            </span>
          </div>

          {/* 一句话介绍 */}
          <p className="text-pretty text-[15px] leading-relaxed text-muted-foreground md:text-base">
            {profile.tagline}
          </p>

          {/* CTA 按钮：聊天入口最显眼，作品入口次之 */}
          <div className="flex items-center gap-2 pt-1">
            <a
              href="#chat"
              className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3.5 py-1.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              和我聊聊
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="#works"
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3.5 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              查看作品
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

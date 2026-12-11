import { Heart } from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutSection } from "@/components/home/AboutSection";
import { SkillsSection } from "@/components/home/SkillsSection";
import { WorksSection } from "@/components/home/WorksSection";
import { InterestsSection } from "@/components/home/InterestsSection";
import { ContactSection } from "@/components/home/ContactSection";
import { FAQSection } from "@/components/home/FAQSection";
import { ChatSection } from "@/components/home/ChatSection";
import { ScrollToTop } from "@/components/common/ScrollToTop";

export default function HomePage() {
  return (
    <div className="min-h-screen w-full bg-background">
      <div className="mx-auto w-full max-w-3xl px-5 py-12 md:py-20">
        <div className="space-y-14 md:space-y-16">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <WorksSection />
          <InterestsSection />
          <FAQSection />
          <ChatSection />
          <ContactSection />
        </div>

        <footer className="mt-16 flex items-center justify-center gap-2 border-t border-border pt-8 text-xs text-muted-foreground md:mt-24">
          <span>由何俊昊亲手搭建</span>
          <Heart className="h-3 w-3 text-primary" />
          <span>数字分身由 AI 驱动</span>
        </footer>
      </div>

      <ScrollToTop />
    </div>
  );
}

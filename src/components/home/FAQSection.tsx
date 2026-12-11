import { motion } from "framer-motion";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { SectionHeading } from "./SectionHeading";
import { faqs } from "@/data/profile";

// FAQ 区：降低访客开口成本，风格与其他 section 统一
export function FAQSection() {
  return (
    <section className="space-y-6">
      <SectionHeading
        eyebrow="常见问题"
        title="你可能想问的"
        description="先看看有没有你关心的，没有的话可以直接和我的数字分身聊。"
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <Accordion type="single" collapsible className="rounded-lg border border-border bg-card px-5">
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.question} value={`item-${index}`}>
              <AccordionTrigger className="text-sm text-foreground hover:no-underline hover:text-primary">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>
    </section>
  );
}

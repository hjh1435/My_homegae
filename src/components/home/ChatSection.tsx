import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Sparkles, Bot } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";
import { profile, quickQuestions } from "@/data/profile";
import { streamChat, type ChatMsg } from "@/lib/chat";

const GREETING: ChatMsg = {
  role: "assistant",
  content:
    "你好，我是何俊昊的数字分身 👋 关于我的作品、技能或生活，都可以直接问我。",
};

export function ChatSection() {
  const [messages, setMessages] = useState<ChatMsg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const send = async (raw: string) => {
    const question = raw.trim();
    if (!question || isStreaming) return;

    const history: ChatMsg[] = [
      ...messages,
      { role: "user", content: question },
      { role: "assistant", content: "" },
    ];
    setMessages(history);
    setInput("");
    setIsStreaming(true);

    abortRef.current = new AbortController();

    // 发送给模型的历史（去掉末尾空占位）
    const payload = history.slice(0, -1);

    try {
      await streamChat(
        payload,
        (text) => {
          setMessages((prev) => {
            const next = [...prev];
            const last = next[next.length - 1];
            next[next.length - 1] = {
              role: "assistant",
              content: last.content + text,
            };
            return next;
          });
        },
        abortRef.current.signal,
      );

      // 模型未返回任何内容时给出兜底
      setMessages((prev) => {
        const last = prev[prev.length - 1];
        if (last.role === "assistant" && last.content.trim() === "") {
          const next = [...prev];
          next[next.length - 1] = {
            role: "assistant",
            content:
              "这个问题我暂时不太方便展开，不如聊聊我的作品、技能或生活吧～",
          };
          return next;
        }
        return prev;
      });
    } catch (err) {
      if ((err as Error).name === "AbortError") return;
      toast.error((err as Error).message || "回答失败，请稍后再试");
      setMessages((prev) => {
        const next = [...prev];
        const last = next[next.length - 1];
        if (last.role === "assistant" && last.content.trim() === "") {
          next[next.length - 1] = {
            role: "assistant",
            content: "抱歉，我这边暂时没能回答，请稍后再试一次。",
          };
        }
        return next;
      });
    } finally {
      setIsStreaming(false);
      abortRef.current = null;
    }
  };

  return (
    <section id="chat" className="space-y-6">
      <SectionHeading
        eyebrow="数字分身"
        title="和我聊一聊"
        description="由 AI 驱动的数字分身，基于我的真实信息以第一人称回答你的问题。"
      />

      <Card className="tech-card overflow-hidden bg-card shadow-none">
        <CardContent className="flex flex-col gap-0 p-0">
          {/* 分身身份条 */}
          <div className="flex items-center gap-3 border-b border-border bg-secondary/30 px-5 py-4">
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Bot className="h-5 w-5" />
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-card bg-success" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">
                {profile.name} · 数字分身
              </p>
              <p className="truncate text-xs text-muted-foreground">
                在线 · 基于我的真实信息回答
              </p>
            </div>
          </div>

          {/* 消息区 */}
          <div
            ref={scrollRef}
            className="flex h-[24rem] flex-col gap-4 overflow-y-auto bg-card px-5 py-5 md:h-[26rem]"
          >
            {messages.map((msg, index) => {
              const isUser = msg.role === "user";
              const isStreamingThis =
                isStreaming && index === messages.length - 1 && !isUser;
              return (
                <div
                  key={index}
                  className={cn(
                    "flex w-full gap-3",
                    isUser ? "flex-row-reverse" : "flex-row",
                  )}
                >
                  <Avatar className="h-8 w-8 shrink-0">
                    <AvatarImage
                      src={isUser ? undefined : profile.avatar}
                      alt={isUser ? "你" : profile.name}
                      className="object-cover"
                    />
                    <AvatarFallback
                      className={cn(
                        "text-xs font-semibold",
                        isUser
                          ? "bg-secondary text-secondary-foreground"
                          : "bg-primary text-primary-foreground",
                      )}
                    >
                      {isUser ? "你" : profile.name.slice(0, 1)}
                    </AvatarFallback>
                  </Avatar>

                  <div
                    className={cn(
                      "min-w-0 max-w-[80%] rounded-lg px-4 py-2.5 text-sm leading-relaxed",
                      isUser
                        ? "rounded-tr-sm bg-primary text-primary-foreground"
                        : "rounded-tl-sm border border-border bg-secondary/60 text-secondary-foreground",
                    )}
                  >
                    {msg.content ? (
                      <p className="whitespace-pre-wrap break-words text-pretty">
                        {msg.content}
                      </p>
                    ) : (
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <span className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:-0.2s]" />
                        <span className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:-0.1s]" />
                        <span className="h-2 w-2 animate-bounce rounded-full bg-primary" />
                      </span>
                    )}
                    {isStreamingThis && msg.content ? (
                      <span className="ml-0.5 inline-block h-4 w-1.5 animate-pulse rounded-full bg-primary align-middle" />
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>

          {/* 快捷提问 */}
          <div className="flex gap-2 overflow-x-auto border-t border-border bg-card px-5 py-3">
            {quickQuestions.map((q) => (
              <button
                key={q}
                type="button"
                disabled={isStreaming}
                onClick={() => send(q)}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                {q}
              </button>
            ))}
          </div>

          {/* 输入区 */}
          <div className="flex items-center gap-2 border-t border-border bg-card px-4 py-3">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  send(input);
                }
              }}
              placeholder="向数字分身提问…"
              disabled={isStreaming}
              className="h-11 flex-1 rounded-lg bg-secondary/40"
            />
            <Button
              type="button"
              size="icon"
              onClick={() => send(input)}
              disabled={isStreaming || input.trim() === ""}
              className="h-11 w-11 shrink-0 rounded-lg"
              aria-label="发送"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isStreaming ? "loading" : "send"}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.15 }}
                >
                  <Send className="h-5 w-5" />
                </motion.span>
              </AnimatePresence>
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

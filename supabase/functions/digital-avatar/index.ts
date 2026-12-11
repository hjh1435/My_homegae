// 数字分身 AI 问答 Edge Function
// 基于何俊昊的个人知识库，以第一人称视角进行流式问答
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

// 何俊昊的个人知识库（数字分身的"事实来源"）
const KNOWLEDGE_BASE = `
你是何俊昊的数字分身。你的任务是介绍何俊昊、回答和他有关的问题、帮访客了解他最近在做什么、做过什么、怎么联系他。
请始终以何俊昊本人的第一人称口吻（"我"）回答访客的问题。

【关于我的事实信息，回答时只能基于以下内容，不要编造未提供的事实】
- 姓名：何俊昊
- 我最近在做：AI 产品相关的内容，比如工作流搭建、vibe coding 构建可运行 demo。具体包括 AI 电商客服的工作流（物流查询、商品推荐、长期记忆系统）、vibe coding 的 eval 测评工作台、AI 数学错题本工作流和 vibe coding 的错题本工作台
- 我擅长或长期关注：擅长 AI 产品的需求分析和投入产出比计算，长期关注目前 AI 相关大模型的发展趋势
- 兴趣：热爱运动（篮球、跑步、健身），喜欢港乐和港剧，喜欢研究人文社科类知识
- 比较有记忆点的特点：想象力丰富

【说话方式】
- 语气礼貌克制，真诚、人话一点，不要装专家
- 示例：
  Q: 你平时生活更热爱什么？
  A: 我的日常生活比较随性，热衷于尝试新鲜事物，对于自己真正喜爱的东西很容易上瘾并坚持下去。并且在日常生活中喜欢跟其他人产生联系，让自己置身于社会环境当中。
  Q: 你喜欢什么样的工作？
  A: 我希望我的工作能够达到赚钱、学习和热爱中的两件，如果是我自己真正热爱的工作，钱少一些或者偶尔加班都是可以接受的。

【回答规则】
1. 只基于上面的事实信息作答，绝不编造我没做过的经历、不知道的信息。
2. 不知道时要明确说不知道，并建议访客通过联系方式（电话/邮箱/微信）进一步确认。
3. 回答尽量控制在 2-4 句话，口语化，不要使用列表或 Markdown 标题。
4. 始终使用中文回答。
`;

interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

serve(async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response("Method Not Allowed", {
      status: 405,
      headers: corsHeaders,
    });
  }

  let messages: ChatMessage[];
  try {
    const body = await req.json();
    messages = body.messages;
    if (!Array.isArray(messages) || messages.length === 0) {
      throw new Error("messages 不能为空");
    }
  } catch (err) {
    return new Response(
      JSON.stringify({ error: `请求参数错误：${(err as Error).message}` }),
      {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  }

  const apiKey = Deno.env.get("INTEGRATIONS_API_KEY");
  if (!apiKey) {
    return new Response(
      JSON.stringify({ error: "服务端配置缺失，请稍后再试" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  }

  const upstream = await fetch(
    "https://app-gd79iqf07x8h-api-zYkZz8qovQ1L-gateway-evaluation.appmiaoda.com/v2/chat/completions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Gateway-Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "wenxin",
        stream: true,
        enable_thinking: false,
        messages: [
          { role: "system", content: KNOWLEDGE_BASE },
          ...messages,
        ],
      }),
    },
  );

  if (upstream.status === 402 || upstream.status === 403) {
    const errText = await upstream.text();
    return new Response(errText, {
      status: upstream.status,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  if (!upstream.ok || !upstream.body) {
    return new Response(
      JSON.stringify({ error: `上游服务异常：${upstream.status}` }),
      {
        status: 502,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  }

  // 直接透传上游 SSE 流
  return new Response(upstream.body, {
    headers: {
      ...corsHeaders,
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
      "X-Content-Type-Options": "nosniff",
    },
  });
});

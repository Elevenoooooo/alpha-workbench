import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { Sparkles, X, ArrowUp, Check, ArrowRight, Bot, Zap } from "lucide-react";
import { useChat } from "@/contexts/ChatContext";
import { CHAT_SCRIPTS, ChatScript } from "@/lib/mockData";
import { Button } from "@/components/ui/button";

type Msg =
  | { role: "user"; text: string }
  | { role: "ai"; script: ChatScript; phase: "thinking" | "done"; stepShown: number };

const QUICK = [
  "帮我看看跑步机类目有没有延保机会，重点看电机故障",
  "投影仪赔付率为什么涨这么多？",
  "把这次分析里可复用的策略和 Wiki 词条列出来，先不要写入团队资产",
];

function matchScript(text: string): ChatScript {
  const t = text.toLowerCase();
  if (t.includes("沉淀") || t.includes("团队资产") || t.includes("wiki") || t.includes("策略模板")) return CHAT_SCRIPTS[3];
  if (t.includes("赔付") || t.includes("诊断") || t.includes("投影")) return CHAT_SCRIPTS[2];
  if (t.includes("设计") || t.includes("方案")) return CHAT_SCRIPTS[1];
  return CHAT_SCRIPTS[0];
}

export default function AlphaAssistant() {
  const { open, setOpen, toggle, prefill, setPrefill } = useChat();
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [, navigate] = useLocation();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefill) {
      setInput(prefill);
      setPrefill("");
    }
  }, [prefill, setPrefill]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const script = matchScript(text);
    setMsgs((m) => [...m, { role: "user", text }]);
    setInput("");
    const aiIdx = msgs.length + 1;
    setMsgs((m) => [...m, { role: "ai", script, phase: "thinking", stepShown: 0 }]);

    // 逐步显示思考步骤
    let step = 0;
    const timer = setInterval(() => {
      step++;
      setMsgs((m) =>
        m.map((msg, i) =>
          i === aiIdx && msg.role === "ai" ? { ...msg, stepShown: step } : msg
        )
      );
      if (step >= script.steps.length) {
        clearInterval(timer);
        setTimeout(() => {
          setMsgs((m) =>
            m.map((msg, i) =>
              i === aiIdx && msg.role === "ai" ? { ...msg, phase: "done" } : msg
            )
          );
        }, 400);
      }
    }, 650);
  };

  return (
    <>
      {/* 悬浮球 */}
      {!open && (
        <button
          onClick={toggle}
          className="press fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#6a5cf0] text-white shadow-lg shadow-[#6a5cf0]/40 hover:bg-[#5546d8] transition-colors"
          aria-label="唤起 Alpha 助手"
        >
          <Sparkles className="h-6 w-6" />
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
          </span>
        </button>
      )}

      {/* 抽屉 */}
      <div
        className={`fixed inset-y-0 right-0 z-50 w-full sm:w-[440px] bg-white shadow-2xl border-l flex flex-col transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ transitionTimingFunction: "var(--ease-out-snappy)" }}
      >
        {/* 头部 */}
        <div className="flex items-center justify-between px-4 py-3 border-b bg-[#1a1733] text-white">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#6a5cf0]">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-bold leading-tight">随身 Alpha 助手</div>
              <div className="text-[11px] text-white/55 leading-tight">你的副驾 · 给建议，你做决策</div>
            </div>
          </div>
          <button onClick={() => setOpen(false)} className="press rounded-md p-1.5 hover:bg-white/10">
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 消息区 */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto scroll-thin px-4 py-4 space-y-4 bg-[#f7f8fa]">
          {msgs.length === 0 && (
            <div className="text-sm">
              <div className="rounded-xl bg-white border p-3 shadow-sm">
                <p className="text-foreground/80 leading-relaxed">
                  你好，晨雨。我能帮你做<strong>商机洞察、产品设计、经营诊断</strong>，也能识别可复用的<strong>策略模板和 Alpha Wiki</strong>。写入团队资产前会先让你确认。
                </p>
              </div>
              <div className="mt-3 space-y-2">
                {QUICK.map((q) => (
                  <button
                    key={q}
                    onClick={() => send(q)}
                    className="press w-full text-left rounded-lg border bg-white px-3 py-2 text-[13px] text-foreground/80 hover:border-[#6a5cf0] hover:text-[#6a5cf0] transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {msgs.map((m, i) =>
            m.role === "user" ? (
              <div key={i} className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-[#6a5cf0] px-3.5 py-2 text-sm text-white anim-rise">
                  {m.text}
                </div>
              </div>
            ) : (
              <div key={i} className="flex gap-2">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1a1733] text-white">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="flex-1 space-y-2">
                  {/* 思考步骤 */}
                  <div className="rounded-xl bg-white border p-3 shadow-sm">
                    <div className="text-[11px] font-semibold text-[#2e5bff] mb-2 flex items-center gap-1">
                      <Zap className="h-3 w-3" /> Alpha 正在执行（过程透明）
                    </div>
                    <div className="space-y-1.5">
                      {m.script.steps.slice(0, m.stepShown).map((s, si) => (
                        <div key={si} className="flex items-start gap-1.5 text-[12px] text-foreground/70 anim-rise">
                          <Check className="h-3.5 w-3.5 text-emerald-500 mt-0.5 shrink-0" />
                          <span>{s}</span>
                        </div>
                      ))}
                      {m.phase === "thinking" && (
                        <div className="dot-pulse pt-1">
                          <span /><span /><span />
                        </div>
                      )}
                    </div>
                  </div>
                  {/* 回答 */}
                  {m.phase === "done" && (
                    <div className="rounded-xl bg-white border p-3 shadow-sm anim-rise">
                      <p className="text-[13px] leading-relaxed text-foreground/85">{m.script.reply}</p>
                      {m.script.navigate && (
                        <Button
                          size="sm"
                          onClick={() => {
                            navigate(m.script.navigate!);
                            setOpen(false);
                          }}
                          className="press mt-3 bg-[#6a5cf0] hover:bg-[#5546d8] text-white h-8 text-xs"
                        >
                          {m.script.navLabel} <ArrowRight className="ml-1 h-3.5 w-3.5" />
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )
          )}
        </div>

        {/* 输入区 */}
        <div className="border-t bg-white px-3 py-3">
          <div className="flex items-end gap-2 rounded-xl border bg-[#f7f8fa] px-3 py-2 focus-within:border-[#6a5cf0] transition-colors">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(input);
                }
              }}
              rows={1}
              placeholder="输入一个目标，或粘贴 JoySpace 文档链接…"
              className="flex-1 resize-none bg-transparent text-sm outline-none placeholder:text-muted-foreground max-h-24"
            />
            <button
              onClick={() => send(input)}
              disabled={!input.trim()}
              className="press flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#6a5cf0] text-white disabled:opacity-30"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-1.5 text-center text-[10px] text-muted-foreground">
            Alpha 提供建议与依据，最终决策始终由你掌控
          </p>
        </div>
      </div>
    </>
  );
}

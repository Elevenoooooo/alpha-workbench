import { useState, useEffect } from "react";
import { MessageSquare, ShieldCheck, Boxes, ArrowRight, X, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const KEY = "alpha_onboarded_v2";

const STEPS = [
  {
    Icon: MessageSquare,
    title: "对话驱动",
    desc: "不用找菜单、填表单。中间一个输入框，给 Alpha 一个目标，洞察、设计、诊断、建品的结果都在对话里逐步展开。",
    tag: "一个输入框，搭定所有事",
  },
  {
    Icon: ShieldCheck,
    title: "可信任",
    desc: "每条结论都能点开看数据来源，每个方案都带大模型核保建议和理由，每个自动任务都写明触发原因。AI 不黑盒。",
    tag: "可溯源 · 可解释 · 可干预",
  },
  {
    Icon: Boxes,
    title: "资产沉淀",
    desc: "Alpha 会识别可复用的策略模板和 Alpha Wiki 词条，但进入团队资产前必须由你确认。未确认内容只留在本对话。",
    tag: "先识别，再确认",
  },
];

export default function Onboarding() {
  const [show, setShow] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!localStorage.getItem(KEY)) {
      const t = setTimeout(() => setShow(true), 500);
      return () => clearTimeout(t);
    }
  }, []);

  const close = () => {
    localStorage.setItem(KEY, "1");
    setShow(false);
  };

  if (!show) return null;
  const s = STEPS[step];
  const Icon = s.Icon;
  const last = step === STEPS.length - 1;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div
        className="w-full max-w-md rounded-2xl bg-white shadow-2xl overflow-hidden"
        style={{ animation: "rise 0.4s var(--ease-out-snappy) both" }}
      >
        {/* 头图 */}
        <div className="relative bg-[#1a1733] px-6 pt-6 pb-5 text-white">
          <button onClick={close} className="press absolute top-3 right-3 rounded-md p-1.5 text-white/60 hover:bg-white/10">
            <X className="h-4 w-4" />
          </button>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] text-white/80 mb-3">
            <Sparkles className="h-3 w-3 text-[#b9adff]" /> 欢迎使用 Alpha · 第 {step + 1}/3 步
          </div>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#6a5cf0]">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <div className="text-lg font-extrabold">{s.title}</div>
              <div className="text-[11px] text-[#b9adff]">{s.tag}</div>
            </div>
          </div>
        </div>

        {/* 正文 */}
        <div className="px-6 py-5">
          <p className="text-[13.5px] leading-relaxed text-foreground/80">{s.desc}</p>

          {/* 进度点 */}
          <div className="mt-5 flex items-center justify-between">
            <div className="flex gap-1.5">
              {STEPS.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === step ? "w-6 bg-[#6a5cf0]" : "w-1.5 bg-border"
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              {!last && (
                <Button variant="ghost" size="sm" className="press text-muted-foreground" onClick={close}>
                  跳过
                </Button>
              )}
              <Button
                size="sm"
                className="press bg-[#6a5cf0] hover:bg-[#5546d8] text-white"
                onClick={() => (last ? close() : setStep((s) => s + 1))}
              >
                {last ? "开始使用" : "下一步"} <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

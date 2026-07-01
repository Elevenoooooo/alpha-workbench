import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Check, Loader2, FileSpreadsheet, ShieldCheck, Upload, PackageCheck, Bot, PartyPopper } from "lucide-react";
import { Button } from "@/components/ui/button";

const STEPS = [
  { key: "draft", label: "生成草稿", desc: "将候选方案写入草稿态产品记录", Icon: FileSpreadsheet, sub: ["产品主信息", "保障责任", "适用范围", "待确认字段"] },
  { key: "check", label: "提交前检查", desc: "检查字段完整性、责任边界与核保初筛意见", Icon: ShieldCheck, sub: ["字段完整性", "责任边界", "核保初筛"] },
  { key: "submit", label: "提交审核", desc: "用户确认后提交到后置审核流程", Icon: Upload, sub: ["确认提交", "版本锁定"] },
  { key: "track", label: "状态追踪", desc: "回到我的产品页查看审核状态", Icon: PackageCheck, sub: ["产品 ID 不变"] },
];

export function BuildPipeline({
  open,
  onOpenChange,
  productName,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  productName: string;
}) {
  const [active, setActive] = useState(-1);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!open) {
      setActive(-1);
      setDone(false);
      return;
    }
    let i = 0;
    setActive(0);
    const timer = setInterval(() => {
      i++;
      if (i >= STEPS.length) {
        clearInterval(timer);
        setTimeout(() => setDone(true), 700);
      } else {
        setActive(i);
      }
    }, 1300);
    return () => clearInterval(timer);
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[520px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#6a5cf0] text-white">
              <Bot className="h-4 w-4" />
            </span>
            创建产品草稿
          </DialogTitle>
        </DialogHeader>

        <div className="text-[13px] text-muted-foreground -mt-1 mb-1">
          准备把「{productName}」保存为草稿。提交审核前仍可修改；写入前需要用户确认。
        </div>

        <div className="space-y-1">
          {STEPS.map((s, i) => {
            const state = done || i < active ? "done" : i === active ? "doing" : "wait";
            const Icon = s.Icon;
            return (
              <div key={s.key} className="flex gap-3">
                {/* 轨道 */}
                <div className="flex flex-col items-center">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                      state === "done"
                        ? "bg-emerald-500 border-emerald-500 text-white"
                        : state === "doing"
                        ? "bg-[#6a5cf0] border-[#6a5cf0] text-white"
                        : "bg-white border-border text-muted-foreground"
                    }`}
                  >
                    {state === "done" ? (
                      <Check className="h-4 w-4" />
                    ) : state === "doing" ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Icon className="h-4 w-4" />
                    )}
                  </div>
                  {i < STEPS.length - 1 && (
                    <div
                      className={`w-0.5 flex-1 my-1 transition-colors duration-500 ${
                        state === "done" ? "bg-emerald-400" : "bg-border"
                      }`}
                      style={{ minHeight: 28 }}
                    />
                  )}
                </div>
                {/* 内容 */}
                <div className={`flex-1 pb-3 transition-opacity duration-300 ${state === "wait" ? "opacity-40" : "opacity-100"}`}>
                  <div className="flex items-center gap-2">
                    <span className="text-[13.5px] font-bold">{s.label}</span>
                    {state === "doing" && <span className="text-[11px] text-[#6a5cf0]">处理中…</span>}
                    {state === "done" && <span className="text-[11px] text-emerald-600">完成</span>}
                  </div>
                  <div className="text-[12px] text-muted-foreground mt-0.5">{s.desc}</div>
                  {(state === "doing" || state === "done") && (
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {s.sub.map((x) => (
                        <span
                          key={x}
                          className="anim-rise rounded bg-[#f7f8fa] border px-1.5 py-0.5 text-[10.5px] text-foreground/70 tnum"
                        >
                          {x}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {done && (
          <div className="anim-rise rounded-xl bg-emerald-50 border border-emerald-200 p-3 flex items-center gap-2">
            <PartyPopper className="h-5 w-5 text-emerald-600 shrink-0" />
            <div className="text-[12.5px] text-emerald-800">
              <strong>建品完成！</strong> SKU 100299384721 已生成并回填货架。你全程没碰一张 Excel。
            </div>
          </div>
        )}

        <div className="flex justify-end gap-2 pt-1">
          <Button variant="outline" className="press" onClick={() => onOpenChange(false)}>
            {done ? "完成" : "后台运行"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

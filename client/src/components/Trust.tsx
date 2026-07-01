import { useState } from "react";
import { Database, ShieldCheck, ShieldAlert, ShieldQuestion, Sparkles, Zap } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

/** 证据溯源角标 —— 可信任设计的核心视觉语言 */
export function EvidencePill({ source, index }: { source: string; index?: number }) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="press inline-flex items-center gap-1 rounded-full bg-[#eef2ff] px-2 py-0.5 text-[11px] font-medium text-[#2e5bff] hover:bg-[#e0e7ff] align-middle ml-1 border border-[#dbe3ff]">
          <Database className="h-3 w-3" />
          {index !== undefined ? `证据${index}` : "溯源"}
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-72 text-sm" align="start">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#2e5bff] mb-1.5">
          <Database className="h-3.5 w-3.5" /> 数据来源（可溯源）
        </div>
        <p className="text-foreground/80 leading-relaxed">{source}</p>
        <div className="mt-2 pt-2 border-t text-[11px] text-muted-foreground">
          该结论由 Alpha 主 Agent 综合上述数据源生成，已通过 Evaluator 数据支撑校验。
        </div>
      </PopoverContent>
    </Popover>
  );
}

/** 大模型核保建议徽章 */
export function UnderwriteBadge({
  status,
  reason,
}: {
  status: "通过" | "不通过" | "待审核";
  reason?: string;
}) {
  const map = {
    通过: { cls: "bg-emerald-50 text-emerald-700 border-emerald-200", Icon: ShieldCheck },
    不通过: { cls: "bg-rose-50 text-[#f25d7a] border-rose-200", Icon: ShieldAlert },
    待审核: { cls: "bg-amber-50 text-amber-700 border-amber-200", Icon: ShieldQuestion },
  } as const;
  const { cls, Icon } = map[status];
  const badge = (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${cls}`}>
      <Sparkles className="h-3 w-3" />
      大模型核保 · {status}
    </span>
  );
  if (!reason) return badge;
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="press"><span className="inline-flex"><Icon className="hidden" />{badge}</span></button>
      </PopoverTrigger>
      <PopoverContent className="w-80 text-sm" align="end">
        <div className="flex items-center gap-1.5 text-xs font-semibold mb-1.5">
          <Icon className="h-3.5 w-3.5" /> 核保判定理由（可解释）
        </div>
        <p className="text-foreground/80 leading-relaxed">{reason}</p>
      </PopoverContent>
    </Popover>
  );
}

/** 触发原因条 —— 让 AI 自动行为透明化 */
export function TriggerBanner({ reason, type }: { reason: string; type?: string }) {
  const [expanded, setExpanded] = useState(false);
  const long = reason.length > 64;
  return (
    <div className="rounded-lg bg-[#fff7f6] border border-[#fbdcd9] px-3 py-2 text-[13px] text-[#8a3a34] leading-relaxed">
      <div className="flex items-start gap-1.5">
        <Zap className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#6a5cf0]" />
        <div>
          <span className="font-semibold text-[#6a5cf0]">触发原因{type ? ` · ${type}` : ""}：</span>
          <span>{long && !expanded ? reason.slice(0, 64) + "…" : reason}</span>
          {long && (
            <button
              onClick={() => setExpanded((e) => !e)}
              className="ml-1 text-[#6a5cf0] font-medium hover:underline"
            >
              {expanded ? "收起" : "展开"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/** 置信度小条 */
export function ConfidenceBar({ value }: { value: number }) {
  const pct = Math.round(value * 100);
  return (
    <div className="flex items-center gap-1.5">
      <div className="h-1.5 w-16 rounded-full bg-muted overflow-hidden">
        <div
          className="h-full rounded-full bg-[#2e5bff]"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-[11px] text-muted-foreground tnum">置信 {pct}%</span>
    </div>
  );
}

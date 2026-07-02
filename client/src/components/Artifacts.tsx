import { useState, useEffect } from "react";
import {
  CheckCircle2,
  AlertTriangle,
  Eye,
  Lightbulb,
  ChevronRight,
  Bot,
  BookOpen,
  Activity,
} from "lucide-react";
import { INSIGHT_DETAIL, SHELF, DIAGNOSTIC, OPTIMIZATION_SHELF } from "@/lib/mockData";
import { EvidencePill } from "@/components/Trust";
import { GameCard, type Product } from "@/components/GameCard";

const cardIcon: Record<string, any> = { check: CheckCircle2, alert: AlertTriangle, eye: Eye, lightbulb: Lightbulb };
const cardColor: Record<string, string> = {
  check: "text-emerald-600 bg-emerald-50",
  alert: "text-[#f25d7a] bg-rose-50",
  eye: "text-[#2e5bff] bg-blue-50",
  lightbulb: "text-amber-600 bg-amber-50",
};

/** 洞察产物：四卡片紧凑版 */
export function InsightArtifact() {
  const cards = [
    INSIGHT_DETAIL.cards.coreFindings,
    INSIGHT_DETAIL.cards.coreRisks,
    INSIGHT_DETAIL.cards.focusAreas,
    INSIGHT_DETAIL.cards.actions,
  ];
  return (
    <ArtifactShell title="商机洞察 · 跑步机" badge="可溯源">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {cards.map((c) => {
          const Icon = cardIcon[c.icon];
          return (
            <div key={c.title} className="rounded-lg border bg-white p-3">
              <div className="flex items-center gap-1.5 mb-2">
                <span className={`flex h-6 w-6 items-center justify-center rounded-md ${cardColor[c.icon]}`}>
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <h4 className="text-[13px] font-bold">{c.title}</h4>
              </div>
              <ul className="space-y-1.5">
                {c.items.slice(0, 3).map((it, i) => (
                  <li key={i} className="text-[12px] leading-relaxed text-foreground/75">
                    <span className="text-[#6a5cf0] font-bold mr-0.5">{i + 1}.</span>
                    {it.text}
                    <EvidencePill source={it.ref} index={i + 1} />
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </ArtifactShell>
  );
}

/** 产品设计产物 · 候选方案 */
export function ShelfArtifact({ onViewProductDetail }: { onViewProductDetail?: (product: Product) => void }) {
  const passedProducts = SHELF.products.filter((p) => p.underwriting === "通过");
  return (
    <ArtifactShell title={`候选产品方案 · ${SHELF.passed} 套通过核保初筛`} badge="共用思维链">
      <p className="mb-3 text-[12px] leading-relaxed text-muted-foreground">
        已产出 3 套候选并完成核保初筛，2 套通过。下方只展示通过方案；未通过方向已放入右侧思路中的“把关”阶段。
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        {passedProducts.map((p) => (
          <GameCard key={p.id} p={p as Product} compact onViewDetail={onViewProductDetail} />
        ))}
      </div>
    </ArtifactShell>
  );
}

/** 老品优化产物 · 另存新草稿 */
export function OptimizationArtifact({ onViewProductDetail }: { onViewProductDetail?: (product: Product) => void }) {
  const passedProducts = OPTIMIZATION_SHELF.products.filter((p) => p.underwriting === "通过");
  return (
    <ArtifactShell title={`老品优化方案 · ${OPTIMIZATION_SHELF.passed} 套通过核保初筛`} badge="保留 source 血缘">
      <div className="mb-3 rounded-lg border border-[#ece9f7] bg-white px-3 py-2 text-[12px] leading-relaxed text-foreground/70">
        原上线品：<span className="font-semibold text-[#6a5cf0]">{OPTIMIZATION_SHELF.sourceProductName}</span>
        <span className="ml-1 text-muted-foreground">({OPTIMIZATION_SHELF.sourceProductId})</span>。创建草稿时会另存为新产品，不覆盖线上原品。
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        {passedProducts.map((p) => (
          <GameCard key={p.id} p={p as Product} compact onViewDetail={onViewProductDetail} />
        ))}
      </div>
    </ArtifactShell>
  );
}

/** 诊断产物 */
export function DiagnosticArtifact() {
  const d = DIAGNOSTIC;
  return (
    <ArtifactShell title={`经营诊断 · ${d.anomaly.metric}`} badge="多级下钻">
      <div className="rounded-lg bg-[#fff7f6] border border-[#fbdcd9] p-3 mb-3">
        <div className="mb-1 text-[12px] font-semibold text-[#8a3a34]">
          近 4 周赔付率 58%→86%，异常抬升 +28pt。
        </div>
        <div className="text-[12px] text-[#8a3a34]">
          当前 <span className="font-bold text-[#6a5cf0] tnum">{Math.round(d.anomaly.current * 100)}%</span> · 基线{" "}
          <span className="tnum">{Math.round(d.anomaly.baseline * 100)}%</span>
          <span className="ml-1 text-[#6a5cf0]">↑ {Math.round((d.anomaly.current - d.anomaly.baseline) * 100)}pt</span>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row gap-2 mb-3">
        {d.anomaly.drilldown.map((s, i) => (
          <div key={s.dim} className="flex items-center gap-1.5 flex-1">
            <div className="flex-1 rounded-lg border bg-white p-2">
              <div className="text-[10px] text-muted-foreground">{s.dim}</div>
              <div className="text-[11.5px] font-bold leading-snug">{s.target}</div>
              {s.contribution !== "—" && (
                <span className="text-[9.5px] text-[#6a5cf0] tnum">贡献 {s.contribution}</span>
              )}
            </div>
            {i < d.anomaly.drilldown.length - 1 && <ChevronRight className="hidden sm:block h-3 w-3 text-muted-foreground shrink-0" />}
          </div>
        ))}
      </div>
      <div className="rounded-lg border-l-4 border-l-[#6a5cf0] bg-[#fff7f6] p-3 text-[12px] text-foreground/80 leading-relaxed">
        {d.anomaly.rootCause}
        <EvidencePill source="延保大盘 + 售后履约数据（批次级）" />
      </div>
    </ArtifactShell>
  );
}

/** 生态产物 */
export function EcosystemArtifact() {
  return (
    <ArtifactShell title="可复用沉淀 · 待确认" badge="人工确认">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-lg border bg-white p-3">
          <div className="flex items-center gap-1.5 mb-2 text-[12.5px] font-bold">
            <Bot className="h-4 w-4 text-[#6a5cf0]" /> 策略模板
          </div>
          <div className="rounded-md bg-[#efeefe] px-2.5 py-2 text-[12px] text-foreground/80">
            高客单 + 高故障 + 核心部件责任清晰时，优先设计核心部件延保
          </div>
        </div>
        <div className="rounded-lg border bg-white p-3">
          <div className="flex items-center gap-1.5 mb-2 text-[12.5px] font-bold">
            <BookOpen className="h-4 w-4 text-[#2e5bff]" /> Alpha Wiki
          </div>
          <div className="rounded-md bg-[#eef2ff] px-2.5 py-2 text-[12px] text-foreground/80">
            跑步机高频故障集中在电机、控制板、跑带
          </div>
        </div>
      </div>
      <p className="mt-3 text-[11.5px] text-muted-foreground">
        <Activity className="inline h-3 w-3 mr-1 text-[#10b981]" />
        当前只是识别到可沉淀内容。确认后才进入团队资产，未确认仅保留在本对话。
      </p>
    </ArtifactShell>
  );
}

/** 产物外壳 */
function ArtifactShell({ title, badge, children }: { title: string; badge: string; children: React.ReactNode }) {
  return (
    <div className="anim-rise mt-3 rounded-xl border bg-[#fafbfc] overflow-hidden">
      <div className="flex items-center justify-between px-3.5 py-2.5 border-b bg-white">
        <div className="flex items-center gap-1.5 text-[12.5px] font-bold">
          <span className="flex h-5 w-5 items-center justify-center rounded bg-[#6a5cf0] text-white text-[10px]">A</span>
          {title}
        </div>
        <span className="rounded-full bg-[#efeefe] px-2 py-0.5 text-[10px] text-[#6a5cf0] font-medium">{badge}</span>
      </div>
      <div className="p-3.5">{children}</div>
    </div>
  );
}

export function renderArtifact(
  type: string | null,
  handlers: { onViewProductDetail?: (product: Product) => void } = {}
) {
  switch (type) {
    case "insight":
      return <InsightArtifact />;
    case "shelf":
      return <ShelfArtifact onViewProductDetail={handlers.onViewProductDetail} />;
    case "diagnostic":
      return <DiagnosticArtifact />;
    case "optimization":
      return <OptimizationArtifact onViewProductDetail={handlers.onViewProductDetail} />;
    case "ecosystem":
      return <EcosystemArtifact />;
    default:
      return null;
  }
}

import { useState } from "react";
import {
  Clock,
  Tag,
  Wrench,
  ShieldCheck,
  ShieldAlert,
  Check,
  Loader2,
  PartyPopper,
  ThumbsUp,
  ScrollText,
} from "lucide-react";
import { useEffect } from "react";
import { saveGeneratedProductDraft } from "@/lib/productDraftStore";
import { toast } from "sonner";

export type Product = {
  id: string;
  name: string;
  spu: string;
  price: number;
  serviceContent: string;
  fulfillment: string;
  valueCategory: string;
  period: string;
  priceRange: string;
  underwriting: string;
  underwritingReason: string;
  rarity: "legendary" | "epic" | "rare" | "common" | "locked";
  power: number;
  stats: { k: string; v: number }[];
  serviceLimit?: string;
  payment?: string;
  serviceType?: string;
  underwriteCategory?: string;
  sourceProductId?: string;
  sourceProductName?: string;
  sourceType?: string;
};

export function GameCard({ p, compact, onViewDetail }: { p: Product; compact?: boolean; onViewDetail?: (product: Product) => void }) {
  const locked = p.rarity === "locked";

  return (
    <article className="anim-rise rounded-xl border border-[#ece9f7] bg-white p-3.5 shadow-sm">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="mb-1 flex items-center gap-1.5">
            <span className="rounded-full bg-[#f4f3ff] px-2 py-0.5 text-[10.5px] font-semibold text-[#6a5cf0]">
              推荐
            </span>
            {p.sourceType && (
              <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10.5px] font-medium text-[#2e5bff]">
                {p.sourceType}
              </span>
            )}
          </div>
          <h3 className="text-[14.5px] font-extrabold leading-snug">{p.name}</h3>
          <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">{p.spu}</p>
        </div>
        <div className="shrink-0 text-right">
          <div className="text-[21px] font-extrabold leading-none tnum text-[#161329]">¥{p.price}</div>
          <div className="mt-1 text-[10.5px] text-muted-foreground">{p.sourceType ? "建议价" : "建议单价"}</div>
        </div>
      </div>

      {!compact && <p className="mb-3 text-[12px] leading-relaxed text-foreground/70">{p.serviceContent}</p>}

      <div className="mb-3 flex flex-wrap gap-1.5">
        <Tagx icon={Clock} text={p.period} />
        <Tagx icon={Tag} text={p.valueCategory} />
        <Tagx icon={Wrench} text={p.fulfillment} />
      </div>

      <div className="mb-3">
        {locked ? (
          <div className="flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-[11px] text-[#f25d7a]">
            <ShieldAlert className="h-3.5 w-3.5" /> 核保未通过 · 已排除
          </div>
        ) : (
          <div className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-[11px] font-medium text-emerald-700">
            <ShieldCheck className="h-3.5 w-3.5" /> 大模型核保 · 通过
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onViewDetail?.(p)}
          className="press flex items-center justify-center gap-1 rounded-lg border border-[#e6e2f7] py-2 text-[12px] font-medium text-[#6a5cf0] hover:bg-[#f4f3ff]"
        >
          <ScrollText className="h-3.5 w-3.5" /> 查看产品详情
        </button>
        <BuildInline product={p} locked={locked} reason={p.underwritingReason} />
      </div>

      {p.sourceProductId && (
        <div className="mt-2 rounded-lg bg-[#f7f8fa] px-2.5 py-1.5 text-[10.5px] text-muted-foreground">
          source：{p.sourceProductId}
        </div>
      )}
    </article>
  );
}

function Tagx({ icon: Icon, text }: { icon: any; text: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-md bg-[#f4f3ff] border border-[#e6e3ff] px-1.5 py-0.5 text-[10px] text-[#5546d8] font-medium">
      <Icon className="h-2.5 w-2.5" /> {text}
    </span>
  );
}

function BuildInline({ product, locked, reason }: { product: Product; locked: boolean; reason: string }) {
  const [phase, setPhase] = useState<"idle" | "running" | "done">("idle");
  const STEPS = ["生成产品 ID", "写入草稿字段", "记录来源对话", "等待提交审核"];
  const [active, setActive] = useState(0);
  const [showReason, setShowReason] = useState(false);

  useEffect(() => {
    if (phase !== "running") return;
    let i = 0;
    setActive(0);
    const t = setInterval(() => {
      i++;
      if (i >= STEPS.length) {
        clearInterval(t);
        setTimeout(() => setPhase("done"), 400);
      } else setActive(i);
    }, 650);
    return () => clearInterval(t);
  }, [phase]);

  if (locked) {
    return (
      <div>
        <button
          onClick={() => setShowReason((s) => !s)}
          className="press w-full rounded-lg border border-[#f25d7a]/30 text-[#f25d7a] py-1.5 text-[11.5px] font-medium hover:bg-rose-50"
        >
          查看排除原因
        </button>
        {showReason && (
          <p className="anim-rise mt-2 text-[11px] text-foreground/65 leading-relaxed bg-rose-50/60 rounded-md p-2">
            {reason}
          </p>
        )}
      </div>
    );
  }

  if (phase === "idle")
    return (
      <button
        onClick={() => {
          const draft = saveGeneratedProductDraft(product);
          toast.success(`已创建产品草稿：${draft.id}`);
          setPhase("running");
        }}
        className="press h-full w-full rounded-lg alpha-gradient px-2 py-2 text-[12px] font-bold text-white inline-flex items-center justify-center gap-1 shadow-md shadow-[#6a5cf0]/30"
      >
        <ThumbsUp className="h-3.5 w-3.5" /> 创建草稿
      </button>
    );

  if (phase === "done")
    return (
      <div className="anim-pop rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-2 text-[11px] text-emerald-700">
        <div className="flex items-center gap-1.5 font-medium">
          <PartyPopper className="h-3.5 w-3.5" /> 已创建草稿
        </div>
        <a href="/products" className="mt-1 inline-flex text-[10.5px] text-emerald-700 underline underline-offset-2">
          去我的产品查看
        </a>
      </div>
    );

  return (
    <div className="space-y-1">
      {STEPS.map((s, i) => (
        <div key={s} className="flex items-center gap-1.5 text-[10.5px]">
          {i < active ? (
            <Check className="h-3 w-3 text-emerald-500" />
          ) : i === active ? (
            <Loader2 className="h-3 w-3 animate-spin text-[#6a5cf0]" />
          ) : (
            <span className="h-3 w-3 rounded-full border border-border" />
          )}
          <span className={i <= active ? "text-foreground/75" : "text-muted-foreground/50"}>{s}</span>
        </div>
      ))}
    </div>
  );
}

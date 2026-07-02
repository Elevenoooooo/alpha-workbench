import { ArrowLeft, BookOpen, Check, ChevronDown, Database, PanelRightClose, ShieldCheck, Sparkles } from "lucide-react";
import type { AssetItem } from "@/pages/Home";
import { toAlphaProductId } from "@/lib/productDraftStore";
import type { ChainStep } from "@/contexts/ConversationContext";

type PanelTab = "chain" | "assets";
export type ProductDetail = {
  id: string;
  name: string;
  spu: string;
  price: number;
  serviceContent: string;
  fulfillment: string;
  serviceLimit?: string;
  payment?: string;
  serviceType?: string;
  valueCategory: string;
  underwriteCategory?: string;
  period: string;
  priceRange: string;
  underwriting: string;
  underwritingReason: string;
  tab?: string;
  sourceProductId?: string;
  sourceProductName?: string;
  sourceType?: string;
};

export default function ProjectPanel({
  onClose,
  steps,
  activeTab,
  onTabChange,
  assets,
  activeAssetId,
  detailProduct,
  onBackFromDetail,
}: {
  onClose: () => void;
  steps: ChainStep[];
  activeTab: PanelTab;
  onTabChange: (tab: PanelTab) => void;
  assets: AssetItem[];
  activeAssetId?: string | null;
  detailProduct?: ProductDetail | null;
  onBackFromDetail?: () => void;
}) {
  const userAssets = assets.filter((asset) => asset.source === "user");
  const alphaAssets = assets.filter((asset) => asset.source === "alpha");

  if (detailProduct) {
    return (
      <aside className="hidden lg:flex w-[360px] shrink-0 flex-col border-l border-[#ece9f7] bg-[#fbfaff]">
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-[#ece9f7] bg-white px-4">
          <button
            onClick={onBackFromDetail}
            className="press inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[12.5px] font-medium text-[#6a5cf0] hover:bg-[#f4f3ff]"
          >
            <ArrowLeft className="h-4 w-4" /> 返回
          </button>
          <button onClick={onClose} className="press rounded-md p-1 text-muted-foreground hover:bg-muted">
            <PanelRightClose className="h-4 w-4" />
          </button>
        </div>
        <ProductDetailLayer product={detailProduct} />
      </aside>
    );
  }

  return (
    <aside className="hidden lg:flex w-[360px] shrink-0 flex-col border-l border-[#ece9f7] bg-[#fbfaff]">
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-[#ece9f7] px-4">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md alpha-gradient text-white">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <span className="truncate text-[13px] font-bold">对话过程</span>
        </div>
        <button onClick={onClose} className="press rounded-md p-1 text-muted-foreground hover:bg-muted">
          <PanelRightClose className="h-4 w-4" />
        </button>
      </div>

      <div className="flex shrink-0 border-b border-[#ece9f7] bg-white px-3 pt-2">
        {[
          { key: "chain" as const, label: "思维链" },
          { key: "assets" as const, label: "引用资产", count: assets.length },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => onTabChange(tab.key)}
            className={`press relative px-3 py-2 text-[12.5px] ${
              activeTab === tab.key ? "font-semibold text-[#6a5cf0]" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.label}
            {tab.count ? <span className="ml-1 text-[10px] tnum">{tab.count}</span> : null}
            {activeTab === tab.key && <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-[#6a5cf0]" />}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto scroll-thin px-3 py-3">
        {activeTab === "chain" ? (
          <div className="space-y-2.5">
            {steps.length > 0 ? (
              steps.map((step, index) => (
                <ChainStepCard key={`${typeof step === "string" ? step : step.stage}-${index}`} step={step} index={index} />
              ))
            ) : (
              <EmptyState text="发送问题后，Alpha 会在这里展示阶段过程。" />
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <AssetGroup title="用户主动关联" assets={userAssets} activeAssetId={activeAssetId} />
            <AssetGroup title="Alpha 自动引用" assets={alphaAssets} activeAssetId={activeAssetId} />
          </div>
        )}
      </div>
    </aside>
  );
}

function ChainStepCard({ step, index }: { step: ChainStep; index: number }) {
  if (typeof step === "string") {
    return (
      <div className="rounded-xl border border-[#ece9f7] bg-white p-3">
        <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold text-[#6a5cf0]">
          <Check className="h-3.5 w-3.5" /> 阶段 {index + 1}
        </div>
        <p className="text-[12px] leading-relaxed text-foreground/75">{step}</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[#ece9f7] bg-white p-3">
      <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold text-[#6a5cf0]">
        <Check className="h-3.5 w-3.5" /> {step.stage}
      </div>
      <p className="text-[12px] leading-relaxed text-foreground/80">{step.conclusion}</p>
      <details className="group mt-2 rounded-lg bg-[#f8f7ff] px-2.5 py-2">
        <summary className="flex cursor-pointer list-none items-center justify-between text-[11px] font-medium text-[#6a5cf0]">
          查看依据
          <ChevronDown className="h-3.5 w-3.5 transition-transform group-open:rotate-180" />
        </summary>
        <ul className="mt-2 space-y-1.5">
          {step.evidence.map((item) => (
            <li key={item} className="text-[11.5px] leading-relaxed text-foreground/65">
              {item}
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}

function ProductDetailLayer({ product }: { product: ProductDetail }) {
  const productId = toAlphaProductId(product.id);
  const isProjector = product.name.includes("投影仪");
  const category = isProjector ? "家用电器 / 影音娱乐 / 投影仪" : "运动户外 / 健身训练 / 跑步机";
  const fields = [
    ["产品 ID", productId],
    ["SPU", product.spu],
    ["适用类目", category],
    ["建议价格", `¥${product.price.toFixed(product.price % 1 === 0 ? 0 : 1)}`],
    ["费率口径", isProjector ? "中端机价位段重定价，覆盖近 4 周赔付抬升" : product.name.includes("核心部件") ? "约主品成交价 1.8%" : "高端大屏机型定额保费"],
    ["服务内容", product.serviceContent],
    ["履约方式", product.fulfillment],
    ["服务上限", product.serviceLimit || "以单次屏幕配件成本为上限"],
    ["打款方式", product.payment || "服务商垫付"],
    ["服务方式", product.serviceType || product.valueCategory],
    ["增值服务分类", product.valueCategory],
    ["核保产品分类", product.underwriteCategory || "延长保修"],
    ["服务期间/有效期", product.period],
    ["型号/价位段", product.priceRange],
  ];
  if (product.sourceProductId) {
    fields.splice(1, 0, ["源产品", `${product.sourceProductName || "原上线品"}（${product.sourceProductId}）`]);
  }

  return (
    <div className="flex-1 overflow-y-auto scroll-thin px-4 py-4">
      <div className="mb-4 rounded-xl border border-[#ece9f7] bg-white p-3.5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="rounded-full bg-[#f4f3ff] px-2 py-0.5 text-[10.5px] font-medium text-[#6a5cf0]">
            产品详情
          </span>
          {product.sourceType && (
            <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10.5px] font-medium text-[#2e5bff]">
              {product.sourceType}
            </span>
          )}
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10.5px] font-medium text-emerald-600">
            <ShieldCheck className="h-3 w-3" /> 核保通过
          </span>
        </div>
        <h3 className="text-[15px] font-extrabold leading-snug">{product.name}</h3>
        <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">
          {product.sourceProductId
            ? "从已上线产品经营诊断生成，创建后另存为新草稿，不覆盖线上原品。"
            : "从跑步机核心部件延保商机生成，当前为候选方案，创建后进入「我的产品 - 草稿/待提交」。"}
        </p>
      </div>

      <div className="space-y-2">
        {fields.map(([label, value]) => (
          <div key={label} className="rounded-lg border border-[#ece9f7] bg-white px-3 py-2.5">
            <div className="mb-1 text-[10.5px] font-medium text-muted-foreground">{label}</div>
            <div className="text-[12.5px] leading-relaxed text-foreground/80">{value}</div>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5">
        <div className="mb-1 text-[11px] font-bold text-amber-800">风险提示</div>
        <p className="text-[12px] leading-relaxed text-amber-900/80">{product.underwritingReason}</p>
      </div>

      <div className="mt-3 rounded-lg border border-[#ece9f7] bg-white px-3 py-2.5">
        <div className="mb-1 text-[11px] font-bold text-foreground/75">待人工确认项</div>
        <ul className="space-y-1 text-[12px] leading-relaxed text-muted-foreground">
          <li>1. 责任边界是否与原厂质保、易损耗材规则冲突。</li>
          <li>2. 服务商履约报价与配件成本是否支持当前建议价。</li>
          <li>3. 上线前需由产品经理确认投保机型与价位段白名单。</li>
        </ul>
      </div>
    </div>
  );
}


function AssetGroup({
  title,
  assets,
  activeAssetId,
}: {
  title: string;
  assets: AssetItem[];
  activeAssetId?: string | null;
}) {
  return (
    <section>
      <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground/75">
        <ChevronDown className="h-3 w-3" /> {title}
        <span className="tnum">{assets.length}</span>
      </div>
      <div className="space-y-2">
        {assets.length > 0 ? (
          assets.map((asset) => (
            <article
              key={asset.id}
              data-asset-id={asset.id}
              data-active={activeAssetId === asset.id ? "true" : "false"}
              aria-current={activeAssetId === asset.id ? "true" : undefined}
              className={`rounded-xl border bg-white p-3 transition-all ${
                activeAssetId === asset.id ? "border-[#6a5cf0] shadow-sm shadow-[#6a5cf0]/15" : "border-[#ece9f7]"
              }`}
            >
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-1.5">
                  {asset.type === "知识源" ? (
                    <Database className="h-3.5 w-3.5 shrink-0 text-[#10b981]" />
                  ) : (
                    <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#6a5cf0]" />
                  )}
                  <span className="truncate text-[12.5px] font-bold">{asset.name}</span>
                </div>
                <span className="shrink-0 rounded-full bg-[#f4f3ff] px-1.5 py-0.5 text-[9.5px] text-[#6a5cf0]">
                  {asset.type}
                </span>
              </div>
              <p className="text-[11.5px] leading-relaxed text-muted-foreground">{asset.summary}</p>
            </article>
          ))
        ) : (
          <EmptyState text="暂无引用资产。" />
        )}
      </div>
    </section>
  );
}

function EmptyState({ text }: { text: string }) {
  return <div className="rounded-xl border border-dashed bg-white px-3 py-5 text-center text-[12px] text-muted-foreground">{text}</div>;
}

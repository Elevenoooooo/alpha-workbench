import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import ChatSidebar from "@/components/ChatSidebar";
import TopBar from "@/components/TopBar";
import { ArrowLeft, CheckCircle2, FileCheck2, LineChart, MessageSquare, Trash2, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useChat } from "@/contexts/ChatContext";
import ProductDetailDrawer from "@/components/ProductDetailDrawer";
import type { ProductRecord } from "@/lib/productTypes";
import {
  PRODUCT_DRAFTS_UPDATED,
} from "@/lib/productDraftStore";
import {
  getProductRecordById,
  getProductRecords,
  loadProductMutations,
  PRODUCT_FIELDS_UPDATED,
  PRODUCT_STATUS_MUTATIONS_UPDATED,
  saveProductMutations,
  type ProductMutationState,
} from "@/lib/productStore";
import { toast } from "sonner";

const TABS = ["全部", "草稿/待提交", "审核中", "已驳回", "已上线"] as const;

const statusCls: Record<string, string> = {
  "草稿/待提交": "bg-amber-50 text-amber-700 border-amber-200",
  审核中: "bg-blue-50 text-[#2e5bff] border-blue-200",
  已驳回: "bg-rose-50 text-rose-700 border-rose-200",
  已上线: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

function ProductActions({
  product,
  onAsk,
  onSubmitReview,
  onDelete,
  onShowReview,
  onShowBusiness,
}: {
  product: ProductRecord;
  onAsk: (product: ProductRecord) => void;
  onSubmitReview: (product: ProductRecord) => void;
  onDelete: (product: ProductRecord) => void;
  onShowReview: (product: ProductRecord) => void;
  onShowBusiness: (product: ProductRecord) => void;
}) {
  const { status } = product;

  if (status === "草稿/待提交") {
    return (
      <>
        <Button size="sm" className="press h-8 bg-[#6a5cf0] hover:bg-[#5546d8] text-white" onClick={() => onAsk(product)}>
          <MessageSquare className="mr-1 h-3.5 w-3.5" /> 问问 Alpha
        </Button>
        <Button size="sm" variant="outline" className="press h-8" onClick={() => onSubmitReview(product)}>
          <FileCheck2 className="mr-1 h-3.5 w-3.5" /> 提交审核
        </Button>
        <Button size="sm" variant="ghost" className="press h-8 text-muted-foreground" onClick={() => onDelete(product)}>
          <Trash2 className="mr-1 h-3.5 w-3.5" /> 删除
        </Button>
      </>
    );
  }

  if (status === "审核中") {
    return (
      <>
        <Button size="sm" className="press h-8 bg-[#6a5cf0] hover:bg-[#5546d8] text-white" onClick={() => onAsk(product)}>
          <MessageSquare className="mr-1 h-3.5 w-3.5" /> 问问 Alpha
        </Button>
        <Button size="sm" variant="outline" className="press h-8" onClick={() => onShowReview(product)}>
          <Activity className="mr-1 h-3.5 w-3.5" /> 查看审核进度
        </Button>
      </>
    );
  }

  if (status === "已驳回") {
    return (
      <Button size="sm" className="press h-8 bg-[#6a5cf0] hover:bg-[#5546d8] text-white" onClick={() => onAsk(product)}>
        <MessageSquare className="mr-1 h-3.5 w-3.5" /> 问问 Alpha
      </Button>
    );
  }

  return (
    <>
      <Button size="sm" className="press h-8 bg-[#6a5cf0] hover:bg-[#5546d8] text-white" onClick={() => onAsk(product)}>
        <MessageSquare className="mr-1 h-3.5 w-3.5" /> 问问 Alpha
      </Button>
      <Button size="sm" variant="outline" className="press h-8" onClick={() => onShowBusiness(product)}>
        <Activity className="mr-1 h-3.5 w-3.5" /> 查看经营
      </Button>
    </>
  );
}

export default function Assets() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("全部");
  const [productVersion, setProductVersion] = useState(0);
  const [mutationState, setMutationState] = useState<ProductMutationState>(() => loadProductMutations());
  const [reviewProduct, setReviewProduct] = useState<ProductRecord | null>(null);
  const [businessProduct, setBusinessProduct] = useState<ProductRecord | null>(null);
  const [detailProduct, setDetailProduct] = useState<ProductRecord | null>(null);
  const [pendingAction, setPendingAction] = useState<null | { type: "submit" | "delete"; product: ProductRecord }>(null);
  const [, setLocation] = useLocation();
  const { openProductSession } = useChat();
  const allProducts = getProductRecords(undefined, mutationState);
  void productVersion;
  const products = tab === "全部" ? allProducts : allProducts.filter((p) => p.status === tab);

  useEffect(() => {
    const refreshProducts = () => setProductVersion((v) => v + 1);
    const refreshMutations = () => {
      setMutationState(loadProductMutations());
      setProductVersion((v) => v + 1);
    };
    window.addEventListener(PRODUCT_DRAFTS_UPDATED, refreshProducts);
    window.addEventListener(PRODUCT_FIELDS_UPDATED, refreshProducts);
    window.addEventListener(PRODUCT_STATUS_MUTATIONS_UPDATED, refreshMutations);
    window.addEventListener("storage", refreshMutations);
    return () => {
      window.removeEventListener(PRODUCT_DRAFTS_UPDATED, refreshProducts);
      window.removeEventListener(PRODUCT_FIELDS_UPDATED, refreshProducts);
      window.removeEventListener(PRODUCT_STATUS_MUTATIONS_UPDATED, refreshMutations);
      window.removeEventListener("storage", refreshMutations);
    };
  }, []);

  const persistMutations = (next: ProductMutationState) => {
    setMutationState(next);
    saveProductMutations(next);
  };

  const updateStatus = (product: ProductRecord, status: ProductRecord["status"]) => {
    persistMutations({
      ...mutationState,
      statusById: { ...mutationState.statusById, [product.id]: status },
    });
  };

  const deleteProduct = (product: ProductRecord) => {
    setPendingAction({ type: "delete", product });
  };

  const confirmDelete = (product: ProductRecord) => {
    persistMutations({
      ...mutationState,
      deletedIds: Array.from(new Set(mutationState.deletedIds.concat(product.id))),
    });
    toast.success("已删除草稿");
    setPendingAction(null);
  };

  const submitReview = (product: ProductRecord) => {
    setPendingAction({ type: "submit", product });
  };

  const confirmSubmitReview = (product: ProductRecord) => {
    updateStatus(product, "审核中");
    setTab("审核中");
    toast.success("已提交审核，状态已流转为「审核中」");
    setPendingAction(null);
  };

  const askAlpha = (product: ProductRecord) => {
    openProductSession(getProductRecordById(product.id) || product);
    setLocation("/");
  };

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      <ChatSidebar />
      <div className="relative flex min-w-0 flex-1 flex-col bg-white">
        <TopBar />
        <main className="flex-1 overflow-y-auto scroll-thin bg-[#fbfbfc] px-6 pb-8 pt-20">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-5">
          <h1 className="text-xl font-extrabold">我的产品</h1>
          <p className="mt-1 text-[13px] text-muted-foreground">
            产品 ID 是稳定真相源。草稿可确认后更新；审核中、已驳回、已上线均不可覆盖当前记录，只能另存为新草稿。
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
          <Summary label="草稿/待提交" value={allProducts.filter((p) => p.status === "草稿/待提交").length} />
          <Summary label="审核中" value={allProducts.filter((p) => p.status === "审核中").length} />
          <Summary label="已驳回" value={allProducts.filter((p) => p.status === "已驳回").length} />
          <Summary label="已上线" value={allProducts.filter((p) => p.status === "已上线").length} />
        </div>

        <div className="mb-4 flex gap-1 overflow-x-auto border-b">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`press relative px-3.5 py-2 text-[13px] ${
                tab === t ? "font-medium text-[#6a5cf0]" : "text-foreground/55 hover:text-foreground"
              }`}
            >
              {t}
              {tab === t && <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-[#6a5cf0]" />}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {products.map((p) => (
            <article
              key={p.id}
              onClick={() => setDetailProduct(p)}
              className="anim-rise cursor-pointer rounded-xl border bg-white p-4 shadow-sm transition hover:border-[#d9d2ff] hover:shadow-md"
            >
              {p.source.sourceProductId && (
                <div className="mb-3 inline-flex rounded-full bg-[#f4f3ff] px-2.5 py-1 text-[11px] font-medium text-[#6a5cf0]">
                  {p.source.note || "产品血缘"} · 源产品 {p.source.sourceProductId}
                </div>
              )}
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="truncate text-[15px] font-bold">{p.name}</h2>
                    <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-medium ${statusCls[p.status]}`}>
                      {p.status}
                    </span>
                  </div>
                  <div className="mt-1 text-[11px] text-muted-foreground tnum">{p.id}</div>
                </div>
                {p.isLegacy && <span className="rounded-full bg-[#efeefe] px-2 py-0.5 text-[10px] font-medium text-[#6a5cf0]">老品</span>}
              </div>

              <p className="mt-3 text-[12.5px] leading-relaxed text-foreground/70">{p.note}</p>

              <div className="mt-3 grid grid-cols-3 gap-2 rounded-lg bg-[#f7f8fa] p-2 text-center">
                <Metric label="类目" value={p.category} />
                <Metric label="月保费" value={p.premium} />
                <Metric label="渗透率" value={p.penetration} />
              </div>

              <div className="mt-3 rounded-lg border bg-[#fbfbfc] p-3 text-[12px] text-muted-foreground">
                {p.status === "草稿/待提交" && "落库选项：更新当前草稿（ID 不变） / 另存为新草稿 / 仅讨论。写入前必须确认。"}
                {p.status === "审核中" && "当前版本锁定，只能解释、追踪进度，或另存为新草稿。"}
                {p.status === "已驳回" && "保留驳回留痕，重新优化会自动带入驳回意见并另存新草稿。"}
                {p.status === "已上线" && "线上原品不可直接修改；问问 Alpha 后可另存为带 source 血缘的改版草稿。"}
              </div>

              <div className="mt-3 flex flex-wrap gap-2" onClick={(event) => event.stopPropagation()}>
                <ProductActions
                  product={p}
                  onAsk={askAlpha}
                  onSubmitReview={submitReview}
                  onDelete={deleteProduct}
                  onShowReview={setReviewProduct}
                  onShowBusiness={setBusinessProduct}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
        </main>
      </div>
      {reviewProduct && <ReviewDrawer product={reviewProduct} onClose={() => setReviewProduct(null)} />}
      {businessProduct && <BusinessDrawer product={businessProduct} onClose={() => setBusinessProduct(null)} />}
      {detailProduct && (
        <ProductDetailDrawer
          product={getProductRecordById(detailProduct.id) || detailProduct}
          onClose={() => setDetailProduct(null)}
          onAskAlpha={askAlpha}
          onOpenSource={() => {
            setDetailProduct(null);
            setLocation("/");
          }}
        />
      )}
      {pendingAction && (
        <ConfirmLayer
          type={pendingAction.type}
          product={pendingAction.product}
          onCancel={() => setPendingAction(null)}
          onConfirm={() =>
            pendingAction.type === "submit"
              ? confirmSubmitReview(pendingAction.product)
              : confirmDelete(pendingAction.product)
          }
        />
      )}
    </div>
  );
}

function ConfirmLayer({
  type,
  product,
  onCancel,
  onConfirm,
}: {
  type: "submit" | "delete";
  product: ProductRecord;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const isSubmit = type === "submit";
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 px-4">
      <div className="w-full max-w-md rounded-xl border bg-white p-5 shadow-2xl">
        <div className="text-[16px] font-extrabold">{isSubmit ? "提交审核前检查" : "确认删除草稿"}</div>
        <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
          {isSubmit
            ? `确认「${product.name}」责任边界、履约报价和产品 ID 均无误后，将流转为「审核中」。`
            : `确认删除「${product.name}」？删除后仍可通过对话重新生成同类草稿。`}
        </p>
        <div className="mt-4 rounded-lg bg-[#f7f8fa] px-3 py-2 text-[12px] text-foreground/70">
          <div className="font-medium">{product.name}</div>
          <div className="mt-0.5 text-muted-foreground tnum">{product.id}</div>
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="outline" className="press" onClick={onCancel}>取消</Button>
          <Button className={`press text-white ${isSubmit ? "bg-[#6a5cf0] hover:bg-[#5546d8]" : "bg-rose-600 hover:bg-rose-700"}`} onClick={onConfirm}>
            {isSubmit ? "确认提交审核" : "确认删除"}
          </Button>
        </div>
      </div>
    </div>
  );
}

function ReviewDrawer({ product, onClose }: { product: ProductRecord; onClose: () => void }) {
  const steps = ["已提交", "询报价", "核保", "上线配置"];
  const current = product.name.includes("大屏") ? 2 : 1;

  return (
    <div className="fixed inset-y-0 right-0 z-40 flex w-[360px] flex-col border-l bg-white shadow-2xl">
      <div className="flex h-14 items-center justify-between border-b px-4">
        <button onClick={onClose} className="press inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[13px] text-[#6a5cf0] hover:bg-[#f4f3ff]">
          <ArrowLeft className="h-4 w-4" /> 返回
        </button>
        <span className="text-[12px] font-medium text-muted-foreground">审核进度</span>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        <div className="mb-4 rounded-xl border bg-[#fbfbff] p-3">
          <div className="text-[14px] font-extrabold">{product.name}</div>
          <div className="mt-1 text-[11px] text-muted-foreground tnum">{product.id}</div>
        </div>
        <div className="space-y-4">
          {steps.map((step, index) => {
            const done = index <= current;
            return (
              <div key={step} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <span className={`flex h-8 w-8 items-center justify-center rounded-full ${done ? "bg-[#6a5cf0] text-white" : "bg-muted text-muted-foreground"}`}>
                    {done ? <CheckCircle2 className="h-4 w-4" /> : index + 1}
                  </span>
                  {index < steps.length - 1 && <span className={`my-1 h-8 w-0.5 ${index < current ? "bg-[#6a5cf0]" : "bg-border"}`} />}
                </div>
                <div className="pt-1">
                  <div className={`text-[13px] font-bold ${done ? "text-foreground" : "text-muted-foreground"}`}>{step}</div>
                  <div className="mt-1 text-[11.5px] text-muted-foreground">
                    {index === current ? "当前节点处理中，预计今日内更新结果。" : done ? "已完成" : "待处理"}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function BusinessDrawer({ product, onClose }: { product: ProductRecord; onClose: () => void }) {
  const [tab, setTab] = useState<"monitor" | "fields">("monitor");
  const trend = [820, 880, 970, 1180, 1230, 1360, 1440, 1530];

  return (
    <div className="fixed inset-y-0 right-0 z-40 flex w-[min(920px,82vw)] flex-col border-l bg-[#fbfbff] shadow-2xl">
      <div className="flex h-14 items-center justify-between border-b bg-white px-5">
        <button onClick={onClose} className="press inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[13px] text-[#6a5cf0] hover:bg-[#f4f3ff]">
          <ArrowLeft className="h-4 w-4" /> 返回
        </button>
        <div className="text-right">
          <div className="text-[13px] font-bold">{product.name}</div>
          <div className="text-[10.5px] text-muted-foreground tnum">{product.id}</div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-5">
        <div className="mb-5 grid grid-cols-4 overflow-hidden rounded-xl border bg-white">
          <Kpi label="累计 GMV" value={product.gmvContribution === "—" ? "¥1,180万" : product.gmvContribution} delta="+18%" />
          <Kpi label="渗透率" value={product.penetration === "—" ? "2.1%" : product.penetration} delta="+0.6pt" />
          <Kpi label="赔付率" value="41%" delta="-3pt" />
          <Kpi label="件均保费" value={product.premium === "—" ? "¥79.5" : product.premium} delta="持平" />
        </div>

        <div className="mb-5 inline-flex rounded-xl border bg-white p-1">
          {[
            ["monitor", "上架后监控"],
            ["fields", "产品字段"],
          ].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key as "monitor" | "fields")}
              className={`press rounded-lg px-5 py-2 text-[13px] font-semibold ${tab === key ? "bg-[#6a5cf0] text-white" : "text-muted-foreground hover:bg-muted"}`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === "monitor" ? (
          <div className="space-y-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-[13px] font-medium text-emerald-700">
              <CheckCircle2 className="mr-2 inline h-4 w-4" /> 赔付率 41%，低于警戒线 55%，承保健康。
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-[13px] font-medium text-amber-800">
              W7 入口点击率环比 -0.3pt，建议优化详情页延保位。
            </div>
            <div className="rounded-xl border bg-white p-5">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-[16px] font-extrabold">近 8 周趋势</h3>
                <div className="flex gap-3 text-[11px] text-muted-foreground">
                  <span><LineChart className="mr-1 inline h-3 w-3 text-[#6a5cf0]" />销量(件)</span>
                  <span>赔付率(%)</span>
                  <span>渗透率(%)</span>
                </div>
              </div>
              <svg viewBox="0 0 760 260" className="h-[260px] w-full">
                {[0, 1, 2, 3].map((line) => (
                  <line key={line} x1="40" x2="735" y1={40 + line * 55} y2={40 + line * 55} stroke="#ece9f7" strokeDasharray="4 4" />
                ))}
                <polyline
                  fill="none"
                  stroke="#6a5cf0"
                  strokeWidth="4"
                  points={trend.map((value, index) => `${40 + index * 98},${220 - (value - 700) / 5}`).join(" ")}
                />
                {trend.map((_, index) => (
                  <text key={index} x={36 + index * 98} y="250" fontSize="12" fill="#8a86a8">W{index + 1}</text>
                ))}
              </svg>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            <Field label="产品 ID" value={product.id} />
            <Field label="状态" value={product.status} />
            <Field label="类目" value={product.category} />
            <Field label="月保费" value={product.premium} />
            <Field label="渗透率" value={product.penetration} />
            <Field label="说明" value={product.note} />
          </div>
        )}
      </div>
    </div>
  );
}

function Kpi({ label, value, delta }: { label: string; value: string; delta: string }) {
  return (
    <div className="border-r p-4 last:border-r-0">
      <div className="text-[12px] text-muted-foreground">{label}</div>
      <div className="mt-2 text-2xl font-extrabold tnum">{value}</div>
      <div className="mt-2 text-[12px] font-medium text-emerald-600">{delta}</div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border bg-white p-3">
      <div className="text-[11px] text-muted-foreground">{label}</div>
      <div className="mt-1 text-[13px] font-medium leading-relaxed">{value}</div>
    </div>
  );
}

function Summary({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border bg-white p-3 shadow-sm">
      <div className="text-[11px] text-muted-foreground">{label}</div>
      <div className="mt-1 text-2xl font-extrabold tnum">{value}</div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[10px] text-muted-foreground">{label}</div>
      <div className="mt-0.5 truncate text-[12px] font-medium text-foreground/80">{value}</div>
    </div>
  );
}

import { ArrowLeft, ExternalLink, MessageSquare, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ProductRecord } from "@/lib/productTypes";

const statusCls: Record<string, string> = {
  "草稿/待提交": "bg-amber-50 text-amber-700 border-amber-200",
  审核中: "bg-blue-50 text-[#2e5bff] border-blue-200",
  已驳回: "bg-rose-50 text-rose-700 border-rose-200",
  已上线: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

export default function ProductDetailDrawer({
  product,
  onClose,
  onAskAlpha,
  onOpenSource,
  title = "产品详情",
}: {
  product: ProductRecord;
  onClose: () => void;
  onAskAlpha?: (product: ProductRecord) => void;
  onOpenSource?: () => void;
  title?: string;
}) {
  const detail = product.detail;
  const fields = [
    ["产品 ID", product.id],
    ["状态", product.status],
    ["SPU/类目", `${detail.spu}｜${detail.categoryPath}`],
    ["建议价格/费率", `${detail.price}｜${detail.rate}`],
    ["核保结果", detail.underwriting],
    ["服务内容", detail.serviceContent],
    ["履约方式", detail.fulfillment],
    ["服务上限", detail.serviceLimit],
    ["打款方式", detail.payment],
    ["服务方式", detail.serviceType],
    ["增值服务分类", detail.valueCategory],
    ["核保产品分类", detail.underwriteCategory],
    ["服务期间/有效期", detail.period],
    ["型号/价位段", detail.priceRange],
  ];

  return (
    <div className="fixed inset-y-0 right-0 z-50 flex w-[min(460px,92vw)] flex-col border-l border-[#ece9f7] bg-[#fbfaff] shadow-2xl">
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-[#ece9f7] bg-white px-4">
        <button
          onClick={onClose}
          className="press inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[13px] font-medium text-[#6a5cf0] hover:bg-[#f4f3ff]"
        >
          <ArrowLeft className="h-4 w-4" /> 返回
        </button>
        <span className="text-[12px] font-semibold text-muted-foreground">{title}</span>
      </div>

      <div className="flex-1 overflow-y-auto scroll-thin p-4">
        <div className="rounded-xl border border-[#ece9f7] bg-white p-4">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-[16px] font-extrabold leading-snug">{product.name}</h2>
              <div className="mt-1 text-[11px] text-muted-foreground tnum">{product.id}</div>
            </div>
            <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-medium ${statusCls[product.status]}`}>
              {product.status}
            </span>
          </div>
          <p className="text-[12.5px] leading-relaxed text-foreground/70">{product.note}</p>
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-[11px] font-medium text-emerald-700">
            <ShieldCheck className="h-3.5 w-3.5" /> {detail.underwriting}
          </div>
        </div>

        <div className="mt-3 space-y-2">
          {fields.map(([label, value]) => (
            <div key={label} className="rounded-lg border border-[#ece9f7] bg-white px-3 py-2.5">
              <div className="mb-1 text-[10.5px] font-medium text-muted-foreground">{label}</div>
              <div className="text-[12.5px] leading-relaxed text-foreground/80">{value}</div>
            </div>
          ))}
        </div>

        <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5">
          <div className="mb-1 text-[11px] font-bold text-amber-800">风险提示</div>
          <p className="text-[12px] leading-relaxed text-amber-900/80">{detail.riskNote}</p>
        </div>

        <div className="mt-3 rounded-lg border border-[#ece9f7] bg-white px-3 py-2.5">
          <div className="mb-2 text-[11px] font-bold text-foreground/75">待人工确认项</div>
          <ul className="space-y-1 text-[12px] leading-relaxed text-muted-foreground">
            {detail.pendingConfirm.map((item, index) => (
              <li key={item}>
                {index + 1}. {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-3 rounded-lg border border-[#ece9f7] bg-white px-3 py-2.5">
          <div className="mb-2 text-[11px] font-bold text-foreground/75">来源</div>
          <button
            type="button"
            onClick={onOpenSource}
            className="press inline-flex max-w-full items-center gap-1.5 rounded-md bg-[#f4f3ff] px-2 py-1 text-left text-[12px] font-medium text-[#6a5cf0] hover:bg-[#ebe7ff]"
          >
            来源：【{product.source.sourceLabel}】对话
            <ExternalLink className="h-3 w-3 shrink-0" />
          </button>
          {product.source.sourceProductId && (
            <div className="mt-2 rounded-md bg-[#fbfbfc] px-2 py-1.5 text-[11.5px] text-muted-foreground">
              source：{product.source.sourceProductName || "源产品"}（{product.source.sourceProductId}）
            </div>
          )}
          <div className="mt-2 space-y-1.5 text-[12px] leading-relaxed text-foreground/70">
            <p><span className="font-semibold text-foreground/80">用户：</span>{product.source.snapshot.user}</p>
            <p><span className="font-semibold text-foreground/80">Alpha：</span>{product.source.snapshot.alpha}</p>
            <p className="text-muted-foreground">引用：{product.source.snapshot.references.join(" / ")}</p>
          </div>
        </div>
      </div>

      {onAskAlpha && (
        <div className="border-t border-[#ece9f7] bg-white p-4">
          <Button
            className="press h-10 w-full bg-[#6a5cf0] text-white hover:bg-[#5546d8]"
            onClick={() => onAskAlpha(product)}
          >
            <MessageSquare className="mr-1.5 h-4 w-4" /> 问问 Alpha
          </Button>
        </div>
      )}
    </div>
  );
}

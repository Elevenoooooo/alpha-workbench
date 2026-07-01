import type { ProductDetail, ProductSource } from "@/lib/productTypes";

export type DraftSourceProduct = {
  id: string;
  name: string;
  category?: string;
  price: number;
  spu?: string;
  serviceContent: string;
  fulfillment?: string;
  serviceLimit?: string;
  payment?: string;
  serviceType?: string;
  valueCategory: string;
  underwriteCategory?: string;
  period: string;
  priceRange: string;
  underwriting?: string;
  underwritingReason: string;
  detail?: Partial<ProductDetail>;
  source?: ProductSource;
  sourceProductId?: string;
  sourceProductName?: string;
  sourceType?: string;
};

export type GeneratedProductDraft = {
  id: string;
  name: string;
  category: string;
  launch: string;
  status: "草稿/待提交";
  gmvContribution: string;
  premium: string;
  penetration: string;
  isLegacy: false;
  note: string;
  detail: ProductDetail;
  source: ProductSource;
  sourceProductId?: string;
  sourceProductName?: string;
  sourceType?: string;
};

const STORAGE_KEY = "alpha.generatedProductDrafts";
export const PRODUCT_DRAFTS_UPDATED = "alpha-product-drafts-updated";

export function toAlphaProductId(id: string) {
  return `ALPHA-PD-20260701-${id.slice(-3).padStart(3, "0")}`;
}

export function getGeneratedProductDrafts(): GeneratedProductDraft[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveGeneratedProductDraft(product: DraftSourceProduct) {
  const draft = toGeneratedDraft(product);
  const current = getGeneratedProductDrafts();
  const next = [draft, ...current.filter((item) => item.id !== draft.id)];
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new CustomEvent(PRODUCT_DRAFTS_UPDATED));
  return draft;
}

function toGeneratedDraft(product: DraftSourceProduct): GeneratedProductDraft {
  const isOptimization = product.sourceType === "老品优化";
  const category = product.category || (product.name.includes("投影仪") ? "家用电器" : "运动户外");
  const context = isOptimization
    ? `由 Alpha 对话另存为老品优化草稿，source=${product.sourceProductId}（${product.sourceProductName}）。`
    : "由 Alpha 对话生成。";
  const premium = product.price > 0 ? `¥${formatPrice(product.price)}` : "待定价";
  const detail = buildProductDetail(product, category, premium);
  const source = product.source || buildProductSource(product, category, context);

  return {
    id: toAlphaProductId(product.id),
    name: product.name,
    category,
    launch: "2026-07",
    status: "草稿/待提交",
    gmvContribution: "—",
    premium,
    penetration: "待上线",
    isLegacy: false,
    detail,
    source,
    sourceProductId: source.sourceProductId,
    sourceProductName: source.sourceProductName,
    sourceType: source.note,
    note: `${context}${product.valueCategory}，${product.period}，适用 ${product.priceRange}${category === "运动户外" ? " 跑步机" : " 投影仪"}。待产品经理确认责任边界与履约报价后提交审核。`,
  };
}

function formatPrice(price: number) {
  return price.toFixed(price % 1 === 0 ? 0 : 1);
}

function buildProductDetail(product: DraftSourceProduct, category: string, premium: string): ProductDetail {
  const isProjector = product.name.includes("投影仪");
  const isScreen = product.name.includes("大屏") || product.valueCategory.includes("屏幕");
  const base: ProductDetail = {
    spu: product.spu || (isProjector ? "投影仪光机延保优化方案" : isScreen ? "高端机型彩屏意外保障" : "马达/控制板 2 年延长保修"),
    categoryPath: isProjector ? "家用电器 / 影音娱乐 / 投影仪" : "运动户外 / 健身训练 / 跑步机",
    price: premium,
    rate: isProjector ? "中端机价位段重定价" : isScreen ? "高端大屏机型定额保费" : "约主品成交价 1.8%",
    underwriting: product.underwriting || "核保通过",
    serviceContent: product.serviceContent,
    fulfillment: product.fulfillment || (isScreen ? "维修 / 换屏" : "维修"),
    serviceLimit: product.serviceLimit || (isScreen ? "1 次 / 年，屏幕配件成本封顶" : "1 次 / 年，最高不超过主商品实付金额"),
    payment: product.payment || "服务商垫付",
    serviceType: product.serviceType || product.valueCategory,
    valueCategory: product.valueCategory,
    underwriteCategory: product.underwriteCategory || (isScreen ? "意外维修" : "延长保修"),
    period: product.period,
    priceRange: product.priceRange,
    riskNote: product.underwritingReason,
    pendingConfirm: isProjector
      ? ["确认异常批次排除规则", "确认光机配件报价", "确认观察期是否影响转化"]
      : ["确认责任边界与原厂质保不冲突", "确认服务商履约报价", "确认投保机型与价位段白名单"],
  };
  return { ...base, ...(product.detail || {}) };
}

function buildProductSource(product: DraftSourceProduct, category: string, note: string): ProductSource {
  const isBranch = Boolean(product.sourceProductId);
  const isProjector = category === "家用电器" || product.name.includes("投影仪");
  return {
    kind: isBranch ? "product-branch" : "conversation-generated",
    sourceProductId: product.sourceProductId,
    sourceProductName: product.sourceProductName,
    sourceProject: isProjector ? "家电延保覆盖率提升" : "运动户外延保攻坚",
    sourceChat: isProjector ? "投影仪赔付率异常归因" : "跑步机核心部件延保机会",
    sourceLabel: isProjector
      ? "家电延保覆盖率提升 / 投影仪赔付率异常归因"
      : "运动户外延保攻坚 / 跑步机核心部件延保机会",
    note: product.sourceType || (isBranch ? "产品会话另存" : "对话生成"),
    snapshot: {
      user: isProjector ? "基于投影仪经营诊断输出优化方案" : "基于跑步机核心部件延保缺口生成产品方案",
      alpha: note,
      references: isProjector
        ? ["延保大盘", "售后履约数据", "驳回/审核意见"]
        : ["运动户外延保 Wiki", "商品故障标签库", "核心部件延保优先策略"],
    },
  };
}

import { ASSETS } from "@/lib/mockData";
import { getGeneratedProductDrafts, type GeneratedProductDraft } from "@/lib/productDraftStore";
import type { ProductDetail, ProductRecord, ProductSource, ProductStatus } from "@/lib/productTypes";

export const PRODUCT_FIELDS_UPDATED = "alpha-product-fields-updated";
export const PRODUCT_STATUS_MUTATIONS_UPDATED = "alpha-product-status-mutations-updated";

export const PRODUCT_STATUS_MUTATION_KEY = "alpha.productStatusMutations";
const PRODUCT_FIELD_UPDATE_KEY = "alpha.productFieldUpdates";

export type ProductMutationState = {
  statusById: Record<string, ProductStatus>;
  deletedIds: string[];
};

type ProductFieldPatch = {
  premium?: string;
  penetration?: string;
  note?: string;
  detail?: Partial<ProductDetail>;
};

export function loadProductMutations(): ProductMutationState {
  if (typeof window === "undefined") return { statusById: {}, deletedIds: [] };
  try {
    const raw = window.localStorage.getItem(PRODUCT_STATUS_MUTATION_KEY);
    if (!raw) return { statusById: {}, deletedIds: [] };
    const parsed = JSON.parse(raw);
    return {
      statusById: parsed.statusById || {},
      deletedIds: Array.isArray(parsed.deletedIds) ? parsed.deletedIds : [],
    };
  } catch {
    return { statusById: {}, deletedIds: [] };
  }
}

export function saveProductMutations(next: ProductMutationState) {
  window.localStorage.setItem(PRODUCT_STATUS_MUTATION_KEY, JSON.stringify(next));
  window.dispatchEvent(new CustomEvent(PRODUCT_STATUS_MUTATIONS_UPDATED));
}

export function getProductFieldUpdates(): Record<string, ProductFieldPatch> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(PRODUCT_FIELD_UPDATE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function updateProductFields(productId: string, patch: ProductFieldPatch) {
  const current = getProductFieldUpdates();
  const prev = current[productId] || {};
  const next = {
    ...current,
    [productId]: {
      ...prev,
      ...patch,
      detail: { ...(prev.detail || {}), ...(patch.detail || {}) },
    },
  };
  window.localStorage.setItem(PRODUCT_FIELD_UPDATE_KEY, JSON.stringify(next));
  window.dispatchEvent(new CustomEvent(PRODUCT_FIELDS_UPDATED));
}

export function getProductRecords(
  generatedDrafts: GeneratedProductDraft[] = getGeneratedProductDrafts(),
  mutations: ProductMutationState = loadProductMutations()
): ProductRecord[] {
  const generatedIds = new Set(generatedDrafts.map((draft) => draft.id));
  const base = [...generatedDrafts, ...ASSETS.filter((item) => !generatedIds.has(item.id))];
  const updates = getProductFieldUpdates();

  return base
    .filter((item) => !mutations.deletedIds.includes(item.id))
    .map((item) => {
      const normalized = normalizeProduct(item);
      const patch = updates[normalized.id];
      const patched = patch
        ? {
            ...normalized,
            premium: patch.premium || normalized.premium,
            penetration: patch.penetration || normalized.penetration,
            note: patch.note || normalized.note,
            detail: { ...normalized.detail, ...(patch.detail || {}) },
          }
        : normalized;
      return {
        ...patched,
        status: mutations.statusById[patched.id] || patched.status,
      };
    });
}

export function getProductRecordById(productId: string): ProductRecord | null {
  return getProductRecords().find((product) => product.id === productId) || null;
}

export function normalizeProduct(item: any): ProductRecord {
  const status = item.status as ProductStatus;
  const source = normalizeSource(item);
  return {
    id: item.id,
    name: item.name,
    category: item.category || inferCategory(item.name),
    launch: item.launch,
    status,
    gmvContribution: item.gmvContribution || "—",
    premium: item.premium || "—",
    penetration: item.penetration || "待上线",
    isLegacy: item.isLegacy,
    note: item.note || source.snapshot.alpha,
    detail: { ...inferDetail(item), ...(item.detail || {}) },
    source,
  };
}

export function createBranchSource(product: ProductRecord, kindNote: string): ProductSource {
  return {
    kind: "product-branch",
    sourceProductId: product.id,
    sourceProductName: product.name,
    sourceProject: product.source.sourceProject,
    sourceChat: product.source.sourceChat,
    sourceLabel: product.source.sourceLabel,
    note: kindNote,
    snapshot: {
      user: `围绕「${product.name}」继续调整`,
      alpha: `${kindNote}，新草稿会保留 source=${product.id}。`,
      references: ["产品状态记录", "来源对话快照", "人工确认约束"],
    },
  };
}

function normalizeSource(item: any): ProductSource {
  if (item.source?.snapshot) return item.source;
  const isProjector = item.name?.includes("投影仪");
  const isOnline = item.status === "已上线";
  const sourceProductId = item.sourceProductId;
  return {
    kind: sourceProductId ? "product-branch" : "conversation-generated",
    sourceProductId,
    sourceProductName: item.sourceProductName,
    sourceProject: isProjector ? "家电延保覆盖率提升" : "运动户外延保攻坚",
    sourceChat: isProjector ? "投影仪赔付率异常归因" : "跑步机核心部件延保机会",
    sourceLabel: isProjector
      ? "家电延保覆盖率提升 / 投影仪赔付率异常归因"
      : "运动户外延保攻坚 / 跑步机核心部件延保机会",
    note: item.sourceType || (isOnline ? "线上原品" : "对话生成"),
    snapshot: {
      user: isProjector ? "投影仪延保赔付率为什么涨这么多？" : "给跑步机核心部件设计 3 套延保方案并核保",
      alpha: item.note || (isProjector ? "已定位赔付异常并生成改版草稿。" : "已生成跑步机延保候选方案并写入草稿。"),
      references: isProjector ? ["延保大盘", "售后履约数据", "驳回/审核意见"] : ["运动户外延保 Wiki", "商品故障标签库", "核心部件延保优先策略"],
    },
  };
}

function inferCategory(name: string) {
  if (name.includes("投影仪")) return "家用电器";
  if (name.includes("3C")) return "3C数码";
  if (name.includes("家电")) return "家用电器";
  return "运动户外";
}

function inferDetail(item: any): ProductDetail {
  const name = item.name || "";
  if (name.includes("投影仪")) {
    return {
      spu: name.includes("批次") ? "2000-4000 元中端投影仪光机延保" : "投影仪 1 年光机保",
      categoryPath: "家用电器 / 影音娱乐 / 投影仪",
      price: item.premium && item.premium !== "—" ? item.premium : "¥69",
      rate: "中端机价位段重定价，覆盖近 4 周赔付抬升",
      underwriting: item.status === "已驳回" ? "已驳回：批次级质量风险口径待补充" : "核保通过 / 待复核",
      serviceContent: "保障投影仪光机自然故障维修，异常批次需收窄责任边界，不覆盖已披露质量问题导致的集中出险。",
      fulfillment: "寄修 / 上门取件",
      serviceLimit: "1 次 / 年，最高不超过主商品实付金额 60%",
      payment: "服务商垫付",
      serviceType: "延长保修（光机组件）",
      valueCategory: "性能保障 / 光机保",
      underwriteCategory: "延长保修",
      period: "1 年",
      priceRange: "2000-4000 元",
      riskNote: "近 4 周赔付率由 58% 升至 86%，需重点确认批次级质量风险口径。",
      pendingConfirm: ["确认异常批次排除规则", "确认光机配件报价", "确认观察期是否影响转化"],
    };
  }

  if (name.includes("大屏")) {
    return {
      spu: "高端机型彩屏意外保障",
      categoryPath: "运动户外 / 健身训练 / 跑步机",
      price: item.premium && item.premium !== "—" ? item.premium : "¥39",
      rate: "高端大屏机型定额保费",
      underwriting: "核保通过",
      serviceContent: "保障期内因磕碰、挤压、搬运等意外导致显示屏碎裂或触控失灵，提供一次屏幕维修或更换服务。",
      fulfillment: "维修 / 换屏",
      serviceLimit: "1 次 / 年，屏幕配件成本封顶",
      payment: "服务商垫付",
      serviceType: "意外保障",
      valueCategory: "意外保障 / 屏幕保",
      underwriteCategory: "意外维修",
      period: "1 年",
      priceRange: "3000-8000 元",
      riskNote: "仅限高端大屏型号投保，避免低价机型逆选择。",
      pendingConfirm: ["确认投保机型白名单", "确认屏幕配件报价", "确认换屏履约服务商"],
    };
  }

  return {
    spu: "马达/控制板 2 年延长保修",
    categoryPath: "运动户外 / 健身训练 / 跑步机",
    price: item.premium && item.premium !== "—" ? item.premium : "¥79.5",
    rate: "约主品成交价 1.8%",
    underwriting: "核保通过",
    serviceContent: "在服务期限内，因跑步机马达、变频器、主控板等核心动力与控制部件发生非人为质量故障导致无法正常使用的，提供免费维修服务（含工时与配件）。不含跑带、扶手等易损耗材。",
    fulfillment: "维修",
    serviceLimit: "1 次 / 年，最高不超过主商品实付金额",
    payment: "服务商垫付",
    serviceType: "延长保修（核心部件）",
    valueCategory: "性能保障 / 部件保",
    underwriteCategory: "延长保修",
    period: "2 年",
    priceRange: "2000-8000 元",
    riskNote: "需确认责任边界与原厂质保、易损耗材规则不冲突。",
    pendingConfirm: ["确认核心部件责任边界", "确认服务商履约报价", "确认投保价位段白名单"],
  };
}

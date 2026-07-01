import type { ProductRecord } from "@/lib/productTypes";

export const PRODUCT_CONVERSATIONS_UPDATED = "alpha-product-conversations-updated";
const PRODUCT_CONVERSATION_KEY = "alpha.productConversations";

export type ProductChangePreview = {
  summary: string;
  premium: string;
  detail: {
    price: string;
    serviceContent: string;
    riskNote: string;
  };
};

export type ProductConversationMessage = {
  id: string;
  role: "user" | "alpha";
  text: string;
  createdAt: string;
  kind?: "normal" | "change-preview";
  preview?: ProductChangePreview;
};

type ConversationMap = Record<string, ProductConversationMessage[]>;

export function getProductConversation(productId: string): ProductConversationMessage[] {
  if (typeof window === "undefined") return [];
  return readConversations()[productId] || [];
}

export function saveProductConversation(productId: string, messages: ProductConversationMessage[]) {
  const current = readConversations();
  const next = { ...current, [productId]: messages };
  window.localStorage.setItem(PRODUCT_CONVERSATION_KEY, JSON.stringify(next));
  window.dispatchEvent(new CustomEvent(PRODUCT_CONVERSATIONS_UPDATED, { detail: { productId } }));
}

export function appendProductConversation(productId: string, message: ProductConversationMessage | ProductConversationMessage[]) {
  const messages = Array.isArray(message) ? message : [message];
  saveProductConversation(productId, [...getProductConversation(productId), ...messages]);
}

export function createProductMessage(
  role: ProductConversationMessage["role"],
  text: string,
  extra: Partial<ProductConversationMessage> = {}
): ProductConversationMessage {
  return {
    id: `pm-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    role,
    text,
    createdAt: new Date().toISOString(),
    kind: "normal",
    ...extra,
  };
}

export function buildChangePreview(product: ProductRecord, userText: string): ProductChangePreview {
  const asksForLowerPrice = /69|降价|便宜|价格|保费/.test(userText);
  const asksForResponsibility = /责任|范围|新增|增加|覆盖|跑带|控制板|电机|马达/.test(userText);
  const nextPremium = asksForLowerPrice ? "¥69" : product.premium === "—" ? "¥79.5" : product.premium;
  const nextService = asksForResponsibility
    ? `${product.detail.serviceContent} 补充：主控板、电机与变频器故障需明确检测口径；跑带、扶手等耗材仍不纳入核心部件责任。`
    : product.detail.serviceContent;
  const summaryParts = [
    asksForLowerPrice ? `建议价格 ${product.detail.price} → ${nextPremium}` : "价格保持当前建议",
    asksForResponsibility ? "责任描述补充核心部件检测口径" : "责任范围保持当前版本",
  ];

  return {
    summary: summaryParts.join("；"),
    premium: nextPremium,
    detail: {
      price: nextPremium,
      serviceContent: nextService,
      riskNote: "调整后仍需产品经理确认责任边界、履约报价与投保机型白名单；写入前需人工确认。",
    },
  };
}

function readConversations(): ConversationMap {
  try {
    const raw = window.localStorage.getItem(PRODUCT_CONVERSATION_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

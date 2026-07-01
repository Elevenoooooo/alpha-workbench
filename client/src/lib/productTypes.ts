export type ProductStatus = "草稿/待提交" | "审核中" | "已驳回" | "已上线";

export type ProductSource = {
  kind: "conversation-generated" | "product-branch";
  sourceProductId?: string;
  sourceProductName?: string;
  sourceProject: string;
  sourceChat: string;
  sourceLabel: string;
  note?: string;
  snapshot: {
    user: string;
    alpha: string;
    references: string[];
  };
};

export type ProductDetail = {
  spu: string;
  categoryPath: string;
  price: string;
  rate: string;
  underwriting: string;
  serviceContent: string;
  fulfillment: string;
  serviceLimit: string;
  payment: string;
  serviceType: string;
  valueCategory: string;
  underwriteCategory: string;
  period: string;
  priceRange: string;
  riskNote: string;
  pendingConfirm: string[];
};

export type ProductRecord = {
  id: string;
  name: string;
  category: string;
  launch?: string;
  status: ProductStatus;
  gmvContribution: string;
  premium: string;
  penetration: string;
  isLegacy?: boolean;
  note: string;
  detail: ProductDetail;
  source: ProductSource;
};

import { useState, useRef, useEffect } from "react";
import {
  ArrowLeft,
  ArrowUp,
  Sparkles,
  Bot,
  Check,
  Paperclip,
  Link2,
  CheckCircle2,
  Database,
  X,
} from "lucide-react";
import { useLocation } from "wouter";
import ChatSidebar from "@/components/ChatSidebar";
import TopBar from "@/components/TopBar";
import ProjectPanel from "@/components/ProjectPanel";
import ProductDetailDrawer from "@/components/ProductDetailDrawer";
import { ThinkMode, useConversation, type ChainStep } from "@/contexts/ConversationContext";
import { useScene } from "@/contexts/SceneContext";
import { useRole } from "@/contexts/RoleContext";
import { CURRENT_USER, ROLE_PROMPTS, ROLES } from "@/lib/mockData";
import { renderArtifact } from "@/components/Artifacts";
import { FolderOpen } from "lucide-react";
import type { Product } from "@/components/GameCard";
import { useChat } from "@/contexts/ChatContext";
import { saveGeneratedProductDraft } from "@/lib/productDraftStore";
import {
  createBranchSource,
  getProductRecordById,
  PRODUCT_FIELDS_UPDATED,
  updateProductFields,
} from "@/lib/productStore";
import {
  buildChangePreview,
  createProductMessage,
  getProductConversation,
  PRODUCT_CONVERSATIONS_UPDATED,
  saveProductConversation,
  type ProductChangePreview,
  type ProductConversationMessage,
} from "@/lib/productConversationStore";
import type { ProductRecord } from "@/lib/productTypes";
import { toast } from "sonner";

export type AssetItem = {
  id: string;
  type: "策略模板" | "Alpha Wiki" | "知识源";
  name: string;
  summary: string;
  source: "user" | "alpha";
};

const AVAILABLE_ASSETS: AssetItem[] = [
  {
    id: "strategy-core-parts",
    type: "策略模板",
    name: "核心部件延保优先策略",
    summary: "高客单、高故障、核心部件责任清晰时，优先设计核心部件延保。",
    source: "user",
  },
  {
    id: "strategy-combo",
    type: "策略模板",
    name: "增值/保养类组合提客单策略",
    summary: "对高客单设备，先用核心部件保障建立确定性，再用保养类权益提升用户感知。",
    source: "user",
  },
  {
    id: "wiki-treadmill",
    type: "Alpha Wiki",
    name: "跑步机故障事实",
    summary: "跑步机高频故障集中在电机、控制板、跑带，责任边界需与原厂质保区分。",
    source: "user",
  },
  {
    id: "source-after-sales",
    type: "知识源",
    name: "售后履约数据字典",
    summary: "包含故障原因、维修成本、履约方式、赔付状态等字段定义。",
    source: "user",
  },
];

const AUTO_ASSETS: AssetItem[] = [
  {
    id: "auto-product-faults",
    type: "知识源",
    name: "商品故障标签库",
    summary: "历史故障标签显示，居家健身设备的电机、控制板、传感器等部件责任集中。",
    source: "alpha",
  },
  {
    id: "auto-sports-wiki",
    type: "Alpha Wiki",
    name: "运动户外延保 Wiki",
    summary: "跑步机类目高频故障集中在核心部件，适合优先评估延保责任边界。",
    source: "alpha",
  },
];

const OPPORTUNITY_CARDS = [
  {
    id: "OPP-2026-118",
    tag: "增量渗透策略",
    heat: "热度高",
    title: "灵巧手 / 关节电机核心部件延保缺口",
    category: "智能硬件 / 具身机器人 / 灵巧手",
    desc: "灵巧手驱动电机、伺服关节、运动控制主板高价值且高故障，三包到期后无延保承接，用户与科研机构续保意愿强。",
    stats: ["近两周 GMV ¥1.72 亿", "日均 2840 单", "延保渗透 0.4%"],
    threshold: "达推荐门槛：主品日单 > 2000",
    dedup: "已过滤同类重复推荐，上次推荐于 11 天前",
    comparison: "当前该品类无在售核心部件延保，属空白机会",
    prompt: "基于灵巧手/关节电机核心部件延保缺口，生成 3 套延保方案并核保",
  },
  {
    id: "OPP-2026-117",
    tag: "组合提客单策略",
    heat: "热度中",
    title: "扫地机主刷 / 滚轮易损件保养包",
    category: "家用电器 / 扫地机器人",
    desc: "主刷、滚轮、滤网为高频易损件，用户更在意“保养省心”而非整机保，现有产品多为全机保、转化低。",
    stats: ["近两周 GMV ¥3.2 亿", "日均 5100 单", "延保渗透 3.1%"],
    threshold: "达推荐门槛：主品日单 > 2000",
    dedup: "今日已去重，未重复推送整机保机会",
    comparison: "已有在售【扫地机整机保】，本品差异点：低价高频易损件保养，作为补位而非重复",
    prompt: "基于扫地机主刷和滚轮易损件保养机会，生成 3 套保养类保障方案并核保",
  },
];

function chainStepLabel(step: ChainStep) {
  return typeof step === "string" ? step : `${step.stage}：${step.conclusion}`;
}

export default function Home() {
  const { turns, ask, confirmPlan, regeneratePlan, rejectPlan, reset, started } = useConversation();
  const { productSession, clearProductSession } = useChat();
  const { scene } = useScene();
  const { role } = useRole();
  const [, setLocation] = useLocation();
  const [input, setInput] = useState("");
  const [thinkMode, setThinkMode] = useState<ThinkMode>("short");
  const [assetOpen, setAssetOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(true);
  const [panelTab, setPanelTab] = useState<"chain" | "assets">("chain");
  const [activeAssetId, setActiveAssetId] = useState<string | null>(null);
  const [selectedAssets, setSelectedAssets] = useState<AssetItem[]>([]);
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);
  const [sessionDetailOpen, setSessionDetailOpen] = useState(false);
  const [productMessages, setProductMessages] = useState<ProductConversationMessage[]>([]);
  const [productVersion, setProductVersion] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const roleName = ROLES.find((r) => r.key === role)!.name;
  const prompts = ROLE_PROMPTS[role];
  const currentProduct = productSession ? getProductRecordById(productSession.id) || productSession : null;
  void productVersion;
  const inProductSession = Boolean(currentProduct);
  const workspaceStarted = started || inProductSession;

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [turns, productMessages]);

  useEffect(() => {
    if (productSession) reset();
  }, [productSession?.id, reset]);

  useEffect(() => {
    if (!productSession) {
      setProductMessages([]);
      return;
    }
    setProductMessages(getProductConversation(productSession.id));
  }, [productSession?.id]);

  useEffect(() => {
    const refreshProduct = () => setProductVersion((v) => v + 1);
    const refreshConversation = (event: Event) => {
      if (!productSession) return;
      const detail = (event as CustomEvent).detail as { productId?: string } | undefined;
      if (!detail?.productId || detail.productId === productSession.id) {
        setProductMessages(getProductConversation(productSession.id));
      }
    };
    window.addEventListener(PRODUCT_FIELDS_UPDATED, refreshProduct);
    window.addEventListener(PRODUCT_CONVERSATIONS_UPDATED, refreshConversation);
    window.addEventListener("storage", refreshProduct);
    return () => {
      window.removeEventListener(PRODUCT_FIELDS_UPDATED, refreshProduct);
      window.removeEventListener(PRODUCT_CONVERSATIONS_UPDATED, refreshConversation);
      window.removeEventListener("storage", refreshProduct);
    };
  }, [productSession?.id]);

  const submit = (text: string) => {
    if (!text.trim()) return;
    if (currentProduct) {
      submitProductSession(text, currentProduct);
      setInput("");
      return;
    }
    ask(text, thinkMode);
    setInput("");
  };

  const saveProductMessages = (productId: string, messages: ProductConversationMessage[]) => {
    setProductMessages(messages);
    saveProductConversation(productId, messages);
  };

  const submitProductSession = (text: string, product: ProductRecord) => {
    const userMessage = createProductMessage("user", text);
    const isChangeIntent = /改|调整|优化|价格|保费|责任|新增|增加|删除|另存|草稿|上线|审核/.test(text);
    const preview = buildChangePreview(product, text);
    const alphaText = isChangeIntent ? productChangeReply(product) : productGeneralReply(product);
    const alphaMessage = createProductMessage("alpha", alphaText, {
      kind: isChangeIntent ? "change-preview" : "normal",
      preview: isChangeIntent ? preview : undefined,
    });
    saveProductMessages(product.id, [...productMessages, userMessage, alphaMessage]);
  };

  const updateCurrentDraft = (product: ProductRecord, preview: ProductChangePreview) => {
    updateProductFields(product.id, {
      premium: preview.premium,
      note: `已根据产品会话更新：${preview.summary}。待产品经理确认后提交审核。`,
      detail: preview.detail,
    });
    appendProductAlphaMessage(product.id, `已更新当前草稿，产品 ID 保持不变：${product.id}。详情和我的产品列表已同步刷新。`);
    toast.success("已更新当前草稿，产品 ID 不变");
  };

  const saveAsNewDraft = (product: ProductRecord, preview?: ProductChangePreview) => {
    const usePreview = preview || buildChangePreview(product, "另存为新草稿");
    const branchNote = product.status === "已上线" ? "线上改版" : product.status === "已驳回" ? "带驳回意见另存" : "产品会话另存";
    const draft = saveGeneratedProductDraft({
      id: `product-session-${product.id}-${Date.now()}`,
      name: `${product.name}${product.status === "已上线" ? " 改版草稿" : " 新草稿"}`,
      category: product.category,
      price: extractPrice(usePreview.premium),
      spu: product.detail.spu,
      serviceContent: usePreview.detail.serviceContent,
      fulfillment: product.detail.fulfillment,
      serviceLimit: product.detail.serviceLimit,
      payment: product.detail.payment,
      serviceType: product.detail.serviceType,
      valueCategory: product.detail.valueCategory,
      underwriteCategory: product.detail.underwriteCategory,
      period: product.detail.period,
      priceRange: product.detail.priceRange,
      underwriting: product.detail.underwriting,
      underwritingReason: usePreview.detail.riskNote,
      detail: { ...product.detail, ...usePreview.detail },
      source: createBranchSource(product, branchNote),
      sourceProductId: product.id,
      sourceProductName: product.name,
      sourceType: branchNote,
    });
    appendProductAlphaMessage(product.id, `已另存为新草稿：${draft.id}。源产品 ${product.id} 保持不变，source 血缘已记录。`);
    toast.success(`已另存为新草稿：${draft.id}`);
  };

  const appendProductAlphaMessage = (productId: string, text: string) => {
    const next = [...getProductConversation(productId), createProductMessage("alpha", text)];
    saveProductMessages(productId, next);
  };

  const toggleAsset = (asset: AssetItem) => {
    setSelectedAssets((prev) =>
      prev.some((item) => item.id === asset.id)
        ? prev.filter((item) => item.id !== asset.id)
        : [...prev, asset]
    );
    setAssetOpen(false);
  };

  const latestAnswer = [...turns].reverse().find((turn) => turn.kind === "answer");
  const latestSteps = latestAnswer?.steps ?? [];
  const referencedAssets = latestAnswer?.done ? AUTO_ASSETS : [];
  const panelAssets = [...selectedAssets, ...referencedAssets].filter(
    (asset, index, arr) => arr.findIndex((item) => item.id === asset.id) === index
  );

  const focusAsset = (assetId: string) => {
    setActiveAssetId(assetId);
    setDetailProduct(null);
    setPanelTab("assets");
    setPanelOpen(true);
  };

  const openProductDetail = (product: Product) => {
    setDetailProduct(product);
    setPanelOpen(true);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      <ChatSidebar />

      <div className="relative flex-1 flex flex-col min-w-0 bg-white">
        <TopBar />
        {!workspaceStarted ? (
          /* ===== 极简首页：对话场 + 角色看板 ===== */
          <div className="flex-1 overflow-y-auto scroll-thin px-6 pt-16 pb-10">
            <div className="w-full max-w-5xl mx-auto">
              {/* 问候 */}
              <div className="text-center mb-6">
                <div className="inline-flex items-center gap-1.5 rounded-full border bg-white px-3 py-1 text-[12px] text-muted-foreground mb-4 shadow-sm">
                  <Sparkles className="h-3.5 w-3.5 text-[#6a5cf0]" />
Alpha，与你一起创造火花 · {scene} · {roleName}
                </div>
                <h1 className="text-[26px] font-extrabold tracking-tight text-foreground">
                  下午好，{CURRENT_USER.name}
                </h1>
                <p className="mt-1.5 text-[14px] text-muted-foreground">
                  当前以【{roleName}】视角工作。说一句话，剩下的交给 Alpha。
                </p>
              </div>

              {/* 角色数据看板暂时隐藏：这里先保持对话工作台，不展示全量数据盘面。 */}
              {/* <RoleDashboard /> */}

              <OpportunityPushCards onSelect={(prompt) => ask(prompt, "long")} />

              <Composer
                input={input}
                setInput={setInput}
                submit={submit}
                thinkMode={thinkMode}
                setThinkMode={setThinkMode}
                assetOpen={assetOpen}
                setAssetOpen={setAssetOpen}
                availableAssets={AVAILABLE_ASSETS}
                selectedAssets={selectedAssets}
                onToggleAsset={toggleAsset}
                onRemoveAsset={(assetId) => setSelectedAssets((prev) => prev.filter((asset) => asset.id !== assetId))}
                prompts={prompts.map((p) => p.text)}
                autoFocus
                rows={3}
                placeholder="例如：今天我负责的类目里，最该做的延保机会是哪个？"
              />
            </div>
          </div>
        ) : (
          /* ===== 项目工作区：左对话 + 右项目面板 ===== */
          <div className="flex-1 flex min-h-0">
          <div className="flex-1 flex flex-col min-w-0">
            {/* 项目标题条 */}
            <div className="flex items-center gap-2 pl-6 pr-[420px] h-16 border-b border-[#ece9f7] shrink-0">
              <span className="flex h-6 w-6 items-center justify-center rounded-md alpha-gradient text-white">
                <FolderOpen className="h-3.5 w-3.5" />
              </span>
              <span className="text-[14px] font-bold">{currentProduct ? "产品会话" : "运动户外延保攻坚"}</span>
              <span className="text-[11px] text-muted-foreground">· {roleName} 视角</span>
              {!panelOpen && (
                <button onClick={() => setPanelOpen(true)} className="press ml-auto rounded-md border px-2 py-1 text-[11px] text-muted-foreground hover:border-[#6a5cf0] hover:text-[#6a5cf0]">
                  显示项目面板
                </button>
              )}
            </div>
            <div ref={scrollRef} className="flex-1 overflow-y-auto scroll-thin">
              <div className="max-w-3xl mx-auto px-6 pt-6 pb-8 space-y-8">
                {currentProduct && (
                  <>
                    <ProductSessionIntro
                      product={currentProduct}
                      onBack={() => {
                        clearProductSession();
                        setLocation("/products");
                      }}
                      onViewDetail={() => setSessionDetailOpen(true)}
                      onOpenSource={() => {
                        clearProductSession();
                        setLocation("/");
                        toast.info("已回到来源项目对话");
                      }}
                    />
                    {productMessages.map((message) => (
                      <ProductMessageBlock
                        key={message.id}
                        message={message}
                        product={currentProduct}
                        onUpdateCurrent={updateCurrentDraft}
                        onSaveAsNew={saveAsNewDraft}
                        onDiscussOnly={() => appendProductAlphaMessage(currentProduct.id, "好的，本次仅作为讨论记录，不写入产品库。")}
                      />
                    ))}
                  </>
                )}
                {turns.map((t) => (
                  <div key={t.id} className="space-y-4">
                    {/* 用户气泡 */}
                    <div className="flex justify-end">
                      <div className="max-w-[80%] rounded-2xl rounded-br-md bg-[#6a5cf0] px-4 py-2.5 text-[14px] text-white anim-rise">
                        {t.user}
                      </div>
                    </div>
                    {/* AI 回复 */}
                    <div className="flex gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#161329] text-white">
                        <Bot className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0 space-y-2">
                        {t.kind === "planning" && t.plan ? (
                          <PlanCard
                            plan={t.plan}
                            onConfirm={() => confirmPlan(t.id)}
                            onRegenerate={() => regeneratePlan(t.id)}
                            onReject={() => rejectPlan(t.id)}
                          />
                        ) : !t.done ? (
                          <div className="rounded-xl border bg-white p-3">
                            <div className="text-[11px] font-semibold text-[#2e5bff] mb-2 flex items-center gap-1">
                              <Sparkles className="h-3 w-3" /> Alpha 执行过程（透明可查）
                            </div>
                            <div className="space-y-1.5">
                              {t.steps.slice(0, t.stepShown).map((s, si) => (
                                <div key={si} className="flex items-start gap-1.5 text-[12px] text-foreground/70 anim-rise">
                                  <Check className="h-3.5 w-3.5 text-emerald-500 mt-0.5 shrink-0" />
                                  <span>{chainStepLabel(s)}</span>
                                </div>
                              ))}
                              {!t.done && (
                                <div className="dot-pulse pt-1"><span /><span /><span /></div>
                              )}
                            </div>
                          </div>
                        ) : (
                          <div className="anim-rise rounded-xl border border-[#ece9f7] bg-[#fafbff] px-3 py-2 text-[12px] text-muted-foreground">
                            Alpha 已完成归档，完整阶段过程见右侧思维链。
                          </div>
                        )}
                        {/* 回答 + 产物 */}
                        {t.kind === "answer" && t.done && (
                          <>
                            <div className="anim-rise flex items-center gap-2 text-[11px] text-muted-foreground">
                              <span className={`rounded-full px-2 py-0.5 ${t.mode === "long" ? "bg-[#f4f3ff] text-[#6a5cf0]" : "bg-muted text-foreground/55"}`}>
                                {t.mode === "long" ? "长思考结果" : "短思考回答"}
                              </span>
                              <span>{t.mode === "long" ? "完整过程见右侧思维链" : "快速依据已收起到右侧"}</span>
                            </div>
                            <p className="anim-rise text-[14px] leading-relaxed text-foreground/85">
                              <CitationText text={t.reply} onFocusAsset={focusAsset} />
                            </p>
                            {renderArtifact(t.artifact, { onViewProductDetail: openProductDetail })}
                            {/* 增强人行动条 */}
                            <div className="flex flex-wrap gap-2 pt-1">
                              {currentProduct && <ProductSessionActions product={currentProduct} onSaveAsNew={saveAsNewDraft} />}
                              {t.artifact === "insight" && (
                                <ChipBtn onClick={() => ask("基于这个洞察帮我设计 3 套延保方案并核保", thinkMode)}>生成产品方案</ChipBtn>
                              )}
                              {t.artifact === "diagnostic" && (
                                <ChipBtn onClick={() => ask("基于当前诊断输出投影仪光机保优化方案", thinkMode)}>生成优化方案</ChipBtn>
                              )}
                              {t.artifact === "ecosystem" && (
                                <ChipBtn onClick={() => ask("确认沉淀这些策略和 Wiki 词条")}>全部确认沉淀</ChipBtn>
                              )}
                              <ChipBtn
                                ghost
                                onClick={() => {
                                  setPanelTab("assets");
                                  setDetailProduct(null);
                                  setPanelOpen(true);
                                }}
                              >
                                引用资产
                              </ChipBtn>
                              <ChipBtn ghost onClick={() => ask("让 Alpha 换个角度重新挖一遍")}>换个角度重做</ChipBtn>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 底部输入 */}
            <div className="border-t bg-white px-6 py-4">
              <div className="max-w-3xl mx-auto">
                <Composer
                  input={input}
                  setInput={setInput}
                  submit={submit}
                  thinkMode={thinkMode}
                  setThinkMode={setThinkMode}
                  assetOpen={assetOpen}
                  setAssetOpen={setAssetOpen}
                  availableAssets={AVAILABLE_ASSETS}
                  selectedAssets={selectedAssets}
                  onToggleAsset={toggleAsset}
                  onRemoveAsset={(assetId) => setSelectedAssets((prev) => prev.filter((asset) => asset.id !== assetId))}
                  rows={1}
                  placeholder={currentProduct?.status === "已上线" ? "该品已上线，调整将另存为改版草稿。" : "继续追问，或提一个新目标…"}
                />
                <p className="mt-1.5 text-center text-[10.5px] text-muted-foreground">
                  <CheckCircle2 className="inline h-3 w-3 mr-0.5 text-emerald-500" />
                  Alpha 提供建议与依据，最终决策始终由你掌控
                </p>
              </div>
            </div>
          </div>
          {panelOpen && (
            <ProjectPanel
              onClose={() => setPanelOpen(false)}
              steps={latestSteps}
              activeTab={panelTab}
              onTabChange={setPanelTab}
              assets={panelAssets}
              activeAssetId={activeAssetId}
              detailProduct={detailProduct}
              onBackFromDetail={() => setDetailProduct(null)}
            />
          )}
          {sessionDetailOpen && currentProduct && (
            <ProductDetailDrawer
              product={currentProduct}
              title="产品详情"
              onClose={() => setSessionDetailOpen(false)}
              onOpenSource={() => {
                setSessionDetailOpen(false);
                clearProductSession();
                setLocation("/");
                toast.info("已回到来源项目对话");
              }}
            />
          )}
          </div>
        )}
      </div>
    </div>
  );
}

function ProductSessionIntro({
  product,
  onBack,
  onViewDetail,
  onOpenSource,
}: {
  product: ProductRecord;
  onBack: () => void;
  onViewDetail: () => void;
  onOpenSource: () => void;
}) {
  const isDraft = product.status === "草稿/待提交";
  const isOnline = product.status === "已上线";
  return (
    <div className="space-y-3">
      <button
        onClick={onBack}
        className="press inline-flex items-center gap-1.5 rounded-md px-1 py-1 text-[13px] font-medium text-muted-foreground hover:text-[#6a5cf0]"
      >
        <ArrowLeft className="h-4 w-4" /> 返回我的产品
      </button>
      <div className="rounded-xl border border-[#ece9f7] bg-white p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-[16px] font-extrabold">{product.name}</h2>
              <span className="rounded-full border border-[#e6e2f7] bg-[#f4f3ff] px-2 py-0.5 text-[11px] font-medium text-[#6a5cf0]">
                {product.status}
              </span>
              <span className="text-[11px] text-muted-foreground tnum">{product.id}</span>
            </div>
            <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
              这个会话已锚定产品 ID。Alpha 后续建议默认围绕该产品展开，写库前会按状态给出可选动作。
            </p>
          </div>
          <button
            onClick={onViewDetail}
            className="press shrink-0 rounded-lg border border-[#e6e2f7] px-3 py-1.5 text-[12px] font-medium text-[#6a5cf0] hover:bg-[#f4f3ff]"
          >
            查看完整详情
          </button>
        </div>
      </div>

      <div className="rounded-xl border bg-[#fbfbff] p-4">
        <div className="mb-2 text-[12px] font-bold text-[#6a5cf0]">生成背景（来源对话快照）</div>
        <div className="space-y-2 text-[12.5px] leading-relaxed text-foreground/75">
          <button
            onClick={onOpenSource}
            className="press rounded-md bg-white px-3 py-2 text-left text-[#6a5cf0] hover:bg-[#f4f3ff]"
          >
            来源：【{product.source.sourceLabel}】对话
          </button>
          <p><span className="font-semibold">用户：</span>{product.source.snapshot.user}</p>
          <p><span className="font-semibold">Alpha：</span>{product.source.snapshot.alpha}</p>
          <p className="text-muted-foreground">引用：{product.source.snapshot.references.join(" / ")}</p>
          {product.source.sourceProductId && (
            <p className="rounded-lg bg-white px-3 py-2 text-[#6a5cf0]">
              血缘：{product.source.note || "来源产品"} · {product.source.sourceProductId}
            </p>
          )}
          {isDraft && <p>可落库动作：更新当前草稿（ID 不变） / 另存为新草稿 / 仅讨论。</p>}
          {!isDraft && <p>当前状态不可直接覆盖，只能另存为新草稿或仅讨论。</p>}
          {isOnline && <p>该品已上线，调整会自动带 source 血缘生成改版草稿。</p>}
        </div>
      </div>
    </div>
  );
}

function ProductMessageBlock({
  message,
  product,
  onUpdateCurrent,
  onSaveAsNew,
  onDiscussOnly,
}: {
  message: ProductConversationMessage;
  product: ProductRecord;
  onUpdateCurrent: (product: ProductRecord, preview: ProductChangePreview) => void;
  onSaveAsNew: (product: ProductRecord, preview?: ProductChangePreview) => void;
  onDiscussOnly: () => void;
}) {
  if (message.role === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[80%] rounded-2xl rounded-br-md bg-[#6a5cf0] px-4 py-2.5 text-[14px] text-white anim-rise">
          {message.text}
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-3">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#161329] text-white">
        <Bot className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1 space-y-2">
        <p className="anim-rise text-[14px] leading-relaxed text-foreground/85">{message.text}</p>
        {message.kind === "change-preview" && message.preview && (
          <div className="anim-rise rounded-xl border bg-white p-3.5">
            <div className="mb-2 text-[12px] font-bold text-[#6a5cf0]">改动预览</div>
            <div className="space-y-2 text-[12.5px] leading-relaxed text-foreground/75">
              <Block label="变更摘要" value={message.preview.summary} />
              <Block label="建议价格" value={`${product.detail.price} → ${message.preview.detail.price}`} />
              <Block label="责任描述" value={message.preview.detail.serviceContent} />
              <Block label="风险提示" value={message.preview.detail.riskNote} />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.status === "草稿/待提交" && (
                <ChipBtn onClick={() => onUpdateCurrent(product, message.preview!)}>更新当前草稿（ID 不变）</ChipBtn>
              )}
              <ChipBtn onClick={() => onSaveAsNew(product, message.preview)}>另存为新草稿</ChipBtn>
              <ChipBtn ghost onClick={onDiscussOnly}>仅讨论不落库</ChipBtn>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ProductSessionActions({
  product,
  onSaveAsNew,
}: {
  product: ProductRecord;
  onSaveAsNew: (product: ProductRecord, preview?: ProductChangePreview) => void;
}) {
  const canUpdate = product.status === "草稿/待提交";

  return (
    <div className="flex flex-wrap gap-2">
      {canUpdate && <ChipBtn onClick={() => toast.info("请先在对话里说明要怎么改，Alpha 会给字段预览后再写入。")}>更新当前草稿</ChipBtn>}
      <ChipBtn onClick={() => onSaveAsNew(product)}>另存为新草稿</ChipBtn>
      <ChipBtn ghost onClick={() => toast.info("仅讨论，不写入产品库")}>仅讨论不落库</ChipBtn>
    </div>
  );
}

function productChangeReply(product: ProductRecord) {
  if (product.status === "草稿/待提交") {
    return "我先按你的修改意图生成字段预览。确认后可以更新当前草稿（ID 不变），也可以另存为新草稿，或者仅作为讨论记录。";
  }
  if (product.status === "审核中") {
    return "这个产品正在审核，不能改当前版本。下面是建议改动预览，你可以另存为新草稿继续调整，不影响在审的这版。";
  }
  if (product.status === "已驳回") {
    return "这个产品已驳回，我会带着驳回意见生成一版新草稿。下面是改动预览，确认后另存，不覆盖原记录。";
  }
  return "线上产品不能直接改。我可以另存为改版草稿并关联这个线上品，改完走审核再上。下面是改动预览。";
}

function productGeneralReply(product: ProductRecord) {
  if (product.status === "已上线") {
    return "这个线上品当前只支持解释、经营分析和另存改版草稿。你可以直接说想调整的价格、责任范围或履约方式，我会先给预览再写入新草稿。";
  }
  return "我会继续围绕这个产品 ID 记录讨论。若你要改字段，请直接说明价格、责任、履约或风险口径，我会先展示改动预览，再让你选择是否落库。";
}

function extractPrice(value: string) {
  const match = value.match(/\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : 79.5;
}

function Composer({
  input,
  setInput,
  submit,
  thinkMode,
  setThinkMode,
  assetOpen,
  setAssetOpen,
  availableAssets,
  selectedAssets,
  onToggleAsset,
  onRemoveAsset,
  prompts = [],
  placeholder,
  rows,
  autoFocus,
}: {
  input: string;
  setInput: (value: string) => void;
  submit: (value: string) => void;
  thinkMode: ThinkMode;
  setThinkMode: (value: ThinkMode) => void;
  assetOpen: boolean;
  setAssetOpen: (value: boolean) => void;
  availableAssets: AssetItem[];
  selectedAssets: AssetItem[];
  onToggleAsset: (asset: AssetItem) => void;
  onRemoveAsset: (assetId: string) => void;
  prompts?: string[];
  placeholder: string;
  rows: number;
  autoFocus?: boolean;
}) {
  return (
    <div className="relative rounded-2xl border bg-white shadow-lg shadow-black/[0.03] p-3 focus-within:border-[#6a5cf0] transition-colors">
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            submit(input);
          }
        }}
        rows={rows}
        autoFocus={autoFocus}
        placeholder={placeholder}
        className="w-full resize-none bg-transparent px-2 pt-1 text-[15px] outline-none placeholder:text-muted-foreground/60 max-h-32"
      />
      <div className="px-1 pt-1">
        {selectedAssets.length > 0 && (
          <div className="mb-2 flex flex-wrap gap-1.5 border-b border-[#f0eefb] pb-2">
            {selectedAssets.map((asset) => (
              <span key={asset.id} className="inline-flex items-center gap-1 rounded-lg bg-[#f4f3ff] px-2 py-1 text-[11.5px] font-medium text-[#6a5cf0]">
                <Sparkles className="h-3 w-3" />
                {asset.name}
                <button onClick={() => onRemoveAsset(asset.id)} className="rounded p-0.5 hover:bg-white">
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
        )}
        {prompts.length > 0 && (
          <div className="mb-2 flex gap-1.5 overflow-x-auto scroll-thin pb-1">
            {prompts.slice(0, 4).map((p) => (
              <button
                key={p}
                onClick={() => setInput(p)}
                className="press shrink-0 rounded-full border bg-[#fbfbfc] px-2.5 py-1 text-[11.5px] text-foreground/65 hover:border-[#6a5cf0]/40 hover:text-[#6a5cf0]"
              >
                {p}
              </button>
            ))}
          </div>
        )}
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 flex-wrap items-center gap-1 text-muted-foreground">
            <button className="press flex items-center gap-1 rounded-md px-2 py-1 text-[12px] hover:bg-muted">
              <Paperclip className="h-3.5 w-3.5" /> 附件
            </button>
            <button className="press flex items-center gap-1 rounded-md px-2 py-1 text-[12px] hover:bg-muted">
              <Link2 className="h-3.5 w-3.5" /> JoySpace 链接
            </button>
            <button
              onClick={() => setAssetOpen(!assetOpen)}
              className={`press flex items-center gap-1 rounded-md px-2 py-1 text-[12px] hover:bg-muted ${
                assetOpen ? "bg-[#f4f3ff] text-[#6a5cf0]" : ""
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" /> 关联资产
            </button>
            <div className="ml-1 flex rounded-lg bg-[#f4f3fb] p-0.5">
              {(["short", "long"] as ThinkMode[]).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setThinkMode(mode)}
                  className={`press rounded-md px-2.5 py-1 text-[12px] font-medium ${
                    thinkMode === mode ? "bg-white text-[#6a5cf0] shadow-sm" : "text-foreground/50"
                  }`}
                >
                  {mode === "short" ? "短思考" : "长思考"}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={() => submit(input)}
            disabled={!input.trim()}
            className="press flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#6a5cf0] text-white disabled:opacity-30"
          >
            <ArrowUp className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>
      {assetOpen && (
        <div className="absolute left-4 bottom-14 z-20 w-[360px] rounded-xl border bg-white p-3 shadow-xl">
          <div className="mb-2 flex items-center gap-1.5 text-[12px] font-bold">
            <Database className="h-3.5 w-3.5 text-[#6a5cf0]" /> 关联团队资产
          </div>
          {(["策略模板", "Alpha Wiki", "知识源"] as AssetItem["type"][]).map((type) => {
            const group = availableAssets.filter((asset) => asset.type === type);
            return (
              <div key={type} className="mb-2 last:mb-0">
                <div className="mb-1 px-2 text-[10.5px] font-semibold text-muted-foreground">{type}</div>
                <div className="space-y-1">
                  {group.map((asset) => {
                    const checked = selectedAssets.some((item) => item.id === asset.id);
                    return (
                      <button
                        key={asset.id}
                        onClick={() => onToggleAsset(asset)}
                        className={`press flex w-full items-start gap-2 rounded-lg px-2 py-1.5 text-left text-[12px] hover:bg-[#f4f3ff] ${
                          checked ? "bg-[#f4f3ff] text-[#6a5cf0]" : "text-foreground/75"
                        }`}
                      >
                        <span className={`mt-1 h-2 w-2 rounded-full ${checked ? "bg-[#6a5cf0]" : "bg-border"}`} />
                        <span className="min-w-0">
                          <span className="block font-medium">{asset.name}</span>
                          <span className="block truncate text-[10.5px] text-muted-foreground">{asset.summary}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function OpportunityPushCards({ onSelect }: { onSelect: (prompt: string) => void }) {
  return (
    <section className="mt-6">
      <div className="mb-3 flex items-center gap-1.5 text-[13px] font-bold">
        <Sparkles className="h-4 w-4 text-[#6a5cf0]" /> Alpha 为你发现的商机
        <span className="text-[11px] font-normal text-muted-foreground">已过滤 3 条今日重复推荐 · 推荐门槛：主品日单 &gt; 2000</span>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {OPPORTUNITY_CARDS.map((card) => (
          <article key={card.id} className="rounded-xl border bg-white p-4 shadow-sm">
            <div className="mb-2 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="rounded-md bg-rose-50 px-1.5 py-0.5 text-[10.5px] font-medium text-rose-600">{card.heat}</span>
                <span className="rounded-md bg-[#161329] px-1.5 py-0.5 text-[10.5px] font-medium text-white">{card.tag}</span>
              </div>
              <span className="text-[10.5px] text-muted-foreground">{card.id}</span>
            </div>
            <h3 className="text-[15px] font-extrabold">{card.title}</h3>
            <p className="mt-1 text-[12px] text-muted-foreground">{card.category}</p>
            <p className="mt-3 text-[12.5px] leading-relaxed text-foreground/70">{card.desc}</p>
            <div className="mt-3 space-y-2 rounded-lg border border-[#f0eefb] bg-[#fbfbff] p-2.5">
              <div className="flex items-start gap-1.5 text-[11.5px] leading-relaxed text-emerald-700">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>{card.threshold}</span>
              </div>
              <div className="text-[11.5px] leading-relaxed text-muted-foreground">去重：{card.dedup}</div>
              <div className="text-[11.5px] leading-relaxed text-foreground/70">对比主销品：{card.comparison}</div>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {card.stats.map((stat) => (
                <span key={stat} className="rounded-full bg-[#f7f8fa] px-2.5 py-1 text-[11px] font-medium text-foreground/75">
                  {stat}
                </span>
              ))}
            </div>
            <button
              onClick={() => onSelect(card.prompt)}
              className="press mt-4 w-full rounded-xl alpha-gradient py-2.5 text-[13px] font-bold text-white"
            >
              为它设计产品 · 预计约 6 分钟
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

function CitationText({ text, onFocusAsset }: { text: string; onFocusAsset: (assetId: string) => void }) {
  const matches = [
    {
      keyword: "核心部件延保",
      assetId: "auto-sports-wiki",
      title: "运动户外延保 Wiki：跑步机类目高频故障集中在核心部件，适合优先评估延保责任边界。",
    },
    {
      keyword: "核保初筛",
      assetId: "auto-product-faults",
      title: "商品故障标签库：历史故障标签用于判断候选方案是否具备清晰责任边界。",
    },
    {
      keyword: "跑步机主品",
      assetId: "auto-sports-wiki",
      title: "运动户外延保 Wiki：跑步机主品延保渗透低，核心部件保障缺口明显。",
    },
  ];
  const match = matches.find((item) => text.includes(item.keyword));
  if (!match) return <>{text}</>;
  const { keyword, assetId, title } = match;
  const index = text.indexOf(keyword);
  return (
    <>
      {text.slice(0, index)}
      {keyword}
      <button
        aria-label={`查看引用资产：${keyword}`}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          onFocusAsset(assetId);
        }}
        title={title}
        className="relative -top-1 ml-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#f4f3ff] px-1 text-[10px] font-bold text-[#6a5cf0] hover:bg-[#e8e4ff]"
      >
        1
      </button>
      {text.slice(index + keyword.length)}
    </>
  );
}

function PlanCard({
  plan,
  onConfirm,
  onRegenerate,
  onReject,
}: {
  plan: NonNullable<import("@/contexts/ConversationContext").Turn["plan"]>;
  onConfirm: () => void;
  onRegenerate: () => void;
  onReject: () => void;
}) {
  const rejected = plan.status === "rejected";
  return (
    <div className={`rounded-xl border bg-white p-4 anim-rise ${rejected ? "opacity-70" : ""}`}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[13px] font-bold text-[#6a5cf0]">
          <Sparkles className="h-4 w-4" /> Alpha 初步规划{plan.version > 1 ? `（第 ${plan.version} 版）` : ""}
        </div>
        <span className="rounded-full bg-[#f4f3ff] px-2 py-0.5 text-[10.5px] text-[#6a5cf0]">长思考</span>
      </div>
      {plan.adjustment && (
        <div className="mb-3 rounded-lg bg-amber-50 px-3 py-2 text-[12px] text-amber-800">
          已根据补充意见调整：{plan.adjustment}
        </div>
      )}
      <div className="space-y-3 text-[12.5px] text-foreground/75">
        <Block label="任务目标" value={plan.goal} />
        <Block label="预计耗时" value={plan.duration} />
        <div>
          <div className="mb-1 text-[11px] font-semibold text-muted-foreground">任务拆解</div>
          <div className="space-y-1">
            {plan.tasks.map((task, i) => (
              <div key={task} className="flex gap-2">
                <span className="text-[#6a5cf0] tnum">{i + 1}.</span>
                <span>{task}</span>
              </div>
            ))}
          </div>
        </div>
        <Block label="预计产出" value={plan.output} />
      </div>
      {rejected ? (
        <div className="mt-4 rounded-lg bg-muted px-3 py-2 text-[12px] text-muted-foreground">已取消本次长思考规划。</div>
      ) : (
        <div className="mt-4 flex flex-wrap gap-2">
          <button onClick={onConfirm} className="press rounded-lg bg-[#6a5cf0] px-3 py-1.5 text-[12px] font-medium text-white hover:bg-[#5546d8]">
            同意并继续
          </button>
          <button onClick={onRegenerate} className="press rounded-lg border px-3 py-1.5 text-[12px] text-foreground/70 hover:border-[#6a5cf0] hover:text-[#6a5cf0]">
            重新生成规划
          </button>
          <button onClick={onReject} className="press rounded-lg border px-3 py-1.5 text-[12px] text-foreground/60 hover:bg-muted">
            不同意
          </button>
        </div>
      )}
    </div>
  );
}

function Block({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="mb-1 text-[11px] font-semibold text-muted-foreground">{label}</div>
      <div>{value}</div>
    </div>
  );
}

function ChipBtn({ children, onClick, ghost }: { children: React.ReactNode; onClick: () => void; ghost?: boolean }) {
  return (
    <button
      onClick={onClick}
      className={`press rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors ${
        ghost
          ? "border text-foreground/60 hover:border-[#6a5cf0] hover:text-[#6a5cf0]"
          : "bg-[#6a5cf0] text-white hover:bg-[#5546d8]"
      }`}
    >
      {children}
    </button>
  );
}

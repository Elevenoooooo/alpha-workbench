import { createContext, useContext, useState, useCallback, ReactNode } from "react";

// 对话产物类型 —— 洞察/候选产品/诊断/建品/团队资产 在会话内渐进展开
export type ArtifactType = "insight" | "shelf" | "diagnostic" | "optimization" | "build" | "ecosystem" | null;
export type ThinkMode = "short" | "long";
export type ChainStep =
  | string
  | {
      stage: string;
      conclusion: string;
      evidence: string[];
    };

type PlanCard = {
  goal: string;
  duration: string;
  tasks: string[];
  output: string;
  version: number;
  adjustment?: string;
  status: "pending" | "rejected";
};

export type Turn = {
  id: string;
  user: string;
  kind: "answer" | "planning";
  mode: ThinkMode;
  steps: ChainStep[]; // 右侧过程归档：结论槽 + 依据槽
  reply: string;
  artifact: ArtifactType;
  done: boolean;
  stepShown: number;
  plan?: PlanCard;
};

type ConvCtx = {
  turns: Turn[];
  ask: (text: string, mode?: ThinkMode) => void;
  openThread: (text: string, mode?: ThinkMode) => void;
  confirmPlan: (id: string) => void;
  regeneratePlan: (id: string) => void;
  rejectPlan: (id: string) => void;
  reset: () => void;
  started: boolean;
};

const Ctx = createContext<ConvCtx | null>(null);

const INSIGHT_CHAIN: ChainStep[] = [
  {
    stage: "1 立题",
    conclusion: "锁定查 4 维度：商品/用户/场景/市场",
    evidence: ["本体覆盖清单：商品基础属性、用户评价、使用场景、延保市场渗透。"],
  },
  {
    stage: "2 挖商品与故障",
    conclusion: "马达/控制板故障占整机均价 30%+，厂家常以过载拒赔",
    evidence: ["评价聚类：异响、断电、屏幕失灵、跑带偏移为高频反馈。", "售后原因分布：马达/控制板维修成本占整机均价 30%+。"],
  },
  {
    stage: "3 挖市场与渗透",
    conclusion: "跑步机主品月 GMV 4.67 亿，延保渗透率仅 2.1%",
    evidence: ["大盘 GMV：跑步机主品月 GMV 4.67 亿。", "渗透率对比：该类目延保渗透率 2.1%，低于同客单运动器械。"],
  },
  {
    stage: "4 挖用户与价位",
    conclusion: "主力价位 2000-4000 元，高端智能化与轻量折叠两极分化",
    evidence: ["价位段分布：2000-4000 元为主力成交带。", "购买倾向：高端智能化 + 轻量折叠两类需求并行。"],
  },
  {
    stage: "5 收口",
    conclusion: "优先机会是核心部件延保，关键风险是马达/控制板高维修成本",
    evidence: ["覆盖度自检：商品、用户、场景、市场四维均有可用依据。", "够实校验：GMV、渗透率、故障成本三类指标能支撑进入产品设计。"],
  },
];

const DESIGN_CHAIN: ChainStep[] = [
  {
    stage: "1 定输入",
    conclusion: "承接洞察：保马达/控制板，面向 2000-4000 元主力用户",
    evidence: ["洞察结论指针：跑步机核心痛点是马达/控制板故障，主力价位 2000-4000 元。"],
  },
  {
    stage: "2 定保障配置",
    conclusion: "核心部件保 / 维修履约 / 服务上限=主品实付金额",
    evidence: ["历史同类配置参考：核心部件延保通常采用维修履约。", "服务上限参考：主品实付金额可作为责任封顶口径。"],
  },
  {
    stage: "3 铺候选",
    conclusion: "生成 A/B/C 三个方向：核心部件2年延保 / 大屏意外碎屏保 / 全机保",
    evidence: ["三方向差异：A 覆盖高维修成本核心部件，B 覆盖高端机型大屏，C 扩展为全机责任。"],
  },
  {
    stage: "4 定价+核保初筛",
    conclusion: "A ¥79.5、B ¥39；A/B 通过，C 因套利风险未过",
    evidence: ["定价测算：A 建议单价 ¥79.5，B 建议单价 ¥39。", "红线检查：保险期 <= 主品使用寿命；C 全机保责任过宽，存在套利风险。"],
  },
  {
    stage: "5 Evaluator 选优",
    conclusion: "3 套中 2 套通过三闸，C 因够好未达阈值淘汰",
    evidence: ["够全/够实/够好评分：A、B 通过；C 够好未达阈值。", "淘汰原因：全机保责任过宽且与原厂质保边界重叠。"],
  },
];

const DIAGNOSTIC_CHAIN: ChainStep[] = [
  {
    stage: "1 定位负向",
    conclusion: "赔付率近 4 周从 58% 飙到 86%（+28pt）",
    evidence: ["指标时序：投影仪光机保近 4 周赔付率 58%→86%。", "同环比：异常抬升 +28pt，超过风险警戒线。"],
  },
  {
    stage: "2 分维下钻",
    conclusion: "京东自营商详贡献 62%，投影仪1年光机保贡献 78%，2000-4000 元中端机贡献 55%",
    evidence: ["渠道贡献：京东自营商详 62%。", "产品贡献：投影仪1年光机保 78%。", "价位段贡献：2000-4000 元中端机 55%。", "时间窗口：近 4 周。"],
  },
  {
    stage: "3 关联履约批次",
    conclusion: "2000-4000 元中端机某批次光机故障集中爆发，叠加 618 集中报修",
    evidence: ["售后履约：光机故障集中在某批次中端机。", "批次信息：618 后集中报修，延保责任未随主品质量风险同步收窄。"],
  },
  {
    stage: "4 收口",
    conclusion: "风险是批次质量 + 责任错配，优化方向是批次级限责 + 费率改版",
    evidence: ["根因链闭合：负向指标、下钻维度、履约批次三段证据一致。", "建议观察：改版后继续观察赔付率是否从 86% 回落。"],
  },
];

// 意图 → 脚本
function plan(text: string, mode: ThinkMode = "short"): { steps: ChainStep[]; reply: string; artifact: ArtifactType } {
  const t = text.toLowerCase();
  if (t.includes("优化方案") || t.includes("老品优化") || t.includes("改版方案")) {
    return {
      steps: mode === "short" ? [
        "读取原上线品血缘",
        "生成候选优化方向",
        "做核保与经营影响初筛",
      ] : [
        "锁定原上线品：投影仪 1 年光机保",
        "复盘近 4 周赔付异常与批次风险",
        "拆分责任边界、费率、价位段三个优化维度",
        "生成 3 套候选优化方案并保留 source 血缘",
        "把关：排除会放大批次风险的方向",
      ],
      reply: "已基于【投影仪 1 年光机保】生成 3 套候选优化方案并完成核保初筛，其中 2 套通过。下方只展示可另存为新草稿的方案；所有方案都保留原上线品 ID 血缘，不覆盖线上原品。",
      artifact: "optimization",
    };
  }
  if (t.includes("沉淀") || t.includes("团队资产") || t.includes("wiki") || t.includes("策略模板")) {
    return {
      steps: mode === "short" ? [
        "识别可复用沉淀类型",
        "生成待确认清单",
      ] : [
        "识别本次分析中可复用的策略与 Wiki 词条",
        "区分稳定知识、策略模板与原始知识源",
        "生成待确认沉淀清单，等待人工确认",
      ],
      reply: "Alpha 从本次分析中识别到 2 条可复用沉淀，当前均为待确认态：1 条策略模板、1 条 Alpha Wiki 词条。确认后才会进入团队资产；未确认时只保留在本对话中。",
      artifact: "ecosystem",
    };
  }
  if (t.includes("赔付") || t.includes("归因") || t.includes("投影") || t.includes("诊断") || t.includes("为什么")) {
    return {
      steps: DIAGNOSTIC_CHAIN,
      reply: "投影仪近 4 周赔付率从 58% 飙到 86%。根因是 2000-4000 元中端机某批次光机故障集中爆发，叠加 618 后集中报修，当前延保责任没有随主品质量风险同步收窄。建议先做批次级限责与费率改版，再观察赔付回落。是否基于当前诊断输出【投影仪光机保】优化方案？",
      artifact: "diagnostic",
    };
  }
  if (t.includes("设计") || t.includes("方案") || t.includes("核保") || t.includes("货架") || t.includes("责任")) {
    return {
      steps: DESIGN_CHAIN,
      reply: "已产出 3 套候选并完成核保初筛，2 套通过；未通过方向已在右侧思路“把关”阶段说明排除原因。",
      artifact: "shelf",
    };
  }
  if (t.includes("老品") || t.includes("资产") || t.includes("历史") || t.includes("复盘")) {
    return {
      steps: [
        "检索我的产品资产",
        "按月贡献 GMV 排序，识别长尾老品",
        "对比同类目新机会，给举一反三建议",
      ],
      reply: "你的历史老品里，「3C 数码通用意外换新保」(2023 上线) 月贡献仍达 ¥3,420 万，是 TOP3——这类容易被人工台账忽略。建议结合新机型重启「笔记本延长保修」。",
      artifact: "ecosystem",
    };
  }
  // 默认：商机洞察
  return {
    steps: INSIGHT_CHAIN,
    reply: "跑步机主品月 GMV 4.67 亿，但延保渗透仅 2.1%，是明显增量缺口。核心痛点是马达/控制板故障。建议优先做「核心部件延保」。是否基于当前商机洞察输出产品方案？",
    artifact: "insight",
  };
}

function createPlan(text: string, version = 1, adjustment?: string): PlanCard {
  const t = text.toLowerCase();
  const isDesign = t.includes("设计") || t.includes("方案") || t.includes("核保");
  const isOptimization = t.includes("优化方案") || t.includes("老品优化") || t.includes("改版方案");
  const isDiagnostic = t.includes("赔付") || t.includes("诊断") || t.includes("为什么");
  const isAsset = t.includes("沉淀") || t.includes("团队资产") || t.includes("wiki") || t.includes("策略模板");

  if (isAsset) {
    return {
      goal: "从本次分析中识别可复用沉淀，区分策略模板、Alpha Wiki 与知识源。",
      duration: version > 1 ? "约 1-2 分钟" : "约 2 分钟",
      tasks: ["抽取稳定事实与经验", "区分策略、Wiki 与原始知识源", "标注待确认项", "生成待确认沉淀清单"],
      output: "待确认策略模板 + Alpha Wiki 词条清单",
      version,
      adjustment,
      status: "pending",
    };
  }

  if (isOptimization) {
    return {
      goal: "基于投影仪赔付异常诊断，生成可另存为新草稿的老品优化方案。",
      duration: version > 1 ? "约 4-5 分钟" : "约 6 分钟",
      tasks: ["读取原上线品与审核留痕", "复盘批次级赔付异常", "拆解责任/费率/价位段优化空间", "生成候选优化方案并保留 source 血缘", "完成核保与经营影响初筛"],
      output: "3 套候选优化方案 + source 血缘 + 草稿创建入口",
      version,
      adjustment,
      status: "pending",
    };
  }

  if (isDiagnostic) {
    return {
      goal: "诊断现有延保产品经营异常，给出归因、风险和建议动作。",
      duration: version > 1 ? "约 3-4 分钟" : "约 5 分钟",
      tasks: ["定位负向指标与异常时间段", "按渠道/产品/价格段/时间下钻", "关联售后履约与批次信息", "整理风险提示与优化建议"],
      output: "综合判断 + 关键表现 + 风险提示 + 建议动作",
      version,
      adjustment,
      status: "pending",
    };
  }

  return {
    goal: isDesign ? "基于当前商机生成候选延保产品方案并做核保初筛。" : "识别订阅类目中最值得优先推进的延保商机。",
    duration: version > 1 ? "约 4-6 分钟" : "约 6 分钟",
    tasks: isDesign
      ? ["承接洞察输入", "配置保障期限/次数/上限", "铺开 A/B/C 三个候选方向", "完成定价与核保初筛", "按三闸选优并淘汰不通过方向"]
      : ["锁定商品/用户/场景/市场四维", "挖商品故障与售后痛点", "挖市场规模与渗透缺口", "挖用户价位段与购买倾向", "收口优先机会与关键风险"],
    output: isDesign ? "3 套候选产品方案 + 共用思路说明" : "优先机会 + 值得做原因 + 关键风险 + 下一步建议",
    version,
    adjustment,
    status: "pending",
  };
}

export function ConversationProvider({ children }: { children: ReactNode }) {
  const [turns, setTurns] = useState<Turn[]>([]);

  const runAnswer = useCallback((id: string, text: string, mode: ThinkMode) => {
    const p = plan(text, mode);
    setTurns((prev) =>
      prev.map((t) =>
        t.id === id
          ? { id, user: t.user, kind: "answer", mode, steps: p.steps, reply: p.reply, artifact: p.artifact, done: false, stepShown: 0 }
          : t
      )
    );

    let step = 0;
    const timer = setInterval(() => {
      step++;
      setTurns((prev) => prev.map((t) => (t.id === id ? { ...t, stepShown: step } : t)));
      if (step >= p.steps.length) {
        clearInterval(timer);
        setTimeout(() => {
          setTurns((prev) => prev.map((t) => (t.id === id ? { ...t, done: true } : t)));
        }, 450);
      }
    }, 600);
  }, []);

  const ask = useCallback((text: string, mode: ThinkMode = "short") => {
    if (!text.trim()) return;

    const latestPending = [...turns].reverse().find((t) => t.kind === "planning" && t.plan?.status === "pending");
    if (latestPending) {
      const normalized = text.toLowerCase();
      if (normalized.includes("同意") || normalized.includes("开始") || normalized.includes("继续")) {
        runAnswer(latestPending.id, latestPending.user, "long");
        return;
      }
      if (normalized.includes("不同意") || normalized.includes("算了") || normalized.includes("不做")) {
        setTurns((prev) =>
          prev.map((t) =>
            t.id === latestPending.id && t.plan ? { ...t, plan: { ...t.plan, status: "rejected", adjustment: text } } : t
          )
        );
        return;
      }
      setTurns((prev) =>
        prev.map((t) =>
          t.id === latestPending.id && t.plan
            ? { ...t, plan: createPlan(t.user, t.plan.version + 1, text) }
            : t
        )
      );
      return;
    }

    const id = Math.random().toString(36).slice(2);
    if (mode === "long") {
      const turn: Turn = {
        id,
        user: text,
        kind: "planning",
        mode,
        steps: [],
        reply: "",
        artifact: null,
        done: true,
        stepShown: 0,
        plan: createPlan(text),
      };
      setTurns((prev) => [...prev, turn]);
      return;
    }

    const p = plan(text);
    const turn: Turn = { id, user: text, kind: "answer", mode, steps: p.steps, reply: p.reply, artifact: p.artifact, done: false, stepShown: 0 };
    setTurns((prev) => [...prev, turn]);
    runAnswer(id, text, mode);
  }, [runAnswer, turns]);

  const confirmPlan = useCallback((id: string) => {
    const turn = turns.find((t) => t.id === id);
    if (!turn) return;
    runAnswer(id, turn.user, "long");
  }, [runAnswer, turns]);

  const regeneratePlan = useCallback((id: string) => {
    setTurns((prev) =>
      prev.map((t) =>
        t.id === id && t.plan ? { ...t, plan: createPlan(t.user, t.plan.version + 1, t.plan.adjustment) } : t
      )
    );
  }, []);

  const rejectPlan = useCallback((id: string) => {
    setTurns((prev) => prev.map((t) => (t.id === id && t.plan ? { ...t, plan: { ...t.plan, status: "rejected" } } : t)));
  }, []);

  const reset = useCallback(() => setTurns([]), []);

  const openThread = useCallback((text: string, mode: ThinkMode = "long") => {
    const p = plan(text, mode);
    const id = `thread-${Math.random().toString(36).slice(2)}`;
    setTurns([
      {
        id,
        user: text,
        kind: "answer",
        mode,
        steps: p.steps,
        reply: p.reply,
        artifact: p.artifact,
        done: true,
        stepShown: p.steps.length,
      },
    ]);
  }, []);

  return (
    <Ctx.Provider value={{ turns, ask, openThread, confirmPlan, regeneratePlan, rejectPlan, reset, started: turns.length > 0 }}>
      {children}
    </Ctx.Provider>
  );
}

export function useConversation() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useConversation must be used within ConversationProvider");
  return c;
}

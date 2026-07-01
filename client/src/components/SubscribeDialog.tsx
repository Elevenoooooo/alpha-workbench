import { useMemo } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Check, Minus, ListFilter, Sparkles, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRole } from "@/contexts/RoleContext";
import { CATEGORY_TREE } from "@/lib/mockData";
import { toast } from "sonner";

// 收集所有三级叶子
function allLeaves(): string[] {
  const out: string[] = [];
  CATEGORY_TREE.forEach((l1) => l1.l2.forEach((l2) => l2.l3.forEach((c) => out.push(c))));
  return out;
}

type TriState = "none" | "some" | "all";

export default function SubscribeDialog() {
  const { subs, setSubs, subOpen, setSubOpen } = useRole();

  const leaves = useMemo(() => allLeaves(), []);

  const setMany = (cats: string[], on: boolean) => {
    setSubs((prev) => {
      const s = new Set(prev);
      cats.forEach((c) => (on ? s.add(c) : s.delete(c)));
      return Array.from(s);
    });
  };

  const stateOf = (cats: string[]): TriState => {
    const on = cats.filter((c) => subs.includes(c)).length;
    if (on === 0) return "none";
    if (on === cats.length) return "all";
    return "some";
  };

  const toggleLeaf = (c: string) => setMany([c], !subs.includes(c));

  return (
    <Dialog open={subOpen} onOpenChange={setSubOpen}>
      <DialogContent className="sm:max-w-[640px] max-h-[86vh] overflow-hidden flex flex-col p-0">
        <DialogHeader className="px-5 pt-5 pb-3">
          <DialogTitle className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg alpha-gradient text-white">
              <ListFilter className="h-4 w-4" />
            </span>
            订阅我关注的类目
          </DialogTitle>
          <p className="text-[12.5px] text-muted-foreground mt-1">
            一/二/三级级联多选，可勾选任意层级。Alpha 按你订阅的类目巡检商机、推送数据、聚焦推荐——
            <span className="text-[#6a5cf0]">每个人的工作台都不一样</span>。
          </p>
        </DialogHeader>

        {/* 工具条 */}
        <div className="flex items-center justify-between px-5 py-2 border-y bg-[#fbfaff]">
          <div className="text-[12px] text-muted-foreground">
            已订阅 <span className="text-[#6a5cf0] font-semibold tnum">{subs.length}</span> / {leaves.length} 个三级类目
          </div>
          <div className="flex gap-2">
            <button onClick={() => setMany(leaves, true)} className="press text-[12px] text-[#6a5cf0] hover:underline">全选</button>
            <span className="text-muted-foreground/40">·</span>
            <button onClick={() => setSubs([])} className="press text-[12px] text-muted-foreground hover:underline">清空</button>
          </div>
        </div>

        {/* 级联树 */}
        <div className="flex-1 overflow-y-auto scroll-thin px-5 py-3 space-y-3">
          {CATEGORY_TREE.map((l1) => {
            const l1Leaves = l1.l2.flatMap((x) => x.l3);
            const l1State = stateOf(l1Leaves);
            return (
              <div key={l1.l1} className="rounded-xl border border-[#ece9f7] overflow-hidden">
                {/* 一级 */}
                <button
                  onClick={() => setMany(l1Leaves, l1State !== "all")}
                  className="press w-full flex items-center gap-2.5 px-3.5 py-2.5 bg-[#faf9ff] hover:bg-[#f4f3ff] text-left"
                >
                  <TriBox state={l1State} />
                  <span className="text-[13.5px] font-bold flex-1">{l1.l1}</span>
                  <span className="text-[11px] text-muted-foreground tnum">
                    {l1Leaves.filter((c) => subs.includes(c)).length}/{l1Leaves.length}
                  </span>
                </button>

                {/* 二级 + 三级 */}
                <div className="px-3.5 py-2 space-y-2.5">
                  {l1.l2.map((l2) => {
                    const l2State = stateOf(l2.l3);
                    return (
                      <div key={l2.name}>
                        <button
                          onClick={() => setMany(l2.l3, l2State !== "all")}
                          className="press flex items-center gap-2 mb-1.5 text-left"
                        >
                          <TriBox state={l2State} small />
                          <ChevronRight className="h-3 w-3 text-muted-foreground/40" />
                          <span className="text-[12.5px] font-medium text-foreground/80">{l2.name}</span>
                        </button>
                        {/* 三级 chips */}
                        <div className="flex flex-wrap gap-1.5 pl-7">
                          {l2.l3.map((c) => {
                            const on = subs.includes(c);
                            return (
                              <button
                                key={c}
                                onClick={() => toggleLeaf(c)}
                                className={`press inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[12px] transition-all ${
                                  on
                                    ? "alpha-gradient text-white border-transparent shadow-sm"
                                    : "bg-white border-[#e6e2f7] text-foreground/70 hover:border-[#6a5cf0]/50"
                                }`}
                              >
                                {on && <Check className="h-3 w-3" />}
                                {c}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* 底部 */}
        <div className="flex items-center justify-between px-5 py-3.5 border-t">
          <div className="text-[12px] text-muted-foreground flex items-center gap-1">
            <Sparkles className="h-3.5 w-3.5 text-[#6a5cf0]" />
            订阅会驱动首页推荐、数据看板与商机巡检
          </div>
          <Button
            className="press alpha-gradient text-white"
            onClick={() => {
              setSubOpen(false);
              toast.success(`已更新订阅，共 ${subs.length} 个类目`, { description: "工作台内容已按你的订阅刷新" });
            }}
          >
            保存订阅
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function TriBox({ state, small }: { state: TriState; small?: boolean }) {
  const size = small ? "h-4 w-4" : "h-[18px] w-[18px]";
  return (
    <span
      className={`flex ${size} shrink-0 items-center justify-center rounded-[5px] border transition-colors ${
        state === "all"
          ? "alpha-gradient border-transparent text-white"
          : state === "some"
          ? "bg-[#efeefe] border-[#c9c2f5] text-[#6a5cf0]"
          : "bg-white border-[#d8d4ea] text-transparent"
      }`}
    >
      {state === "all" ? <Check className="h-3 w-3" /> : state === "some" ? <Minus className="h-3 w-3" /> : null}
    </span>
  );
}

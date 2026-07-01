import ChatSidebar from "@/components/ChatSidebar";
import TopBar from "@/components/TopBar";
import { ECOSYSTEM } from "@/lib/mockData";
import { BookOpen, FileText, Sheet, Link2, ScrollText, Database } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useChat } from "@/contexts/ChatContext";
import { toast } from "sonner";

const strategies = [
  {
    name: "核心部件延保优先策略",
    desc: "高客单、高故障、核心部件责任边界清晰时，优先设计核心部件延保。",
    status: "团队可用",
  },
  {
    name: "老品改版生成新草稿策略",
    desc: "已上线产品不可直接改，发起优化时生成新草稿并记录 source 血缘。",
    status: "团队可用",
  },
];

const wiki = [
  { name: "跑步机故障事实", desc: "高频故障集中在电机、控制板、跑带，具体阈值待确认。", status: "已确认" },
  { name: "延保状态口径", desc: "一期仅保留草稿/待提交、审核中、已驳回、已上线四状态。", status: "已确认" },
];

export default function TeamAssets() {
  const e = ECOSYSTEM;
  const { openWith } = useChat();

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      <ChatSidebar />
      <div className="relative flex min-w-0 flex-1 flex-col bg-white">
        <TopBar />
        <main className="flex-1 overflow-y-auto scroll-thin bg-[#fbfbfc] px-6 pb-8 pt-20">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-5">
          <h1 className="text-xl font-extrabold">团队资产</h1>
          <p className="mt-1 text-[13px] text-muted-foreground">
            团队资产只承载可复用的方法、稳定知识与原始资料。长思考产出的策略/Wiki 必须确认后才进入团队空间。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <AssetSection
            icon={ScrollText}
            title="策略模板"
            subtitle="教 Alpha 怎么做"
            items={strategies}
          />
          <AssetSection
            icon={BookOpen}
            title="Alpha Wiki"
            subtitle="稳定知识、规则、口径、事实"
            items={wiki}
          />
          <section>
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="flex items-center gap-2 text-[16px] font-bold">
                  <Database className="h-4.5 w-4.5 text-[#10b981]" /> 知识源
                </h2>
                <p className="mt-0.5 text-[12px] text-muted-foreground">用户上传、JoySpace、数据字典</p>
              </div>
            </div>
            <div className="rounded-xl border bg-white p-3 shadow-sm">
              <div className="space-y-2">
                {e.joyspaceDocs.map((doc) => (
                  <button
                    key={doc.name}
                    onClick={() => openWith(`关联知识源：《${doc.name}》`)}
                    className="press w-full flex items-center gap-2.5 rounded-lg border p-2.5 text-left hover:border-[#10b981]/40 hover:bg-[#f0fdf9] transition-colors"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded bg-[#f0fdf9] text-[#10b981] shrink-0">
                      {doc.type === "sheet" ? <Sheet className="h-4 w-4" /> : <FileText className="h-4 w-4" />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[12.5px] font-medium">{doc.name}</div>
                      <div className="text-[10.5px] text-muted-foreground">{doc.owner} · {doc.time}</div>
                    </div>
                  </button>
                ))}
              </div>
              <Button variant="outline" className="press mt-3 h-9 w-full text-xs" onClick={() => toast.info("打开知识源接入面板")}>
                <Link2 className="mr-1.5 h-3.5 w-3.5" /> 接入 JoySpace 链接
              </Button>
            </div>
          </section>
        </div>
      </div>
        </main>
      </div>
    </div>
  );
}

function AssetSection({
  icon: Icon,
  title,
  subtitle,
  items,
}: {
  icon: any;
  title: string;
  subtitle: string;
  items: { name: string; desc: string; status: string }[];
}) {
  return (
    <section>
      <div className="mb-3">
        <h2 className="flex items-center gap-2 text-[16px] font-bold">
          <Icon className="h-4.5 w-4.5 text-[#6a5cf0]" /> {title}
        </h2>
        <p className="mt-0.5 text-[12px] text-muted-foreground">{subtitle}</p>
      </div>
      <div className="space-y-3">
        {items.map((item) => (
          <article key={item.name} className="anim-rise rounded-xl border bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-[13.5px] font-bold">{item.name}</h3>
              <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                {item.status}
              </span>
            </div>
            <p className="mt-2 text-[12px] leading-relaxed text-muted-foreground">{item.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

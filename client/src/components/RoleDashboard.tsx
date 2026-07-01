import { TrendingUp, TrendingDown, Gauge, Tag } from "lucide-react";
import { useRole } from "@/contexts/RoleContext";
import { ROLE_METRICS } from "@/lib/mockData";

export default function RoleDashboard() {
  const { role, subs, setSubOpen } = useRole();
  const m = ROLE_METRICS[role];

  return (
    <div className="anim-rise rounded-2xl border border-[#ece9f7] bg-white/70 backdrop-blur p-4 mb-6">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#efeefe] text-[#6a5cf0]">
            <Gauge className="h-4 w-4" />
          </span>
          <div>
            <div className="text-[14px] font-bold">{m.title}</div>
            <div className="text-[11px] text-muted-foreground">{m.hint}</div>
          </div>
        </div>
        {/* 订阅类目 chips */}
        <button
          onClick={() => setSubOpen(true)}
          className="press hidden sm:flex items-center gap-1.5 flex-wrap max-w-[46%] justify-end"
        >
          {subs.slice(0, 4).map((c) => (
            <span key={c} className="inline-flex items-center gap-0.5 rounded-full bg-[#f4f3ff] border border-[#e6e2f7] px-2 py-0.5 text-[10.5px] text-[#5546d8]">
              <Tag className="h-2.5 w-2.5" /> {c}
            </span>
          ))}
          {subs.length > 4 && (
            <span className="rounded-full bg-[#f4f3ff] px-2 py-0.5 text-[10.5px] text-[#5546d8]">+{subs.length - 4}</span>
          )}
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {m.cards.map((c, i) => (
          <div
            key={c.label}
            className="anim-rise rounded-xl border border-[#f0eefb] bg-white p-3"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div className="text-[11px] text-muted-foreground">{c.label}</div>
            <div className="mt-1 flex items-baseline gap-1">
              <span className="text-[20px] font-extrabold tnum">{c.value}</span>
              <span className="text-[11px] text-muted-foreground">{c.unit}</span>
            </div>
            <div className="mt-1 flex items-center gap-1 text-[11px]">
              <span className={`inline-flex items-center gap-0.5 font-medium ${c.trend === "up" ? "text-emerald-600" : "text-[#6a5cf0]"}`}>
                {c.trend === "up" ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                {c.delta}
              </span>
              <span className="text-muted-foreground truncate">· {c.note}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

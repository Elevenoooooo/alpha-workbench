import { ListFilter } from "lucide-react";
import { useRole } from "@/contexts/RoleContext";
import { CURRENT_USER, ROLES } from "@/lib/mockData";

export default function TopBar() {
  const { role, subs, setSubOpen } = useRole();
  const current = ROLES.find((r) => r.key === role)!;

  return (
    <div className="absolute top-0 right-0 z-20 flex items-center gap-3 px-6 h-16">
      {/* 我的订阅 */}
      <button
        onClick={() => setSubOpen(true)}
        className="press group flex items-center gap-2 rounded-xl px-3 py-2 text-[13px] text-foreground/70 hover:bg-[#f4f3ff] hover:text-[#6a5cf0] transition-colors"
      >
        <ListFilter className="h-4 w-4" />
        <span className="hidden lg:inline">我的订阅</span>
        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#efeefe] px-1.5 text-[11px] font-bold text-[#6a5cf0] tnum group-hover:bg-white">
          {subs.length}
        </span>
      </button>

      <span className="h-5 w-px bg-[#ece9f7]" />
      <div className="flex items-center gap-2.5 rounded-xl px-2 py-1.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-full alpha-gradient text-white text-[13px] font-bold shadow-sm">
          晨
        </span>
        <div className="text-left leading-tight hidden sm:block">
          <div className="text-[13px] font-semibold text-foreground">{CURRENT_USER.name}</div>
          <div className="text-[11px] text-[#6a5cf0]">{current.name}</div>
        </div>
      </div>
    </div>
  );
}

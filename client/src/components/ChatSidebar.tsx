import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Pencil, MessageSquare, FolderClosed, Plus, FileText, PackageCheck, Archive } from "lucide-react";
import { MY_PROJECTS } from "@/lib/mockData";
import { useConversation } from "@/contexts/ConversationContext";
import { useChat } from "@/contexts/ChatContext";

export default function ChatSidebar() {
  const { reset, openThread } = useConversation();
  const { clearProductSession } = useChat();
  const [location, setLocation] = useLocation();
  const [projects, setProjects] = useState(MY_PROJECTS);
  const [selected, setSelected] = useState({ projectId: MY_PROJECTS[0]?.id ?? "", chat: MY_PROJECTS[0]?.chats[0] ?? "" });

  const enterBlankConversation = (nextSelected = selected) => {
    clearProductSession();
    setSelected(nextSelected);
    reset();
    setLocation("/");
  };

  const enterThread = (projectId: string, chat: string) => {
    clearProductSession();
    setSelected({ projectId, chat });
    openThread(chat, "long");
    setLocation("/");
  };

  const addProject = () => {
    const idx = projects.length + 1;
    const project = {
      id: `p-new-${idx}`,
      name: `新项目 ${idx}`,
      count: 1,
      color: "#6a5cf0",
      chats: ["新建对话"],
    };
    setProjects((prev) => [...prev, project]);
    enterBlankConversation({ projectId: project.id, chat: "新建对话" });
  };

  const addChat = (projectId: string) => {
    const project = projects.find((p) => p.id === projectId);
    const nextName = `新建对话 ${project ? project.chats.length + 1 : 1}`;
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? { ...p, count: p.count + 1, chats: [...p.chats, nextName] }
          : p
      )
    );
    enterBlankConversation({ projectId, chat: nextName });
  };

  const addChatToCurrentProject = () => {
    const projectId = selected.projectId || projects[0]?.id;
    if (projectId) addChat(projectId);
  };

  return (
    <aside className="hidden md:flex w-[260px] shrink-0 flex-col bg-[#fbfaff] border-r border-[#ece9f7]">
      {/* 顶部品牌（纯文字，无 Logo） */}
      <div className="flex items-center gap-2 px-4 h-14 shrink-0">
        <span className="text-[17px] font-extrabold tracking-tight alpha-gradient-text">Alpha</span>
        <span className="text-[10px] text-muted-foreground mt-1">产品工作台</span>
      </div>

      {/* 新建对话 */}
      <div className="px-3 pb-3">
        <button
          onClick={addChatToCurrentProject}
          className="press flex w-full items-center gap-2 rounded-xl border border-[#e2ddf5] bg-white px-3 py-2.5 text-[13.5px] font-medium text-foreground hover:border-[#6a5cf0] hover:text-[#6a5cf0] transition-colors"
        >
          <Pencil className="h-4 w-4" /> 新建对话
        </button>
      </div>

      <div className="flex-1 overflow-y-auto scroll-thin px-2 pb-3 space-y-5">
        <Section icon={FolderClosed} title="我的项目" action onAction={addProject}>
          {projects.map((p) => (
            <div key={p.id} className="mb-1.5">
              <Row
                title={p.name}
                count={p.count}
                dot={p.color}
                active={selected.projectId === p.id && !selected.chat}
                onClick={() => enterBlankConversation({ projectId: p.id, chat: "" })}
                actionIcon
                onAction={() => addChat(p.id)}
              />
              <div className="ml-4 mt-0.5 space-y-0.5 border-l border-[#e6e2f7] pl-2">
                {p.chats.map((chat) => (
                  <Row
                    key={chat}
                    title={chat}
                    child
                    active={selected.projectId === p.id && selected.chat === chat}
                    onClick={() => enterThread(p.id, chat)}
                  />
                ))}
              </div>
            </div>
          ))}
        </Section>
        <nav className="space-y-0.5">
          <NavRow to="/products" active={location.startsWith("/products")} title="我的产品" icon={PackageCheck} />
          <NavRow to="/team-assets" active={location.startsWith("/team-assets")} title="团队资产" icon={Archive} />
        </nav>
      </div>
    </aside>
  );
}

function Section({
  icon: Icon,
  title,
  action,
  onAction,
  children,
}: {
  icon: any;
  title: string;
  action?: boolean;
  onAction?: () => void;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center justify-between px-2.5 mb-1">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground/70">
          <Icon className="h-3 w-3" /> {title}
        </div>
        {action && (
          <button aria-label={`新增${title}`} onClick={onAction} className="press rounded p-0.5 text-muted-foreground/50 hover:text-[#6a5cf0]">
            <Plus className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
      <div className="space-y-0.5">{children}</div>
    </div>
  );
}

function Row({
  title,
  meta,
  count,
  dot,
  child,
  active,
  actionIcon,
  onAction,
  onClick,
}: {
  title: string;
  meta?: string;
  count?: number;
  dot?: string;
  child?: boolean;
  active?: boolean;
  actionIcon?: boolean;
  onAction?: () => void;
  onClick?: () => void;
}) {
  return (
    <div
      className={`press group w-full flex items-center gap-2 rounded-lg px-2.5 text-left transition-colors ${
        child ? "py-[5px]" : "py-[7px]"
      } ${active ? "bg-[#f0edfb] text-[#6a5cf0]" : "hover:bg-[#f0edfb]"}`}
    >
      <button onClick={onClick} className="flex min-w-0 flex-1 items-center gap-2 text-left">
        {dot ? (
          <span className="h-2 w-2 rounded-sm shrink-0" style={{ background: dot }} />
        ) : child ? (
          <MessageSquare className="h-3.5 w-3.5 text-muted-foreground/45 shrink-0" />
        ) : (
          <FileText className="h-3.5 w-3.5 text-muted-foreground/45 shrink-0" />
        )}
        <span className={`flex-1 truncate group-hover:text-foreground ${child ? "text-[12px] text-foreground/60" : "text-[12.5px] text-foreground/75"}`}>{title}</span>
      </button>
      {actionIcon && (
        <button aria-label={`在${title}下新增会话`} onClick={onAction} className="hidden rounded p-0.5 text-muted-foreground/50 hover:text-[#6a5cf0] group-hover:block">
          <Plus className="h-3.5 w-3.5" />
        </button>
      )}
      {count !== undefined ? (
        <span className="text-[10.5px] text-muted-foreground/50 tnum shrink-0">{count}</span>
      ) : !actionIcon ? (
        <span className="text-[10px] text-muted-foreground/40 shrink-0 hidden group-hover:block">{meta}</span>
      ) : null}
    </div>
  );
}

function NavRow({ to, title, icon: Icon, active }: { to: string; title: string; icon: any; active: boolean }) {
  return (
    <Link
      to={to}
      className={`press flex items-center gap-2 rounded-lg px-2.5 py-[7px] text-[12.5px] transition-colors ${
        active ? "bg-[#f0edfb] text-[#6a5cf0]" : "text-foreground/70 hover:bg-[#f0edfb]"
      }`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" />
      <span className="truncate">{title}</span>
    </Link>
  );
}

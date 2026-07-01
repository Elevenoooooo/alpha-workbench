import React, { createContext, useContext, useState, ReactNode, useCallback } from "react";
import { RoleKey, DEFAULT_SUBSCRIPTIONS } from "@/lib/mockData";

type RoleCtx = {
  role: RoleKey;
  setRole: (r: RoleKey) => void;
  subs: string[]; // 订阅的三级类目
  toggleSub: (cat: string) => void;
  setSubs: React.Dispatch<React.SetStateAction<string[]>>;
  subOpen: boolean;
  setSubOpen: (v: boolean) => void;
};

const Ctx = createContext<RoleCtx | null>(null);

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<RoleKey>("solution");
  const [subs, setSubs] = useState<string[]>(DEFAULT_SUBSCRIPTIONS);
  const [subOpen, setSubOpen] = useState(false);

  const toggleSub = useCallback((cat: string) => {
    setSubs((prev) => (prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]));
  }, []);

  return (
    <Ctx.Provider value={{ role, setRole, subs, toggleSub, setSubs, subOpen, setSubOpen }}>
      {children}
    </Ctx.Provider>
  );
}

export function useRole() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useRole must be used within RoleProvider");
  return c;
}

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { getProductRecordById, normalizeProduct } from "@/lib/productStore";
import type { ProductRecord } from "@/lib/productTypes";

export type ProductSession = ProductRecord;

type ChatContextType = {
  open: boolean;
  setOpen: (v: boolean) => void;
  toggle: () => void;
  prefill: string;
  setPrefill: (v: string) => void;
  openWith: (text: string) => void;
  productSession: ProductSession | null;
  openProductSession: (product: ProductRecord) => void;
  clearProductSession: () => void;
};

const ChatContext = createContext<ChatContextType | null>(null);

export function ChatProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [prefill, setPrefill] = useState("");
  const [productSession, setProductSession] = useState<ProductSession | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const raw = window.sessionStorage.getItem("alpha.activeProductSession");
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return getProductRecordById(parsed.id) || normalizeProduct(parsed);
    } catch {
      return null;
    }
  });

  const toggle = useCallback(() => setOpen((o) => !o), []);
  const openWith = useCallback((text: string) => {
    setPrefill(text);
    setOpen(true);
  }, []);
  const openProductSession = useCallback((product: ProductRecord) => {
    setProductSession(product);
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem("alpha.activeProductSession", JSON.stringify(product));
    }
  }, []);
  const clearProductSession = useCallback(() => {
    setProductSession(null);
    if (typeof window !== "undefined") {
      window.sessionStorage.removeItem("alpha.activeProductSession");
    }
  }, []);

  return (
    <ChatContext.Provider value={{ open, setOpen, toggle, prefill, setPrefill, openWith, productSession, openProductSession, clearProductSession }}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error("useChat must be used within ChatProvider");
  return ctx;
}

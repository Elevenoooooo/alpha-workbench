import { createContext, useContext, useState, ReactNode } from "react";

export type Scene = "延保" | "商家险";

type SceneContextType = {
  scene: Scene;
  setScene: (s: Scene) => void;
};

const SceneContext = createContext<SceneContextType | null>(null);

export function SceneProvider({ children }: { children: ReactNode }) {
  const [scene, setScene] = useState<Scene>("延保");
  return <SceneContext.Provider value={{ scene, setScene }}>{children}</SceneContext.Provider>;
}

export function useScene() {
  const ctx = useContext(SceneContext);
  if (!ctx) throw new Error("useScene must be used within SceneProvider");
  return ctx;
}

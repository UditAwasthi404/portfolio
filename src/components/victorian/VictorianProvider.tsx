"use client";

import React, { createContext, useContext } from "react";

interface VictorianContextValue {
  estate: "victorian";
}

const VictorianContext = createContext<VictorianContextValue | null>(null);

export function useVictorian() {
  const ctx = useContext(VictorianContext);
  if (!ctx) {
    throw new Error("useVictorian must be used inside VictorianProvider");
  }
  return ctx;
}

export function VictorianProvider({ children }: { children: React.ReactNode }) {
  return (
    <VictorianContext.Provider value={{ estate: "victorian" }}>
      <div className="victorian-root">{children}</div>
    </VictorianContext.Provider>
  );
}

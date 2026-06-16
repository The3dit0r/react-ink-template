import React, { createContext, useContext, useMemo, useState } from "react";

type AppContextValue = {
  name: string;
  setName: (name: string) => void;
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

type AppProviderProps = {
  children: React.ReactNode;
};

export function AppProvider({ children }: AppProviderProps) {
  const [name, setName] = useState("Stranger");
  const value = useMemo(() => ({ name, setName }), [name]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext must be used inside AppProvider.");
  }

  return context;
}

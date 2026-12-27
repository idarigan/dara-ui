import React, { useMemo, useState } from "react";
import { BackgroundContext, defaultSettings } from "./context";
import type { BackgroundSettings } from "./context";

// ============================================
// PROVIDER
// ============================================

export const BackgroundProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [settings, setSettings] = useState(defaultSettings);

  const value = useMemo(
    () => ({
      ...settings,
      update: (patch: Partial<BackgroundSettings>) =>
        setSettings((prev) => ({ ...prev, ...patch })),
    }),
    [settings],
  );

  return (
    <BackgroundContext.Provider value={value}>
      {children}
    </BackgroundContext.Provider>
  );
};

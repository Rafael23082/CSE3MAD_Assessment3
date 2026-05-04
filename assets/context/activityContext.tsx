import React, { createContext, useState } from "react";

export type ActivityName =
  | "Reaction Board Challenge"
  | "Breathing Pace Trainer";

type ActivityContextType = {
  key: ActivityName | null;
  setActivityKey: React.Dispatch<React.SetStateAction<ActivityName | null>>;
};

export const ActivityContext = createContext<ActivityContextType | null>(null);

type ActivityProviderProps = {
  children: React.ReactNode;
};

export function ActivityProvider({ children }: ActivityProviderProps) {
  const [key, setActivityKey] = useState<ActivityName | null>(null);

  return (
    <ActivityContext.Provider value={{ key, setActivityKey }}>
      {children}
    </ActivityContext.Provider>
  );
}
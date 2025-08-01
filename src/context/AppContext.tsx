import React, { createContext, useContext, useState, ReactNode } from 'react';

interface AppContextType {
  state: any; // Define your state type here
  setState: React.Dispatch<React.SetStateAction<any>>; // Define your state setter type here
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<any>(null); // Initialize your state here

  return (
    <AppContext.Provider value={{ state, setState }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
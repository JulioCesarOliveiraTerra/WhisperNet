
'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';

interface TempUser {
    id: string;
    name: string;
    avatarUrl: string;
}

interface AppContextType {
  user: TempUser | null;
  setUser: React.Dispatch<React.SetStateAction<TempUser | null>>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<TempUser | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('whispernet-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      } else if (pathname !== '/welcome') {
        router.replace('/welcome');
      }
    } catch (error) {
        console.error("Failed to parse user from localStorage", error);
        if (pathname !== '/welcome') {
            router.replace('/welcome');
        }
    } finally {
        setLoading(false);
    }
  }, [pathname, router]);

  if (loading && pathname !== '/welcome') {
    return null; 
  }
  
  return (
    <AppContext.Provider value={{ user, setUser }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

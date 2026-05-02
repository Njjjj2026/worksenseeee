"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Session = {
  user: string | null;
  loading: boolean;
};

const SessionContext = createContext<Session>({
  user: null,
  loading: true,
});

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("worksense_user");
    setUser(stored);
    setLoading(false);
  }, []);

  return (
    <SessionContext.Provider value={{ user, loading }}>
      {children}
    </SessionContext.Provider>
  );
}

export const useSession = () => useContext(SessionContext);

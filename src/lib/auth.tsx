import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "./supabase";
const Ctx = createContext<{ session: Session | null; loading: boolean; recovery: boolean; clearRecovery: () => void }>({ session: null, loading: true, recovery: false, clearRecovery: () => {} });
// Captured at load, before Supabase strips the tokens from the URL, so a reset link always opens the new-password screen.
const openedFromResetLink = typeof location !== "undefined" && /type=recovery/.test(location.hash);
export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null); const [loading, setLoading] = useState(true); const [recovery, setRecovery] = useState(openedFromResetLink);
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setLoading(false); }).catch(() => setLoading(false));
    const { data: sub } = supabase.auth.onAuthStateChange((e, s) => { if (e === "PASSWORD_RECOVERY") setRecovery(true); setSession(s); });
    return () => sub.subscription.unsubscribe();
  }, []);
  return <Ctx.Provider value={{ session, loading, recovery, clearRecovery: () => setRecovery(false) }}>{children}</Ctx.Provider>;
}
export const useAuth = () => useContext(Ctx);

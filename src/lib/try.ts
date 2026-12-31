// "Try it with sample data": runs the app on the local demo backend, for this browser tab only. No account needed.
const FLAG = "rambl-try";
export const isTrying = (): boolean => { try { return sessionStorage.getItem(FLAG) === "1"; } catch { return false; } };
const goTo = (hash: string) => { location.hash = hash; location.reload(); };
export function startTry() {
  try { sessionStorage.setItem(FLAG, "1"); } catch { return goTo("#/signup"); } // storage blocked: fall back to sign-up
  goTo("#/");
}
export function endTry(hash = "#/") { try { sessionStorage.removeItem(FLAG); } catch { /* ignore */ } goTo(hash); }

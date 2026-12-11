import { useState } from "react";
import { supabase } from "../lib/supabase";
import { useAuth } from "../lib/auth";
// Shown after someone opens the password-reset link from their email (Supabase signs them in temporarily).
export default function ResetPassword() {
  const { clearRecovery } = useAuth();
  const [a, setA] = useState(""); const [b, setB] = useState(""); const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setMsg("");
    if (a.length < 8) return setMsg("Use at least 8 characters.");
    if (a !== b) return setMsg("Passwords don’t match.");
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password: a });
    setBusy(false);
    if (error) return setMsg(error.message);
    clearRecovery(); location.hash = "#/";
  };
  return (<div className="authwrap"><div className="authbox"><div className="authlogo"><i>R</i>Rambl</div><p className="authsub">NYC rental portfolio</p>
    <form className="card" onSubmit={submit}><h2 style={{ marginTop: 0 }}>Choose a new password</h2>
      <label>New password<input type="password" minLength={8} value={a} onChange={e => setA(e.target.value)} required autoFocus /></label>
      <label>Confirm password<input type="password" minLength={8} value={b} onChange={e => setB(e.target.value)} required /></label>
      {msg && <p className="note">{msg}</p>}
      <p><button disabled={busy}>Update password</button></p></form></div></div>);
}

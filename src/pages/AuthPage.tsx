import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { count } from "../lib/count";
export default function AuthPage({ initial = "in" }: { initial?: "in" | "up" }) {
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [mode, setMode] = useState<"in" | "up" | "forgot">(initial);
  const [sent, setSent] = useState(false); const [resetSent, setResetSent] = useState(false); const [note, setNote] = useState(""); const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  useEffect(() => { if (mode === "up") count("signup_page"); }, [mode]);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setMsg("");
    if (mode === "forgot") {
      try { const r = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + window.location.pathname }); setBusy(false); if (r.error) setMsg(r.error.message); else setResetSent(true); }
      catch { setBusy(false); setMsg("Couldn't send the email right now. Try again in a minute."); }
      return;
    }
    const r = mode === "in" ? await supabase.auth.signInWithPassword({ email, password }) : await supabase.auth.signUp({ email, password });
    setBusy(false);
    if (r.error) setMsg(r.error.message); else if (mode === "up") { count("signup_sent"); if (!r.data.session) setSent(true); }
  };
  const resend = async () => { setBusy(true); setNote("");
    try { const r = await (supabase.auth as any).resend({ type: "signup", email }); setNote(r?.error ? r.error.message : "Sent again. It can take a minute to arrive."); } catch { setNote("Couldn't resend right now. Try again in a minute."); }
    setBusy(false); };
  if (resetSent) return (<div className="authwrap"><div className="authbox"><div className="authlogo"><i>R</i>Rambl</div><p className="authsub">NYC rental portfolio</p>
    <div className="card"><h2 style={{ marginTop: 0 }}>Check your email</h2>
      <div role="alert" style={{ background: "#ffe9a8", border: "2px solid #e0a800", borderRadius: 10, padding: "14px 16px", color: "#3d2e00", margin: "0 0 14px" }}>
        <div style={{ fontSize: 20, fontWeight: 800, lineHeight: 1.2 }}>⚠️ Check your spam folder</div>
        <p style={{ margin: "6px 0 0", fontSize: 15 }}>The reset email may be in <b>spam or junk</b>. Look for <b>Rambl &lt;support@ramblnyc.com&gt;</b>.</p>
      </div>
      <p>If an account exists for <b>{email}</b>, we sent a link to choose a new password. It can take a minute or two to arrive.</p>
      <p><button type="button" onClick={() => { setResetSent(false); setMode("in"); setPassword(""); setMsg(""); }}>Back to sign in</button></p></div></div></div>);
  if (sent) return (<div className="authwrap"><div className="authbox"><div className="authlogo"><i>R</i>Rambl</div><p className="authsub">NYC rental portfolio</p>
    <div className="card"><h2 style={{ marginTop: 0 }}>Check your email</h2>
      <div role="alert" style={{ background: "#ffe9a8", border: "2px solid #e0a800", borderRadius: 10, padding: "14px 16px", color: "#3d2e00", margin: "0 0 14px" }}>
        <div style={{ fontSize: 20, fontWeight: 800, lineHeight: 1.2 }}>⚠️ Check your spam folder</div>
        <p style={{ margin: "6px 0 0", fontSize: 15 }}>Your confirmation email may be in <b>spam or junk</b>. Look for <b>Rambl &lt;support@ramblnyc.com&gt;</b>, then tap <b>“Not spam”</b> and open the link.</p>
      </div>
      <p>We sent a confirmation link to <b>{email}</b>. Open it to activate your account, then come back here and sign in.</p>
      <ul className="note" style={{ paddingLeft: 18 }}><li>It can take a minute or two to arrive.</li><li>Make sure the address above is spelled correctly.</li></ul>
      {note && <p className="note">{note}</p>}
      <p><button type="button" onClick={() => { setSent(false); setMode("in"); setPassword(""); setMsg(""); }}>Back to sign in</button>{" "}<button type="button" className="ghost" disabled={busy} onClick={resend}>Resend email</button></p></div></div></div>);
  return (<div className="authwrap"><div className="authbox"><Link to="/" className="authback">← Back to home</Link><div className="authlogo"><i>R</i>Rambl</div><p className="authsub">NYC rental portfolio</p>
    <form className="card" onSubmit={submit}><label>Email<input type="email" value={email} onChange={e => setEmail(e.target.value)} required /></label>
      {mode !== "forgot" && <label>Password<input type="password" minLength={8} value={password} onChange={e => setPassword(e.target.value)} required /></label>}
      {mode === "forgot" && <p className="note">Enter your email and we’ll send a link to choose a new password.</p>}
      {mode === "up" && <p className="note">By creating an account you agree to the <Link to="/legal/terms">Terms of Service</Link> and <Link to="/legal/privacy">Privacy Policy</Link>.</p>}
      {msg && <p className="note">{msg}</p>}<p><button disabled={busy}>{mode === "in" ? "Sign in" : mode === "up" ? "Create account" : "Send reset link"}</button>{" "}
      <button type="button" className="ghost" onClick={() => { setMsg(""); setMode(mode === "in" ? "up" : "in"); }}>{mode === "in" ? "Need an account?" : mode === "up" ? "Have an account?" : "Back to sign in"}</button></p>
      {mode === "in" && <p className="note" style={{ marginTop: 0 }}><a href="#/signin" onClick={e => { e.preventDefault(); setMsg(""); setMode("forgot"); }}>Forgot password?</a></p>}</form></div></div>);
}

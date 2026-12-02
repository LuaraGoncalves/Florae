import { useEffect, useState, type FormEvent } from "react";
import { LockKeyhole, LogIn, LogOut } from "lucide-react";
import { api, clearSession, hasSession } from "../services/api";
import { AdminPage } from "../pages/AdminPage";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export function AdminAccess() {
  const [authenticated, setAuthenticated] = useState(hasSession);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const expired = () => { setAuthenticated(false); setError("Sua sessão terminou. Entre novamente."); };
    window.addEventListener("florae:session-expired", expired);
    return () => window.removeEventListener("florae:session-expired", expired);
  }, []);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setBusy(true); setError("");
    try {
      await api.login(String(data.get("email")), String(data.get("password")));
      setAuthenticated(true);
    } catch (err) { setError(err instanceof Error ? err.message : "Não foi possível entrar."); }
    finally { setBusy(false); }
  }
  if (authenticated) return <>
    <div className="section-shell pt-6 flex justify-end"><Button variant="ghost" onClick={() => { clearSession(); setAuthenticated(false); }}><LogOut className="h-4 w-4" />Sair</Button></div>
    <AdminPage />
  </>;
  return <section className="section-shell py-16">
    <form className="mx-auto grid w-full max-w-sm gap-4 rounded-xl border border-border/80 bg-white p-6 shadow-soft sm:p-8" onSubmit={submit}>
      <span className="grid h-12 w-12 place-items-center rounded-full bg-moss text-leaf"><LockKeyhole aria-hidden="true" className="h-5 w-5" /></span>
      <div><h1 className="text-3xl font-medium">Administração</h1><p className="mt-1 text-sm text-primary/65">Entre para gerenciar o catálogo.</p></div>
      <label className="grid gap-2 text-sm font-medium">E-mail<Input name="email" type="email" autoComplete="username" required /></label>
      <label className="grid gap-2 text-sm font-medium">Senha<Input name="password" type="password" autoComplete="current-password" required maxLength={256} /></label>
      {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      <Button variant="dark" disabled={busy} type="submit"><LogIn className="h-4 w-4" />{busy ? "Entrando..." : "Entrar"}</Button>
    </form>
  </section>;
}

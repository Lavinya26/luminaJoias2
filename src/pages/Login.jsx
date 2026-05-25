import { useState } from "react";
import { supabase } from "../lib/supabase";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password: senha });
    if (error) alert("Erro ao entrar: " + error.message);
    else navigate("/");
    setLoading(false);
  };

  const handleResetPassword = async () => {
    if (!email) return alert("Digite seu e-mail primeiro.");
    const { error } = await supabase.auth.resetPasswordForEmail(email);
    if (error) alert("Erro: " + error.message);
    else alert("E-mail de recuperação enviado!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-200 px-4">
      <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-2xl w-full max-w-md border border-white/50">
        <div className="text-center mb-8">
          <div className="text-4xl mb-2"></div>
          <h2 className="text-3xl font-serif text-zinc-800 tracking-wide">LUMINA JOIAS</h2>
          <p className="text-zinc-500 text-sm mt-1">Acesse sua conta</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">E-mail</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-0 py-2 border-b border-zinc-300 focus:border-amber-500 outline-none transition bg-transparent" required />
          </div>
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-xs uppercase tracking-wider text-zinc-400">Senha</label>
              <button type="button" onClick={handleResetPassword} className="text-xs text-amber-600 hover:underline">Esqueceu?</button>
            </div>
            <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} className="w-full px-0 py-2 border-b border-zinc-300 focus:border-amber-500 outline-none transition bg-transparent" required />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-amber-600 text-white py-2.5 rounded-lg hover:bg-amber-700 transition font-medium mt-4">
            {loading ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-zinc-500">
          Ainda não tem conta? <Link to="/cadastro" className="text-amber-600 font-medium hover:underline">Cadastre-se</Link>
        </p>
      </div>
    </div>
  );
}
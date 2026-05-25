import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function Cadastro() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nome, setNome] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleCadastro = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { nome } }
    });
    setLoading(false);
    if (error) alert("Erro: " + error.message);
    else {
      alert("Cadastro realizado! Verifique seu e-mail.");
      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-200 px-4">
      <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-2xl w-full max-w-md border border-white/50">
        <div className="text-center mb-8">
          <div className="text-4xl mb-2">✨</div>
          <h2 className="text-3xl font-serif text-zinc-800 tracking-wide">CRIAR CONTA</h2>
          <p className="text-zinc-500 text-sm mt-1">Junte-se à Lumina Joias</p>
        </div>
        <form onSubmit={handleCadastro} className="space-y-5">
          <div>
            <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">Nome</label>
            <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} className="w-full px-0 py-2 border-b border-zinc-300 focus:border-amber-500 outline-none transition bg-transparent" required />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">E-mail</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-0 py-2 border-b border-zinc-300 focus:border-amber-500 outline-none transition bg-transparent" required />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">Senha</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-0 py-2 border-b border-zinc-300 focus:border-amber-500 outline-none transition bg-transparent" required />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-amber-600 text-white py-2.5 rounded-lg hover:bg-amber-700 transition font-medium mt-4">
            {loading ? "Processando..." : "Cadastrar"}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-zinc-500">
          Já tem conta? <Link to="/login" className="text-amber-600 font-medium hover:underline">Entrar</Link>
        </p>
      </div>
    </div>
  );
}
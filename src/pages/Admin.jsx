import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { useNavigate } from "react-router-dom";

export default function Admin() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(true);
  const [form, setForm] = useState({ nome: "", descricao: "", preco: "", url_da_imagem: "", quantidade_estoque: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) navigate("/login");
      else {
        setAuthLoading(false);
        fetchProdutos();
      }
    };
    checkUser();
  }, [navigate]);

  async function fetchProdutos() {
    const { data } = await supabase.from("produtos").select("*").order('id', { ascending: false });
    setProdutos(data || []);
    setLoading(false);
  }

  async function handleSalvarProduto(e) {
    e.preventDefault();
    const { error } = await supabase.from("produtos").insert([form]);
    if (!error) {
      alert("Produto adicionado!");
      setForm({ nome: "", descricao: "", preco: "", url_da_imagem: "", quantidade_estoque: 0 });
      fetchProdutos();
    } else alert("Erro: " + error.message);
  }

  async function handleDeletar(id) {
    if (confirm("Tem certeza?")) {
      await supabase.from("produtos").delete().eq("id", id);
      fetchProdutos();
    }
  }

  if (authLoading) return <div>Verificando acesso...</div>;

  return (
    <div className="min-h-screen bg-zinc-50 pt-28 pb-12 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-serif mb-8">Painel de Gestão - Lumina</h1>
        <div className="bg-white p-8 rounded-xl shadow-sm mb-12">
          <h2 className="text-xl font-bold mb-6">Cadastrar Nova Joia</h2>
          <form onSubmit={handleSalvarProduto} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input className="border p-3 rounded" placeholder="Nome" value={form.nome} onChange={e => setForm({...form, nome: e.target.value})} required />
            <textarea className="border p-3 rounded" placeholder="Descrição" value={form.descricao} onChange={e => setForm({...form, descricao: e.target.value})} rows="2" />
            <input className="border p-3 rounded" placeholder="Preço" type="number" step="0.01" value={form.preco} onChange={e => setForm({...form, preco: e.target.value})} required />
            <input className="border p-3 rounded" placeholder="URL da imagem (ex: /imagens/anel.png)" value={form.url_da_imagem} onChange={e => setForm({...form, url_da_imagem: e.target.value})} required />
            <input className="border p-3 rounded" placeholder="Estoque" type="number" value={form.quantidade_estoque} onChange={e => setForm({...form, quantidade_estoque: e.target.value})} required />
            <button className="md:col-span-2 bg-[#e87c1e] text-white py-3 rounded font-bold">Salvar</button>
          </form>
        </div>
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-zinc-100"><tr><th className="p-4">Joia</th><th>Preço</th><th>Estoque</th><th className="text-right">Ações</th></tr></thead>
            <tbody>
              {produtos.map(p => (
                <tr key={p.id} className="border-b">
                  <td className="p-4">{p.nome}</td>
                  <td>R$ {p.preco}</td>
                  <td>{p.quantidade_estoque}</td>
                  <td className="text-right"><button onClick={() => handleDeletar(p.id)} className="text-red-500">Remover</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
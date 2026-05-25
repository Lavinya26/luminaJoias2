import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';

export default function Perfil() {
  const [loading, setLoading] = useState(true);
  const [editando, setEditando] = useState(false);
  const [perfil, setPerfil] = useState({
    nome: '',
    email: '',
    telefone: '',
    data_nascimento: '',
    cpf: '',
    cidade: '',
    cep: ''
  });

  useEffect(() => {
    const carregarPerfil = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('perfis')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error(error);
        toast.error('Erro ao carregar perfil');
      } else if (data) {
        setPerfil({
          nome: data.nome || '',
          email: data.email || user.email,
          telefone: data.telefone || '',
          data_nascimento: data.data_nascimento || '',
          cpf: data.cpf || '',
          numero: data.numero || '',
          cidade: data.cidade || '',
        });
      } else {
        const { error: insertError } = await supabase
          .from('perfis')
          .insert([{ id: user.id, nome: user.user_metadata?.nome || '', email: user.email }]);
        if (insertError) console.error(insertError);
        setPerfil(prev => ({ ...prev, nome: user.user_metadata?.nome || '', email: user.email }));
      }
      setLoading(false);
    };
    carregarPerfil();
  }, []);

  const handleChange = (e) => {
    setPerfil({ ...perfil, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { error } = await supabase
      .from('perfis')
      .update({
        nome: perfil.nome,
        telefone: perfil.telefone,
        data_nascimento: perfil.data_nascimento || null,
        cpf: perfil.cpf,
        numero: perfil.numero,
        cidade: perfil.cidade,
        updated_at: new Date()
      })
      .eq('id', user.id);

    if (error) {
      toast.error('Erro ao atualizar: ' + error.message);
    } else {
      toast.success('Perfil atualizado com sucesso!');
      setEditando(false);
      if (perfil.nome) {
        await supabase.auth.updateUser({ data: { nome: perfil.nome } });
      }
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Carregando...</div>;
  }

  return (
     <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-white pt-28 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl border border-zinc-100 overflow-hidden">
          {/* Cabeçalho simplificado (sem SVG problemático) */}
          <div className="bg-[#e87c1e] px-8 py-10 text-center">
            <h1 className="text-3xl font-serif bg-[#e87c1e] tracking-wide">Meu Perfil</h1>
            <p className="text-zinc-900 bg-[#e87c1e] mt-1">Gerencie suas informações pessoais</p>
          </div>

          {/* Conteúdo (igual ao seu, sem alterações) */}
          <div className="p-8 md:p-10">
            {!editando ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border-b border-zinc-100 pb-3">
                  <label className="text-xs uppercase tracking-wider text-zinc-400 font-semibold">Nome</label>
                  <p className="text-lg font-medium text-zinc-800 mt-1">{perfil.nome || '—'}</p>
                </div>
                <div className="border-b border-zinc-100 pb-3">
                  <label className="text-xs uppercase tracking-wider text-zinc-400 font-semibold">E-mail</label>
                  <p className="text-lg font-medium text-zinc-800 mt-1">{perfil.email}</p>
                </div>
                <div className="border-b border-zinc-100 pb-3">
                  <label className="text-xs uppercase tracking-wider text-zinc-400 font-semibold">Telefone</label>
                  <p className="text-lg font-medium text-zinc-800 mt-1">{perfil.telefone || '—'}</p>
                </div>
                <div className="border-b border-zinc-100 pb-3">
                  <label className="text-xs uppercase tracking-wider text-zinc-400 font-semibold">Data de Nascimento</label>
                  <p className="text-lg font-medium text-zinc-800 mt-1">
                    {perfil.data_nascimento ? new Date(perfil.data_nascimento).toLocaleDateString('pt-BR') : '—'}
                  </p>
                </div>
                <div className="border-b border-zinc-100 pb-3">
                  <label className="text-xs uppercase tracking-wider text-zinc-400 font-semibold">CPF</label>
                  <p className="text-lg font-medium text-zinc-800 mt-1">{perfil.cpf || '—'}</p>
                </div>
              
                <button
                  onClick={() => setEditando(true)}
                  className="md:col-span-2 mt-6 bg-[#e87c1e] text-white py-3 rounded-xl hover:bg-[#d66a15] transition shadow-md font-medium"
                >
                  Editar Perfil
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-1">Nome</label>
                  <input name="nome" value={perfil.nome} onChange={handleChange} className="w-full p-3 border rounded-xl" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-1">Telefone</label>
                  <input name="telefone" value={perfil.telefone} onChange={handleChange} className="w-full p-3 border rounded-xl" placeholder="(32) 99999-9999" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-1">Data de Nascimento</label>
                  <input type="date" name="data_nascimento" value={perfil.data_nascimento} onChange={handleChange} className="w-full p-3 border rounded-xl" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-1">CPF</label>
                  <input name="cpf" value={perfil.cpf} onChange={handleChange} className="w-full p-3 border rounded-xl" placeholder="000.000.000-00" />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-1">Cidade</label>
                  <input name="cidade" value={perfil.cidade} onChange={handleChange} className="w-full p-3 border rounded-xl" />
                </div>
                
                <div className="flex gap-4 md:col-span-2 pt-4">
                  <button onClick={handleUpdate} className="flex-1 bg-[#e87c1e] text-white py-3 rounded-xl font-medium">Salvar</button>
                  <button onClick={() => setEditando(false)} className="flex-1 bg-zinc-100 text-zinc-700 py-3 rounded-xl font-medium">Cancelar</button>
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-zinc-100 px-8 py-5 bg-zinc-50/50 text-center">
            <Link to="/" className="text-sm text-zinc-500 hover:text-[#e87c1e] transition inline-flex items-center gap-2">← Voltar ao início</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
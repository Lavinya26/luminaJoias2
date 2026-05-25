import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { useCart } from "../context/CartContext";
import { useSearch } from "../context/SearchContext";

export default function Navbar() {
  const { carrinho } = useCart();
  const { termoBusca, setTermoBusca } = useSearch();
  const navigate = useNavigate();
  const [menuAberto, setMenuAberto] = useState(false);
  const [userMenuAberto, setUserMenuAberto] = useState(false);
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const nome = user.user_metadata?.nome || user.email?.split('@')[0] || 'Usuário';
        setUsuario({ email: user.email, nome });
      }
    };
    getUser();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  const handleBusca = (e) => {
    setTermoBusca(e.target.value);
    if (window.location.pathname !== '/produtos') {
      navigate('/produtos');
    }
  };

  const nomeFormatado = usuario?.nome
    ? usuario.nome.charAt(0).toUpperCase() + usuario.nome.slice(1).toLowerCase()
    : 'Conta';

  return (
    <nav className=" pb-4 fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-zinc-100 px-6 py-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex-1 text-left">
          <Link to="/" className="text-2xl font-serif font-bold text-zinc-900 tracking-widest">
            LUMINA
          </Link>
        </div>

        <div className="hidden md:flex items-center space-x-8">
          <NavLink to="/" className={({ isActive }) => `font-semibold transition-colors ${isActive ? 'text-[#d66a15] border-b-2 border-[#e87c1e]' : 'text-[#e87c1e] hover:text-[#d66a15]'}`}>
            Início
          </NavLink>
          <NavLink to="/produtos" className={({ isActive }) => `font-semibold transition-colors ${isActive ? 'text-[#d66a15] border-b-2 border-[#e87c1e]' : 'text-[#e87c1e] hover:text-[#d66a15]'}`}>
            Catálogo
          </NavLink>
          <NavLink to="/lancamentos" className={({ isActive }) => `font-semibold transition-colors ${isActive ? 'text-[#d66a15] border-b-2 border-[#e87c1e]' : 'text-[#e87c1e] hover:text-[#d66a15]'}`}>
            Lançamentos
          </NavLink>
        </div>

        <div className="flex-1 flex items-center justify-end space-x-4">
          <div className="hidden md:block">
            <input
              type="text"
              placeholder="Buscar joias..."
              value={termoBusca}
              onChange={handleBusca}
              className="w-56 px-4 py-2 border border-zinc-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#e87c1e]"
            />
          </div>

          <Link to="/carrinho" className="relative group text-zinc-600 hover:text-[#e87c1e] transition-colors">
            <span className="text-xl">🛒</span>
            {carrinho.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#e87c1e] text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                {carrinho.length}
              </span>
            )}
          </Link>

          <div className="relative">
            <button onClick={() => setUserMenuAberto(!userMenuAberto)} className="flex items-center  transition-colors group">
              <div className="flex justify-center items-center">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/711/711769.png"
                  alt=""
                  className="w-7 rounded-full object-cover shadow-lg transition-transform duration-300 hover:scale-105"
                />
              </div>
            </button>
            {userMenuAberto && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 border z-50">
                <button onClick={() => { navigate('/perfil'); setUserMenuAberto(false); }} className="block w-full text-left px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-100">
                  Meu Perfil
                </button>
                
                <hr className="my-1" />
                <button onClick={() => { handleLogout(); setUserMenuAberto(false); }} className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-zinc-100">
                  Sair
                </button>
              </div>
            )}
          </div>

          <button onClick={() => setMenuAberto(!menuAberto)} className="md:hidden text-2xl">
            ☰
          </button>
        </div>
      </div>

      {menuAberto && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t py-4 px-6 flex flex-col space-y-3">
          <NavLink to="/" onClick={() => setMenuAberto(false)} className="text-[#e87c1e]">Início</NavLink>
          <NavLink to="/produtos" onClick={() => setMenuAberto(false)} className="text-[#e87c1e]">Catálogo</NavLink>
          <NavLink to="/lancamentos" onClick={() => setMenuAberto(false)} className="text-[#e87c1e]">Lançamentos</NavLink>
          <input type="text" placeholder="Buscar joias..." value={termoBusca} onChange={handleBusca} className="w-full px-4 py-2 border rounded-md" />
          <button onClick={handleLogout} className="text-left text-red-500">Sair</button>
        </div>
      )}
    </nav>
  );
}
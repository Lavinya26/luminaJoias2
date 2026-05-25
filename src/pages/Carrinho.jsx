import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Carrinho() {
  // Puxamos também a função removerDoCarrinho aqui
  const { carrinho, removerDoCarrinho } = useCart();

  const total = carrinho.reduce((acumulador, item) => {
    return acumulador + (item.preco * item.quantidade);
  }, 0);

  const imagemSegura = "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Ring/3D/ring_3d.png";

  function handleFinalizarCompra() {
    const numeroWhatsApp = "5532984968167"; 
    let mensagem = "Olá, Lumina Joias! 💎%0AGostaria de finalizar o meu pedido:%0A%0A";
    carrinho.forEach((item) => {
      mensagem += `🔸 ${item.quantidade}x *${item.nome}*%0A`;
    });
    const totalFormatado = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(total);
    mensagem += `%0A*Valor Total: ${totalFormatado}*%0A%0AAguardo as instruções de pagamento!`;
    const link = `https://wa.me/${numeroWhatsApp}?text=${mensagem}`;
    window.open(link, '_blank');
  }

  return (
    <div className="min-h-screen bg-zinc-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-serif text-zinc-800 mb-8 mt-8 text-center">Seu Carrinho</h2>

        {carrinho.length === 0 ? (
          <div className="text-center bg-white p-12 rounded-lg shadow-sm border border-zinc-200">
            <p className="text-zinc-600 text-lg mb-6">Sua sacola de joias está vazia.</p>
            <Link to="/produtos" className="inline-block bg-zinc-800 text-white px-8 py-3 rounded-md hover:bg-zinc-700 transition font-medium">
              Ver Catálogo
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-sm border border-zinc-200 overflow-hidden">
            <ul className="divide-y divide-zinc-200">
              {carrinho.map((item) => (
                <li key={item.id} className="p-6 flex flex-col sm:flex-row items-center gap-6">
                  <img
                    src={item.img_url || imagemSegura}
                    alt={item.nome}
                    className="w-24 h-24 object-cover rounded-md bg-zinc-100"
                  />
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="text-lg font-medium text-zinc-800">{item.nome}</h3>
                    <p className="text-zinc-500 mt-1">Quantidade: {item.quantidade}</p>
                    
                    {/* BOTÃO REMOVER ABAIXO DA QUANTIDADE */}
                    <button 
                      onClick={() => removerDoCarrinho(item.id)}
                      className="text-red-500 text-sm hover:underline mt-2 flex items-center gap-1 mx-auto sm:mx-0"
                    >
                      <span>🗑️</span> Remover item
                    </button>
                  </div>
                  <p className="text-lg font-semibold text-amber-600">
                    {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.preco * item.quantidade)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="p-6 bg-zinc-50 border-t border-zinc-200 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-4">
                <span className="text-lg font-medium text-zinc-800">Total a pagar:</span>
                <span className="text-2xl font-bold text-amber-600">
                  {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(total)}
                </span>
              </div>
              <button onClick={handleFinalizarCompra} className="w-full sm:w-auto bg-green-700 text-white px-8 py-3 rounded-md hover:bg-green-600 transition font-medium text-lg shadow-sm">
                Finalizar Compra
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
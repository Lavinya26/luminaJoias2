export default function ProductCard({ produto }) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-zinc-200 overflow-hidden group">
      {/* Container da imagem com efeito de zoom no hover */}
      <div className="overflow-hidden h-64 bg-zinc-100">
        <img
          src={produto.imagem}
          alt={produto.nome}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      
      {/* Informações do produto */}
      <div className="p-4 flex flex-col items-center text-center">
        <h3 className="text-lg font-medium text-zinc-800">{produto.nome}</h3>
        <p className="text-amber-600 font-semibold mt-1">
          R$ {produto.preco.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
        </p>
        
        <button className="mt-4 w-full bg-zinc-800 text-white py-2 rounded-md hover:bg-zinc-700 transition duration-200">
          Adicionar ao Carrinho
        </button>
      </div>
    </div>
  );
}
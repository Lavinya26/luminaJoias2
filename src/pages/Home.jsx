import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="w-full flex flex-col min-h-screen ">
      
      {/* 1. SEÇÃO PRINCIPAL (Hero) */}
      <section className="bg-[#fcf7f2] py-16 px-6 lg:px-20 flex flex-col lg:flex-row items-center justify-between min-h-[75vh]">
        <div className="lg:w-1/2 max-w-2xl space-y-8">
          <h1 className="text-5xl lg:text-7xl font-serif text-zinc-900 leading-tight">
            Elegância em cada <span className="text-[#e87c1e] italic">detalhe.</span>
          </h1>
          <p className="text-lg text-zinc-600 leading-relaxed">
            Descubra nossa nova coleção de alianças, colares e anéis feitos para eternizar momentos inesquecíveis. O brilho que você e quem você ama merecem.
          </p>
          <div className="pt-4">
            <Link 
              to="/produtos" 
              className="inline-block bg-[#e87c1e] text-white px-10 py-4 rounded-md hover:bg-[#d66a15] transition-all font-medium shadow-lg hover:shadow-xl"
            >
              Ver Coleção Completa
            </Link>
          </div>
        </div>
        
        <div className="lg:w-1/2 mt-12 lg:mt-0 flex justify-center">
          <img 
            src="/imagens/aliancas-classic.png" 
            alt="Alianças Luminas" 
            className="w-80 h-[450px] object-cover rounded-t-full shadow-2xl border-4 border-white"
          />
        </div>
      </section>

      {/* 2. DESTAQUE EM PRETO (Benefícios) */}
      <section className="bg-zinc-900 text-white py-16 px-6 lg:px-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          <div className="space-y-4">
            <div className="w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center mx-auto text-2xl">💎</div>
            <h3 className="font-serif text-xl text-[#e87c1e]">Garantia Eterna</h3>
            <p className="text-zinc-400 text-sm max-w-xs mx-auto">Certificado de autenticidade e qualidade em todas as joias do catálogo.</p>
          </div>
          <div className="space-y-4">
            <div className="w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center mx-auto text-2xl">📦</div>
            <h3 className="font-serif text-xl text-[#e87c1e]">Frete Grátis</h3>
            <p className="text-zinc-400 text-sm max-w-xs mx-auto">Enviamos com segurança para todo o Brasil em compras acima de R$ 500.</p>
          </div>
          <div className="space-y-4">
            <div className="w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center mx-auto text-2xl">✨</div>
            <h3 className="font-serif text-xl text-[#e87c1e]">Atendimento VIP</h3>
            <p className="text-zinc-400 text-sm max-w-xs mx-auto">Nossos especialistas estão prontos para te ajudar a escolher a joia perfeita.</p>
          </div>
        </div>
      </section>

      {/* 3. SEÇÃO ADICIONADA: Novos Lançamentos (Fundo Branco) */}
      <section className="py-24 px-6 text-center bg-white border-t border-zinc-100">
        <h2 className="text-3xl md:text-4xl font-serif text-zinc-800 mb-6">Pronta para brilhar?</h2>
        <p className="text-zinc-500 mb-10 max-w-2xl mx-auto">
          Explore as categorias e encante-se com o design exclusivo da Lumina.
        </p>
        <Link 
          to="/lancamentos" 
          className="inline-block bg-[#e87c1e] text-white px-10 py-3 rounded-md hover:bg-[#d66a15] transition-all font-medium shadow-md hover:shadow-lg"
        >
          Novos Lançamentos
        </Link>
      </section>

    </div>
  );
}
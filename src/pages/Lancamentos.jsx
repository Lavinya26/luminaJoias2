import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function Lancamentos() {
  const novosProdutos = [
    { id: 1, src: "/imagens/colar-esmeralda.png", nome: "Coleção Gota de Esmeralda" },
    { id: 2, src: "/imagens/brincos-safira.png", nome: "Gota de Safira Intensa" },
    { id: 3, src: "/imagens/pulseira-riviera.png", nome: "Riviera Premium 18k" },
    { id: 4, src: "/imagens/anel-solitario-prata.png", nome: "Solitário Prata 925" },
    { id: 5, src: "/imagens/brincos-perolas.png", nome: "Cascata de Pérolas Clássica" },
  ];

  return (
    <div className="min-h-screen bg-white px-6 pb-12 pt-22">
      <div className="max-w-6xl mx-auto">
        
        <header className="text-center mb-16 space-y-3">
          <h1 className="text-4xl md:text-3xl font-serif text-zinc-900">
            Novos Lançamentos
          </h1>
          <p className="text-zinc-500 max-w-xl mx-auto">
            Peças exclusivas que acabaram de chegar em nossa vitrine. Design autoral e acabamento impecável Lumina.
          </p>
        </header>

        <div className="relative group shadow-2xl rounded-2xl overflow-hidden border border-zinc-100">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={0}
            slidesPerView={1}
            navigation={true}
            pagination={{ clickable: true }}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            className="h-[400px] md:h-[600px] w-full"
          >
            {novosProdutos.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="relative w-full h-full">
                  <img 
                    src={item.src} 
                    alt={item.nome}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-10 text-white">
                    <h3 className="text-3xl font-light font-serif tracking-wide">{item.nome}</h3>
                    <p className="text-sm opacity-80 mt-1">Lançamento Exclusivo Lumina Joias</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
          {novosProdutos.slice(1, 5).map(item => (
             <div key={item.id} className="bg-zinc-50 border p-4 rounded-lg text-center space-y-2">
                 <img src={item.src} alt={item.nome} className="w-full h-32 object-contain mx-auto" />
                 <p className="text-xs text-zinc-600 truncate">{item.nome}</p>
             </div>
          ))}
        </div>

      </div>
    </div>
  );
}
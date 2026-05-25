import { FaInstagram, FaTiktok, FaFacebook, FaYoutube, FaTwitter } from 'react-icons/fa';
import { FaCreditCard, FaBarcode } from 'react-icons/fa';
import { PiPixLogo } from 'react-icons/pi';

export default function Footer() {
  return (
    <footer className="bg-zinc-900 text-zinc-400 py-12 px-6 mt-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8">
        <div>
          <h3 className="text-white font-serif text-xl mb-4">LUMINA</h3>
          <p className="text-sm">Joias que eternizam momentos. Elegância e sofisticação em cada detalhe.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Sobre Nós</h4>
          <p className="text-sm mb-2">A Lumina Joias nasceu do desejo de criar peças únicas que celebram o amor e a vida.</p>
          <p className="text-sm">Trabalhamos com materiais nobres e design exclusivo para oferecer joias atemporais.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Contato</h4>
          <p className="text-sm">📞 (32) 98496-8167</p>
          <p className="text-sm">✉️ contato@luminajoias.com</p>
          <p className="text-sm">📍 Muriaé - MG</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Horário</h4>
          <p className="text-sm">Segunda a Sexta: 9h às 18h</p>
          <p className="text-sm">Sábado: 9h às 14h</p>
          <p className="text-sm">Domingo: Fechado</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Redes Sociais</h4>
          <div className="flex space-x-5">
            <a href="https://www.instagram.com/pandorabrasil/" target="_blank" rel="noopener noreferrer" className="text-2xl text-zinc-400 hover:text-[#e87c1e]"><FaInstagram /></a>
            <a href="https://www.tiktok.com/@pandorabrasil" target="_blank" rel="noopener noreferrer" className="text-2xl text-zinc-400 hover:text-[#e87c1e]"><FaTiktok /></a>
            <a href="https://www.facebook.com/PandoraBrasil" target="_blank" rel="noopener noreferrer" className="text-2xl text-zinc-400 hover:text-[#e87c1e]"><FaFacebook /></a>
            <a href="https://www.youtube.com/user/Pandora" target="_blank" rel="noopener noreferrer" className="text-2xl text-zinc-400 hover:text-[#e87c1e]"><FaYoutube /></a>
            <a href="https://twitter.com/pandora" target="_blank" rel="noopener noreferrer" className="text-2xl text-zinc-400 hover:text-[#e87c1e]"><FaTwitter /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-zinc-800 mt-8 pt-8">
        <h4 className="text-white font-semibold text-center mb-4">Formas de Pagamento</h4>
        <div className="flex flex-wrap justify-center gap-8 text-3xl text-zinc-400">
          <div className="flex flex-col items-center gap-1"><PiPixLogo className="text-4xl" /><span className="text-xs">Pix</span></div>
          <div className="flex flex-col items-center gap-1"><FaCreditCard /><span className="text-xs">Cartão de Crédito</span></div>
          <div className="flex flex-col items-center gap-1"><FaBarcode /><span className="text-xs">Boleto Bancário</span></div>
        </div>
        <p className="text-center text-xs text-zinc-500 mt-4">Até 12x sem juros no cartão | Pix com 10% de desconto</p>
      </div>
      <div className="text-center text-xs border-t border-zinc-800 pt-6 mt-6">
        &copy; 2026 Lumina Joias - Projeto desenvolvido para fins educacionais. Imagens utilizadas apenas para estudo.
      </div>
    </footer>
  );
}
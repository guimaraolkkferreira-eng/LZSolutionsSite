import { Mail, MessageCircle, Star } from 'lucide-react';

function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-gray-900 to-black border-t border-gray-800">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <h3 className="text-2xl font-bold text-white">LZ Solutions</h3>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Renovando o mundo dos games com soluções profissionais e inovadoras.
            </p>
            <div className="flex items-center gap-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-xl font-bold text-white">Nossos Serviços</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="hover:text-cyan-400 transition-colors cursor-pointer">
                Scripts MTA & FiveM
              </li>
              <li className="hover:text-cyan-400 transition-colors cursor-pointer">
                Bots Discord Personalizados
              </li>
              <li className="hover:text-cyan-400 transition-colors cursor-pointer">
                Otimização de Computadores
              </li>
              <li className="hover:text-cyan-400 transition-colors cursor-pointer">
                Modificações Free Fire
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-xl font-bold text-white">Entre em Contato</h4>
            <div className="space-y-4">
              <a
                href="mailto:lzstore85@gmail.com"
                className="flex items-center gap-3 text-gray-400 hover:text-cyan-400 transition-colors group"
              >
                <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center group-hover:bg-cyan-600 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <span>lzstore85@gmail.com</span>
              </a>
              <a
                href="#"
                className="flex items-center gap-3 text-gray-400 hover:text-cyan-400 transition-colors group"
              >
                <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center group-hover:bg-cyan-600 transition-colors">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <span>Discord: LZ Solutions</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-center md:text-left">
              © 2025 LZ Solutions. Todos os direitos reservados.
            </p>
            <p className="text-gray-500 text-sm text-center md:text-right">
              Fundado por <span className="text-cyan-400">Lukas</span> e{' '}
              <span className="text-cyan-400">Nathan</span>
            </p>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-blue-500/5 to-transparent pointer-events-none"></div>
    </footer>
  );
}

export default Footer;

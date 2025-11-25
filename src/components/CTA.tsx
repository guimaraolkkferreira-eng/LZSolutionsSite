import { ArrowRight, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';

function CTA() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
      </div>

      <div className="container mx-auto max-w-4xl relative z-10">
        <div className={`bg-gradient-to-r from-blue-600/40 to-cyan-600/40 backdrop-blur-xl rounded-3xl border border-cyan-500/30 p-12 md:p-16 transform transition-all duration-1000 ${
          mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-cyan-500/5 rounded-3xl"></div>

          <div className="relative z-10 text-center space-y-6">
            <div className="inline-flex items-center gap-2 bg-cyan-500/20 backdrop-blur-sm rounded-full px-6 py-2 border border-cyan-500/50 mb-4">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span className="text-cyan-400 font-semibold text-sm">Oferta Limitada</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Pronto para <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">transformar</span> seu projeto?
            </h2>

            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto">
              Faça parte de mais de 150+ clientes satisfeitos que já confiam na LZ Solutions para suas soluções profissionais.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
              <a
                href="https://discord.gg/DahJn7RJQh"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full text-white font-bold text-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/50 hover:scale-105 inline-flex items-center justify-center gap-2"
              >
                <span>Comece Agora</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="mailto:lzstore85@gmail.com"
                className="px-8 py-4 bg-transparent border-2 border-cyan-500/50 rounded-full text-cyan-400 font-bold text-lg hover:border-cyan-400 hover:bg-cyan-500/10 transition-all duration-300 inline-flex items-center justify-center gap-2"
              >
                Entre em Contato
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTA;

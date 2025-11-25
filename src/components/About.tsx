import { Users, Target, Rocket } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 px-6 relative overflow-hidden" ref={sectionRef}>
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-4">
            Nossa História
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className={`group bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20 hover:-translate-y-2 transform ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'
          }`} style={{ transitionDelay: '200ms' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-white group-hover:text-cyan-400 transition-colors">Os Fundadores</h3>
              </div>
              <p className="text-gray-300 text-lg leading-relaxed">
                A <span className="text-cyan-400 font-semibold">LZ Solutions</span> foi fundada por{' '}
                <span className="text-blue-400 font-semibold">Lukas</span> e{' '}
                <span className="text-blue-400 font-semibold">Nathan</span>, dois visionários
                apaixonados por tecnologia e gaming. Juntos, eles uniram suas expertises para
                criar uma empresa que transformaria o mercado de serviços para games.
              </p>
            </div>
          </div>

          <div className={`group bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20 hover:-translate-y-2 transform ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'
          }`} style={{ transitionDelay: '400ms' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-teal-500 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300 shadow-lg">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-white group-hover:text-cyan-400 transition-colors">Nossa Missão</h3>
              </div>
              <p className="text-gray-300 text-lg leading-relaxed">
                Renovar o mundo dos games através de soluções inovadoras e tecnologia de ponta.
                Nosso compromisso é entregar serviços de excelência que superem as expectativas
                dos nossos clientes e elevem seus projetos a um novo patamar.
              </p>
            </div>
          </div>
        </div>

        <div className={`group bg-gradient-to-r from-blue-600/30 to-cyan-600/30 backdrop-blur-xl rounded-2xl p-12 border border-blue-500/30 relative overflow-hidden transform transition-all duration-700 ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`} style={{ transitionDelay: '600ms' }}>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-cyan-500/5"></div>
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500"></div>
          <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-cyan-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500"></div>

          <div className="relative z-10">
            <div className="flex items-center justify-center gap-4 mb-6">
              <Rocket className="w-12 h-12 text-cyan-400 group-hover:translate-y-1 group-hover:scale-110 transition-all duration-300" />
              <h3 className="text-4xl font-bold text-white">Nossa Visão</h3>
            </div>
            <p className="text-gray-200 text-xl text-center leading-relaxed max-w-4xl mx-auto">
              Ser reconhecida como a <span className="text-cyan-400 font-bold">líder absoluta</span> em
              soluções profissionais para gaming, oferecendo serviços personalizados de altíssima qualidade
              que impulsionam o sucesso de servidores, comunidades e projetos ao redor do mundo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

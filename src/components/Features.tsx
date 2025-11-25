import { Shield, Clock, Headphones, Sparkles, Rocket, Lock } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface FeatureProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  gradient: string;
  index: number;
}

function FeatureCard({ icon, title, description, gradient, index }: FeatureProps) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 100);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={cardRef}
      className={`transform transition-all duration-700 ${
        isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
      }`}
    >
      <div className="group relative bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20 h-full">
        <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl" style={{ background: gradient }}></div>

        <div className="relative z-10 flex flex-col items-center text-center space-y-4">
          <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
            {icon}
          </div>

          <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
            {title}
          </h3>

          <p className="text-gray-300 leading-relaxed">
            {description}
          </p>
        </div>

        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500"></div>
      </div>
    </div>
  );
}

function Features() {
  const features = [
    {
      icon: <Shield className="w-10 h-10 text-white" />,
      title: "100% Seguro",
      description: "Todos os nossos produtos são testados e garantem máxima segurança para você e seus projetos.",
      gradient: "from-green-600 to-emerald-500"
    },
    {
      icon: <Clock className="w-10 h-10 text-white" />,
      title: "Entrega Rápida",
      description: "Projetos entregues no prazo acordado, com agilidade e qualidade incomparável.",
      gradient: "from-blue-600 to-blue-500"
    },
    {
      icon: <Headphones className="w-10 h-10 text-white" />,
      title: "Suporte 24/7",
      description: "Equipe disponível a qualquer momento para tirar dúvidas e resolver problemas.",
      gradient: "from-cyan-600 to-cyan-500"
    },
    {
      icon: <Sparkles className="w-10 h-10 text-white" />,
      title: "Qualidade Premium",
      description: "Produtos desenvolvidos com as melhores práticas e tecnologias do mercado.",
      gradient: "from-purple-600 to-purple-500"
    },
    {
      icon: <Rocket className="w-10 h-10 text-white" />,
      title: "Alto Desempenho",
      description: "Scripts e sistemas otimizados para máxima performance e zero lag.",
      gradient: "from-orange-600 to-orange-500"
    },
    {
      icon: <Lock className="w-10 h-10 text-white" />,
      title: "Anti-Ban Garantido",
      description: "Tecnologia avançada de proteção para você usar sem preocupações.",
      gradient: "from-red-600 to-red-500"
    }
  ];

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-4">
            Por Que Escolher a LZ Solutions?
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full mb-6"></div>
          <p className="text-gray-300 text-xl max-w-3xl mx-auto">
            Somos a escolha número 1 de quem busca{' '}
            <span className="text-cyan-400 font-semibold">excelência e profissionalismo</span>
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;

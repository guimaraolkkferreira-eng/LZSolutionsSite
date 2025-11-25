import { Code2, Gamepad2, Bot, Zap } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface ProjectProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  tags: string[];
  gradient: string;
  index: number;
}

function ProjectCard({ icon, title, description, tags, gradient, index }: ProjectProps) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 150);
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
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
      }`}
    >
      <div className="group relative bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20 h-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl" style={{ background: gradient }}></div>

        <div className="absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full blur-3xl" style={{ background: gradient }}></div>

        <div className="relative z-10 space-y-4">
          <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300 shadow-lg`}>
            {icon}
          </div>

          <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
            {title}
          </h3>

          <p className="text-gray-300 leading-relaxed">
            {description}
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {tags.map((tag, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full text-xs font-semibold text-white"
                style={{ background: `linear-gradient(135deg, ${gradient.includes('from') ? 'var(--tw-gradient-from)' : 'currentColor'}, currentColor)` }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Portfolio() {
  const projects = [
    {
      icon: <Code2 className="w-8 h-8 text-white" />,
      title: "Scripts MTA & FiveM",
      description: "Sistemas completos e otimizados para seus servidores. Código limpo, seguro e com suporte técnico.",
      tags: ["MTA", "FiveM", "Lua"],
      gradient: "from-blue-600 to-blue-500"
    },
    {
      icon: <Bot className="w-8 h-8 text-white" />,
      title: "Bots Discord Premium",
      description: "Bots personalizados e profissionais com funcionalidades avançadas. Integração perfeita com seu servidor.",
      tags: ["Discord", "Bot", "API"],
      gradient: "from-cyan-600 to-cyan-500"
    },
    {
      icon: <Gamepad2 className="w-8 h-8 text-white" />,
      title: "Otimização de Games",
      description: "Melhor performance no seu PC. FPS estável, zero lag e máxima fluidez em qualquer jogo.",
      tags: ["Performance", "Gaming", "Tweaks"],
      gradient: "from-teal-600 to-teal-500"
    },
    {
      icon: <Zap className="w-8 h-8 text-white" />,
      title: "Modificações Free Fire",
      description: "Ferramentas seguras e funcionais para melhorar sua experiência. Proteção total garantida.",
      tags: ["Free Fire", "Seguro", "Anti-Ban"],
      gradient: "from-orange-600 to-orange-500"
    }
  ];

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-4">
            Nossos Principais Serviços
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full mb-6"></div>
          <p className="text-gray-300 text-xl max-w-3xl mx-auto">
            Soluções profissionais e inovadoras para todos os seus projetos
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Portfolio;

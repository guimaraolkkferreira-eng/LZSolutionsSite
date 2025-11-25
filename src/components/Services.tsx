import { Gamepad2, Bot, Zap, Flame, CheckCircle2 } from 'lucide-react';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  gradient: string;
}

function ServiceCard({ icon, title, description, features, gradient }: ServiceCardProps) {
  return (
    <div className="group relative bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20 hover:-translate-y-2">
      <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl" style={{ background: gradient }}></div>

      <div className="relative z-10">
        <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
          {icon}
        </div>

        <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors duration-300">
          {title}
        </h3>

        <p className="text-gray-300 text-lg mb-6 leading-relaxed">
          {description}
        </p>

        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3 text-gray-300">
              <CheckCircle2 className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-0.5" />
              <span className="text-base">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Services() {
  const services = [
    {
      icon: <Gamepad2 className="w-10 h-10 text-white" />,
      title: "MTA & FiveM",
      description: "Serviços avançados e profissionais para seus servidores de roleplay.",
      features: [
        "Scripts personalizados e exclusivos",
        "Spoofers e cheats exclusivos profissionais",
        "Sistemas completos sob demanda",
        "Suporte técnico especializado 24/7",
        "Integração com banco de dados",
        "Otimização de performance"
      ],
      gradient: "from-blue-600 to-blue-500"
    },
    {
      icon: <Bot className="w-10 h-10 text-white" />,
      title: "Bots Discord",
      description: "Criação de bots exclusivos para Discord, já hospedados e prontos para uso.",
      features: [
        "100% personalizado sob demanda",
        "Hospedagem inclusa 24/7",
        "Comandos personalizados",
        "Sistemas de moderação avançados",
        "Integrações com APIs externas"
      ],
      gradient: "from-cyan-600 to-cyan-500"
    },
    {
      icon: <Zap className="w-10 h-10 text-white" />,
      title: "Otimização de PCs",
      description: "As melhores otimizações do mercado para máxima performance em games.",
      features: [
        "Análise completa do sistema",
        "Otimização de Windows",
        "Configuração de drivers",
        "Tweaks para gaming",
        "Suporte pós-otimização"
      ],
      gradient: "from-teal-600 to-teal-500"
    },
    {
      icon: <Flame className="w-10 h-10 text-white" />,
      title: "Free Fire",
      description: "Cheats e modificações exclusivas de altíssima qualidade para Free Fire.",
      features: [
        "Cheats exclusivos profissionais",
        "Mods premium personalizados",
        "Melhorias visuais e de gameplay",
        "Instalação facilitada e segura",
        "Suporte técnico dedicado",
        "Atualizações regulares"
      ],
      gradient: "from-orange-600 to-orange-500"
    }
  ];

  return (
    <section className="py-24 px-6 relative">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-4">
            Nossos Serviços
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full mb-6"></div>
          <p className="text-gray-300 text-xl max-w-3xl mx-auto">
            Oferecemos soluções completas desenvolvidas por uma{' '}
            <span className="text-cyan-400 font-semibold">equipe profissional</span>,
            entregando qualidade e excelência em cada projeto.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>

        <div className="mt-16 space-y-8">
          <div className="text-center">
            <div className="inline-block bg-gradient-to-r from-blue-600/20 to-cyan-600/20 backdrop-blur-sm rounded-2xl p-8 border border-cyan-500/30">
              <p className="text-2xl text-gray-200 font-semibold mb-2">
                Todos os serviços são <span className="text-cyan-400">100% sob demanda</span>
              </p>
              <p className="text-gray-300 text-lg">
                Desenvolvidos por uma equipe profissional dedicada ao seu sucesso
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-red-600/20 to-red-900/20 backdrop-blur-sm rounded-xl p-6 border border-red-500/30 hover:border-red-500/60 transition-all duration-300">
              <h4 className="text-xl font-bold text-red-400 mb-3">Exclusivos MTA & FiveM</h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                Spoofers e cheats profissionais que garantem vantagem competitiva com máxima segurança e detecção zero.
              </p>
            </div>

            <div className="bg-gradient-to-br from-orange-600/20 to-orange-900/20 backdrop-blur-sm rounded-xl p-6 border border-orange-500/30 hover:border-orange-500/60 transition-all duration-300">
              <h4 className="text-xl font-bold text-orange-400 mb-3">Cheats Free Fire Premium</h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                Cheats exclusivos que transformam sua experiência no jogo com recursos avançados e sem riscos.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;

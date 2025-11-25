import { Quote, Star } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface Testimonial {
  name: string;
  role: string;
  content: string;
  image: string;
  rating: number;
}

function TestimonialCard({ testimonial, index }: { testimonial: Testimonial; index: number }) {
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
      <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20 hover:-translate-y-2 h-full relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                {testimonial.name.charAt(0)}
              </div>
              <div>
                <h4 className="text-xl font-bold text-white">{testimonial.name}</h4>
                <p className="text-cyan-400 text-sm">{testimonial.role}</p>
              </div>
            </div>
            <Quote className="w-10 h-10 text-cyan-500/30" />
          </div>

          <div className="flex items-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
            ))}
          </div>

          <p className="text-gray-300 leading-relaxed text-lg italic">
            "{testimonial.content}"
          </p>
        </div>
      </div>
    </div>
  );
}

function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      name: "Ricardo Silva",
      role: "Dono de Servidor MTA",
      content: "A LZ Solutions transformou completamente meu servidor! Os scripts são incríveis e super otimizados. Ficou exatamente do jeito que queria!",
      image: "",
      rating: 5
    },
    {
      name: "Mariana Costa",
      role: "Administradora FiveM",
      content: "Melhor investimento que fiz! O bot do Discord ficou perfeito, exatamente como eu queria. A equipe é super profissional!",
      image: "",
      rating: 5
    },
    {
      name: "Felipe Augusto",
      role: "Jogador Profissional",
      content: "Depois da otimização que fizeram no meu PC, meu desempenho nos games melhorou muito! Sensacional, recomendo demais!",
      image: "",
      rating: 5
    }
  ];

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent"></div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-4">
            O Que Nossos Clientes Dizem
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full mb-6"></div>
          <p className="text-gray-300 text-xl max-w-3xl mx-auto">
            Mais de <span className="text-cyan-400 font-bold">150+ clientes satisfeitos</span> em todo o Brasil
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} index={index} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-sm rounded-full px-8 py-4 border border-yellow-500/30">
            <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
            <span className="text-2xl font-bold text-white">5.0</span>
            <span className="text-gray-300">de avaliação média</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;

import { Users, Code, Award, TrendingUp } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface StatItemProps {
  icon: React.ReactNode;
  value: number;
  label: string;
  suffix?: string;
  gradient: string;
}

function StatItem({ icon, value, label, suffix = '', gradient }: StatItemProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const itemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (itemRef.current) {
      observer.observe(itemRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isVisible, value]);

  return (
    <div
      ref={itemRef}
      className="relative group"
    >
      <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20 hover:-translate-y-2">
        <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl" style={{ background: gradient }}></div>

        <div className="relative z-10 flex flex-col items-center text-center space-y-4">
          <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
            {icon}
          </div>

          <div>
            <div className="text-5xl font-bold text-white mb-2">
              {count}{suffix}
            </div>
            <div className="text-gray-400 text-lg">{label}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stats() {
  return (
    <section className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-cyan-500/10 to-teal-500/10"></div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-4">
            Números Que Falam Por Si
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <StatItem
            icon={<Users className="w-8 h-8 text-white" />}
            value={150}
            suffix="+"
            label="Clientes Satisfeitos"
            gradient="from-blue-600 to-blue-500"
          />
          <StatItem
            icon={<Code className="w-8 h-8 text-white" />}
            value={380}
            suffix="+"
            label="Projetos Entregues"
            gradient="from-cyan-600 to-cyan-500"
          />
          <StatItem
            icon={<Award className="w-8 h-8 text-white" />}
            value={100}
            suffix="%"
            label="Taxa de Satisfação"
            gradient="from-teal-600 to-teal-500"
          />
          <StatItem
            icon={<TrendingUp className="w-8 h-8 text-white" />}
            value={95}
            suffix="%"
            label="Clientes Recorrentes"
            gradient="from-green-600 to-green-500"
          />
        </div>
      </div>
    </section>
  );
}

export default Stats;

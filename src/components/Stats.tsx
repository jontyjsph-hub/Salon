import { useEffect, useState, useRef } from 'react';
import { Users, Award, Star, Clock } from 'lucide-react';

const stats = [
  { icon: Users, value: 5000, label: 'Happy Clients', suffix: '+' },
  { icon: Award, value: 15, label: 'Years Experience', suffix: '+' },
  { icon: Star, value: 50, label: 'Expert Stylists', suffix: '+' },
  { icon: Clock, value: 10000, label: 'Services Completed', suffix: '+' },
];

function Counter({ end, duration = 2000, suffix = '' }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number | null = null;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);

      setCount(Math.floor(progress * end));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);

  return (
    <div ref={ref} className="text-5xl font-bold text-amber-600">
      {count.toLocaleString()}{suffix}
    </div>
  );
}

export default function Stats() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="bg-amber-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon size={36} />
              </div>
              <Counter end={stat.value} suffix={stat.suffix} />
              <p className="text-gray-300 text-lg mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

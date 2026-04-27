import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Layout, FileText, RefreshCw, TrendingUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Layout,
    name: 'Web Design + Development',
    description:
      'End-to-end websites from design to deployment. For businesses that need a complete digital presence that looks professional and converts visitors into inquiries.',
  },
  {
    icon: FileText,
    name: 'Landing Pages',
    description:
      'Fast, focused, high-converting single pages. Perfect for product launches, service promotions, or ad campaigns that need to turn clicks into customers.',
  },
  {
    icon: RefreshCw,
    name: 'Website Redesign',
    description:
      'Your current site looks outdated and is losing customers. I transform it into a modern, fast, trust-building experience that matches where your business is today.',
  },
  {
    icon: TrendingUp,
    name: 'SEO \u0026 Performance',
    description:
      'Speed optimization, search ranking improvements, and technical SEO. Because the best website is worthless if no one can find it.',
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.7,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });

      cardsRef.current.forEach((card, i) => {
        if (card) {
          gsap.from(card, {
            opacity: 0,
            y: 30,
            duration: 0.7,
            delay: i * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="bg-[#0A0A0B] py-24 md:py-[120px]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div ref={headerRef}>
          <span className="section-label">SERVICES</span>
          <h2 className="font-display font-bold text-3xl md:text-[40px] text-[#F5F5F5] leading-[1.2] tracking-[-0.02em] mt-3">
            What I can do for you
          </h2>
          <p className="text-lg text-[#A1A1AA] mt-3 max-w-[520px]">
            Every project is scoped individually. Let&apos;s discuss what you need.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-12 md:mt-16">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={service.name}
                ref={(el) => { cardsRef.current[i] = el; }}
                className="group bg-[#141416] border border-[#27272A] rounded-xl p-8 hover:border-[#D94F4F] hover:-translate-y-1 hover:shadow-card transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-[rgba(217,79,79,0.08)] flex items-center justify-center">
                  <Icon size={24} className="text-[#D94F4F]" />
                </div>
                <h3 className="font-display font-bold text-xl text-[#F5F5F5] mt-5">
                  {service.name}
                </h3>
                <p className="text-[15px] text-[#A1A1AA] leading-relaxed mt-3">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

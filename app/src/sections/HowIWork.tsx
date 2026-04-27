import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: '01',
    title: 'Discovery Call',
    description:
      'We jump on a call. I learn about your business, your goals, and what your current site is missing. No pitch — just understanding.',
  },
  {
    number: '02',
    title: 'Design \u0026 Build',
    description:
      "I create your design in Figma, then build it with clean, fast code. You'll see progress at every stage. No surprises.",
  },
  {
    number: '03',
    title: 'Launch \u0026 Support',
    description:
      'Your site goes live. I handle the hosting setup, domain config, and SEO basics. Two weeks of post-launch support included.',
  },
];

export default function HowIWork() {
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
            delay: i * 0.15,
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
    <section id="process" ref={sectionRef} className="bg-[#141416] py-24 md:py-[120px]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div ref={headerRef}>
          <span className="section-label">HOW I WORK</span>
          <h2 className="font-display font-bold text-3xl md:text-[40px] text-[#F5F5F5] leading-[1.2] tracking-[-0.02em] mt-3">
            From first message to live site
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-12 md:mt-16">
          {steps.map((step, i) => (
            <div
              key={step.number}
              ref={(el) => { cardsRef.current[i] = el; }}
              className="bg-[#0A0A0B] border border-[#27272A] rounded-xl p-8 hover:border-[#3F3F46] transition-colors duration-300"
            >
              <span className="font-display font-bold text-6xl md:text-[64px] text-[#D94F4F] opacity-20 leading-none">
                {step.number}
              </span>
              <h3 className="font-display font-bold text-xl text-[#F5F5F5] mt-4">
                {step.title}
              </h3>
              <p className="text-[15px] text-[#A1A1AA] leading-relaxed mt-3">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

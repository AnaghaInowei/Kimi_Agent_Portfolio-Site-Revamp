import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Linkedin, Github, Twitter, ChevronDown } from 'lucide-react';
import inoweiImg from '../assets/images/inowei.png';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const socialRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.to(labelRef.current, { opacity: 1, y: 0, duration: 0.6 })
        .to(headlineRef.current, { opacity: 1, y: 0, duration: 0.8 }, 0.15)
        .to(subRef.current, { opacity: 1, y: 0, duration: 0.6 }, 0.3)
        .to(ctaRef.current, { opacity: 1, y: 0, duration: 0.6 }, 0.45)
        .to(socialRef.current, { opacity: 1, duration: 0.4 }, 0.6)
        .to(imageRef.current, { opacity: 1, scale: 1, duration: 1, ease: 'power2.out' }, 0.2);
    }, sectionRef);

    // Scroll indicator fade
    const onScroll = () => {
      if (scrollRef.current) {
        scrollRef.current.style.opacity = Math.max(0, 1 - window.scrollY / 100).toString();
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      ctx.revert();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleBookCall = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleViewWork = () => {
    const el = document.getElementById('work');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center pt-[72px] overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 80% 50% at 20% 50%, rgba(217,79,79,0.08), transparent 70%), #0A0A0B',
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6 w-full py-12 md:py-0">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-8">
          {/* Text Column */}
          <div className="flex-1 lg:max-w-[55%]">
            <span
              ref={labelRef}
              className="section-label opacity-0 translate-y-5 inline-block"
            >
              WEB DESIGN & DEVELOPMENT
            </span>

            <h1
              ref={headlineRef}
              className="font-display font-bold text-4xl md:text-5xl lg:text-[56px] leading-[1.1] tracking-[-0.03em] text-[#F5F5F5] mt-4 opacity-0 translate-y-8"
            >
              I build websites that make service businesses{' '}
              <span className="text-[#D94F4F]">look as credible online</span> as they are in real life
            </h1>

            <p
              ref={subRef}
              className="text-lg text-[#A1A1AA] mt-6 max-w-[480px] leading-relaxed opacity-0 translate-y-5"
            >
              I design and build trust-building websites for service businesses, helping them look as credible online as they are in real life.
            </p>

            <div
              ref={ctaRef}
              className="flex flex-wrap gap-4 mt-8 opacity-0 translate-y-5"
            >
              <button onClick={handleBookCall} className="btn-primary">
                Book a Call
              </button>
              <button onClick={handleViewWork} className="btn-secondary">
                View My Work
              </button>
            </div>

            <div ref={socialRef} className="flex items-center gap-5 mt-8 opacity-0">
              <a
                href="https://www.linkedin.com/in/david-anagha"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#71717A] hover:text-[#F5F5F5] transition-colors duration-150"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://www.x.com/InoweiAnagha"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#71717A] hover:text-[#F5F5F5] transition-colors duration-150"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://github.com/inoweianagha"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#71717A] hover:text-[#F5F5F5] transition-colors duration-150"
              >
                <Github size={20} />
              </a>
            </div>
          </div>

          {/* Image Column */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <div
              ref={imageRef}
              className="relative opacity-0 scale-95"
            >
              <div
                className="rounded-2xl overflow-hidden border border-[#27272A]"
                style={{ boxShadow: '0 0 60px rgba(217,79,79,0.15)' }}
              >
                <img
                  src={inoweiImg}
                  alt="Inowei David Anagha"
                  className="w-[280px] md:w-[340px] lg:w-[380px] h-[250px]  md:h-auto lg:h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-opacity"
      >
        <span className="text-xs text-[#71717A]">Scroll</span>
        <ChevronDown size={20} className="text-[#71717A] animate-bounce-subtle" />
      </div>
    </section>
  );
}

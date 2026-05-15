import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SocialProof() {
  const sectionRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const clientRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(quoteRef.current, {
        opacity: 0,
        duration: 0.4,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });

      gsap.from(textRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.8,
        delay: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });

      gsap.from(dividerRef.current, {
        scaleX: 0,
        duration: 0.5,
        delay: 0.3,
        transformOrigin: 'center',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });

      gsap.from(clientRef.current, {
        opacity: 0,
        y: 10,
        duration: 0.5,
        delay: 0.5,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#141416] py-20 md:py-24 mt-12">
      <div className="max-w-[800px] mx-auto px-6 text-center">
        <div ref={quoteRef} className="text-[80px] font-display font-bold text-[#D94F4F] opacity-30 leading-none">
          &ldquo;
        </div>
        <p
          ref={textRef}
          className="font-display text-xl md:text-2xl text-[#F5F5F5] italic leading-[1.4] -mt-6"
        >
          Thank you so much, Mr Inowei Anagha, for the website it&apos;s a
          professional one. The best of it&apos;s kind. Myself and the company
          appreciate your endless effort in putting all of it together.
          You&apos;re highly appreciated.
        </p>

        <div
          ref={dividerRef}
          className="w-10 h-0.5 bg-[#D94F4F] mx-auto my-6"
        />

        <div ref={clientRef}>
          <p className="font-semibold text-base text-[#F5F5F5]">
            Mr Udeme Sunday
          </p>
          <p className="font-semibold text-base text-[#F5F5F5]">
            Udemeility Electrical Services
          </p>
          <p className="text-sm text-[#A1A1AA] mt-1">Port Harcourt, Nigeria</p>
        </div>
      </div>
    </section>
  );
}

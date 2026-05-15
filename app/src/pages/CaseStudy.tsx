import { useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ExternalLink, CheckCircle2 } from 'lucide-react';
import { caseStudies } from '../data/caseStudies';

gsap.registerPlugin(ScrollTrigger);

export default function CaseStudy() {
  const { slug } = useParams<{ slug: string }>();
  const study = caseStudies.find((s) => s.slug === slug);

  const heroRef = useRef<HTMLDivElement>(null);
  const problemRef = useRef<HTMLDivElement>(null);
  const solutionRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    if (!study) return;

    const ctx = gsap.context(() => {
      // Hero animation
      gsap.from('.cs-hero-title', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: 'power3.out',
      });
      gsap.from('.cs-hero-tagline', {
        opacity: 0,
        y: 30,
        duration: 0.7,
        delay: 0.15,
        ease: 'power3.out',
      });
      gsap.from('.cs-hero-meta', {
        opacity: 0,
        y: 20,
        duration: 0.6,
        delay: 0.3,
        ease: 'power3.out',
      });
      gsap.from('.cs-hero-image', {
        opacity: 0,
        scale: 0.95,
        duration: 1,
        delay: 0.2,
        ease: 'power2.out',
      });

      // Section animations
      [problemRef, solutionRef, resultRef].forEach((ref) => {
        if (!ref.current) return;
        gsap.from(ref.current.querySelector('.cs-section-title'), {
          opacity: 0,
          y: 30,
          duration: 0.7,
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        });
        gsap.from(ref.current.querySelector('.cs-section-body'), {
          opacity: 0,
          y: 25,
          duration: 0.7,
          delay: 0.1,
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        });

        // Animate list items
        const items = ref.current.querySelectorAll('.cs-list-item');
        items.forEach((item, i) => {
          gsap.from(item, {
            opacity: 0,
            x: -20,
            duration: 0.5,
            delay: 0.2 + i * 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 75%',
              toggleActions: 'play none none none',
            },
          });
        });

        // Animate metric cards
        const metrics = ref.current.querySelectorAll('.cs-metric');
        metrics.forEach((metric, i) => {
          gsap.from(metric, {
            opacity: 0,
            y: 20,
            scale: 0.95,
            duration: 0.5,
            delay: 0.3 + i * 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 70%',
              toggleActions: 'play none none none',
            },
          });
        });
      });
    });

    return () => ctx.revert();
  }, [study]);

  if (!study) {
    return (
      <div className="min-h-screen bg-[#0A0A0B] flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display font-bold text-3xl text-[#F5F5F5]">
            Case study not found
          </h1>
          <Link
            to="/"
            className="text-[#D94F4F] hover:underline mt-4 inline-flex items-center gap-2"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0A0A0B] min-h-screen">
      {/* Sticky back nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0B]/80 backdrop-blur-md border-b border-[#27272A]">
        <div className="max-w-[900px] mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            to="/"
            className="text-sm text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors inline-flex items-center gap-2"
          >
            <ArrowLeft size={16} />
            Back
          </Link>
          <a
            href={study.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-[#D94F4F] hover:underline inline-flex items-center gap-1.5"
          >
            <ExternalLink size={14} />
            View Live Site
          </a>
        </div>
      </nav>

      {/* Hero */}
      <header ref={heroRef} className="pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="max-w-[900px] mx-auto px-6">
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6 cs-hero-meta">
            {study.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[11px] font-medium px-2.5 py-1 rounded-md bg-[rgba(217,79,79,0.08)] border border-[#27272A] text-[#A1A1AA]"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-[56px] leading-[1.1] tracking-[-0.03em] text-[#F5F5F5] cs-hero-title">
            {study.name}
          </h1>
          <p className="text-lg md:text-xl text-[#A1A1AA] mt-4 max-w-[640px] leading-relaxed cs-hero-tagline">
            {study.tagline}
          </p>

          {/* Meta row */}
          <div className="flex flex-wrap gap-x-8 gap-y-3 mt-8 cs-hero-meta">
            <MetaItem label="Client" value={study.client} />
            <MetaItem label="Industry" value={study.industry} />
            <MetaItem label="Location" value={study.location} />
          </div>

          {/* Hero image */}
          <div className="mt-12 md:mt-16 cs-hero-image rounded-xl overflow-hidden border border-[#27272A]">
            <img
              src={study.heroImage}
              alt={study.name}
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </header>

      {/* Problem */}
      <section ref={problemRef} className="py-16 md:py-24 bg-[#141416]">
        <div className="max-w-[900px] mx-auto px-6">
          <span className="section-label cs-section-title">THE PROBLEM</span>
          <h2 className="font-display font-bold text-3xl md:text-[40px] text-[#F5F5F5] leading-[1.2] tracking-[-0.02em] mt-3 cs-section-title">
            {study.problem.title}
          </h2>
          <p className="text-lg text-[#A1A1AA] mt-4 leading-relaxed max-w-[700px] cs-section-body">
            {study.problem.description}
          </p>
          <ul className="mt-8 space-y-4">
            {study.problem.painPoints.map((point, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-[#A1A1AA] cs-list-item"
              >
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-[#D94F4F] shrink-0" />
                <span className="text-[15px] leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Solution */}
      <section ref={solutionRef} className="py-16 md:py-24 bg-[#0A0A0B]">
        <div className="max-w-[900px] mx-auto px-6">
          <span className="section-label cs-section-title">THE SOLUTION</span>
          <h2 className="font-display font-bold text-3xl md:text-[40px] text-[#F5F5F5] leading-[1.2] tracking-[-0.02em] mt-3 cs-section-title">
            {study.solution.title}
          </h2>
          <p className="text-lg text-[#A1A1AA] mt-4 leading-relaxed max-w-[700px] cs-section-body">
            {study.solution.description}
          </p>
          <div className="mt-8 space-y-4">
            {study.solution.highlights.map((highlight, i) => (
              <div
                key={i}
                className="flex items-start gap-3 cs-list-item"
              >
                <CheckCircle2
                  size={18}
                  className="text-[#10B981] mt-0.5 shrink-0"
                />
                <span className="text-[15px] text-[#F5F5F5] leading-relaxed">
                  {highlight}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Result */}
      <section ref={resultRef} className="py-16 md:py-24 bg-[#141416]">
        <div className="max-w-[900px] mx-auto px-6">
          <span className="section-label cs-section-title">THE RESULT</span>
          <h2 className="font-display font-bold text-3xl md:text-[40px] text-[#F5F5F5] leading-[1.2] tracking-[-0.02em] mt-3 cs-section-title">
            {study.result.title}
          </h2>
          <p className="text-lg text-[#A1A1AA] mt-4 leading-relaxed max-w-[700px] cs-section-body">
            {study.result.description}
          </p>

          {/* Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
            {study.result.metrics.map((metric, i) => (
              <div
                key={i}
                className="bg-[#0A0A0B] border border-[#27272A] rounded-xl p-5 text-center cs-metric"
              >
                <div className="font-display font-bold text-2xl md:text-3xl text-[#D94F4F]">
                  {metric.value}
                </div>
                <div className="text-xs text-[#71717A] mt-1 uppercase tracking-wider">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          {study.result.testimonial && (
            <div className="mt-12 bg-[#0A0A0B] border border-[#27272A] rounded-xl p-8 md:p-10">
              <div className="text-[48px] font-display font-bold text-[#D94F4F] opacity-30 leading-none -mb-4">
                &ldquo;
              </div>
              <p className="font-display text-lg md:text-xl text-[#F5F5F5] italic leading-[1.5]">
                {study.result.testimonial.quote}
              </p>
              <div className="w-8 h-0.5 bg-[#D94F4F] mt-6 mb-4" />
              <p className="font-semibold text-sm text-[#F5F5F5]">
                {study.result.testimonial.author}
              </p>
              <p className="text-xs text-[#71717A] mt-0.5">
                {study.result.testimonial.role}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-[#0A0A0B] border-t border-[#27272A]">
        <div className="max-w-[900px] mx-auto px-6 text-center">
          <h2 className="font-display font-bold text-3xl md:text-[40px] text-[#F5F5F5] leading-[1.2] tracking-[-0.02em]">
            Like what you see?
          </h2>
          <p className="text-lg text-[#A1A1AA] mt-4 max-w-[480px] mx-auto">
            Let&apos;s talk about how I can help your business look as credible online as it is in real life.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link to="/#contact" className="btn-primary">
              Get in Touch
            </Link>
            <Link to="/#work" className="btn-secondary">
              View More Work
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="text-xs text-[#71717A] uppercase tracking-wider">
        {label}
      </span>
      <p className="text-sm text-[#F5F5F5] font-medium mt-0.5">{value}</p>
    </div>
  );
}
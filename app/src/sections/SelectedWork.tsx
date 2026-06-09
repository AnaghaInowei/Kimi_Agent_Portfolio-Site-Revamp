import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, ArrowRight } from 'lucide-react';
import udemeilityImg from '../assets/images/project-udemeility.webp';
import okikeImg from '../assets/images/project-okike.webp';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  name: string;
  slug: string;
  description: string;
  result: string;
  tags: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  fullWidth?: boolean;
}

const projects: Project[] = [
  {
    name: 'Udemeility Electrical',
    slug: 'udemility-electrical',
    description:
      'Udemelity needed a site that did not look like every other electrical contractor. I built a trust-focused experience that sets them apart.',
    result: "'Professional one, the best of its kind' — client feedback",
    tags: ['Tailwind CSS', 'HTML'],
    image: udemeilityImg,
    liveUrl: 'https://udemility-site.vercel.app',
    fullWidth: true,
  },
  {
    name: 'Okike PLC',
    slug: 'okike-plc',
    description:
      'A premium multi-page site for a Port Harcourt architectural firm. The brief: make it feel as refined as their interior work. Scroll-triggered animations guide visitors through services, portfolio, and process — building trust at every scroll.',
    result: 'Modern website for an architectural firm that reflects their brand and helps them connect with clients.',
    tags: ['React', 'Tailwind CSS', 'Framer Motion'],
    image: okikeImg,
    liveUrl: 'https://my-project-okike.netlify.app/',
  },
];

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group card-surface overflow-hidden">
      {/* Image */}
      <Link to={`/case-study/${project.slug}`} className="block overflow-hidden aspect-video">
        <img
          src={project.image}
          alt={project.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </Link>

      {/* Body */}
      <div className="p-6 md:p-7">
        <span className="section-label text-[11px]">CASE STUDY</span>
        <h3 className="font-display font-bold text-xl md:text-[22px] text-[#F5F5F5] mt-2">
          <Link
            to={`/case-study/${project.slug}`}
            className="hover:text-[#D94F4F] transition-colors"
          >
            {project.name}
          </Link>
        </h3>
        <p className="text-[15px] text-[#A1A1AA] leading-relaxed mt-2">
          {project.description}
        </p>
        <p className="text-sm font-medium text-[#10B981] mt-3">
          {project.result}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[11px] font-medium px-2.5 py-1 rounded-md bg-[rgba(217,79,79,0.08)] border border-[#27272A] text-[#A1A1AA]"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-5 mt-5">
          <Link
            to={`/case-study/${project.slug}`}
            className="text-sm font-medium text-[#D94F4F] hover:underline inline-flex items-center gap-1.5"
          >
            <ArrowRight size={14} />
            Case Study
          </Link>
          {/* {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors inline-flex items-center gap-1.5"
            >
              <ExternalLink size={14} />
              Live Demo
            </a>
          )} */}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors inline-flex items-center gap-1.5"
            >
              <Github size={14} />
              GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function SelectedWork() {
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
    <section id="work" ref={sectionRef} className="bg-[#0A0A0B] py-24 md:py-[120px]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div ref={headerRef}>
          <span className="section-label">SELECTED WORK</span>
          <h2 className="font-display font-bold text-3xl md:text-[40px] text-[#F5F5F5] leading-[1.2] tracking-[-0.02em] mt-3">
            Projects that built trust
          </h2>
          <p className="text-lg text-[#A1A1AA] mt-3 max-w-[520px]">
            Real businesses. Real results. Every project starts with a problem
            and ends with a solution.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-12 md:mt-16">
          {projects.map((project, i) => (
            <div key={project.slug} ref={(el) => { cardsRef.current[i] = el; }}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
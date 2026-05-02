import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Github } from 'lucide-react';
import udemeilityImg from '../assets/images/project-udemeility.webp';
import okikeImg from '../assets/images/project-okike.webp';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  name: string;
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
    description:
      'Udemelity needed a site that did not look like every other electrical contractor. I built a trust-focused experience that sets them apart.',
    result: "'Professional one, the best of its kind' — client feedback",
    tags: ['Tailwind CSS', 'HTML'],
    image: udemeilityImg,
    liveUrl: 'https://udemility-site.vercel.app',
    // githubUrl: '#',
    fullWidth: true,
  },
  {
    name: 'Okike PLC',
    description:
      'A premium multi-page site for a Port Harcourt architectural firm. The brief: make it feel as refined as their interior work. Scroll-triggered animations guide visitors through services, portfolio, and process — building trust at every scroll.',
    result: 'Modern website for an architectural firm that reflects their brand and helps them connect with clients.',
    tags: ['React', 'Tailwind CSS', 'Framer Motion'],
    image: okikeImg,
    liveUrl: 'https://okikeplc-test-run.netlify.app',
    // githubUrl: '#',
  }
];

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group card-surface overflow-hidden">
      {/* Image */}
      <div className="overflow-hidden aspect-video">
        <img
          src={project.image}
          alt={project.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>

      {/* Body */}
      <div className="p-6 md:p-7">
        <span className="section-label text-[11px]">CASE STUDY</span>
        <h3 className="font-display font-bold text-xl md:text-[22px] text-[#F5F5F5] mt-2">
          {project.name}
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
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#D94F4F] hover:underline inline-flex items-center gap-1.5"
            >
              <ExternalLink size={14} />
              Live Demo
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#D94F4F] hover:underline inline-flex items-center gap-1.5"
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
          {/* Row 1 */}
          {projects[0] && (
            <div ref={(el) => { cardsRef.current[0] = el; }}>
              <ProjectCard project={projects[0]} />
            </div>
          )}

          {/* Row 2 */}
          {/* {(projects[1] || projects[2]) && (
            <div className="">
              {projects[1] && (
                <div ref={(el) => { cardsRef.current[1] = el; }}>
                  <ProjectCard project={projects[1]} />
                </div>
              )}
              {projects[2] && (
                <div ref={(el) => { cardsRef.current[2] = el; }}>
                  <ProjectCard project={projects[2]} />
                </div>
              )}
            </div>
          )} */}

          {/* Row 3 */}
          {projects[1] && (
            <div ref={(el) => { cardsRef.current[1] = el; }}>
              <ProjectCard project={projects[1]} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

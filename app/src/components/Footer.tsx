import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Linkedin, Twitter, Github } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const quickLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(footerRef.current, {
        opacity: 0,
        duration: 0.5,
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 95%',
          toggleActions: 'play none none none',
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer ref={footerRef} className="bg-[#0A0A0B] border-t border-[#27272A]">
      <div className="max-w-[1200px] mx-auto px-6 py-12 md:py-16">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Left - Brand */}
          <div>
            <span className="font-display font-bold text-lg text-[#F5F5F5]">
              Inowei
            </span>
            <p className="text-sm text-[#A1A1AA] mt-3 max-w-[280px]">
              Trust-building websites for businesses that need to look the part.
            </p>
          </div>

          {/* Center - Quick Links */}
          <div>
            <h4 className="font-semibold text-sm text-[#F5F5F5]">Quick Links</h4>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleClick(e, link.href)}
                    className="text-sm text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right - Social */}
          <div>
            <h4 className="font-semibold text-sm text-[#F5F5F5]">Connect</h4>
            <div className="flex items-center gap-4 mt-4">
              <a
                href="https://www.linkedin.com/in/david-anagha"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#71717A] hover:text-[#D94F4F] transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://www.x.com/InoweiAnagha"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#71717A] hover:text-[#D94F4F] transition-colors"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://github.com/inoweianagha"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#71717A] hover:text-[#D94F4F] transition-colors"
              >
                <Github size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-[#27272A] flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-[13px] text-[#71717A]">
            &copy; 2026 Inowei. All rights reserved.
          </p>
          <p className="text-[13px] text-[#71717A]">
            Built with React &amp; Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}

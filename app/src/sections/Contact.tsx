import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Mail, Phone, Linkedin, Twitter, Github } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'New Project',
    message: '',
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(leftRef.current, {
        opacity: 0,
        x: -20,
        duration: 0.7,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });

      gsap.from(rightRef.current, {
        opacity: 0,
        x: 20,
        duration: 0.7,
        delay: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      try {
        const response = await fetch('https://api.staticforms.xyz/submit', {
          method: 'POST',
          body: JSON.stringify({
            accessKey: 'sf_da0e06bb8546af6d25354d56',
            ...formData,
          }),
          headers: {
            'Content-Type': 'application/json',
          },
        });

        const data = await response.json();

        if (data.success) {
          setSubmitted(true);
          setTimeout(() => setSubmitted(false), 5000);
          setFormData({ name: '', email: '', subject: 'New Project', message: '' });
        } else {
          console.error('Form submission failed:', data);
          alert('Failed to send message. Please try again or reach out on WhatsApp.');
        }
      } catch (error) {
        console.error('Error submitting form:', error);
        alert('Failed to send message. Please try again or reach out on WhatsApp.');
      }
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="bg-[#141416] py-24 md:py-[120px]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Info */}
          <div ref={leftRef}>
            <span className="section-label">GET IN TOUCH</span>
            <h2 className="font-display font-bold text-3xl md:text-[40px] text-[#F5F5F5] leading-[1.2] tracking-[-0.02em] mt-3">
              Let&apos;s build something together
            </h2>
            <p className="text-base text-[#A1A1AA] mt-4 max-w-[380px]">
              Every project starts with a conversation. Tell me what you&apos;re
              building, and I&apos;ll tell you how I can help.
            </p>

            {/* Contact Details */}
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-[#D94F4F] flex-shrink-0" />
                <span className="text-[15px] text-[#F5F5F5]">
                  Port-Harcourt, Nigeria
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-[#D94F4F] flex-shrink-0" />
                <a
                  href="mailto:inoweianagha@gmail.com"
                  className="text-[15px] text-[#F5F5F5] hover:text-[#D94F4F] transition-colors"
                >
                  inoweianagha@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-[#D94F4F] flex-shrink-0" />
                <a
                  href="tel:+2349168301327"
                  className="text-[15px] text-[#F5F5F5] hover:text-[#D94F4F] transition-colors"
                >
                  +234 916 830 1327
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-5 mt-8">
              <a
                href="https://www.linkedin.com/in/david-anagha"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#71717A] hover:text-[#D94F4F] transition-colors"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="https://www.x.com/InoweiAnagha"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#71717A] hover:text-[#D94F4F] transition-colors"
              >
                <Twitter size={24} />
              </a>
              <a
                href="https://github.com/inoweianagha"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#71717A] hover:text-[#D94F4F] transition-colors"
              >
                <Github size={24} />
              </a>
            </div>
          </div>

          {/* Right Column - Form */}
          <div ref={rightRef}>
            {submitted ? (
              <div className="bg-[#0A0A0B] border border-[#27272A] rounded-xl p-8 text-center">
                <div className="w-12 h-12 rounded-full bg-[rgba(16,185,129,0.1)] flex items-center justify-center mx-auto">
                  <svg className="w-6 h-6 text-[#10B981]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-display font-bold text-xl text-[#F5F5F5] mt-4">Message Sent</h3>
                <p className="text-[#A1A1AA] mt-2">I&apos;ll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input-field"
                />
                <input
                  type="email"
                  placeholder="your@email.com"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="input-field"
                />
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="input-field appearance-none cursor-pointer"
                >
                  <option value="New Project">New Project</option>
                  <option value="Website Development">Website Development</option>
                  <option value="Website Redesign">Website Redesign</option>
                  <option value="Landing Page">Landing Page</option>
                  <option value="Other">Other</option>
                </select>
                <textarea
                  rows={5}
                  placeholder="Tell me about your project — what do you need, what's your timeline, what does success look like?"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="input-field resize-none"
                />
                <button type="submit" className="btn-primary w-full justify-center">
                  Send Message
                </button>

                {/* WhatsApp CTA */}
                <div className="text-center pt-2">
                  <p className="text-sm text-[#A1A1AA] mb-3">Or message me on WhatsApp</p>
                  <a
                    href="https://wa.me/2349168301327"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-3.5 bg-[#25D366] text-white font-medium rounded-[10px] hover:bg-[#128C7E] transition-colors duration-200"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    Chat on WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

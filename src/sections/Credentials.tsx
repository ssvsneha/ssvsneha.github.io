import { useEffect, useRef, useState } from 'react';
import { GraduationCap, BadgeCheck, Calendar } from 'lucide-react';

const Credentials = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  type CredentialItem = { title: string; detail: string; org: string; period?: string };

  const education: CredentialItem[] = [
    {
      title: 'Master of Professional Studies',
      detail: 'Computer and Information Systems',
      org: 'University of Maryland, Baltimore County (UMBC)',
      period: '2021 - 2023',
    },
    {
      title: 'Bachelor of Technology',
      detail: 'Computer Science and Engineering',
      org: 'Amrita Vishwa Vidyapeetham, India',
      period: '2016 - 2020',
    },
  ];

  const certifications: CredentialItem[] = [
    {
      title: 'Professional Data Engineer',
      detail: 'Google Cloud Certified',
      org: 'Google Cloud',
    },
    {
      title: 'Professional Machine Learning Engineer',
      detail: 'Google Cloud Certified',
      org: 'Google Cloud',
    },
  ];

  const groups = [
    { heading: 'Education', icon: GraduationCap, items: education },
    { heading: 'Certifications', icon: BadgeCheck, items: certifications },
  ];

  const cardClass =
    'group relative p-6 rounded-2xl bg-[#141414] border border-[#3d3d3d] hover:border-[#d1e29d]/50 transition-all duration-300';

  return (
    <section id="credentials" ref={sectionRef} className="relative py-24 lg:py-32">
      <div className="section-container max-w-7xl mx-auto">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d1e29d]/10 border border-[#d1e29d]/30 mb-4">
            <GraduationCap className="w-4 h-4 text-[#d1e29d]" />
            <span className="text-xs text-[#d1e29d] uppercase tracking-wider">Education & Certifications</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            My{' '}
            <span className="gradient-text">Credentials</span>
          </h2>
        </div>

        <div className={`grid lg:grid-cols-2 gap-8 lg:gap-12 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {groups.map((group) => (
            <div key={group.heading} className="flex flex-col gap-4">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
                <group.icon className="w-5 h-5 text-[#d1e29d]" />
                {group.heading}
              </h3>
              {/* flex-1 keeps cards in both columns the same height */}
              {group.items.map((item) => (
                <div key={item.title} className={`${cardClass} flex-1 flex flex-col`}>
                  <h4 className="text-lg font-semibold text-white group-hover:text-[#d1e29d] transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-sm text-gray-400 mt-1">{item.detail}</p>
                  <p className="text-sm text-[#d1e29d] mt-1">{item.org}</p>
                  {item.period && (
                    <div className="inline-flex self-start items-center gap-2 mt-auto pt-4">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0a0a0a] border border-[#3d3d3d]">
                        <Calendar className="w-3 h-3 text-[#d1e29d]" />
                        <span className="text-xs text-gray-400">{item.period}</span>
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Credentials;

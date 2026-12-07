import { useEffect, useRef, useState } from 'react';
import { Sparkles, ArrowUpRight } from 'lucide-react';

const Projects = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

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

  const projects: {
    title: string;
    subtitle: string;
    description: string;
    image: string;
    tags: string[];
    metrics: { label: string; value: string }[];
    links?: { label: string; href: string }[];
  }[] = [
    {
      title: 'Pipeline Triage Agent',
      subtitle: 'Open-Source LLM Agent',
      description: 'Open-source LLM agent that triages Airflow failures and opens fix PRs only when the cause is in code or config. Ran a 1,350-diagnosis study across three Claude models on 15 reproducible failures: specific root-cause guidance cut unsafe PRs from 15% to 3%.',
      image: 'gradient1',
      tags: ['Python', 'FastAPI', 'Airflow', 'Postgres', 'Docker', 'Claude'],
      metrics: [
        { label: 'Diagnoses', value: '1,350' },
        { label: 'Claude Models', value: '3' },
        { label: 'Unsafe PRs', value: '15%→3%' },
      ],
      links: [
        { label: 'GitHub', href: 'https://github.com/snehassv/pipeline-triage-agent' },
        { label: 'DOI', href: 'https://doi.org/10.5281/zenodo.24378414' },
      ],
    },
    {
      title: 'Chat with Your Data',
      subtitle: 'Gemini + BigQuery Text-to-SQL',
      description: 'Ask questions about a 4-table BigQuery dataset in plain English. Gemini writes the SQL; a sqlglot checker blocks unsafe queries and personal-data columns, and a BigQuery dry run stops costly queries before they run. A one-page data dictionary of business rules raised accuracy from 68% to 95% on a 22-question eval. Every question is logged to BigQuery; infrastructure in Terraform.',
      image: 'gradient2',
      tags: ['Python', 'Gemini API', 'BigQuery', 'sqlglot', 'Terraform', 'Streamlit'],
      metrics: [
        { label: 'Eval Accuracy', value: '95%' },
        { label: 'Without Dictionary', value: '68%' },
        { label: 'Unsafe & PII SQL', value: 'Blocked' },
      ],
      links: [
        { label: 'Live Demo', href: 'https://chat-with-data-gemini-bigquery.streamlit.app/' },
        { label: 'GitHub', href: 'https://github.com/snehassv/chat-with-data-gemini-bigquery' },
      ],
    },
    {
      title: 'Product-Concept Agent',
      subtitle: 'Runner-up, General Mills AI Hackathon',
      description: 'Glean agent that turns broad consumer and market signals into structured, testable product-concept ideas. Built with a 6-person team and placed 2nd in the company AI hackathon.',
      image: 'gradient3',
      tags: ['Glean', 'AI Agents'],
      metrics: [
        { label: 'Hackathon', value: '2nd' },
        { label: 'Team', value: '6' },
      ],
    },
  ];

  const gradients: Record<string, string> = {
    gradient1: 'from-blue-600/30 via-purple-600/20 to-pink-600/30',
    gradient2: 'from-emerald-600/30 via-teal-600/20 to-cyan-600/30',
    gradient3: 'from-orange-600/30 via-amber-600/20 to-yellow-600/30',
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 lg:py-32"
    >
      {/* Background Effects */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#d1e29d]/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#d1e29d]/5 rounded-full blur-[120px]" />

      <div className="section-container max-w-7xl mx-auto">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d1e29d]/10 border border-[#d1e29d]/30 mb-4">
            <Sparkles className="w-4 h-4 text-[#d1e29d]" />
            <span className="text-xs text-[#d1e29d] uppercase tracking-wider">Featured Work</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Selected{' '}
            <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            AI and data projects I&apos;ve built, from triaging failed pipelines to
            asking BigQuery questions in plain English.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`group relative transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 0.15}s` }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className={`project-card h-full flex flex-col transition-all duration-500 ${
                hoveredIndex === index ? 'scale-[1.02]' : ''
              }`}>
                {/* Image/Visual Area */}
                <div className={`relative h-48 overflow-hidden rounded-t-xl bg-gradient-to-br ${gradients[project.image]}`}>
                  {/* Abstract Pattern */}
                  <div className="absolute inset-0 opacity-30">
                    {[...Array(10)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute bg-white/10"
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                          width: `${Math.random() * 80 + 40}px`,
                          height: '1px',
                          transform: `rotate(${Math.random() * 360}deg)`,
                        }}
                      />
                    ))}
                  </div>

                  {/* Metrics Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#0a0a0a] to-transparent">
                    <div className="flex gap-4">
                      {project.metrics.map((metric) => (
                        <div key={metric.label} className="text-center">
                          <div className="text-lg font-bold text-[#d1e29d]">{metric.value}</div>
                          <div className="text-[10px] text-gray-400 uppercase">{metric.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Hover Glow */}
                  {hoveredIndex === index && (
                    <div className="absolute inset-0 bg-[#d1e29d]/10 animate-pulse" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 p-6 flex flex-col">
                  <div className="mb-4">
                    <p className="text-xs text-[#d1e29d] mb-1">{project.subtitle}</p>
                    <h3 className="text-xl font-bold text-white group-hover:text-[#d1e29d] transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-sm text-gray-400 mb-6 flex-1 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs rounded-md bg-[#0a0a0a] border border-[#3d3d3d] text-gray-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  {project.links && (
                    <div className="flex flex-wrap gap-3">
                      {project.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs rounded-lg border border-[#d1e29d]/40 text-[#d1e29d] hover:bg-[#d1e29d]/10 transition-colors"
                        >
                          {link.label}
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className={`text-center mt-12 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <a href="https://github.com/snehassv">
            <button className="inline-flex items-center gap-2 px-6 py-3 border border-[#3d3d3d] text-white rounded-lg hover:border-[#d1e29d] hover:bg-[#d1e29d]/5 transition-all duration-300 group">
              View All Projects
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;

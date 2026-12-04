import { useEffect, useRef, useState } from 'react';
import { Award, TrendingUp, Zap, Target } from 'lucide-react';

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [counters, setCounters] = useState({ years: 0, pipelines: 0, failures: 0 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Animate counters
          const duration = 2000;
          const steps = 60;
          const interval = duration / steps;
          
          let step = 0;
          const timer = setInterval(() => {
            step++;
            const progress = step / steps;
            const easeOut = 1 - Math.pow(1 - progress, 3);
            
            setCounters({
              years: Math.floor(5 * easeOut),
              pipelines: Math.floor(14 * easeOut),
              failures: Math.floor(60 * easeOut),
            });
            
            if (step >= steps) clearInterval(timer);
          }, interval);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const highlights = [
    {
      icon: TrendingUp,
      title: 'Cost Savings',
      description: '$2,800/month saved by redesigning BigQuery models',
    },
    {
      icon: Zap,
      title: 'Reliability',
      description: '60% fewer failures on a 19-table Salesforce pipeline',
    },
    {
      icon: Target,
      title: 'AI-Ready Data',
      description: 'Feature-ready datasets for 10+ ML pipelines',
    },
    {
      icon: Award,
      title: 'Secure by Design',
      description: 'HIPAA-compliant healthcare data and governed cloud setups',
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 lg:py-32"
    >
      <div className="section-container max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content - Image/Visual */}
          <div className={`relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            {/* Main Visual */}
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Background Glow */}
              <div className="absolute inset-0 bg-[#d1e29d]/10 rounded-full blur-[100px]" />
              
              {/* Decorative Rings */}
              <div className="absolute inset-4 rounded-full border border-[#3d3d3d]/50" />
              <div className="absolute inset-8 rounded-full border border-dashed border-[#d1e29d]/30 animate-spin" style={{ animationDuration: '20s' }} />
              
              {/* Center Content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-48 h-48">
                  {/* Data Flow Animation */}
                  <svg className="absolute inset-0 w-full h-full animate-spin" style={{ animationDuration: '15s' }}>
                    <circle
                      cx="50%"
                      cy="50%"
                      r="45%"
                      fill="none"
                      stroke="url(#gradient)"
                      strokeWidth="2"
                      strokeDasharray="10 5"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#d1e29d" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#d1e29d" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                  </svg>
                  
                  {/* Center Badge */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full bg-[#141414] border border-[#d1e29d]/50 flex items-center justify-center pulse-glow">
                      <span className="text-4xl font-bold gradient-text">DE</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Stats */}
              <div className="absolute top-0 right-0 glass rounded-xl p-4 floating" style={{ animationDelay: '0s' }}>
                <div className="text-2xl font-bold text-[#d1e29d]">{counters.years}+</div>
                <div className="text-xs text-gray-400">Years Exp</div>
              </div>
              
              <div className="absolute bottom-0 left-0 glass rounded-xl p-4 floating" style={{ animationDelay: '1s' }}>
                <div className="text-2xl font-bold text-[#d1e29d]">{counters.pipelines}+</div>
                <div className="text-xs text-gray-400">Pipelines Built</div>
              </div>
              
              <div className="absolute top-1/2 -left-4 glass rounded-xl p-4 floating" style={{ animationDelay: '2s' }}>
                <div className="text-2xl font-bold text-[#d1e29d]">{counters.failures}%</div>
                <div className="text-xs text-gray-400">Fewer Failures</div>
              </div>
            </div>
          </div>

          {/* Right Content - Text */}
          <div className={`space-y-8 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            {/* Section Label */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d1e29d]/10 border border-[#d1e29d]/30">
              <span className="w-2 h-2 rounded-full bg-[#d1e29d] animate-pulse" />
              <span className="text-xs text-[#d1e29d] uppercase tracking-wider">About Me</span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
              Behind the{' '}
              <span className="gradient-text">Data</span>
            </h2>

            {/* Description */}
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                I started my career at Cerner, building on-prem Oracle pipelines for healthcare
                data: 2M+ records a day into a central data warehouse, under HIPAA rules.
              </p>
              <p>
                Today at General Mills, I build and run batch, incremental and near-real-time
                pipelines on BigQuery, Dataflow, Cloud Composer, Pub/Sub, Dataproc with PySpark and
                dbt, alongside Kafka, Snowflake, AWS and Azure. They bring in data from Salesforce,
                MuleSoft, SAP, Oracle and ServiceNow, and deliver feature-ready datasets for ML
                teams and data models for Tableau and Looker reporting.
              </p>
              <p>
                I care about cost, reliability and making data ready for AI. That means lowering
                cloud spend, cutting pipeline failures, protecting regulated data, and building AI
                agents that help engineers fix broken pipelines faster, then measuring whether
                they work, like the 1,350-diagnosis study behind my pipeline triage agent. I also
                lead data projects from design to production and mentor junior engineers.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              {highlights.map((item, index) => (
                <div
                  key={item.title}
                  className="group p-4 rounded-xl bg-[#141414] border border-[#3d3d3d] hover:border-[#d1e29d]/50 transition-all duration-300 hover:scale-[1.02]"
                  style={{ transitionDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#d1e29d]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#d1e29d]/20 transition-colors">
                      <item.icon className="w-5 h-5 text-[#d1e29d]" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white mb-1">{item.title}</h3>
                      <p className="text-xs text-gray-500">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

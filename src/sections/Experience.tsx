import { useEffect, useRef, useState } from 'react';
import { Briefcase, Calendar, MapPin, ChevronRight } from 'lucide-react';

const Experience = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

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

  const experiences = [
    {
      role: 'Data Engineer',
      company: 'General Mills',
      location: 'Minneapolis, MN',
      period: 'Jul 2023 - Present',
      description: 'Building batch and near-real-time pipelines on Google Cloud that bring together data from 7+ enterprise sources for analytics, Tableau and ML teams, plus AI agents that speed up pipeline support.',
      achievements: [
        'Designed and deployed a Claude API agent that diagnoses failed Airflow DAGs from Composer and GitHub logs, reports root cause, impact and fix, and raises pull requests for engineer review, removing 30–60 minutes of manual triage per failure (2.5–10 engineer-hours daily)',
        'Architected a MuleSoft-to-Salesforce integration that retired a legacy system, and reduced failures by 60% on the existing pipeline that loads 4M+ records',
        'Built and maintained 14+ batch and near-real-time pipelines on BigQuery, Dataflow, Cloud Composer, Pub/Sub and Dataproc with PySpark, processing 1.2 TB daily from 7+ enterprise sources and improving data freshness by 32%',
        'Evaluated Databricks as a platform option by building Delta Lake tables and comparing them against BigQuery',
        'Migrated MuleSoft data models to dbt, orchestrated by a dynamic Airflow DAG with reusable dbt macros for logging and testing, and delivered 10+ ML data pipelines producing feature-ready datasets',
        'Reduced cloud spend by $2,800/month by redesigning BigQuery models (~30% faster queries) and applying partitioning and clustering',
        'Optimized ServiceNow API ingestion by eliminating duplicate calls, reusing authentication tokens and adding pagination',
        'Led resolution of business-critical incidents, including a Salesforce data restore, a same-day promotion fix and Oracle-to-GCP data mismatches; recognized by leadership for a best-in-class response',
        'Automated CI/CD for BigQuery objects and Composer DAGs across Dev, QA and Prod, cutting manual release effort by ~80%, and implemented Terraform and Cloud Logging monitoring that reduced incident resolution time by ~50%',
      ],
      skills: ['GCP', 'BigQuery', 'Dataflow', 'Pub/Sub', 'Cloud Composer', 'Airflow', 'dbt', 'PySpark', 'Dataproc', 'Databricks', 'Python', 'SQL', 'Salesforce', 'MuleSoft', 'ServiceNow', 'Oracle', 'SAP', 'Terraform', 'GitHub Actions', 'Claude', 'Tableau'],
    },
    {
      role: 'Data Engineer',
      company: 'Cerner',
      location: 'India',
      period: 'Jan 2020 - Aug 2021',
      description: 'Built healthcare data pipelines on GCP and Oracle, with HIPAA-compliant data exchange across cloud and on-prem systems.',
      achievements: [
        'Engineered GCP pipelines in Python and SQL that processed 2M+ healthcare records a day, with HIPAA-compliant exchange across cloud and on-prem systems',
        'Built ETL workflows that brought clinical data from several source systems into a central cloud warehouse, cutting processing time by 40%',
        'Automated data quality checks across 15+ healthcare datasets and kept critical data feeds at 99.5% uptime',
        'Tuned Oracle SQL for 35% faster reports, and built Java validation tools that cut manual validation effort by 45%',
      ],
      skills: ['GCP', 'Python', 'SQL', 'ETL', 'Java', 'PL/SQL', 'Oracle', 'HIPAA'],
    },
  ];

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 lg:py-32"
    >
      {/* Background Accent */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#d1e29d]/5 rounded-full blur-[150px] -translate-y-1/2" />

      <div className="section-container max-w-7xl mx-auto">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d1e29d]/10 border border-[#d1e29d]/30 mb-4">
            <Briefcase className="w-4 h-4 text-[#d1e29d]" />
            <span className="text-xs text-[#d1e29d] uppercase tracking-wider">Career Path</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Professional{' '}
            <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            From writing my first lines of code to architecting enterprise data platforms, 
            here&apos;s how my career has evolved.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-[#3d3d3d] md:-translate-x-px">
            <div 
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-[#d1e29d] to-transparent transition-all duration-1000"
              style={{ height: isVisible ? '100%' : '0%', transitionDelay: '0.5s' }}
            />
          </div>

          {/* Experience Cards */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={exp.company}
                className={`relative transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 0.2}s` }}
              >
                {/* Timeline Node */}
                <div 
                  className={`absolute left-4 md:left-1/2 w-4 h-4 rounded-full border-2 transition-all duration-300 -translate-x-1/2 z-10 ${
                    activeIndex === index 
                      ? 'bg-[#d1e29d] border-[#d1e29d] scale-125' 
                      : 'bg-[#0a0a0a] border-[#3d3d3d]'
                  }`}
                  style={{ top: '24px' }}
                />

                {/* Card */}
                <div 
                  className={`ml-12 md:ml-0 md:w-5/12 ${
                    index % 2 === 0 ? 'md:mr-auto md:pr-12' : 'md:ml-auto md:pl-12'
                  }`}
                  onMouseEnter={() => setActiveIndex(index)}
                >
                  <div className={`group relative p-6 rounded-2xl bg-[#141414] border transition-all duration-500 ${
                    activeIndex === index 
                      ? 'border-[#d1e29d]/50 shadow-[0_0_30px_rgba(209,226,157,0.15)]' 
                      : 'border-[#3d3d3d] hover:border-[#3d3d3d]/80'
                  }`}>
                    {/* Glow Effect */}
                    {activeIndex === index && (
                      <div className="absolute inset-0 rounded-2xl bg-[#d1e29d]/5 blur-xl -z-10" />
                    )}

                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white group-hover:text-[#d1e29d] transition-colors">
                          {exp.role}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[#d1e29d] font-medium">{exp.company}</span>
                          <ChevronRight className="w-4 h-4 text-gray-500" />
                          <span className="text-sm text-gray-500 flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {exp.location}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#0a0a0a] border border-[#3d3d3d]">
                        <Calendar className="w-3 h-3 text-[#d1e29d]" />
                        <span className="text-xs text-gray-400">{exp.period}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                      {exp.description}
                    </p>

                    {/* Achievements */}
                    <ul className="space-y-2 mb-4">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#d1e29d] mt-2 flex-shrink-0" />
                          {achievement}
                        </li>
                      ))}
                    </ul>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 text-xs rounded-full bg-[#0a0a0a] border border-[#3d3d3d] text-gray-400 hover:border-[#d1e29d]/50 hover:text-[#d1e29d] transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

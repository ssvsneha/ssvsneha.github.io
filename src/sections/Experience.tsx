import { useEffect, useRef, useState } from 'react';
import { Briefcase, Calendar, ChevronDown, TrendingUp } from 'lucide-react';

const Experience = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  // Which cards show every highlight instead of the first few.
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const VISIBLE_HIGHLIGHTS = 6;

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
      focus: 'Enterprise Data Integration & AI-Driven Operations',
      period: '2023 - Present',
      note: 'Promoted twice, each with a job band upgrade',
      description: 'Building batch, incremental and near-real-time pipelines on Google Cloud, alongside Kafka, Snowflake, AWS and Azure, that bring together Salesforce, Oracle, SAP, ServiceNow and other enterprise sources for analytics, BI and ML teams, plus AI agents that speed up pipeline support.',
      achievements: [
        'Designed and deployed a Claude API agent that finds failed Airflow DAGs and diagnoses each failure from Cloud Composer and GitHub logs. Its UI shows the root cause, confidence level, impact and fix, and it raises a pull request for engineer review when code must change, removing 30–60 minutes of manual triage per failure (2.5–10 engineer-hours a day across 5–10 daily failures)',
        'Evaluated the agent approach in a 1,350-diagnosis study across three Claude models on 15 reproducible failures; specific root-cause guidance cut unsafe pull requests on unfixable failures from 15% to 3%',
        'Architected a new MuleSoft-to-Salesforce integration that replaced a legacy system, and improved the existing pipeline that loads 19+ tables (100K to 4M+ records each), reducing failures by 60%',
        'Built and maintained 14+ batch, incremental and near-real-time pipelines on BigQuery, Dataflow, Cloud Composer, Pub/Sub and Dataproc with PySpark, processing 1.2 TB a day from Salesforce, Oracle and 5+ other sources and improving data freshness by 32%; evaluated Databricks by building Delta Lake tables and comparing them against BigQuery',
        'Reduced cloud costs by $2,800/month by redesigning BigQuery models (~30% faster queries, $2,000/month) and applying partitioning and clustering ($800/month)',
        'Streamed event data with a Confluent Kafka producer exposed through Apigee APIs into the GCP data platform',
        'Built BigQuery–Snowflake data sharing through Cloud Storage, including Snowflake on Azure for exchange with an external analytics partner, and loaded Alation Cloud metadata from Snowflake into BigQuery',
        'Set up Amazon Marketing Cloud insights that schedule data requests and land output in Amazon S3, and integrated SmartLabel digital-disclosure data from a vendor platform hosted on AWS',
        'Configured Azure app registration for application SSO and Hasura roles and consent for secure access to GCP data; managed releases in Azure DevOps',
        'Migrated all MuleSoft tables to dbt models run in order by a dynamic Airflow DAG, and created a reusable dbt trigger-DAG pattern plus dbt macros for logging and testing',
        'Architected 10+ ML data pipelines with Airflow, dbt and Python that turn raw enterprise data into feature-ready datasets, and built data models for Tableau and Looker reporting',
        'Optimized ServiceNow API ingestion by removing duplicate calls, reusing one auth token per run instead of one per row, adding pagination, and fixing nested-field schema errors',
        'Designed a Parquet and JSON ingestion pipeline for an AI-powered analytics initiative, and re-engineered BigQuery Data Transfer Service pipelines during the Composer migration',
        'Led several data projects from design through production, and mentored junior engineers on pipeline design, dbt and code reviews',
        'Led same-day resolution of business-critical data incidents, including restoring and backfilling deleted Salesforce data and fixing Oracle-to-GCP data mismatches; recognized by leadership for a best-in-class response',
        'Automated CI/CD for BigQuery objects and Composer DAGs across Dev, QA and Prod, cutting manual release effort by ~80%, and added Terraform, Cloud Logging and audit-table monitoring that reduced incident resolution time by ~50%',
        'Remediated a critical Wiz vulnerability by rotating exposed keys across teams, and hardened Cloud Functions against out-of-memory failures',
        'Placed runner-up in the General Mills AI Hackathon with a Glean agent that turns consumer and market signals into structured, testable product-concept ideas',
      ],
      skills: ['BigQuery', 'Dataflow', 'Pub/Sub', 'Cloud Composer', 'Airflow', 'Dataproc', 'PySpark', 'dbt', 'Kafka', 'Snowflake', 'Databricks', 'AWS', 'Azure', 'Apigee', 'Terraform', 'GitHub Actions', 'Salesforce', 'MuleSoft', 'ServiceNow', 'Oracle', 'SAP', 'Claude API', 'Glean', 'Looker', 'Python', 'SQL'],
    },
    {
      role: 'Data Engineer',
      company: 'Cerner',
      focus: 'Healthcare Data Pipelines',
      period: '2020 - 2021',
      note: 'Promoted within 20 months',
      description: 'Built on-prem Oracle data pipelines and a central data warehouse for healthcare data, with HIPAA-compliant data exchange across source systems.',
      achievements: [
        'Engineered on-prem Oracle data pipelines in Python, SQL and PL/SQL that processed 2M+ healthcare records a day, with HIPAA-compliant data exchange across source systems',
        'Built ETL workflows that brought clinical data from several source systems into a central Oracle data warehouse, cutting processing time by 40%',
        'Tuned Oracle SQL with indexing and execution-plan analysis, making report generation 35% faster',
        'Kept critical healthcare data feeds at 99.5% uptime by troubleshooting pipeline and database failures',
        'Built automated data quality checks across 15+ healthcare datasets and Java validation tools that cut manual validation effort by 45%; set up Git workflows for PL/SQL, Python and schema changes',
      ],
      skills: ['Oracle', 'PL/SQL', 'SQL', 'Python', 'Java', 'Git', 'Data Warehouse', 'HIPAA'],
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

                    {/* Header: role and dates on one line, then company and focus */}
                    <div className="mb-4">
                      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                        <h3 className="text-xl font-bold text-white whitespace-nowrap group-hover:text-[#d1e29d] transition-colors">
                          {exp.role}
                        </h3>
                        <div className="flex flex-shrink-0 items-center gap-2 px-3 py-1 rounded-full bg-[#0a0a0a] border border-[#3d3d3d]">
                          <Calendar className="w-3 h-3 text-[#d1e29d]" />
                          <span className="text-xs text-gray-400 whitespace-nowrap">{exp.period}</span>
                        </div>
                      </div>
                      <p className="text-[#d1e29d] font-medium mt-1">{exp.company}</p>
                      <p className="text-sm text-gray-500 mt-0.5">{exp.focus}</p>
                      <p className="inline-flex items-center gap-1.5 mt-2 px-2.5 py-1 rounded-full text-xs text-[#d1e29d] bg-[#d1e29d]/10 border border-[#d1e29d]/30">
                        <TrendingUp className="w-3 h-3" />
                        {exp.note}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                      {exp.description}
                    </p>

                    {/* Achievements */}
                    <ul className="space-y-2 mb-4">
                      {(expanded[exp.company]
                        ? exp.achievements
                        : exp.achievements.slice(0, VISIBLE_HIGHLIGHTS)
                      ).map((achievement, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#d1e29d] mt-2 flex-shrink-0" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                    {exp.achievements.length > VISIBLE_HIGHLIGHTS && (
                      <button
                        type="button"
                        onClick={() =>
                          setExpanded((prev) => ({ ...prev, [exp.company]: !prev[exp.company] }))
                        }
                        className="inline-flex items-center gap-1 mb-4 text-xs text-[#d1e29d] hover:underline"
                      >
                        {expanded[exp.company]
                          ? 'Show fewer highlights'
                          : `Show all ${exp.achievements.length} highlights`}
                        <ChevronDown
                          className={`w-3 h-3 transition-transform ${expanded[exp.company] ? 'rotate-180' : ''}`}
                        />
                      </button>
                    )}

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

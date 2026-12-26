"use client";

import { useState, useEffect, useRef } from "react";

const universeDomains = [
  {
    id: "ai",
    title: "Artificial Intelligence",
    short: "AI",
    icon: "bi-cpu",
    color: "#4385FF",
    trending: ["Agentic Workflows", "Explainable AI", "Edge Inference"],
    specializations: ["Supervised & Unsupervised ML", "Deep Learning (CNN, RNN, PyTorch)", "NLP & Computer Vision"],
    training: ["Generative AI & Applied AI", "MLOps & AIOps"],
    architecture: ["Model Serving Pipelines", "Feature Stores", "AI Governance & Guardrails"],
    technologies: [
      { name: "Python", logo: "https://cdn.simpleicons.org/python/3776AB" },
      { name: "PyTorch", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg" },
      { name: "TensorFlow", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg" },
      { name: "Scikit-learn", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg" },
      { name: "OpenCV", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/opencv/opencv-original.svg" },
    ],
  },
  {
    id: "genai",
    title: "Generative AI",
    short: "GenAI",
    icon: "bi-stars",
    color: "#8865FF",
    trending: ["Agentic AI", "RAG Pipelines", "MCP & Tool Use", "Prompt Engineering"],
    specializations: ["LLM Fine-Tuning & Evaluation", "Multi-Agent Orchestration", "Vector Search & Embeddings"],
    training: ["Generative AI & Applied AI"],
    architecture: ["Enterprise RAG Blueprint", "Semantic Caching", "LLM Gateway & Guardrails"],
    technologies: [
      { name: "LangChain", logo: "https://cdn.simpleicons.org/langchain/1C3C3C" },
      { name: "Claude / LLMs", logo: "https://cdn.simpleicons.org/anthropic/D97757" },
      { name: "MCP", logo: "https://cdn.simpleicons.org/modelcontextprotocol/000000" },
      { name: "n8n", logo: "https://cdn.simpleicons.org/n8n/EA4B71" },
      { name: "Python", logo: "https://cdn.simpleicons.org/python/3776AB" },
    ],
  },
  {
    id: "data-eng",
    title: "Data Engineering",
    short: "Data Eng",
    icon: "bi-database-gear",
    color: "#36D6E8",
    trending: ["Lakehouse Architecture", "dbt Modeling", "Unity Catalog"],
    specializations: ["Medallion Architecture (Bronze/Silver/Gold)", "Batch & Streaming ETL/ELT", "Data Quality & Lineage"],
    training: ["Data Engineering & Databricks", "Enterprise Data Architecture"],
    architecture: ["Delta Lakehouse", "Change Data Capture (CDC)", "Schema Evolution"],
    technologies: [
      { name: "Databricks", logo: "https://cdn.simpleicons.org/databricks/FF3621" },
      { name: "dbt", logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23FF694B'%3E%3Cpath d='M12 2L2 7l10 5 10-5-10-5zm0 7L4.5 5.25 12 1.5l7.5 3.75L12 9zm-7.5 3.25L2 13.5l10 5 10-5-2.5-1.25L12 16l-7.5-3.75zm0 4.5L2 18l10 5 10-5-2.5-1.25L12 20.5l-7.5-3.75z'/%3E%3C/svg%3E" },
      { name: "Apache Airflow", logo: "https://cdn.simpleicons.org/apacheairflow/017CEE" },
      { name: "Snowflake", logo: "https://cdn.simpleicons.org/snowflake/29B5E8" },
      { name: "PostgreSQL", logo: "https://cdn.simpleicons.org/postgresql/4169E1" },
    ],
  },
  {
    id: "big-data",
    title: "Big Data",
    short: "Big Data",
    icon: "bi-hdd-stack",
    color: "#F59E0B",
    trending: ["Real-Time Streaming", "Spark Optimization", "Serverless Compute"],
    specializations: ["Distributed Processing at Scale", "Structured Streaming", "Partitioning & Query Tuning"],
    training: ["Apache Spark & Big Data", "Data Engineering & Databricks"],
    architecture: ["Lambda & Kappa Architectures", "Event-Driven Ingestion", "Columnar Storage (Parquet/Delta)"],
    technologies: [
      { name: "Apache Spark", logo: "https://cdn.simpleicons.org/apachespark/E25A1C" },
      { name: "Apache Kafka", logo: "https://cdn.simpleicons.org/apachekafka/231F20" },
      { name: "Hadoop", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/hadoop/hadoop-original.svg" },
      { name: "Databricks", logo: "https://cdn.simpleicons.org/databricks/FF3621" },
    ],
  },
  {
    id: "cloud",
    title: "Multi-Cloud Architecture",
    short: "Multi-Cloud",
    icon: "bi-clouds",
    color: "#4385FF",
    trending: ["Multi-Cloud FinOps", "Zero-Trust Security", "Serverless AI"],
    specializations: ["AWS, Azure & GCP Solution Design", "Cloud Migration & Modernization", "Identity & Network Governance"],
    training: ["Azure Cloud Architecture", "AWS Cloud Architecture", "Google Cloud Platform"],
    architecture: ["Landing Zones", "Hub-and-Spoke Networking", "High-Availability & DR"],
    technologies: [
      { name: "AWS", logo: "https://cdn.simpleicons.org/amazonaws/FF9900" },
      { name: "Azure", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg" },
      { name: "Google Cloud", logo: "https://cdn.simpleicons.org/googlecloud/4285F4" },
      { name: "Oracle Cloud", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/oracle/oracle-original.svg" },
    ],
  },
  {
    id: "devops",
    title: "DevOps",
    short: "DevOps",
    icon: "bi-infinity",
    color: "#10B981",
    trending: ["Platform Engineering", "GitOps", "OpenTelemetry"],
    specializations: ["Containerization & Orchestration", "Infrastructure as Code (IaC)", "Automated CI/CD Delivery"],
    training: ["DevOps & Kubernetes"],
    architecture: ["Immutable Infrastructure", "Blue/Green & Canary Deployments", "Observability Stack"],
    technologies: [
      { name: "Docker", logo: "https://cdn.simpleicons.org/docker/2496ED" },
      { name: "Kubernetes", logo: "https://cdn.simpleicons.org/kubernetes/326CE5" },
      { name: "Terraform", logo: "https://cdn.simpleicons.org/terraform/844FBA" },
      { name: "GitHub", logo: "https://cdn.simpleicons.org/github/181717" },
      { name: "Jenkins", logo: "https://cdn.simpleicons.org/jenkins/D24939" },
    ],
  },
  {
    id: "mlops",
    title: "MLOps",
    short: "MLOps",
    icon: "bi-gear-wide-connected",
    color: "#8865FF",
    trending: ["LLMOps", "Automated Retraining", "Drift Monitoring"],
    specializations: ["Model Registry & Versioning", "CI/CD for ML Pipelines", "AIOps & Incident Automation"],
    training: ["MLOps & AIOps", "Generative AI & Applied AI"],
    architecture: ["End-to-End ML Lifecycle", "Shadow & Canary Model Rollouts", "Telemetry & Feedback Loops"],
    technologies: [
      { name: "MLflow", logo: "https://cdn.simpleicons.org/mlflow/0194E2" },
      { name: "Docker", logo: "https://cdn.simpleicons.org/docker/2496ED" },
      { name: "Kubernetes", logo: "https://cdn.simpleicons.org/kubernetes/326CE5" },
      { name: "Git", logo: "https://cdn.simpleicons.org/git/F05032" },
    ],
  },
  {
    id: "enterprise",
    title: "Enterprise Architecture",
    short: "Enterprise",
    icon: "bi-diagram-3",
    color: "#36D6E8",
    trending: ["Data Mesh", "Composable Enterprise", "AI-First Modernization"],
    specializations: ["Strategic Technology Roadmaps", "Data Governance & Compliance", "Cross-Platform Integration"],
    training: ["Enterprise Data Architecture", "Corporate Lateral Technology Training"],
    architecture: ["Domain-Driven Design", "Event-Driven Microservices", "Unified Governance"],
    technologies: [
      { name: "Snowflake", logo: "https://cdn.simpleicons.org/snowflake/29B5E8" },
      { name: "PostgreSQL", logo: "https://cdn.simpleicons.org/postgresql/4169E1" },
      { name: "Azure", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg" },
      { name: "AWS", logo: "https://cdn.simpleicons.org/amazonaws/FF9900" },
    ],
  },
];

export default function Skills() {
  const [activeId, setActiveId] = useState("genai");
  const active = universeDomains.find((d) => d.id === activeId) || universeDomains[0];

  const sectionRef = useRef(null);
  const matrixRef = useRef(null);
  const tabListRef = useRef(null);
  const tabRefs = useRef({});

  const [inView, setInView] = useState(false);
  const [isVisibleOnScreen, setIsVisibleOnScreen] = useState(false);
  const [matrixInView, setMatrixInView] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState({ opacity: 0 });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      setIsVisibleOnScreen(true);
      setMatrixInView(true);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsVisibleOnScreen(entry.isIntersecting);
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.16, rootMargin: "0px 0px -100px 0px" }
    );
    obs.observe(el);

    const mEl = matrixRef.current;
    let mObs = null;
    if (mEl) {
      mObs = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            setMatrixInView(true);
            mObs.disconnect();
          }
        },
        { threshold: 0.16, rootMargin: "0px 0px -100px 0px" }
      );
      mObs.observe(mEl);
    }

    return () => {
      obs.disconnect();
      if (mObs) mObs.disconnect();
    };
  }, []);

  useEffect(() => {
    const updateIndicator = () => {
      const btn = tabRefs.current[activeId];
      const list = tabListRef.current;
      if (!btn || !list) return;
      setIndicatorStyle({
        opacity: 1,
        width: `${btn.offsetWidth}px`,
        height: `${btn.offsetHeight}px`,
        transform: `translate3d(${btn.offsetLeft}px, ${btn.offsetTop}px, 0)`,
      });
    };
    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeId]);

  return (
    <section
      id="expertise"
      ref={sectionRef}
      className={`dark-section${inView ? " expz-in-view" : ""}${isVisibleOnScreen ? " expz-active-viewport" : ""}`}
    >
      <div className="container">
        <div className="text-center mx-auto mb-5 expz-header" style={{ maxWidth: 780 }}>
          <div className="eyebrow-pill mb-3 expz-eyebrow">Interactive Technology Universe</div>
          <h2 className="fw-bold mb-0 expz-heading" style={{ fontSize: "clamp(1.85rem, 3vw, 2.5rem)" }}>
            <span className="expz-line-mask">
              <span className="expz-line expz-line-1">Expertise &amp;</span>
            </span>{" "}
            <span className="expz-line-mask">
              <span className="expz-line expz-line-2">Technology Ecosystem</span>
            </span>
          </h2>
        </div>

        {/* Interactive Domain Selector Pills */}
        <div
          ref={tabListRef}
          className="d-flex flex-wrap justify-content-center gap-2 mb-4 position-relative expz-tablist"
          role="tablist"
          aria-label="Technology Domains"
        >
          <span className="expz-tab-indicator rounded-pill" style={indicatorStyle} aria-hidden="true" />
          {universeDomains.map((dom, idx) => {
            const isActive = dom.id === activeId;
            return (
              <button
                key={dom.id}
                ref={(el) => {
                  tabRefs.current[dom.id] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(dom.id)}
                className={`btn d-inline-flex align-items-center gap-2 px-3 py-2 rounded-pill expz-tab-btn${isActive ? " is-active" : ""}`}
                style={{
                  position: "relative",
                  zIndex: 1,
                  background: isActive ? "transparent" : "var(--bg-surface)",
                  color: isActive ? "#ffffff" : "var(--text-secondary)",
                  border: isActive ? "1px solid transparent" : "1px solid var(--border-dark)",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  transitionDelay: inView ? `${idx * 45}ms` : "0ms",
                }}
              >
                <i className={`bi ${dom.icon} expz-tab-icon`} />
                {dom.title}
              </button>
            );
          })}
        </div>

        {/* Interactive Universe Detail Panel */}
        <div
          className="dark-card p-4 p-md-5 position-relative overflow-hidden expz-panel"
          style={{ minHeight: "370px" }}
        >
          {/* Lightweight Ecosystem Motion Graphics */}
          <svg
            viewBox="0 0 900 380"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            className="expz-network-svg"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              pointerEvents: "none",
              zIndex: 0,
              opacity: 0.22,
            }}
          >
            <path
              d="M 40 310 Q 260 120 480 210 T 860 90"
              fill="none"
              stroke={active.color}
              strokeWidth="1.4"
              strokeDasharray="6 8"
              className="expz-flow-path"
            />
            <path
              d="M 80 70 Q 340 260 610 130 T 850 300"
              fill="none"
              stroke={active.color}
              strokeWidth="1"
              strokeDasharray="4 10"
              className="expz-flow-path-slow"
            />
            <circle cx="220" cy="180" r="4" fill={active.color} />
            <circle cx="480" cy="210" r="5" fill={active.color} />
            <circle cx="690" cy="145" r="4" fill={active.color} />
          </svg>

          <div key={active.id} className="row g-4 align-items-start position-relative expz-panel-content" style={{ zIndex: 1 }}>
            {/* Left: Domain Identity & Trending */}
            <div className="col-lg-5">
              <div className="d-flex align-items-center gap-3 mb-3">
                <span
                  className="d-inline-flex align-items-center justify-content-center rounded-3"
                  style={{
                    width: 48,
                    height: 48,
                    background: "rgba(67, 133, 255, 0.14)",
                    color: active.color,
                    fontSize: "1.4rem",
                  }}
                >
                  <i className={`bi ${active.icon}`} />
                </span>
                <h3 className="fw-bold mb-0">{active.title}</h3>
              </div>

              <div className="mb-4">
                <div className="text-uppercase fw-semibold mb-2 d-flex align-items-center gap-2" style={{ fontSize: "0.74rem", letterSpacing: "0.08em", color: "#8865FF" }}>
                  <i className="bi bi-fire" /> Trending Topics
                </div>
                <div className="d-flex flex-wrap gap-2">
                  {active.trending.map((t, idx) => (
                    <span
                      key={`${active.key || active.title}-${t}`}
                      className="px-3 py-1 rounded-pill fw-semibold skill-chip-animate"
                      style={{
                        background: "rgba(136,101,255,0.14)",
                        border: "1px solid rgba(136,101,255,0.35)",
                        fontSize: "0.78rem",
                        animationDelay: `${idx * 70}ms`,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-3">
                <div className="text-uppercase fw-semibold mb-2" style={{ fontSize: "0.74rem", letterSpacing: "0.08em", color: "#36D6E8" }}>
                  Relevant Training Programs
                </div>
                <div className="d-flex flex-wrap gap-2">
                  {active.training.map((prog, idx) => (
                    <a
                      key={`${active.id}-${prog}`}
                      href="#training"
                      className="px-3 py-1 rounded-3 text-decoration-none fw-medium skill-chip-animate"
                      style={{
                        background: "rgba(67,133,255,0.12)",
                        border: "1px solid rgba(67,133,255,0.3)",
                        color: "#4385FF",
                        fontSize: "0.82rem",
                        animationDelay: `${180 + idx * 60}ms`,
                      }}
                    >
                      {prog} →
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Technologies, Specializations, Architecture Concepts */}
            <div className="col-lg-7">
              <div className="mb-4">
                <div className="text-uppercase fw-semibold mb-3" style={{ fontSize: "0.74rem", letterSpacing: "0.08em", color: "#36D6E8" }}>
                  Technologies
                </div>
                <div className="d-flex flex-wrap gap-2">
                  {active.technologies.map((tech, idx) => (
                    <span
                      key={`${active.id}-${tech.name}`}
                      className="px-3 py-2 rounded-3 fw-medium d-inline-flex align-items-center gap-2 tech-pill-motion expz-tech-pill skill-chip-animate"
                      style={{
                        background: "rgba(255, 255, 255, 0.96)",
                        border: "1px solid var(--border-dark)",
                        color: "#0F172A",
                        fontSize: "0.86rem",
                        animationDelay: `${idx * 45}ms`,
                      }}
                    >
                      <img src={tech.logo} alt={tech.name} style={{ width: 18, height: 18, objectFit: "contain" }} />
                      {tech.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="row g-3">
                <div className="col-md-6">
                  <div className="p-3 rounded-3 h-100 card skill-detail-card" style={{ background: "rgba(128,128,128,0.06)", border: "1px solid var(--border-dark)" }}>
                    <div className="text-uppercase fw-semibold mb-2" style={{ fontSize: "0.72rem", letterSpacing: "0.08em", color: "#4385FF" }}>
                      Specialization Areas
                    </div>
                    <ul className="list-unstyled mb-0" style={{ fontSize: "0.85rem" }}>
                      {active.specializations.map((s, idx) => (
                        <li
                          key={`${active.title}-${s}`}
                          className="mb-1 skill-chip-animate"
                          style={{ animationDelay: `${idx * 75}ms` }}
                        >
                          <i className="bi bi-check2 me-2" style={{ color: "#36D6E8" }} />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="p-3 rounded-3 h-100 card skill-detail-card" style={{ background: "rgba(128,128,128,0.06)", border: "1px solid var(--border-dark)" }}>
                    <div className="text-uppercase fw-semibold mb-2" style={{ fontSize: "0.72rem", letterSpacing: "0.08em", color: "#8865FF" }}>
                      Related Architecture Concepts
                    </div>
                    <ul className="list-unstyled mb-0" style={{ fontSize: "0.85rem" }}>
                      {active.architecture.map((a, idx) => (
                        <li
                          key={`${active.title}-${a}`}
                          className="mb-1 skill-chip-animate"
                          style={{ animationDelay: `${idx * 75}ms` }}
                        >
                          <i className="bi bi-diagram-2 me-2" style={{ color: "#8865FF" }} />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Complete Technical Skills Matrix (Original Vast Showcase in Modern Style) */}
        <div
          ref={matrixRef}
          className={`mt-5 expz-matrix-group${matrixInView ? " expz-matrix-in-view" : ""}`}
        >
          <div className="text-center mb-4">
            <h3 className="fw-bold">Complete Technical Skills Matrix</h3>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.94rem" }}>
              Comprehensive breakdown across Programming, Databases, Multi-Cloud, Big Data, DevOps, and Security.
            </p>
          </div>
          <div className="row g-4">
            {[
              {
                title: "Generative AI, Agentic AI & LLMs",
                icon: "bi-stars",
                color: "#8865FF",
                items: [
                  "Foundation & Reasoning LLMs: OpenAI (GPT-4o, o1/o3), Anthropic Claude, Google Gemini, Llama 3, Mistral, DeepSeek, Qwen",
                  "Agentic AI & Orchestration: LangGraph, CrewAI, AutoGen, OpenAI Agents SDK, Model Context Protocol (MCP), Tool Use & Function Calling, n8n AI Workflows",
                  "RAG & Knowledge Systems: Hybrid Search, Agentic RAG, GraphRAG, Chunking & Reranking, LangChain, LlamaIndex, Vector Stores (Pinecone, Qdrant, Milvus, Weaviate, FAISS)",
                  "Fine-Tuning, Evaluation & LLMOps: LoRA/QLoRA, PEFT, RLHF/DPO, Hugging Face, vLLM, Guardrails, Prompt Engineering, LangSmith, RAGAS & Observability",
                ],
              },
              {
                title: "Programming & Scripting",
                icon: "bi-code-slash",
                color: "#4385FF",
                items: [
                  "Python (Basic to Advance: OOP, Design Patterns, Decorators, Metaclasses, Flask, FastAPI, Django, Gunicorn, Boto3, AWS CDK, NumPy, Pandas, TensorFlow, PyTorch, JAX, Hugging Face, DeepSpeed)",
                  "Scala (Basic to Advance: Pattern Matching, Traits, Concurrency, Akka/SBT, Implicits, Monads, Functors, Effect Systems)",
                  "Java (Core & Advance), MS.Net (VB.Net, C#.Net, ADO.Net, LINQ, MVC, MVVM), Node.js",
                  "Scripting & Data Formats: PowerShell, Linux Shell Scripting, JSON, YAML, XML, Big Data Scala & R",
                ],
              },
              {
                title: "Databases, Vector & Search Stores",
                icon: "bi-database",
                color: "#36D6E8",
                items: [
                  "SQL & PL/SQL (DML, DDL, Joins, Subqueries, Cursors, Procedures, Triggers, Indexes)",
                  "RDBMS & Data Warehouses: MySQL, SQL Server, PostgreSQL, Snowflake, Azure Synapse Analytics, GCP BigQuery, Azure OneLake Fabric, AWS Redshift",
                  "Key-Value & Time Series: Redis, Riak, Amazon DynamoDB, InfluxDB, TimescaleDB, Prometheus, OpenTSDB",
                  "Vector & Search Databases: Pinecone, Weaviate, FAISS, Milvus, Qdrant, Vespa, Elasticsearch, Apache Solr, Logstash, Kibana",
                  "Distributed Storage: Hadoop HDFS, Amazon S3, Google Cloud Storage",
                ],
              },
              {
                title: "Multi-Cloud (AWS, Azure, GCP & Twilio)",
                icon: "bi-clouds",
                color: "#8865FF",
                items: [
                  "AWS: EC2, Lambda, ECS, EKS, S3, EBS, EFS, CloudFormation, CloudWatch, VPC, API Gateway, IAM, Route53, RDS, DynamoDB, Glue, Redshift, SageMaker, Athena, EMR, Kinesis, QuickSight, CodePipeline",
                  "Microsoft Azure: VMs, Azure Functions, App Service, Blob Storage, Data Lake Gen2, Synapse Analytics, OneLake, Azure Data Fabric, HDInsight, Databricks, Azure DevOps, VNet, Entra ID / AD, SSO",
                  "GCP: Compute Engine, App Engine, GKE, Cloud Functions, Cloud Storage, Cloud SQL, Dataflow, BigQuery, Dataproc, Vertex AI, Vision/Speech/NLP APIs",
                  "Tele Cloud (Twilio): Serverless Functions, Autopilot, TaskRouter, Flex UI, Interactive IVR, Programmable SMS/Voice",
                ],
              },
              {
                title: "Big Data (Hadoop, Spark & Databricks)",
                icon: "bi-hdd-stack",
                color: "#F59E0B",
                items: [
                  "Hadoop: Apache Hadoop Ecosystem, MapReduce & HDFS Architecture, Ambari & Cloudera Administration",
                  "Apache Spark: Core, PySpark, Spark SQL, Scala Spark, DAG Scheduler, Catalyst & Cost-Based Optimizer, Broadcast & Accumulators",
                  "Databricks: E2 Runtime Architecture, Unity Catalog, Execution Plans, CI/CD on Databricks, Delta Lakehouse & Engine, MLflow Model Tracking & Drift Monitoring",
                ],
              },
              {
                title: "DevOps, Containers & Platform Engineering",
                icon: "bi-infinity",
                color: "#10B981",
                items: [
                  "Containers: Docker, Docker Compose, Docker Swarm, Kubernetes, AWS (ECS, ECR), Azure (AKS, ACR), GCP (GKE)",
                  "CI/CD & IaC: GitHub, Bitbucket, GitLab, Jenkins, Terraform, Ansible, Chef, Puppet, Octopus Deploy",
                  "Monitoring & Testing: Prometheus, Dynatrace, Splunk, Datadog, Selenium, CloudRepo",
                ],
              },
            ].map((group, gIdx) => (
              <div key={group.title} className="col-lg-6">
                <div
                  className="dark-card p-4 h-100 expz-matrix-card"
                  style={{ transitionDelay: `${gIdx * 80}ms` }}
                >
                  <h5 className="fw-bold mb-3 d-flex align-items-center gap-2">
                    <i className={`bi ${group.icon} expz-matrix-icon`} style={{ color: group.color }} />
                    {group.title}
                  </h5>
                  <ul className="list-unstyled mb-0" style={{ fontSize: "0.86rem", color: "var(--text-secondary)" }}>
                    {group.items.map((item, idx) => {
                      const colonIdx = item.indexOf(":");
                      const hasLabel = colonIdx !== -1;
                      const label = hasLabel ? item.slice(0, colonIdx) : null;
                      const rest = hasLabel ? item.slice(colonIdx + 1) : item;
                      return (
                        <li key={idx} className="mb-2 d-flex align-items-start gap-2">
                          <i className="bi bi-chevron-right mt-1" style={{ color: group.color, flexShrink: 0, fontSize: "0.75rem" }} />
                          <span>
                            {label && (
                              <strong style={{ color: "var(--text-primary)", fontWeight: 700 }}>
                                {label}:
                              </strong>
                            )}
                            {rest}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

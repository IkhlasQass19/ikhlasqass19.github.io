const github = "https://github.com/IkhlasQass19";

export const skills = [
  {
    id: "backend", category: "Backend engineering", icon: "python", brand: "Python",
    title: "Typed Python services",
    description: "I use FastAPI and Pydantic to make the contract between a service and its callers explicit. At Oracle, that includes APIs secured with OAuth 2.0 and JWT.",
    technologies: ["Python", "FastAPI", "Pydantic", "OAuth 2.0"],
    evidence: "Read the FutureStack API implementation", href: github + "/FutureStack-AI/blob/main/backend/futurestack/api.py",
  },
  {
    id: "ai", category: "Artificial intelligence", icon: "pytorch", brand: "PyTorch",
    title: "AI systems under evaluation",
    description: "I design retrieval and tool-calling workflows, then examine the evidence behind their outputs. My public projects also compare learned models with simpler baselines on held-out data.",
    technologies: ["MCP", "LangGraph", "PyTorch", "Retrieval-augmented generation"],
    evidence: "Inspect the FutureStack evaluation rubric", href: github + "/FutureStack-AI/blob/main/evaluation/README.md",
  },
  {
    id: "data", category: "Databases", icon: "postgresql", brand: "PostgreSQL",
    title: "Data models and retrieval",
    description: "My Oracle work includes relational design and version-controlled schema migrations. In FutureStack, a PostgreSQL deployment adds vector retrieval to a reproducible local workflow.",
    technologies: ["Oracle Database", "SQL and PL/SQL", "Liquibase", "PostgreSQL", "pgvector"],
    evidence: "Explore the FutureStack storage layer", href: github + "/FutureStack-AI/blob/main/backend/futurestack/storage.py",
  },
  {
    id: "cloud", category: "Cloud and infrastructure", icon: "docker", brand: "Docker",
    title: "Running services in the cloud",
    description: "I support agricultural data workloads on Oracle Cloud Infrastructure and Oracle Kubernetes Engine. ModelGuardian includes a local Compose stack and an optional Kubernetes deployment.",
    technologies: ["OCI", "Kubernetes", "Docker", "OKE"],
    evidence: "Inspect the ModelGuardian deployment", href: github + "/ModelGuardian/blob/main/docs/deployment.md",
  },
  {
    id: "devops", category: "DevOps and tooling", icon: "githubactions", brand: "GitHub Actions",
    title: "Observable releases",
    description: "I work with deployment automation, distributed tracing and automated tests. ModelGuardian’s incident harness exercises promotion and rollback decisions with actual requests to the application.",
    technologies: ["OCI DevOps", "GitHub Actions", "OpenTelemetry", "Pytest"],
    evidence: "Read the incident rehearsal results", href: github + "/ModelGuardian/blob/main/docs/incidents.md",
  },
  {
    id: "architecture", category: "Software architecture", icon: "", brand: "Dependency graph",
    title: "Design through simulation",
    description: "I model dependencies, queueing and capacity assumptions to explore trade-offs. FutureStack compares two architecture revisions against the same simulated workload.",
    technologies: ["Distributed systems", "NetworkX", "SimPy", "Microservices"],
    evidence: "Follow the ticketing simulation", href: github + "/FutureStack-AI/blob/main/docs/simulation.md",
  },
  {
    id: "frontend", category: "Frontend engineering", icon: "react", brand: "React",
    title: "Interfaces for inspection",
    description: "My project frontends let readers follow an engineering result back to its inputs. FutureStack uses React Flow to make service dependencies editable in the browser.",
    technologies: ["React", "TypeScript", "React Flow", "Next.js"],
    evidence: "Browse the FutureStack frontend", href: github + "/FutureStack-AI/tree/main/web",
  },
] as const;

export const roles = [
  {
    title: "Application Software Engineer II", dates: "October 2025 – present",
    description: "I design MCP servers, tool-calling workflows and FastAPI services for crop-health assessment. I evaluate retrieval quality and inference costs, and contribute to architecture decisions and code reviews.",
    tools: "Python · FastAPI · MCP · LangChain · OpenTelemetry",
  },
  {
    title: "Application Software Engineer I", dates: "September 2024 – October 2025",
    description: "I helped move agricultural forecasting from research through MVP and into production, writing backend specifications, automating data ingestion and versioning database changes.",
    tools: "SQL · PL/SQL · Liquibase · Oracle Kubernetes Engine",
  },
  {
    title: "Research Intern", dates: "March 2024 – September 2024",
    description: "I researched cloud networking, telemetry and logging, and contributed to a streaming framework connecting databases and virtual machines for agricultural and extreme-weather analysis.",
    tools: "Oracle Cloud Infrastructure · Data streaming · Telemetry",
  },
] as const;

export const notes = [
  {
    source: "FutureStack AI", title: "Reading a time-machine experiment",
    summary: "How queueing assumptions shape a simulated architecture’s throughput and latency.",
    href: github + "/FutureStack-AI/blob/main/docs/simulation.md",
  },
  {
    source: "ModelGuardian", title: "Incident rehearsal and measurements",
    summary: "What a model release controller does when a candidate fails, slows down or starts receiving shifted data.",
    href: github + "/ModelGuardian/blob/main/docs/incidents.md",
  },
  {
    source: "BioChem Atlas AI", title: "Predicting aqueous solubility from structure",
    summary: "How scaffold-aware splits and calibration shape the interpretation of a molecular property benchmark.",
    href: github + "/Biochem-atlas/blob/main/docs/modeling.md",
  },
] as const;

export const commits = [
  { repo: "DriftSense-AI", sha: "61ec53e", title: "Published the DriftSense application", href: github + "/DriftSense-AI/commit/61ec53e015492ab337a8c101df598fdb4c5ffc51" },
  { repo: "Biochem-atlas", sha: "721e509", title: "Published the BioChem Atlas application", href: github + "/Biochem-atlas/commit/721e5093da041c2dfa26aa9230f93e1b8fb5fad6" },
] as const;

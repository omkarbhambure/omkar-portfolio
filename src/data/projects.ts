export const PROJECTS_DATA = [
  {
    title: "AI-Powered Claims Intelligence Platform",
    techStack: "Java, Spring Boot, OpenAI API, Kafka, AWS, pgvector",
    bullets: [
      "Built an LLM-integrated backend that ingests raw claims via Kafka and routes them through a GPT-4o pipeline, auto-detecting fraud and reducing manual workload by 62%.",
      "Designed a vector-search layer using PostgreSQL pgvector for historical claim retrieval, boosting fraud detection precision by 41% over rule-based systems.",
      "Containerized and deployed on AWS EKS with HPA, sustaining 10,000+ concurrent claim events per second."
    ]
  },
  {
    title: "Event-Driven Distributed Banking Ledger",
    techStack: "CQRS, Event Sourcing, Spring Boot, DynamoDB",
    bullets: [
      "Architected a CQRS + Event Sourcing ledger where every financial transaction is an immutable Kafka event, enabling full audit trails and zero data reconciliation incidents.",
      "Separated read/write models using DynamoDB, serving 50,000 concurrent balance queries per second.",
      "Automated saga-based distributed rollbacks using Spring State Machine for partial failure scenarios."
    ]
  },
  {
    title: "LLMoC: Performance Modeling for Cerebras WSE",
    techStack: "Python, CUDA, MPI, Docker",
    bullets: [
      "Developed an analytical model to simulate memory and compute throughput of the Cerebras Wafer-Scale Engine.",
      "Built automated experiment pipelines to measure scaling behavior, providing baselines for capacity planning and runtime tuning."
    ]
  },
  {
    title: "EmoSync: Adaptive UI",
    techStack: "Python, OpenCV, PyTorch, React",
    bullets: [
      "Engineered a real-time facial emotion recognition pipeline using OpenCV and PyTorch.",
      "Dynamically altered UI frontend states based on detected user emotion to improve accessibility and user engagement."
    ]
  }
];

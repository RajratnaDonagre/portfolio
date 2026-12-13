const PROJECTS = [
  {
    id: "phishguard",
    title: "Cyber Threat Intelligence Dashboard",
    category: "Threat Intelligence",
    shortSummary: "A Python and Flask threat intelligence dashboard for checking IP, domain, and URL abuse scores, tracking risk trends, and reviewing stored indicators.",
    tech: ["Python", "Flask", "SQLite3", "Chart.js", "AbuseIPDB API"],
    github: "https://github.com/RajratnaDonagre/CTIDB-mini-pro",
    screenshots: [
      { src: "images/cti-dashboard.png", caption: "CTI dashboard with AbuseIPDB lookup, risk metrics, chart, and stored IP intelligence" }
    ],
    problem: "Security analysts often switch between multiple tools to check suspicious IPs, URLs, and emails, slowing down triage.",
    features: [
      "Check IP addresses, domains, and URLs against AbuseIPDB and review abuse scores.",
      "Summarize logged indicators, priority threats, and average risk score at a glance.",
      "Visualize recent abuse scores in a chart to spot high-risk indicators.",
      "Search and filter stored IP intelligence with severity, country, and last-checked details."
    ],
    results: "Reduced manual IP triage time and provided a centralized, audit-ready log view for SOC demonstrations."
  }
];
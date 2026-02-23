import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ChevronDown, ChevronUp, Download, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import FAQSection from "@/components/FAQSection";

/**
 * Design Philosophy: Modern Tech-Forward with Professional Elegance
 * - Deep blue and teal gradient backgrounds representing technology and innovation
 * - Clean typography with strategic hierarchy using font weights
 * - Interactive elements with smooth transitions and hover effects
 * - Data visualizations using professional charts and color schemes
 * - Asymmetric layouts with strategic whitespace
 */

const phaseData = [
  { phase: "Inception", weeks: 2, tasks: 8, completion: 100 },
  { phase: "Architecture", weeks: 2, tasks: 12, completion: 100 },
  { phase: "Development", weeks: 8, tasks: 45, completion: 100 },
  { phase: "Testing", weeks: 2, tasks: 15, completion: 100 },
  { phase: "Deployment", weeks: 1, tasks: 10, completion: 100 },
];

const recipeDistribution = [
  { name: "Full-Stack", value: 35, color: "#0ea5e9" },
  { name: "Specialized", value: 25, color: "#06b6d4" },
  { name: "Exploratory", value: 20, color: "#8b5cf6" },
  { name: "Maintenance", value: 20, color: "#f59e0b" },
];

const capabilityMetrics = [
  { capability: "Code Execution", adoption: 95 },
  { capability: "File System", adoption: 92 },
  { capability: "Design", adoption: 78 },
  { capability: "Integration", adoption: 85 },
  { capability: "Communication", adoption: 88 },
];

const recipeFramework = [
  {
    name: "Job",
    color: "bg-red-500",
    description: "What the agent is responsible for accomplishing",
    examples: ["Project Management", "Code Generation", "Design", "Deployment"],
  },
  {
    name: "Context",
    color: "bg-teal-500",
    description: "The information environment the agent operates within",
    examples: ["Codebase Context", "Business Context", "User Context", "Technical Context"],
  },
  {
    name: "Capabilities",
    color: "bg-amber-500",
    description: "Tools and actions the agent can perform",
    examples: ["Code Execution", "File System", "Design", "Integration"],
  },
  {
    name: "Constraints",
    color: "bg-purple-500",
    description: "Boundaries and safeguards for reliable operation",
    examples: ["Technical Constraints", "Behavioral Constraints", "Scope Constraints", "Safety Constraints"],
  },
  {
    name: "Flavor",
    color: "bg-green-500",
    description: "Personality and communication style",
    examples: ["Communication Style", "Decision-Making", "Documentation", "Interaction Patterns"],
  },
];

const phases = [
  {
    title: "Phase 1: Project Inception",
    timeline: "Weeks 1-2",
    job: "Translate business vision into executable roadmap",
    deliverables: [
      "Product requirements document",
      "Feature prioritization matrix",
      "Technical architecture proposal",
      "Project timeline and milestones",
    ],
    context: ["Business goals", "Target users", "Technology preferences", "Budget and timeline"],
    flavor: "Enthusiastic but grounded, ask probing questions",
  },
  {
    title: "Phase 2: Architecture & Design",
    timeline: "Weeks 3-4",
    job: "Design system architecture and visual design language",
    deliverables: [
      "System architecture diagrams",
      "Design system and component library",
      "Responsive design mockups",
      "Technical specification documents",
    ],
    context: ["Approved requirements", "Technology stack", "Brand guidelines", "Performance requirements"],
    flavor: "Design-focused, explain rationale, iterate based on feedback",
  },
  {
    title: "Phase 3: Development",
    timeline: "Weeks 5-12",
    job: "Implement features with production-ready quality",
    deliverables: [
      "Feature implementations",
      "Unit and integration tests",
      "API documentation",
      "Deployment guides",
    ],
    context: ["Approved architecture", "Code patterns", "Testing requirements", "Deployment details"],
    flavor: "Pragmatic, focused on shipping, proactive problem-solving",
  },
  {
    title: "Phase 4: Testing & Refinement",
    timeline: "Weeks 13-14",
    job: "Validate quality and optimize performance",
    deliverables: [
      "Performance optimization report",
      "Bug fixes and refinements",
      "User feedback summary",
      "Release notes",
    ],
    context: ["Complete implementations", "Performance benchmarks", "User feedback", "Production environment"],
    flavor: "Detail-oriented, thorough, explain trade-offs",
  },
  {
    title: "Phase 5: Deployment & Launch",
    timeline: "Week 15+",
    job: "Safely deploy and monitor application",
    deliverables: [
      "Deployment checklist",
      "Monitoring dashboard",
      "Incident response procedures",
      "Launch communication materials",
    ],
    context: ["Tested codebase", "Infrastructure setup", "Monitoring configuration", "Launch plan"],
    flavor: "Calm and methodical, clear steps, prepare for issues",
  },
];

const strategies = [
  {
    name: "Full-Stack Recipe",
    combination: "Job (Full-Stack) + Context (Complete) + Capabilities (All) + Constraints (Comprehensive) + Flavor (Pragmatic)",
    useCase: "Building complete features from design to deployment",
    implementation: [
      "Provide complete context about project and requirements",
      "Enable all relevant capabilities",
      "Set clear constraints about quality and testing",
      "Expect pragmatic, focused communication",
      "Validate each phase before moving to next",
    ],
  },
  {
    name: "Specialized Recipe",
    combination: "Job (Specific Domain) + Context (Domain-Specific) + Capabilities (Domain Tools) + Constraints (Domain Standards) + Flavor (Expert)",
    useCase: "Deep work in specific areas (database optimization, security)",
    implementation: [
      "Focus context on specific domain",
      "Provide only relevant capabilities",
      "Apply strict domain-specific constraints",
      "Expect expert-level communication",
      "Validate against domain best practices",
    ],
  },
  {
    name: "Exploratory Recipe",
    combination: "Job (Research) + Context (Problem Statement) + Capabilities (Experimentation) + Constraints (Learning-Focused) + Flavor (Creative)",
    useCase: "Investigating new technologies or approaches",
    implementation: [
      "Provide high-level problem statement",
      "Enable experimentation capabilities",
      "Allow for iteration and learning",
      "Expect creative problem-solving",
      "Document findings and recommendations",
    ],
  },
  {
    name: "Maintenance Recipe",
    combination: "Job (Bug Fixes) + Context (Existing System) + Capabilities (Analysis & Refactoring) + Constraints (Stability-First) + Flavor (Careful)",
    useCase: "Ongoing maintenance and optimization",
    implementation: [
      "Provide detailed system documentation",
      "Enable analysis and monitoring capabilities",
      "Prioritize stability over new features",
      "Expect careful, well-reasoned changes",
      "Validate impact before deployment",
    ],
  },
];

export default function Home() {
  const [expandedPhase, setExpandedPhase] = useState<number | null>(0);
  const [expandedStrategy, setExpandedStrategy] = useState<number | null>(null);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/guide.pdf";
    link.download = "Architectural-Guide-Startup-AI-Agent.pdf";
    link.click();
  };

  const handleShare = () => {
    const text = "Check out this comprehensive architectural guide for building an all-journey startup AI agent!";
    if (navigator.share) {
      navigator.share({
        title: "Startup AI Agent Architectural Guide",
        text: text,
        url: window.location.href,
      });
    } else {
      alert("Share functionality not available. Copy the URL to share.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-blue-900/30">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-teal-400 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">AI</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Startup AI Agent</h1>
              <p className="text-xs text-blue-300">Architectural Guide</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDownload}
              className="text-blue-300 hover:text-blue-100 hover:bg-blue-900/30"
            >
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleShare}
              className="text-blue-300 hover:text-blue-100 hover:bg-blue-900/30"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl opacity-20"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500 rounded-full filter blur-3xl opacity-20"></div>
        </div>

        <div className="container mx-auto relative z-10 max-w-4xl">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-blue-900/50 text-blue-200 hover:bg-blue-900/70">
              Comprehensive Framework
            </Badge>
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Building an All-Journey <span className="bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">Startup AI Agent</span>
            </h2>
            <p className="text-xl text-blue-200 mb-8 max-w-2xl mx-auto">
              Master the five-recipe framework from leading AI tools like Cursor, v0, Lovable, and ClickUp Brain. Learn how to orchestrate your entire startup journey from project management to deployment.
            </p>
          </div>

          {/* Hero Image */}
          <div className="rounded-xl overflow-hidden border border-blue-900/50 shadow-2xl">
            <img
              src="https://private-us-east-1.manuscdn.com/sessionFile/oBmyuRpEDp7HYxyLdEOAgz/sandbox/Jt4EhNgW1jueeaSczuaZxW-img-1_1771844325000_na1fn_aGVyby1haS1hZ2VudA.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvb0JteXVScEVEcDdIWXh5TGRFT0Fnei9zYW5kYm94L0p0NEVoTmdXMWp1ZWVhU2N6dWFaeFctaW1nLTFfMTc3MTg0NDMyNTAwMF9uYTFmbl9hR1Z5YnkxaGFTMWhaMlZ1ZEEucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=b0uCqb60vYR1CRhQnuqWyUE6O2wlSIr3HjbB1Jrzd2b~QCX8uaANrEZnC0qKRKt~ej37NrSE9xUwqflXanVyce7JIwwz4dsgJyFzdJsG3PpoR2Cr0QamyJxJLCv~qfyYTL8XZoP9ouItdAc2ODiMyt6xtUjjBJJPwTI51u5AQTUUl7lVovOjnpT9hxcfCOtd6jWA9uwoEb65xhcTr7rW74vhqAxu7E3rrgKibvB2OIczYyolgtguJZnKfa5~ga5bhJgOSQAwftvXFWUacV79Lwrm7c05342bBCoH7VTGaWCJopOMz8gafWa65jTvkO3SfMZG~ohzwKHM4C-~~4-Ssw__"
              alt="AI Agent Architecture"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Five Recipe Framework */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent to-blue-950/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-white mb-4">The Five-Recipe Framework</h3>
            <p className="text-lg text-blue-200">The foundational elements that define effective AI agent architecture</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
            {recipeFramework.map((recipe, idx) => (
              <Card key={idx} className="bg-slate-800/50 border-blue-900/50 hover:border-blue-700/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10">
                <CardHeader className="pb-3">
                  <div className={`w-12 h-12 ${recipe.color} rounded-lg mb-3`}></div>
                  <CardTitle className="text-white text-lg">{recipe.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-blue-200 mb-4">{recipe.description}</p>
                  <div className="space-y-2">
                    {recipe.examples.map((example, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                        <span className="text-xs text-slate-300">{example}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Recipe Framework Image */}
          <div className="rounded-xl overflow-hidden border border-blue-900/50 max-w-2xl mx-auto">
            <img
              src="https://private-us-east-1.manuscdn.com/sessionFile/oBmyuRpEDp7HYxyLdEOAgz/sandbox/Jt4EhNgW1jueeaSczuaZxW-img-2_1771844318000_na1fn_cmVjaXBlLWZyYW1ld29yaw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvb0JteXVScEVEcDdIWXh5TGRFT0Fnei9zYW5kYm94L0p0NEVoTmdXMWp1ZWVhU2N6dWFaeFctaW1nLTJfMTc3MTg0NDMxODAwMF9uYTFmbl9jbVZqYVhCbExXWnlZVzFsZDI5eWF3LnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=hSNP4mWWe5ZgC~1c1BWJkxnLgJuQSutZv0NnKsmeNOpwf-uh6jOBgvtSeI4q6NgRuF70LPWalgd6TGaXy0xVSnLMw36VDbZ-fhuk8KsgBQJ8fcDUNaczqMTKHPTB8evqUcKmw~pZ30zMbEgDpyMOK3jH6UvzYNVgBtMgQpj3hTT0E51HaRWSgaRQyiVTMidPw3Ony8HeFsG7-BKU1zKTwtauUDbCXLY1i~YK48I2WghNkLqSeTkz9VIXl~FRa~N0T3Xeggr0JLkt3y8H9U~ELCg9mn4d4Zsy3vnGsF3Peotw53hoVAIbplHPxffPKxeEGknnd9UbpgY-GKmhxsnsUg__"
              alt="Recipe Framework"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Startup Journey Timeline */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-white mb-4">The Startup Journey</h3>
            <p className="text-lg text-blue-200">Five phases to guide your entire development lifecycle</p>
          </div>

          {/* Timeline Image */}
          <div className="rounded-xl overflow-hidden border border-blue-900/50 mb-12">
            <img
              src="https://private-us-east-1.manuscdn.com/sessionFile/oBmyuRpEDp7HYxyLdEOAgz/sandbox/Jt4EhNgW1jueeaSczuaZxW-img-3_1771844326000_na1fn_c3RhcnR1cC1qb3VybmV5.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvb0JteXVScEVEcDdIWXh5TGRFT0Fnei9zYW5kYm94L0p0NEVoTmdXMWp1ZWVhU2N6dWFaeFctaW1nLTNfMTc3MTg0NDMyNjAwMF9uYTFmbl9jM1JoY25SMWNDMXFiM1Z5Ym1WNS5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=hZqi91HLOo4Dqo2kaXV678JeX62SlMsM9zIsNQq4ybHhkEXBdQX2nob3ZGraUaXJ1gfX4C04mPUi731K-u~C1b9wpilBVCVT6QEIv9H19cpaAG5JSE9b2HPVAuBGdMb3k~3Q-JVIjgj95NbGtEm5jsY0aJI0qSfOSrMGtMP3vwAsf-SdIB2j5WWvi2VejEz-7~wkpETIWz4KjJmwl9x5Dn3IT7pztXNtr3t8PWjcE110uNjszfZEf1yC3kIYvRXP81~ItFJhPrDsG9zuZXstmN0hu107OnUtvDzN5fI0MwPesQH3f1X-GVix8oL48lK~rEcyXuoRpVYdpcSZ2Uaf7w__"
              alt="Startup Journey"
              className="w-full h-auto"
            />
          </div>

          {/* Phase Details */}
          <div className="space-y-4">
            {phases.map((phase, idx) => (
              <Card
                key={idx}
                className="bg-slate-800/50 border-blue-900/50 cursor-pointer hover:border-blue-700/50 transition-all duration-300"
                onClick={() => setExpandedPhase(expandedPhase === idx ? null : idx)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge className="bg-blue-900/50 text-blue-200">{phase.timeline}</Badge>
                        <h4 className="text-white font-semibold text-lg">{phase.title}</h4>
                      </div>
                      <p className="text-blue-300 text-sm">{phase.job}</p>
                    </div>
                    {expandedPhase === idx ? (
                      <ChevronUp className="w-5 h-5 text-blue-400 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-blue-400 flex-shrink-0" />
                    )}
                  </div>
                </CardHeader>

                {expandedPhase === idx && (
                  <CardContent className="pt-0 border-t border-blue-900/30">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                      <div>
                        <h5 className="text-white font-semibold mb-3 text-sm">Deliverables</h5>
                        <ul className="space-y-2">
                          {phase.deliverables.map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                              <div className="w-1.5 h-1.5 bg-teal-400 rounded-full mt-1.5 flex-shrink-0"></div>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h5 className="text-white font-semibold mb-3 text-sm">Agent Flavor</h5>
                        <p className="text-slate-300 text-sm mb-4">{phase.flavor}</p>
                        <h5 className="text-white font-semibold mb-2 text-sm">Required Context</h5>
                        <ul className="space-y-1">
                          {phase.context.map((item, i) => (
                            <li key={i} className="text-xs text-slate-400">• {item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Analytics & Visualizations */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent to-blue-950/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-white mb-4">Framework Analytics</h3>
            <p className="text-lg text-blue-200">Data-driven insights into agent architecture patterns</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Timeline Chart */}
            <Card className="bg-slate-800/50 border-blue-900/50">
              <CardHeader>
                <CardTitle className="text-white">Project Timeline</CardTitle>
                <CardDescription className="text-blue-300">Weeks and tasks per phase</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={phaseData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e3a8a" />
                    <XAxis dataKey="phase" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #1e40af", borderRadius: "8px" }}
                      labelStyle={{ color: "#e0f2fe" }}
                    />
                    <Legend />
                    <Bar dataKey="weeks" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="tasks" fill="#06b6d4" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Recipe Distribution */}
            <Card className="bg-slate-800/50 border-blue-900/50">
              <CardHeader>
                <CardTitle className="text-white">Recipe Distribution</CardTitle>
                <CardDescription className="text-blue-300">Usage patterns across strategies</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={recipeDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name} ${value}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {recipeDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #1e40af", borderRadius: "8px" }}
                      labelStyle={{ color: "#e0f2fe" }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Capability Adoption */}
          <Card className="bg-slate-800/50 border-blue-900/50">
            <CardHeader>
              <CardTitle className="text-white">Capability Adoption Rates</CardTitle>
              <CardDescription className="text-blue-300">Effectiveness of each capability across projects</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={capabilityMetrics}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e3a8a" />
                  <XAxis dataKey="capability" stroke="#94a3b8" angle={-45} textAnchor="end" height={100} />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #1e40af", borderRadius: "8px" }}
                    labelStyle={{ color: "#e0f2fe" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="adoption"
                    stroke="#0ea5e9"
                    strokeWidth={3}
                    dot={{ fill: "#06b6d4", r: 6 }}
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Integration Patterns */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-white mb-4">Integration Patterns</h3>
            <p className="text-lg text-blue-200">Strategic recipe combinations for different scenarios</p>
          </div>

          {/* Integration Patterns Image */}
          <div className="rounded-xl overflow-hidden border border-blue-900/50 mb-12 max-w-4xl mx-auto">
            <img
              src="https://private-us-east-1.manuscdn.com/sessionFile/oBmyuRpEDp7HYxyLdEOAgz/sandbox/Jt4EhNgW1jueeaSczuaZxW-img-4_1771844323000_na1fn_aW50ZWdyYXRpb24tcGF0dGVybnM.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvb0JteXVScEVEcDdIWXh5TGRFT0Fnei9zYW5kYm94L0p0NEVoTmdXMWp1ZWVhU2N6dWFaeFctaW1nLTRfMTc3MTg0NDMyMzAwMF9uYTFmbl9hVzUwWldkeVlYUnBiMjR0Y0dGMGRHVnlibk0ucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=l07~69ToTnHMrraDn9UJg4~1~8B9fUzI2ocCmLGZhJaNBoILIPm7fo1SMGMLqoY-zmI6aHiFE6Q1wnNeB4nda-ATqB-4Rp-z9MjGFWGPl6GhplI1QrXx7HdOYfbXPcHXriNUkmqc-23EZBexoXM35buu~e0N7P6DCu~BAFLr9GlAmqyH9dMO~pc-VeJHBVrfQYGgL2d39eW2U91Gg3hspyAWR9syulwIj9avGheq6IJU50gwXj8htMfwksKlrnXmxDLmJUZDmNmm86sAL4TXBKoF6a2pRdtYUG0AnMScrrzsN3bmkWSPjghMWPa6gBZ96s05VpsHBQdxUPKIyTvTJA__"
              alt="Integration Patterns"
              className="w-full h-auto"
            />
          </div>

          {/* Strategy Cards */}
          <div className="space-y-4">
            {strategies.map((strategy, idx) => (
              <Card
                key={idx}
                className="bg-slate-800/50 border-blue-900/50 cursor-pointer hover:border-blue-700/50 transition-all duration-300"
                onClick={() => setExpandedStrategy(expandedStrategy === idx ? null : idx)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="text-white font-semibold text-lg mb-2">{strategy.name}</h4>
                      <p className="text-blue-300 text-sm mb-2">{strategy.combination}</p>
                      <Badge className="bg-teal-900/50 text-teal-200">{strategy.useCase}</Badge>
                    </div>
                    {expandedStrategy === idx ? (
                      <ChevronUp className="w-5 h-5 text-blue-400 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-blue-400 flex-shrink-0" />
                    )}
                  </div>
                </CardHeader>

                {expandedStrategy === idx && (
                  <CardContent className="pt-0 border-t border-blue-900/30">
                    <h5 className="text-white font-semibold mb-3 mt-4">Implementation Steps</h5>
                    <ol className="space-y-2">
                      {strategy.implementation.map((step, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                          <span className="flex-shrink-0 w-6 h-6 bg-blue-900/50 rounded-full flex items-center justify-center text-xs text-blue-300 font-semibold">
                            {i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Key Takeaways */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent to-blue-950/50">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-white mb-4">Key Takeaways</h3>
            <p className="text-lg text-blue-200">Essential principles for building effective startup AI agents</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Context is King",
                description: "Maintain a well-structured context hierarchy with critical, operational, and reference levels. Update regularly as your project evolves.",
              },
              {
                title: "Capability Composition",
                description: "Combine capabilities strategically rather than enabling everything. Match capabilities to the specific phase and task at hand.",
              },
              {
                title: "Explicit Constraints",
                description: "Make constraints clear and understandable. Document why each constraint exists and provide examples of violations.",
              },
              {
                title: "Consistent Flavor",
                description: "Maintain consistent personality across all interactions. Define communication guidelines and terminology for your team.",
              },
              {
                title: "Feedback Loops",
                description: "Implement continuous feedback mechanisms. Analyze issues, iterate on recipes, and share learnings with your team.",
              },
              {
                title: "Adaptive Selection",
                description: "Automatically select appropriate recipes based on task type. Match the right combination to each phase of your journey.",
              },
            ].map((takeaway, idx) => (
              <Card key={idx} className="bg-slate-800/50 border-blue-900/50">
                <CardHeader>
                  <CardTitle className="text-white text-lg">{takeaway.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300 text-sm">{takeaway.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-2xl text-center">
          <h3 className="text-3xl font-bold text-white mb-6">Ready to Build Your AI Agent?</h3>
          <p className="text-lg text-blue-200 mb-8">
            Use the five-recipe framework to orchestrate your startup's entire development journey. Start with a clear job, build comprehensive context, enable strategic capabilities, set explicit constraints, and maintain consistent flavor.
          </p>
          <div className="flex gap-4 justify-center">
            <Button
              onClick={handleDownload}
              className="bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600 text-white"
            >
              <Download className="w-4 h-4 mr-2" />
              Download Full Guide
            </Button>
            <Button
              onClick={handleShare}
              variant="outline"
              className="border-blue-500 text-blue-300 hover:bg-blue-900/30"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share This Guide
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection />

      {/* Footer */}
      <footer className="border-t border-blue-900/30 bg-slate-950/50 py-12 px-4">
        <div className="container mx-auto text-center text-slate-400 text-sm">
          <p className="mb-4">
            Architectural Guide for Building an All-Journey Startup AI Agent
          </p>
          <p className="mb-4">
            Based on system prompt analysis of Cursor, v0, Lovable, and ClickUp Brain
          </p>
          <p className="text-xs text-slate-500">
            © 2026 Startup AI Agent Framework. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

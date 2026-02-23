import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ChevronDown, ChevronUp, Search } from "lucide-react";

/**
 * Design Philosophy: Professional Information Architecture
 * - Clean, scannable layout with clear visual hierarchy
 * - Search functionality for quick access to relevant questions
 * - Category badges for easy filtering and navigation
 * - Smooth expand/collapse animations
 * - Accessible keyboard navigation
 */

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  keywords: string[];
}

const faqData: FAQItem[] = [
  {
    id: "faq-1",
    question: "How do I get started with the five-recipe framework?",
    answer:
      "Begin by clearly defining your agent's Job—what specific problem it solves. Then gather comprehensive Context about your project, business, and technical environment. Next, enable the Capabilities your agent needs to accomplish that job. Set explicit Constraints to ensure reliability and safety. Finally, establish your agent's Flavor—how it communicates and makes decisions. Start with one phase and iterate based on feedback.",
    category: "Getting Started",
    keywords: ["framework", "start", "job", "context", "capabilities"],
  },
  {
    id: "faq-2",
    question: "What's the difference between Job and Flavor?",
    answer:
      "Job defines what the agent is responsible for accomplishing (e.g., 'implement features with production-ready quality'). Flavor defines how the agent behaves and communicates while doing that job (e.g., 'pragmatic and focused on shipping'). A job might be the same across multiple projects, but the flavor can be customized to match your team's culture and preferences.",
    category: "Framework Concepts",
    keywords: ["job", "flavor", "difference", "responsibility", "behavior"],
  },
  {
    id: "faq-3",
    question: "How should I structure Context for my project?",
    answer:
      "Organize context into three hierarchical levels: Level 1 (Critical) includes business goals, user needs, and current blockers. Level 2 (Operational) covers architecture, code patterns, and deployment procedures. Level 3 (Reference) contains documentation, standards, and historical decisions. This hierarchy ensures the agent focuses on what matters most while having access to detailed information when needed.",
    category: "Context Management",
    keywords: ["context", "structure", "hierarchy", "levels", "organization"],
  },
  {
    id: "faq-4",
    question: "When should I enable all Capabilities vs. a subset?",
    answer:
      "Enable all capabilities only for full-stack development work where you need end-to-end feature implementation. For specialized work (e.g., database optimization), enable only domain-relevant capabilities. This focused approach prevents scope creep and keeps the agent focused. You can always enable additional capabilities as the project evolves.",
    category: "Capabilities",
    keywords: ["capabilities", "enable", "subset", "focused", "scope"],
  },
  {
    id: "faq-5",
    question: "How do I set effective Constraints?",
    answer:
      "Make constraints explicit and understandable by documenting why each exists. Provide clear examples of what violates each constraint. Constraints should cover technical boundaries (no production deployment without approval), behavioral expectations (explain decisions), scope limits (frontend-only), and safety measures (prevent infinite loops). Review and update constraints as your project matures.",
    category: "Constraints",
    keywords: ["constraints", "effective", "boundaries", "safety", "documentation"],
  },
  {
    id: "faq-6",
    question: "What's the best way to combine recipes for my startup?",
    answer:
      "Match recipe combinations to your current phase: Use Full-Stack Recipe for feature implementation, Specialized Recipe for deep domain work, Exploratory Recipe for new technology evaluation, and Maintenance Recipe for bug fixes. You can also create custom combinations by mixing elements from different recipes based on your specific needs.",
    category: "Integration Patterns",
    keywords: ["recipes", "combine", "phase", "full-stack", "specialized"],
  },
  {
    id: "faq-7",
    question: "How often should I update my agent's Context?",
    answer:
      "Update context continuously as your project evolves. After each major phase completion, review and refresh context to reflect new learnings. Remove outdated information that might confuse the agent. Create version snapshots of context at key milestones so you can reference how decisions were made. This keeps the agent operating with current, accurate information.",
    category: "Context Management",
    keywords: ["update", "context", "frequency", "evolve", "refresh"],
  },
  {
    id: "faq-8",
    question: "Can I use multiple agents with different recipes?",
    answer:
      "Yes, this is an advanced pattern called Multi-Agent Orchestration. Use specialized agents for different domains: Project Manager Agent (planning), Architect Agent (design), Developer Agent (implementation), QA Agent (testing), DevOps Agent (deployment). Agents communicate through a central coordinator. This approach scales well for complex projects but requires careful coordination.",
    category: "Advanced Patterns",
    keywords: ["multiple", "agents", "orchestration", "specialized", "coordinator"],
  },
  {
    id: "faq-9",
    question: "How do I measure if my AI agent is working effectively?",
    answer:
      "Track efficiency metrics (time to completion, code review cycles), quality metrics (test coverage, bug escape rate), satisfaction metrics (stakeholder feedback), and business metrics (time to market, cost reduction). Compare these metrics across phases to identify trends. Use the data to iterate on your recipes and improve agent performance over time.",
    category: "Measurement & Success",
    keywords: ["measure", "metrics", "effectiveness", "success", "performance"],
  },
  {
    id: "faq-10",
    question: "What happens if my Constraints are too restrictive?",
    answer:
      "Overly restrictive constraints slow down development and frustrate teams. If you notice the agent frequently asking for approval or hitting constraint boundaries, it's time to relax them. Constraints should protect critical decisions (production deployment) but not hinder routine work. Review constraints quarterly and adjust based on team feedback and project maturity.",
    category: "Constraints",
    keywords: ["restrictive", "constraints", "approval", "boundaries", "relax"],
  },
  {
    id: "faq-11",
    question: "How do I handle conflicting requirements in Context?",
    answer:
      "Conflicts in context often reveal misaligned priorities. When you find conflicting information, treat it as a signal to clarify requirements with stakeholders. Document the conflict and the resolution decision. Update context to reflect the agreed-upon direction. This process strengthens your context and prevents the agent from making decisions based on ambiguous information.",
    category: "Context Management",
    keywords: ["conflict", "requirements", "context", "priorities", "clarify"],
  },
  {
    id: "faq-12",
    question: "Can I adapt recipes between different startup phases?",
    answer:
      "Absolutely. Different phases require different recipe combinations. Inception uses Exploratory Recipe (research and planning). Architecture uses Specialized Recipe (deep design work). Development uses Full-Stack Recipe (feature implementation). Testing uses Maintenance Recipe (validation and optimization). Deployment uses Specialized Recipe (infrastructure focus). Adapt recipes as you progress through your startup journey.",
    category: "Integration Patterns",
    keywords: ["adapt", "recipes", "phases", "startup", "journey"],
  },
  {
    id: "faq-13",
    question: "What's the relationship between Job and Capabilities?",
    answer:
      "Job defines what needs to be accomplished; Capabilities define how to accomplish it. A Job might be 'implement a payment system,' and relevant Capabilities would include code execution, API integration, and testing. Not every capability is needed for every job. The art is selecting the minimal set of capabilities required to complete the job effectively.",
    category: "Framework Concepts",
    keywords: ["job", "capabilities", "relationship", "accomplish", "minimal"],
  },
  {
    id: "faq-14",
    question: "How do I communicate Flavor effectively to my team?",
    answer:
      "Define your agent's Flavor through concrete examples: 'When facing ambiguity, ask clarifying questions rather than making assumptions.' Document communication guidelines, decision-making principles, and interaction patterns. Share examples of good and bad flavor implementations. Train your team on the flavor so they can provide consistent feedback and adjust the agent's behavior over time.",
    category: "Flavor & Communication",
    keywords: ["flavor", "communicate", "team", "examples", "guidelines"],
  },
  {
    id: "faq-15",
    question: "What's the minimum viable configuration to get started?",
    answer:
      "Start minimal: Define one clear Job (e.g., 'generate project roadmap'). Provide essential Context (business goals, constraints, timeline). Enable only necessary Capabilities (documentation, planning). Set basic Constraints (no implementation, only planning). Choose a simple Flavor (helpful and thorough). Test this configuration, gather feedback, and incrementally add complexity as needed.",
    category: "Getting Started",
    keywords: ["minimum", "viable", "configuration", "start", "simple"],
  },
];

interface FAQSectionProps {
  title?: string;
  description?: string;
}

export default function FAQSection({ title = "Frequently Asked Questions", description = "Find answers to common questions about implementing the five-recipe framework" }: FAQSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Get unique categories
  const categories = Array.from(new Set(faqData.map((item) => item.category))).sort();

  // Filter FAQ items based on search and category
  const filteredFAQ = useMemo(() => {
    return faqData.filter((item) => {
      const matchesSearch =
        searchQuery === "" ||
        item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.keywords.some((keyword) => keyword.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory = selectedCategory === null || item.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-transparent to-blue-950/30">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h3 className="text-4xl font-bold text-white mb-4">{title}</h3>
          <p className="text-lg text-blue-200 mb-8">{description}</p>

          {/* Search Bar */}
          <div className="relative mb-8">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
            <Input
              type="text"
              placeholder="Search FAQ... (e.g., 'constraints', 'capabilities', 'recipes')"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 bg-slate-800/50 border-blue-900/50 text-white placeholder-slate-400 focus:border-blue-700 focus:ring-blue-500"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 justify-center mb-8">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                selectedCategory === null
                  ? "bg-blue-600 text-white"
                  : "bg-slate-800/50 text-blue-300 hover:bg-slate-700/50"
              }`}
            >
              All Categories
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-blue-600 text-white"
                    : "bg-slate-800/50 text-blue-300 hover:bg-slate-700/50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Results Count */}
          <p className="text-sm text-slate-400 mb-8">
            Showing {filteredFAQ.length} of {faqData.length} questions
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {filteredFAQ.length > 0 ? (
            filteredFAQ.map((item) => (
              <Card
                key={item.id}
                className="bg-slate-800/50 border-blue-900/50 cursor-pointer hover:border-blue-700/50 transition-all duration-300"
                onClick={() => toggleExpand(item.id)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 text-left">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <Badge className="bg-blue-900/50 text-blue-200 text-xs">{item.category}</Badge>
                      </div>
                      <CardTitle className="text-white text-lg leading-tight">{item.question}</CardTitle>
                    </div>
                    {expandedId === item.id ? (
                      <ChevronUp className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
                    )}
                  </div>
                </CardHeader>

                {expandedId === item.id && (
                  <CardContent className="pt-0 border-t border-blue-900/30">
                    <p className="text-slate-300 text-sm leading-relaxed mt-4">{item.answer}</p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {item.keywords.map((keyword) => (
                        <button
                          key={keyword}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSearchQuery(keyword);
                          }}
                          className="text-xs px-2 py-1 bg-blue-900/30 text-blue-300 rounded hover:bg-blue-900/50 transition-colors"
                        >
                          #{keyword}
                        </button>
                      ))}
                    </div>
                  </CardContent>
                )}
              </Card>
            ))
          ) : (
            <Card className="bg-slate-800/50 border-blue-900/50">
              <CardContent className="py-12 text-center">
                <p className="text-slate-400 text-lg mb-2">No questions found</p>
                <p className="text-slate-500 text-sm">
                  Try adjusting your search or selecting a different category
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Quick Tips */}
        <div className="mt-12 p-6 bg-gradient-to-r from-blue-900/30 to-teal-900/30 rounded-lg border border-blue-900/50">
          <h4 className="text-white font-semibold mb-3">💡 Pro Tip</h4>
          <p className="text-blue-200 text-sm">
            Click on any keyword tag in an answer to search for related questions. Use the category filters to explore specific topics in depth.
          </p>
        </div>
      </div>
    </section>
  );
}

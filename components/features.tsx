"use client"

import { BookOpen, AlertTriangle, FileText, BarChart3, Target, Clock } from "lucide-react"

const features = [
  {
    icon: BookOpen,
    title: "Latest K53 Manual",
    description: "Complete and updated K53 manual covering all rules of the road and driving regulations.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: AlertTriangle,
    title: "Road Signs Mastery",
    description: "Learn all road signs with detailed explanations and memory techniques.",
    color: "from-red-500 to-orange-500",
  },
  {
    icon: FileText,
    title: "Practice Questions & Answers",
    description: "500+ practice questions with detailed explanations for each answer.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: BarChart3,
    title: "Mock Exams",
    description: "Realistic mock exams that simulate the actual test environment.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Target,
    title: "Exam Tips & Tricks",
    description: "Expert tips and strategies to help you pass on your first attempt.",
    color: "from-yellow-500 to-amber-500",
  },
  {
    icon: Clock,
    title: "Quick Revision Guides",
    description: "Condensed study guides for last-minute revision before your test.",
    color: "from-indigo-500 to-violet-500",
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 md:py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Everything You Need to{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Pass
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Our comprehensive study package includes all the materials and tools 
            you need to ace your learner&apos;s licence test.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <a
              href="#pricing"
              key={feature.title}
              className="group relative cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-full bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 transition-all duration-300 hover:bg-card/80 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2">
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

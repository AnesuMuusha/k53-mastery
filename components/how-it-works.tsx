"use client"

import { CreditCard, Download, BookOpen, Award } from "lucide-react"

const steps = [
  {
    icon: CreditCard,
    step: "01",
    title: "Purchase the Package",
    description: "Make a secure payment through our trusted payment system.",
  },
  {
    icon: Download,
    step: "02",
    title: "Get Instant Access",
    description: "Receive immediate access to all study materials after payment.",
  },
  {
    icon: BookOpen,
    step: "03",
    title: "Study at Your Own Pace",
    description: "Learn whenever and wherever suits you best, at your own speed.",
  },
  {
    icon: Award,
    step: "04",
    title: "Pass Your Test",
    description: "Walk into your test with confidence and pass first time!",
  },
]

export function HowItWorks() {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-br from-primary/5 to-accent/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            How It{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Works
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Getting started is easy. Follow these simple steps to begin your journey 
            to passing your learner&apos;s licence.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div
                key={step.step}
                className="relative group"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 text-center transition-all duration-300 hover:bg-card/80 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-accent text-white text-sm font-bold px-4 py-1 rounded-full">
                    Step {step.step}
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 mx-auto mt-4 mb-4 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <step.icon className="w-8 h-8 text-primary" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Arrow for mobile/tablet */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center my-4">
                    <div className="w-0.5 h-8 bg-gradient-to-b from-primary to-accent" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

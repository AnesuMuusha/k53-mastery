"use client"

const testimonials = [
  {
    name: "Thabo M.",
    message: "I passed first time thanks to this! 🙌 The practice questions were spot on!",
    avatar: "TM",
    color: "bg-blue-500",
  },
  {
    name: "Naledi K.",
    message: "The questions were exactly like the test. Best money I ever spent! 💯",
    avatar: "NK",
    color: "bg-pink-500",
  },
  {
    name: "Sipho N.",
    message: "Best K53 guide ever! I studied for only 2 weeks and passed easily 🎉",
    avatar: "SN",
    color: "bg-green-500",
  },
  {
    name: "Zanele D.",
    message: "The road signs section saved me! I was so confused before but now I know them all ✅",
    avatar: "ZD",
    color: "bg-purple-500",
  },
  {
    name: "Lerato P.",
    message: "My whole family used this guide. We all passed! Thank you so much 🙏",
    avatar: "LP",
    color: "bg-orange-500",
  },
  {
    name: "Mandla T.",
    message: "The mock exams are exactly like the real thing. Highly recommend! 🚗",
    avatar: "MT",
    color: "bg-cyan-500",
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            What Our{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Students Say
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Join thousands of successful students who passed their learner&apos;s licence 
            test using our study package.
          </p>
        </div>

        {/* Testimonials Grid - WhatsApp Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 transition-all duration-300 hover:bg-card/80 hover:border-green-500/50 hover:shadow-xl hover:shadow-green-500/10 hover:-translate-y-2">
                {/* Profile */}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-12 h-12 rounded-full ${testimonial.color} flex items-center justify-center text-white font-semibold text-sm`}
                  >
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">Verified Student</p>
                  </div>
                </div>

                {/* Message Bubble */}
                <div className="relative">
                  <div className="bg-green-600/20 border border-green-500/30 rounded-2xl rounded-tl-sm p-4">
                    <p className="text-foreground leading-relaxed">
                      {testimonial.message}
                    </p>
                    <p className="text-xs text-muted-foreground mt-2 text-right">
                      ✓✓ Read
                    </p>
                  </div>
                  {/* WhatsApp tail */}
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-green-600/20 border-l border-t border-green-500/30 transform -skew-x-12" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

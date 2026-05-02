"use client"

import { useState } from "react"
import { Check, Shield, Lock, CreditCard, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const features = [
  "Latest K53 Manual",
  "500+ Practice Questions",
  "Road Signs Mastery Guide",
  "5 Full Mock Exams",
  "Exam Tips & Tricks",
  "Quick Revision Guides",
  "Lifetime Access",
  "Mobile-Friendly Format",
]

export function Pricing() {
  const [showModal, setShowModal] = useState(false)
  const [isPaid, setIsPaid] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsProcessing(false)
    setIsPaid(true)
  }

  return (
    <section id="pricing" className="py-20 md:py-32 relative">
      {/* Background Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Simple,{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Affordable
            </span>{" "}
            Pricing
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            One-time payment, lifetime access. No subscriptions, no hidden fees.
          </p>
        </div>

        {/* Pricing Card */}
        <div className="max-w-md mx-auto">
          <div className="relative group">
            {/* Glow Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300" />

            <div className="relative bg-card/80 backdrop-blur-sm border border-primary/50 rounded-3xl p-8 md:p-10">
              {/* Badge */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-accent text-white text-sm font-bold px-6 py-2 rounded-full">
                Most Popular
              </div>

              {/* Header */}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  Complete K53 Package
                </h3>
                <p className="text-muted-foreground text-sm">
                  Everything you need to pass
                </p>
              </div>

              {/* Price */}
              <div className="text-center mb-8">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="text-2xl text-muted-foreground line-through">R299</span>
                  <span className="bg-red-500/20 text-red-400 text-sm px-2 py-1 rounded-full">
                    50% OFF
                  </span>
                </div>
                <div className="flex items-baseline justify-center">
                  <span className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    R149
                  </span>
                  <span className="text-muted-foreground ml-2">once-off</span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-green-400" />
                    </div>
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Button
                onClick={() => setShowModal(true)}
                className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity text-white py-6 text-lg font-semibold"
              >
                Pay Now
              </Button>

              {/* Trust Badges */}
              <div className="flex items-center justify-center gap-4 mt-6 text-muted-foreground text-sm">
                <div className="flex items-center gap-1">
                  <Shield className="w-4 h-4" />
                  <span>Secure</span>
                </div>
                <div className="flex items-center gap-1">
                  <Lock className="w-4 h-4" />
                  <span>Encrypted</span>
                </div>
                <div className="flex items-center gap-1">
                  <CreditCard className="w-4 h-4" />
                  <span>Safe</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => !isProcessing && setShowModal(false)}
          />

          {/* Modal */}
          <div className="relative bg-card border border-border rounded-2xl p-6 md:p-8 w-full max-w-md animate-in fade-in zoom-in duration-200">
            {/* Close Button */}
            <button
              onClick={() => !isProcessing && setShowModal(false)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
              disabled={isProcessing}
            >
              <X className="w-5 h-5" />
            </button>

            {!isPaid ? (
              <>
                <h3 className="text-2xl font-bold text-foreground mb-2 text-center">
                  Complete Your Purchase
                </h3>
                <p className="text-muted-foreground text-center mb-6">
                  Enter your details to proceed with payment
                </p>

                <form onSubmit={handlePayment} className="space-y-4">
                  <div>
                    <label className="text-sm text-foreground mb-2 block">
                      Full Name
                    </label>
                    <Input
                      type="text"
                      placeholder="Enter your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="bg-secondary border-border"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-foreground mb-2 block">
                      Email Address
                    </label>
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="bg-secondary border-border"
                    />
                  </div>

                  <div className="bg-secondary/50 rounded-xl p-4 mt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Total</span>
                      <span className="text-2xl font-bold text-foreground">R149</span>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity text-white py-6 text-lg font-semibold"
                  >
                    {isProcessing ? (
                      <span className="flex items-center gap-2">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Processing...
                      </span>
                    ) : (
                      "Pay R149"
                    )}
                  </Button>
                </form>

                <div className="flex items-center justify-center gap-2 mt-4 text-muted-foreground text-xs">
                  <Lock className="w-3 h-3" />
                  <span>Secure payment powered by PayFast</span>
                </div>
              </>
            ) : (
              <div className="text-center py-8">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center">
                  <Check className="w-10 h-10 text-green-400" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  Payment Successful!
                </h3>
                <p className="text-muted-foreground mb-6">
                  Thank you for your purchase, {name}! Your study package is ready.
                </p>
                <Button
                  asChild
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:opacity-90 transition-opacity text-white py-6 text-lg font-semibold"
                >
                  <a href="#" download>
                    Download Package
                  </a>
                </Button>
                <p className="text-muted-foreground text-sm mt-4">
                  A copy has also been sent to {email}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}

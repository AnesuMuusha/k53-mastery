"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle, ArrowRight, Car, Shield, Award } from "lucide-react"

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-3xl" />
      </div>

      {/* Urgency Banner */}
      <div className="absolute top-20 left-0 right-0 z-10">
        <div className="bg-gradient-to-r from-primary to-accent py-2 text-center">
          <p className="text-white text-sm md:text-base font-medium animate-pulse">
            🔥 Limited Time Offer - Get 50% Off Today! 🔥
          </p>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="text-center">
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 bg-card/50 backdrop-blur-sm border border-border rounded-full px-4 py-2 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Shield className="w-4 h-4 text-green-400" />
            <span className="text-sm text-muted-foreground">
              Trusted by 10,000+ Students
            </span>
            <Award className="w-4 h-4 text-yellow-400" />
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-150">
            <span className="text-balance">Pass Your Learner&apos;s Licence</span>
            <br />
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
              First Time
            </span>{" "}
            🚗
          </h1>

          {/* Subtext */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300 text-pretty">
            Everything you need to master the K53 and pass with confidence. 
            Comprehensive study materials, practice tests, and expert tips.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-500">
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-all text-white px-8 py-6 text-lg group"
            >
              <a href="#pricing">
                Get Started
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-green-500 text-green-400 hover:bg-green-500/10 px-8 py-6 text-lg group"
            >
              <a href="https://wa.me/27719270935" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                Chat on WhatsApp
              </a>
            </Button>
          </div>

          {/* Animated Car Illustration */}
          <div className="relative w-full max-w-lg mx-auto animate-in fade-in zoom-in duration-1000 delay-700">
            <div className="relative">
              {/* Road */}
              <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-r from-gray-700 via-gray-600 to-gray-700 rounded-full" />
              <div className="absolute bottom-1 left-1/4 right-1/4 h-0.5 bg-yellow-400/60 rounded-full" />
              
              {/* Car Container */}
              <div className="relative flex items-end justify-center pb-6">
                <div className="relative animate-bounce-slow">
                  <div className="w-48 h-24 md:w-64 md:h-32 bg-gradient-to-br from-primary to-accent rounded-t-3xl rounded-b-lg shadow-2xl shadow-primary/30 flex items-center justify-center">
                    <Car className="w-16 h-16 md:w-24 md:h-24 text-white" />
                  </div>
                  {/* Wheels */}
                  <div className="absolute -bottom-3 left-6 w-8 h-8 md:w-10 md:h-10 bg-gray-800 rounded-full border-4 border-gray-600 animate-spin-slow" />
                  <div className="absolute -bottom-3 right-6 w-8 h-8 md:w-10 md:h-10 bg-gray-800 rounded-full border-4 border-gray-600 animate-spin-slow" />
                  {/* Headlights */}
                  <div className="absolute top-1/2 -right-2 w-4 h-4 bg-yellow-300 rounded-full blur-sm animate-pulse" />
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mt-16 animate-in fade-in slide-in-from-bottom-12 duration-700 delay-1000">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                98%
              </p>
              <p className="text-sm text-muted-foreground mt-1">Pass Rate</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                500+
              </p>
              <p className="text-sm text-muted-foreground mt-1">Questions</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                24/7
              </p>
              <p className="text-sm text-muted-foreground mt-1">Access</p>
            </div>
          </div>
        </div>
      </div>

      {/* Custom styles for animations */}
      <style jsx>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          animation: gradient 3s ease infinite;
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 2s linear infinite;
        }
      `}</style>
    </section>
  )
}

"use client"

import { useState, useEffect } from "react"
import { ArrowRight } from "lucide-react"

export default function CTASection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="py-24 px-6 md:px-12 bg-background relative overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(100,116,139,0.15) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(100,116,139,0.15) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-cyan-400/20 to-blue-500/20 rounded-full blur-3xl opacity-50 animate-pulse" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div
          className={`text-center transition-all duration-700 transform ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
        >
          <h2 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-balance">Own Your Digital Identity</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Say goodbye to centralized identity systems. Take control, ensure privacy, and embrace the future of
            self-sovereign digital credentials.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group px-8 py-4 bg-gradient-to-r from-cyan-400 to-blue-600 text-background font-semibold rounded-full hover:shadow-lg hover:shadow-cyan-400/50 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2">
              <span>Launch Application</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 border-2 border-muted-foreground text-foreground font-semibold rounded-full hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-300 hover:scale-105">
              View Documentation
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

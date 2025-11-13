"use client"

import { useState, useEffect } from "react"
import HeroSection from "@/components/hero-section"
import FeaturesGrid from "@/components/features-grid"
import ObjectivesSection from "@/components/objectives-section"
import CTASection from "@/components/cta-section"

export default function Home() {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [isDark])

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Sidebar */}
    

      {/* Main Content */}
      <main className="flex-1">
        <HeroSection />
        <FeaturesGrid />
        <ObjectivesSection />
        <CTASection />
      </main>
    </div>
  )
}

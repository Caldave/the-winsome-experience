"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/twe 15.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="absolute top-16 left-4 sm:top-20 sm:left-10 animate-float">
        <Sparkles className="text-secondary w-6 h-6 sm:w-8 sm:h-8 opacity-70" />
      </div>
      <div className="absolute top-32 right-4 sm:top-40 sm:right-20 animate-float" style={{ animationDelay: "2s" }}>
        <Sparkles className="text-primary w-4 h-4 sm:w-6 sm:h-6 opacity-60" />
      </div>
      <div className="absolute bottom-32 left-4 sm:bottom-40 sm:left-20 animate-float" style={{ animationDelay: "4s" }}>
        <Sparkles className="text-secondary w-8 h-8 sm:w-10 sm:h-10 opacity-50" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="animate-fade-in-up">
          <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight">
            Create{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Unforgettable
            </span>{" "}
            Moments
          </h1>
          <p className="text-lg xs:text-xl sm:text-2xl text-white/90 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed px-2">
            Transform your special occasions into magical experiences with our premium event planning and decoration
            services
          </p>
          <div className="flex flex-col xs:flex-row gap-3 sm:gap-4 justify-center items-center px-4">
            <Link href="/booking-experience" className="w-full xs:w-auto">
              <Button
                size="lg"
                className="w-full xs:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-full transition-all duration-300 hover:scale-105 group text-sm sm:text-base"
              >
                Start Planning
                <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/view-our-work" className="w-full xs:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full xs:w-auto glass border-white/30 text-white hover:bg-white/10 px-6 sm:px-8 py-3 sm:py-4 rounded-full transition-all duration-300 hover:scale-105 bg-transparent text-sm sm:text-base"
              >
                View Our Work
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-2 sm:h-3 bg-white/70 rounded-full mt-1 sm:mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}

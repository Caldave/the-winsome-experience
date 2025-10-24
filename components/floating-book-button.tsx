"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Calendar, X } from "lucide-react"

export function FloatingBookButton() {
  const [isVisible, setIsVisible] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling past hero section
      setIsVisible(window.scrollY > 100)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleBookingClick = () => {
    setIsExpanded(false)
    window.location.href = "/booking-experience"
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {isExpanded && (
        <div className="mb-4 glass-card p-4 rounded-lg shadow-lg max-w-xs">
          <div className="flex items-start justify-between mb-2">
            <h4 className="font-semibold text-foreground">Ready to book?</h4>
            <button onClick={() => setIsExpanded(false)} className="text-muted-foreground hover:text-foreground">
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-sm text-muted-foreground mb-3">
            Get a personalized quote for your dream event in just a few clicks!
          </p>
          <Button
            size="sm"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            onClick={handleBookingClick}
          >
            Get Started
          </Button>
        </div>
      )}

      <Button
        onClick={handleBookingClick}
        size="lg"
        className="rounded-full w-14 h-14 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 animate-pulse"
      >
        <Calendar className="w-6 h-6" />
      </Button>
    </div>
  )
}

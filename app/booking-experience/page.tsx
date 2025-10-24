"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Sparkles, Heart, Star } from "lucide-react"

export default function BookingExperiencePage() {
  const [showSecondAnimation, setShowSecondAnimation] = useState(false)
  const [redirecting, setRedirecting] = useState(false)

  const handleBookNow = () => {
    setShowSecondAnimation(true)
    setRedirecting(true)

    // Show the second animation for 3 seconds then redirect
    setTimeout(() => {
      window.open("https://docs.google.com/forms/d/1TnhJ_G2zwQmrml31gloUE0bSVDu09r3UAPuOk2eUgLY/viewform", "_blank")
      setRedirecting(false)
      setShowSecondAnimation(false)
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-secondary/5 to-background">
      <Navigation />

      <main className="pt-12 sm:pt-16 min-h-screen flex items-center justify-center">
         <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Main Animation */}
          <div className="mb-16 animate-fade-in">
            <div className="flex justify-center mb-8">
              <div className="relative">
                <Sparkles className="w-16 h-16 text-primary animate-pulse" />
                <div className="absolute -top-2 -right-2">
                  <Star className="w-8 h-8 text-secondary animate-bounce" />
                </div>
                <div className="absolute -bottom-2 -left-2">
                  <Heart className="w-6 h-6 text-accent animate-pulse" />
                </div>
              </div>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-6xl font-bold text-foreground mb-8 animate-slide-up">
  You Are About To Have A{" "}
  <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent animate-gradient">
    Winsome Experience
  </span>
</h1>

<div className="space-y-6 mb-12 animate-fade-in-delayed">
  <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
    🌟 Welcome to <strong>The Winsome Experience</strong> - where dreams become reality!
  </p>

  <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
    You're about to book with Nigeria's most trusted event planning company. We don't just plan events - we
    create magical moments that last a lifetime.
  </p>

  <div className="bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl p-6 backdrop-blur-sm border border-primary/20">
    <p className="text-lg font-semibold text-foreground mb-2">✨ What makes us special?</p>
    <ul className="text-muted-foreground space-y-2">
      <li>🎯 100+ successful events handled with perfection</li>
      <li>💝 100+ happy clients</li>
      <li>🏆 5+ years of creating unforgettable memories</li>
      <li>🌈 Personalized planning that reflects your unique style</li>
    </ul>
  </div>

  <p className="text-lg sm:text-xl font-semibold text-primary">Your perfect event is just one click away! 🎉</p>
</div>

<Button
  onClick={handleBookNow}
  size="lg"
  className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-bold 
             px-6 py-3 text-base 
             sm:px-10 sm:py-4 sm:text-lg 
             md:px-12 md:py-6 md:text-xl 
             rounded-full transition-all duration-300 hover:scale-110 shadow-2xl animate-bounce-gentle"
  disabled={redirecting}
>
  Book Now - Let's Create Magic! ✨
</Button>

            
          </div>

          {/* Second Animation */}
          {showSecondAnimation && (
            <div className="fixed inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
              <div className="text-center">
                <div className="mb-8">
                  <div className="w-24 h-24 mx-auto bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center animate-spin-slow">
                    <Heart className="w-12 h-12 text-white animate-pulse" />
                  </div>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 animate-slide-up">
                  The Winsome Experience
                </h2>
                <p className="text-2xl font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent animate-pulse">
                  Always Got You Covered! 💫
                </p>

                <div className="mt-8">
                  <div className="flex justify-center space-x-2">
                    <div
                      className="w-3 h-3 bg-primary rounded-full animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    ></div>
                    <div
                      className="w-3 h-3 bg-secondary rounded-full animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    ></div>
                    <div
                      className="w-3 h-3 bg-accent rounded-full animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    ></div>
                  </div>
                  <p className="text-muted-foreground mt-4">Redirecting to booking form...</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes bounce-gentle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        
        .animate-fade-in { animation: fade-in 1s ease-out; }
        .animate-fade-in-delayed { animation: fade-in 1s ease-out 0.5s both; }
        .animate-slide-up { animation: slide-up 0.8s ease-out; }
        .animate-gradient { animation: gradient 3s ease infinite; background-size: 200% 200%; }
        .animate-spin-slow { animation: spin-slow 2s linear infinite; }
        .animate-bounce-gentle { animation: bounce-gentle 2s ease-in-out infinite; }
      `}</style>
    </div>
  )
}

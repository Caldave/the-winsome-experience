"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"

export function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      name: "Deborah & Stephen",
      role: "Wedding Couple",
      image: "/testi.jpg",
      rating: 5,
      text: "The Winsome Experience made our wedding absolutely magical! Every detail was perfect, from the stunning floral arrangements to the beautiful lighting. They truly understood our vision and brought it to life beyond our wildest dreams.",
    },
    {
      name: "Geena & Tife",
      role: "Wedding Couple",
      image: "/testi.jpg",
      rating: 5,
      text: "Outstanding service for our special day. The team was professional, creative, and handled everything seamlessly. Our guests were impressed, and the event was a huge success thanks to their expertise.",
    },
    {
      name: "Success",
      role: "Birthday Celebration",
      image: "/testi.jpg",
      rating: 5,
      text: "They transformed my birthday into an unforgettable celebration! The attention to detail and creative decorations exceeded all expectations. Highly recommend for any special occasion.",
    },
    {
      name: "Ifeoluwa & Opeyemi",
      role: "Wedding Couple",
      image: "/testi.jpg",
      rating: 5,
      text: "From our first consultation to the wedding day, the team was incredible. They handled all the stress so we could focus on enjoying our special day. The venue looked absolutely stunning!",
    },
    {
      name: "Precious & Kelechukwu",
      role: "Anniversary",
      image: "/testi.jpg",
      rating: 5,
      text: "Our anniversary celebration was perfect thanks to The Winsome Experience. Their creativity, professionalism, and execution are top-notch. We couldn't have asked for better service.",
    },
    {
      name: "Fatima & Emmanuel",
      role: "Wedding Couple",
      image: "/testi.jpg",
      rating: 5,
      text: "The Winsome Experience exceeded all our expectations for our wedding. Every detail was meticulously planned and executed. Our guests are still talking about how beautiful everything was.",
    },
    {
      name: "Miss Chisom",
      role: "Event Planner", // Changed from "Event Planners" to "Event Planner" (singular)
      image: "/testi.jpg",
      rating: 5,
      text: "As an event planner myself, I have high standards. The Winsome Experience exceeded them all. Their creativity, professionalism, and execution are top-notch. I recommend them to all my clients.",
    },
    {
      name: "Mrs Adesuwa",
      role: "Event Planner",
      image: "/testi.jpg",
      rating: 5,
      text: "Working with The Winsome Experience has been a pleasure. Their attention to detail and commitment to excellence makes them stand out in the industry. Highly professional team.",
    },
    {
      name: "Rose",
      role: "Event Coordinator",
      image: "/testi.jpg",
      rating: 5,
      text: "The coordination and execution by The Winsome Experience team is flawless. They handle every aspect with such professionalism and care. Truly a reliable partner for any event.",
    },
    {
      name: "Daniel",
      role: "Event Coordinator",
      image: "/testi.jpg",
      rating: 5,
      text: "I've coordinated many events, but working with The Winsome Experience was exceptional. Their systematic approach and attention to detail ensures every event is a success.",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [testimonials.length])

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonials" className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl xs:text-4xl sm:text-5xl font-bold text-foreground mb-4 sm:mb-6 px-2">
            What Our{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Clients Say
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            Don't just take our word for it. Here's what our satisfied clients have to say about their experience with
            The Winsome Experience.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <Card className="glass-card border-0 p-6 sm:p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 text-primary/20">
              <Quote className="w-12 h-12 sm:w-16 sm:h-16" />
            </div>

            <div className="relative z-10">
              <div className="flex justify-center mb-4 sm:mb-6">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 sm:w-6 sm:h-6 text-secondary fill-current" />
                ))}
              </div>

              <blockquote className="text-lg sm:text-xl md:text-2xl text-foreground mb-6 sm:mb-8 leading-relaxed font-medium px-2">
                "{testimonials[currentTestimonial].text}"
              </blockquote>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                <img
                  src={testimonials[currentTestimonial].image || "/placeholder.svg"}
                  alt={testimonials[currentTestimonial].name}
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-primary/20"
                  loading="lazy" // Added lazy loading for performance
                />
                <div className="text-center sm:text-left">
                  <h4 className="font-bold text-foreground text-base sm:text-lg">
                    {testimonials[currentTestimonial].name}
                  </h4>
                  <p className="text-muted-foreground text-sm sm:text-base">{testimonials[currentTestimonial].role}</p>
                </div>
              </div>
            </div>
          </Card>

          <div className="flex items-center justify-center gap-4 mt-6 sm:mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prevTestimonial}
              className="rounded-full hover:bg-primary hover:text-primary-foreground transition-colors bg-transparent w-10 h-10 sm:w-12 sm:h-12"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </Button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial
                      ? "bg-primary scale-125"
                      : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={nextTestimonial}
              className="rounded-full hover:bg-primary hover:text-primary-foreground transition-colors bg-transparent w-10 h-10 sm:w-12 sm:h-12"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-12 sm:mt-16">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <Card key={index} className="glass-card border-0 p-4 sm:p-6 hover:shadow-lg transition-all duration-300">
              <CardContent className="p-0">
                <div className="flex mb-3 sm:mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-secondary fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-3 sm:mb-4 text-xs sm:text-sm leading-relaxed">
                  "{testimonial.text.slice(0, 120)}..."
                </p>
                <div className="flex items-center gap-2 sm:gap-3">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover"
                    loading="lazy" // Added lazy loading for performance
                  />
                  <div>
                    <h5 className="font-semibold text-xs sm:text-sm">{testimonial.name}</h5>
                    <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

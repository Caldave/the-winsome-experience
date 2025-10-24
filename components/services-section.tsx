"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, Gift, Building, Calendar, Baby, Music } from "lucide-react"
import Link from "next/link"

export function ServicesSection() {
  const services = [
    {
      icon: Heart,
      title: "Wedding Planning",
      description:
        "Create the wedding of your dreams with our comprehensive planning services, from venue selection to day-of coordination.",
      features: ["Venue selection", "Vendor coordination", "Timeline management", "Day-of coordination"],
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/twe%207.jpg-eCLQTaEOmHHiSLvMA8pulOEimWQgm0.jpeg",
    },
    {
      icon: Gift,
      title: "Birthday Parties",
      description:
        "Make every birthday special with complete party planning, themed setups, and memorable experiences.",
      features: ["Theme development", "Venue booking", "Entertainment coordination", "Guest management"],
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/twe%203.jpg-2hgVU9iNVOV6oyqIsq6zffudrXKibi.jpeg",
    },
    {
      icon: Building,
      title: "Corporate Events",
      description: "Professional event planning for conferences, product launches, and corporate celebrations.",
      features: ["Event strategy", "Logistics coordination", "Vendor management", "Budget planning"],
      image: "/twe 33.jpg",
    },
    {
      icon: Calendar,
      title: "Anniversary Planning",
      description: "Celebrate your special milestones with thoughtfully planned anniversary events and celebrations.",
      features: ["Milestone celebrations", "Intimate gatherings", "Memory displays", "Special arrangements"],
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/twe%208.jpg-C5GdStXwEGn4zHzRGpkAMdVO0E9OX8.jpeg",
    },
    {
      icon: Baby,
      title: "Baby Showers",
      description: "Welcome new arrivals with beautifully planned baby shower celebrations for expecting parents.",
      features: ["Theme planning", "Game coordination", "Gift management", "Catering arrangements"],
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/twe%209.jpg-FtmN4jnCLyukZaxgci1olJ41P52Yde.jpeg",
    },
    {
      icon: Music,
      title: "Entertainment",
      description:
        "Complete entertainment coordination including music, activities, and interactive experiences for any event.",
      features: ["Entertainment booking", "Activity planning", "Sound coordination", "Performance management"],
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/twe%204.jpg-9bO0YA6PTOic05Gd1ivQqYv0ue45T0.jpeg",
    },
  ]

  const handleBookingClick = () => {
    window.open("https://docs.google.com/forms/d/1TnhJ_G2zwQmrml31gloUE0bSVDu09r3UAPuOk2eUgLY/viewform", "_blank")
  }

  return (
    <section id="services" className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl xs:text-4xl sm:text-5xl font-bold text-foreground mb-4 sm:mb-6 px-2">
            Our{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            From intimate gatherings to grand celebrations, we offer comprehensive event planning services tailored to
            your unique vision and requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-0 glass-card overflow-hidden"
            >
              <div className="relative overflow-hidden">
                <img
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  className="w-full h-40 sm:h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <CardHeader className="pb-3 sm:pb-4 px-4 sm:px-6 pt-4 sm:pt-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300 flex-shrink-0">
                    <service.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <CardTitle className="text-lg sm:text-xl font-bold group-hover:text-primary transition-colors leading-tight">
                    {service.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-0 px-4 sm:px-6 pb-4 sm:pb-6">
                <p className="text-muted-foreground mb-4 leading-relaxed text-sm sm:text-base">{service.description}</p>
                <ul className="space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-xs sm:text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2 sm:mr-3 flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300 bg-transparent text-sm sm:text-base py-2 sm:py-2.5"
                    asChild
                  >
                    <Link href={`/services/${service.title.toLowerCase().replace(/\s+/g, "-")}`}>Learn More</Link>
                  </Button>
                  <Button
                    className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-primary-foreground text-sm sm:text-base py-2 sm:py-2.5"
                    onClick={handleBookingClick}
                  >
                    Book Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

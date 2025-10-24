import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, Users, MapPin } from "lucide-react"
import Link from "next/link"

export default function ViewOurWorkPage() {
  const featuredEvents = [
    {
      title: "Grand Wedding Celebration",
      description:
        "A dazzling event with 800 attendees, blending exquisite florals, vibrant fun, and seamless perfection.",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/twe%207.jpg-eCLQTaEOmHHiSLvMA8pulOEimWQgm0.jpeg",
      category: "Wedding",
      guests: "800",
      location: "Wave Beach Hall",
      rating: 5,
    },
    {
      title: "Elegant Wedding",
      description: "A romantic ceremony with 450 guests featuring florals, fun, perfection and fairy lights",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/twe%209.jpg-FtmN4jnCLyukZaxgci1olJ41P52Yde.jpeg",
      category: "Wedding",
      guests: "450",
      location: "Envogue Event Center",
      rating: 5,
    },
    {
      title: "Corporate Night",
      description: "Sophisticated corporate event with modern decor and premium catering for 300 attendees",
      image: "/twe 33.jpg",
      category: "Corporate",
      guests: "300",
      location: "Waterfalls Event Center",
      rating: 5,
    },
    {
      title: "Magical Birthday Celebration",
      description: "Amazing Birthday party with custom decorations and entertainment for 700 guests",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/twe%203.jpg-2hgVU9iNVOV6oyqIsq6zffudrXKibi.jpeg",
      category: "Birthday",
      guests: "500",
      location: "Jigiwura Event Center",
      rating: 5,
    },





    {
      title: "Unforgettable Celebration",
      description: "A day filled with joy, laughter, and unforgettable moments",
      image: "/twe 22.jpg",
      category: "Wedding",
      guests: "1,000",
      location: "Balmoral Event Center",
      rating: 5,
    },
    {
      title: "Anniversary",
      description: "A beautiful celebration of love and togetherness, honouring cherished memories and creating new ones to last a lifetime",
      image: "twe 23.jpg",
      category: "Anniversary",
      guests: "1,000",
      location: "White Stone Event Center",
      rating: 5,
    },
  ]

  const testimonials = [
    {
      name: "Fatima & Emmanuel",
      event: "Couples",
      text: "Absolutely incredible! They transformed our vision into reality and exceeded every expectation.",
      rating: 5,
    },
    {
      name: "Miss Chisom",
      event: "Planner",
      text: "Teaming up with The Winsome Experience was such a smooth ride. They are organized, easy to work with, and always open to ideas. Planning felt effortless, and in the end, we created an event the clients couldn’t stop talking about.",
      rating: 5,
    },
    {
      name: "Mrs. Hannah",
      event: "Decorator",
      text: "Working with The Winsome Experience was truly delightful and memorable. Their planning was seamless, communication was smooth, and they made collaboration so easy. Together, we brought the client’s vision to life beautifully.",
      rating: 5,
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/10 via-secondary/5 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                View Our{" "}
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Amazing Work
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                Discover how we have transformed ordinary spaces into extraordinary experiences for our clients across
                weddings, corporate events, and celebrations.
              </p>
              <Link href="/gallery">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  View Full Gallery
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Featured Events */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Featured Events</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Take a closer look at some of our most memorable celebrations
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {featuredEvents.map((event, index) => (
                <Card
                  key={index}
                  className="glass-card border-0 overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="relative">
                    <img
                      src={event.image || "/placeholder.svg"}
                      alt={event.title}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute top-4 left-4 glass-card px-3 py-1 rounded-full">
                      <span className="text-xs font-medium text-primary">{event.category}</span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-foreground mb-3">{event.title}</h3>
                    <p className="text-muted-foreground mb-4">{event.description}</p>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="w-4 h-4 text-primary" />
                        <span>{event.guests} Guests</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span>{event.location}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Client Testimonials */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">What Our Clients Say</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Don't just take our word for it - hear from our satisfied clients
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="glass-card border-0 p-6 hover:shadow-xl transition-all duration-300">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-4 italic">"{testimonial.text}"</p>
                    <div>
                      <p className="font-semibold text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.event}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary/10 to-secondary/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
              Ready to Create Your Own Success Story?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Let us help you create an unforgettable event that your guests will talk about for years to come
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://docs.google.com/forms/d/1TnhJ_G2zwQmrml31gloUE0bSVDu09r3UAPuOk2eUgLY/viewform"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  Book Now
                </Button>
              </a>
              <Link href="/gallery">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 rounded-full transition-all duration-300 bg-transparent"
                >
                  Browse Gallery
                </Button>
              </Link>
            </div>
            <p className="text-sm text-muted-foreground mt-6">
              Need to speak with us directly? Email us at{" "}
              <a href="mailto:thewinsomeexperience@gmail.com" className="text-primary hover:underline">
                thewinsomeexperience@gmail.com
              </a>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

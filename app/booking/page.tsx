"use client"

import type React from "react"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Calendar, Heart, Gift, Building, Baby, Music, Sparkles, Star, CheckCircle } from "lucide-react"

export default function BookingPage() {
  const [showAnimation, setShowAnimation] = useState(true)
  const [showSuccess, setShowSuccess] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    eventDate: "",
    guestCount: "",
    budget: "",
    venue: "",
    description: "",
    hasVendors: "",
    neededVendors: [] as string[],
    otherVendors: "",
    additionalRequests: "",
  })

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowAnimation(false)
    }, 3000)
    return () => clearTimeout(timer)
  }, [])

  const eventTypes = [
    { value: "wedding", label: "Wedding Planning", icon: Heart },
    { value: "birthday", label: "Birthday Party", icon: Gift },
    { value: "corporate", label: "Corporate Event", icon: Building },
    { value: "anniversary", label: "Anniversary Planning", icon: Calendar },
    { value: "babyshower", label: "Baby Shower", icon: Baby },
    { value: "entertainment", label: "Entertainment Event", icon: Music },
    { value: "proposal", label: "Proposal Planning", icon: Sparkles },
    { value: "others", label: "Others", icon: Star },
  ]

  const vendorTypes = [
    "Catering Services",
    "Photography & Videography",
    "DJ/Music Entertainment",
    "Floral Arrangements",
    "Venue Decoration",
    "Transportation",
    "Security Services",
    "Audio/Visual Equipment",
    "Lighting Services",
    "Guest Accommodation",
  ]

  const handleVendorChange = (vendor: string, checked: boolean) => {
    if (checked) {
      setFormData((prev) => ({ ...prev, neededVendors: [...prev.neededVendors, vendor] }))
    } else {
      setFormData((prev) => ({ ...prev, neededVendors: prev.neededVendors.filter((v) => v !== vendor) }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const googleFormUrl = "https://docs.google.com/forms/d/e/YOUR_ACTUAL_FORM_ID/formResponse"

    const formParams = new URLSearchParams({
      "entry.NAME_FIELD_ID": formData.name,
      "entry.EMAIL_FIELD_ID": formData.email,
      "entry.PHONE_FIELD_ID": formData.phone,
      "entry.EVENT_TYPE_FIELD_ID": formData.eventType,
      "entry.EVENT_DATE_FIELD_ID": formData.eventDate,
      "entry.GUEST_COUNT_FIELD_ID": formData.guestCount,
      "entry.BUDGET_FIELD_ID": formData.budget,
      "entry.VENUE_FIELD_ID": formData.venue,
      "entry.DESCRIPTION_FIELD_ID": formData.description,
      "entry.HAS_VENDORS_FIELD_ID": formData.hasVendors,
      "entry.NEEDED_VENDORS_FIELD_ID": formData.neededVendors.join(", "),
      "entry.OTHER_VENDORS_FIELD_ID": formData.otherVendors,
      "entry.ADDITIONAL_REQUESTS_FIELD_ID": formData.additionalRequests,
    })

    fetch(`${googleFormUrl}?${formParams.toString()}`, {
      method: "POST",
      mode: "no-cors",
    })
      .then(() => {
        setShowSuccess(true)
        setFormData({
          name: "",
          email: "",
          phone: "",
          eventType: "",
          eventDate: "",
          guestCount: "",
          budget: "",
          venue: "",
          description: "",
          hasVendors: "",
          neededVendors: [],
          otherVendors: "",
          additionalRequests: "",
        })
      })
      .catch(() => {
        window.open(`${googleFormUrl}?${formParams.toString()}`, "_blank")
        setShowSuccess(true)
      })
  }

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-secondary/10 flex items-center justify-center">
        <div className="text-center space-y-8 px-4">
          <div className="relative">
            <div className="absolute inset-0 animate-ping">
              <CheckCircle className="w-16 h-16 mx-auto text-green-500/30" />
            </div>
            <CheckCircle className="w-16 h-16 mx-auto text-green-500 animate-pulse" />
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl sm:text-6xl font-bold bg-gradient-to-r from-green-500 to-primary bg-clip-text text-transparent">
              Submission Successful!
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Thank you for choosing The Winsome Experience! We've received your booking request and will contact you
              within 24 hours to discuss your event details.
            </p>
          </div>

          <Button
            onClick={() => setShowSuccess(false)}
            className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
          >
            Submit Another Request
          </Button>
        </div>
      </div>
    )
  }

  if (showAnimation) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-secondary/10 flex items-center justify-center">
        <div className="text-center space-y-8 px-4">
          <div className="relative">
            <div className="absolute inset-0 animate-ping">
              <Sparkles className="w-16 h-16 mx-auto text-primary/30" />
            </div>
            <Sparkles className="w-16 h-16 mx-auto text-primary animate-pulse" />
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl sm:text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent animate-fade-in">
              You are about to have a
            </h1>
            <h2 className="text-5xl sm:text-7xl font-bold text-foreground animate-bounce">Winsome Experience</h2>
          </div>

          <div className="flex justify-center space-x-2">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="w-3 h-3 bg-primary rounded-full animate-pulse"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5">
      <Navigation />
      <main className="pt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <Star className="w-12 h-12 text-primary animate-spin-slow" />
                <div className="absolute inset-0 animate-ping">
                  <Star className="w-12 h-12 text-primary/30" />
                </div>
              </div>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Let's Plan Your{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Dream Event
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Ready to create unforgettable memories? Fill out our detailed form below and let's bring your vision to
              life!
            </p>
          </div>

          <Card className="glass-card border-0 mb-8">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Choose Your Event Type</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {eventTypes.map((type) => (
                  <button
                    key={type.value}
                    onClick={() => setFormData((prev) => ({ ...prev, eventType: type.value }))}
                    className={`p-4 rounded-lg border-2 transition-all duration-300 ${
                      formData.eventType === type.value
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-muted hover:border-primary/50"
                    }`}
                  >
                    <type.icon className="w-8 h-8 mx-auto mb-2" />
                    <p className="text-sm font-medium">{type.label}</p>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-2xl">Event Details</CardTitle>
            </CardHeader>
            <CardContent>
            <form action="https://formspree.io/f/mdklrbjl" method="POST" className="space-y-6">

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                      required
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                      required
                      className="mt-1"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                      required
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="eventDate">Event Date *</Label>
                    <Input
                      id="eventDate"
                      name="eventDate"
                      type="date"
                      value={formData.eventDate}
                      onChange={(e) => setFormData((prev) => ({ ...prev, eventDate: e.target.value }))}
                      required
                      className="mt-1"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="guestCount">Expected Guest Count *</Label>
                <Select
                  onValueChange={(value) =>
                    setFormData((prev) => ({ ...prev, guestCount: value }))
                  }
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select guest count" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1-100">1-100 guests</SelectItem>
                    <SelectItem value="100-200">100-200 guests</SelectItem>
                    <SelectItem value="200-500">200-500 guests</SelectItem>
                    <SelectItem value="500-1000">500-1000 guests</SelectItem>
                    <SelectItem value="1000+">1000+ guests</SelectItem>
                  </SelectContent>
                </Select>

                {/* 👇 Add this hidden input so Formspree sees the value */}
                <input type="hidden" name="guestCount" value={formData.guestCount} />

                  </div>
                  <div>
                   <Label htmlFor="budget">Budget Range</Label>
                <Select
                  onValueChange={(value) =>
                    setFormData((prev) => ({ ...prev, budget: value }))
                  }
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select budget range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="under-3m">Under ₦3,000,000</SelectItem>
                    <SelectItem value="3-7m">₦3,000,000 - ₦7,000,000</SelectItem>
                    <SelectItem value="7m-10m">₦7,000,000 - ₦10,000,000</SelectItem>
                  <SelectItem value="10m-15m">₦10,000,000 - ₦15,000,000</SelectItem>
                  <SelectItem value="15m-30m">₦15,000,000 - ₦30,000,000</SelectItem>
                    <SelectItem value="30m+">₦30,000,000+</SelectItem>
                  </SelectContent>
                </Select>

                {/* 👇 Hidden input so Formspree can capture it */}
                <input type="hidden" name="budget" value={formData.budget} />

                  </div>
                </div>

                <div>
                  <Label htmlFor="venue">Venue Preference</Label>
                  <Input
                    id="venue"
                    name="venue"
                    value={formData.venue}
                    onChange={(e) => setFormData((prev) => ({ ...prev, venue: e.target.value }))}
                    placeholder="Do you have a venue in mind? (Optional)"
                    className="mt-1"
                  />
                </div>

                <div>
                 <Label className="text-base font-medium">Vendor Requirements</Label>
            <div className="space-y-4 mt-3">
              <div>
                <Label htmlFor="hasVendors">Do you already have vendors for your event?</Label>
                <Select
                  onValueChange={(value) =>
                    setFormData((prev) => ({ ...prev, hasVendors: value }))
                  }
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select vendor status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="have-all">I have all vendors sorted</SelectItem>
                    <SelectItem value="have-some">I have some vendors, need help with others</SelectItem>
                    <SelectItem value="need-all">I need help sourcing all vendors</SelectItem>
                  </SelectContent>
                </Select>

                {/* 👇 Hidden input for Formspree */}
                <input type="hidden" name="hasVendors" value={formData.hasVendors} />
                    </div>

                    {(formData.hasVendors === "have-some" || formData.hasVendors === "need-all") && (
                      <div>
                        <Label className="text-sm font-medium">
                          What type of vendors do you need? (Select all that apply)
                        </Label>
                        <div className="grid sm:grid-cols-2 gap-3 mt-3">
                          {vendorTypes.map((vendor) => (
                            <div key={vendor} className="flex items-center space-x-2">
                              <Checkbox
                                id={vendor}
                                checked={formData.neededVendors.includes(vendor)}
                                onCheckedChange={(checked) => handleVendorChange(vendor, checked as boolean)}
                              />
                              <Label htmlFor={vendor} className="text-sm">
                                {vendor}
                              </Label>
                            </div>
                          ))}
                        </div>

                        <div className="mt-4">
                          <Label htmlFor="otherVendors">Other vendors not listed above</Label>
                          <Input
                            id="otherVendors"
                            name="otherVendors" 
                            value={formData.otherVendors}
                            onChange={(e) => setFormData((prev) => ({ ...prev, otherVendors: e.target.value }))}
                            placeholder="Please specify any other vendors you need..."
                            className="mt-1"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Event Vision & Description *</Label>
                  <Textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                    placeholder="Tell us about your dream event. What's your vision? Any specific themes, colors, or requirements?"
                    className="mt-1 min-h-[100px]"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="additionalRequests">Additional Requests</Label>
                  <Textarea
                    id="additionalRequests"
                    name="additionalRequests"
                    value={formData.additionalRequests}
                    onChange={(e) => setFormData((prev) => ({ ...prev, additionalRequests: e.target.value }))}
                    placeholder="Any special requests, dietary restrictions, accessibility needs, or other important details?"
                    className="mt-1"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-primary-foreground py-3 text-lg font-semibold"
                >
                  Submit Booking Request
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="text-center mt-8 p-6 glass-card rounded-lg">
            <p className="text-muted-foreground">
              Need to speak with us directly? Email us at{" "}
              <a href="mailto:Thewinsomeexperience@gmail.com" className="text-primary hover:underline">
                Thewinsomeexperience@gmail.com
              </a>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

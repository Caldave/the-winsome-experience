"use client"

import type React from "react"
import { Heart, Mail, Phone, MapPin, Instagram, Linkedin } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const handleBookingClick = (e: React.MouseEvent) => {
    e.preventDefault()
    window.open("https://docs.google.com/forms/d/1TnhJ_G2zwQmrml31gloUE0bSVDu09r3UAPuOk2eUgLY/viewform", "_blank")
  }

  return (
    <footer id="contact" className="bg-foreground text-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              The Winsome Experience
            </h3>
            <p className="text-background/80 leading-relaxed">
              Creating unforgettable moments through exceptional event planning and coordination for over 5 years.
            </p>
            <div className="flex items-center gap-2 text-background/80">
              <Heart className="w-4 h-4 text-secondary" />
              <span className="text-sm">Made with love since 2019</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-background">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { name: "Home", href: "/" },
                { name: "About Us", href: "/#about" },
                { name: "Services", href: "/#services" },
                { name: "Gallery", href: "/gallery" },
                { name: "View Our Work", href: "/view-our-work" },
              ].map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-background/80 hover:text-primary transition-colors duration-200">
                    {link.name}
                  </a>
                </li>
              ))}
              <li>
                <button
                  onClick={handleBookingClick}
                  className="text-background/80 hover:text-primary transition-colors duration-200"
                >
                  Book Now
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-background">Our Services</h4>
            <ul className="space-y-2 text-background/80">
              <li>Wedding Planning</li>
              <li>Birthday Parties</li>
              <li>Corporate Events</li>
              <li>Anniversary Planning</li>
              <li>Baby Showers</li>
              <li>Entertainment Events</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-background">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-background/80">
                <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p>Lagos, Nigeria</p>
                  <p>Available Nationwide</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-background/80">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <span>+234 913 013 3185</span> {/* Updated phone number */}
              </div>
              <div className="flex items-center gap-3 text-background/80">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <span>thewinsomeexperience@gmail.com</span> {/* Updated email address */}
              </div>
            </div>

            {/* Social Media */}
            <div className="pt-4">
              <h5 className="text-sm font-semibold text-background mb-3">Follow Us</h5>
              <div className="flex gap-3">
                <a
            href="https://www.tiktok.com/@the_winsome_experience"
           target="_blank"
           rel="noopener noreferrer"
           className="p-2 rounded-full bg-background/10 hover:bg-primary transition-colors duration-200 group"
           aria-label="TikTok"
            >
         <svg
         xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 256 256"
        className="w-4 h-4 text-background/80 group-hover:text-background"
        fill="currentColor"
          >
         <path d="M223.6 92.4a87.7 87.7 0 0 1-51.7-16.8v72.2a66.2 66.2 0 1 1-56-65.3v34.6a31.6 31.6 0 1 0 22.4 30.2V32h34.6a53 53 0 0 0 50.7 39.5Z"/>
         </svg>
          </a>


                <a
                  href="https://www.instagram.com/the_winsome_experience?igsh=dmxua2o3dWdtcjZ6&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-background/10 hover:bg-primary transition-colors duration-200 group"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4 text-background/80 group-hover:text-background" />
                </a>
                <a
                  href="https://www.linkedin.com/company/the-winsome-experience/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-background/10 hover:bg-primary transition-colors duration-200 group"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4 text-background/80 group-hover:text-background" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-background/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/60 text-sm">© {currentYear} The Winsome Experience. All rights reserved.</p>
            <div className="flex gap-6 text-sm text-background/60">
              <button className="hover:text-background transition-colors">Privacy Policy</button>
              <button className="hover:text-background transition-colors">Terms of Service</button>
              <button className="hover:text-background transition-colors">Cookie Policy</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

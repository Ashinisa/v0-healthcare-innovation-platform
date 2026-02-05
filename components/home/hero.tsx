"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Search, Sparkles, TrendingUp, Shield, Zap } from "lucide-react"

const stats = [
  { value: "2,500+", label: "Innovations" },
  { value: "850+", label: "Institutions" },
  { value: "50K+", label: "Healthcare Pros" },
  { value: "120+", label: "Countries" },
]

const features = [
  { icon: Sparkles, label: "AI-Powered Matching" },
  { icon: Shield, label: "HIPAA Compliant" },
  { icon: Zap, label: "Real-time Updates" },
]

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(0,180,216,0.15),rgba(255,255,255,0))]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-24 lg:pt-32 lg:pb-32">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="flex justify-center mb-6">
            <Badge variant="secondary" className="px-4 py-1.5 text-sm font-medium bg-primary/10 text-primary border-primary/20 hover:bg-primary/15">
              <TrendingUp className="h-3.5 w-3.5 mr-1.5" />
              New: AI-powered solution matching
            </Badge>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground text-balance">
            Discover the Future of{" "}
            <span className="text-primary">Healthcare Innovation</span>
          </h1>

          {/* Subheadline */}
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto text-pretty">
            Connect with cutting-edge healthcare solutions, join thriving communities, 
            and stay ahead of industry trends. Your comprehensive marketplace for healthcare innovation.
          </p>

          {/* Search Bar */}
          <div className="mt-10 max-w-xl mx-auto">
            <div className="relative flex items-center">
              <Search className="absolute left-4 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search offerings, news, events..."
                className="h-14 pl-12 pr-32 text-base bg-card border-border shadow-lg shadow-primary/5 focus:ring-2 focus:ring-primary/20"
              />
              <Button 
                size="lg" 
                className="absolute right-2 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Search
              </Button>
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <span className="text-sm text-muted-foreground">Popular:</span>
              {["Telemedicine", "AI Diagnostics", "Remote Monitoring", "Digital Therapeutics"].map((term) => (
                <Link
                  key={term}
                  href={`/offerings?q=${encodeURIComponent(term)}`}
                  className="text-sm text-primary hover:text-primary/80 hover:underline"
                >
                  {term}
                </Link>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-primary-foreground h-12 px-8">
              <Link href="/offerings">
                Explore Offerings
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="h-12 px-8 bg-transparent">
              <Link href="/auth/sign-up">List Your Solution</Link>
            </Button>
          </div>

          {/* Trust Features */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
            {features.map((feature) => (
              <div key={feature.label} className="flex items-center gap-2 text-sm text-muted-foreground">
                <feature.icon className="h-4 w-4 text-primary" />
                {feature.label}
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-foreground">{stat.value}</div>
              <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2 } from "lucide-react"

const benefits = [
  "Connect with 50,000+ healthcare professionals",
  "Access 2,500+ innovative solutions",
  "Join 100+ active communities",
  "Attend exclusive industry events",
]

export function CTASection() {
  return (
    <section className="py-20 bg-primary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground text-balance">
            Ready to Transform Healthcare Together?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto text-pretty">
            Join the largest healthcare innovation community and discover the solutions 
            that will shape the future of patient care.
          </p>

          {/* Benefits */}
          <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-2 text-primary-foreground/90">
                <CheckCircle2 className="h-5 w-5 text-primary-foreground" />
                <span className="text-sm">{benefit}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              asChild 
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 h-12 px-8"
            >
              <Link href="/auth/sign-up">
                Get Started Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              asChild 
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 h-12 px-8 bg-transparent"
            >
              <Link href="/offerings">Browse Offerings</Link>
            </Button>
          </div>

          {/* Trust Text */}
          <p className="mt-6 text-sm text-primary-foreground/60">
            Free to join. No credit card required.
          </p>
        </div>
      </div>
    </section>
  )
}

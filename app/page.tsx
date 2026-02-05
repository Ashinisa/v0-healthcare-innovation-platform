import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Hero } from "@/components/home/hero"
import { FeaturedOfferings } from "@/components/home/featured-offerings"
import { LatestNews } from "@/components/home/latest-news"
import { CommunitiesPreview } from "@/components/home/communities-preview"
import { UpcomingEvents } from "@/components/home/upcoming-events"
import { CTASection } from "@/components/home/cta-section"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <FeaturedOfferings />
        <LatestNews />
        <CommunitiesPreview />
        <UpcomingEvents />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}

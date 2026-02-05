import { Suspense } from "react"
import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { OfferingsGrid } from "@/components/offerings/offerings-grid"
import { OfferingsFilters } from "@/components/offerings/offerings-filters"
import { OfferingsSearch } from "@/components/offerings/offerings-search"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Healthcare Offerings",
  description: "Discover cutting-edge healthcare solutions, digital health tools, medical devices, and innovative technologies.",
}

interface PageProps {
  searchParams: Promise<{
    q?: string
    category?: string
    pricing?: string
    sort?: string
    page?: string
  }>
}

async function getCategories() {
  const supabase = await createClient()
  const { data } = await supabase
    .from("categories")
    .select("*")
    .order("name")
  return data || []
}

async function getOfferings(params: {
  q?: string
  category?: string
  pricing?: string
  sort?: string
  page?: string
}) {
  const supabase = await createClient()
  const page = Number(params.page) || 1
  const limit = 12
  const offset = (page - 1) * limit

  let query = supabase
    .from("offerings")
    .select(`
      *,
      category:categories(*),
      institution:institutions(*)
    `, { count: "exact" })
    .eq("status", "published")

  if (params.q) {
    query = query.or(`title.ilike.%${params.q}%,description.ilike.%${params.q}%`)
  }

  if (params.category) {
    const { data: cat } = await supabase
      .from("categories")
      .select("id")
      .eq("slug", params.category)
      .single()
    if (cat) {
      query = query.eq("category_id", cat.id)
    }
  }

  if (params.pricing) {
    query = query.eq("pricing_model", params.pricing)
  }

  switch (params.sort) {
    case "newest":
      query = query.order("created_at", { ascending: false })
      break
    case "oldest":
      query = query.order("created_at", { ascending: true })
      break
    case "name":
      query = query.order("title", { ascending: true })
      break
    default:
      query = query.order("featured", { ascending: false }).order("created_at", { ascending: false })
  }

  const { data, count } = await query.range(offset, offset + limit - 1)
  
  return {
    offerings: data || [],
    total: count || 0,
    page,
    totalPages: Math.ceil((count || 0) / limit),
  }
}

export default async function OfferingsPage({ searchParams }: PageProps) {
  const params = await searchParams
  const [categories, { offerings, total, page, totalPages }] = await Promise.all([
    getCategories(),
    getOfferings(params),
  ])

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-muted/30 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <div className="max-w-2xl">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
                Healthcare Offerings
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Discover innovative healthcare solutions from leading institutions and providers worldwide.
              </p>
            </div>
            <div className="mt-8">
              <OfferingsSearch initialQuery={params.q} />
            </div>
          </div>
        </section>

        {/* Filters and Grid */}
        <section className="py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Sidebar Filters */}
              <aside className="lg:w-64 flex-shrink-0">
                <OfferingsFilters 
                  categories={categories}
                  selectedCategory={params.category}
                  selectedPricing={params.pricing}
                  selectedSort={params.sort}
                />
              </aside>

              {/* Main Content */}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-6">
                  <p className="text-sm text-muted-foreground">
                    Showing <span className="font-medium text-foreground">{offerings.length}</span> of{" "}
                    <span className="font-medium text-foreground">{total}</span> offerings
                  </p>
                </div>

                <Suspense fallback={<OfferingsGridSkeleton />}>
                  <OfferingsGrid 
                    offerings={offerings} 
                    page={page}
                    totalPages={totalPages}
                  />
                </Suspense>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

function OfferingsGridSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="h-80 bg-muted rounded-xl animate-pulse" />
      ))}
    </div>
  )
}

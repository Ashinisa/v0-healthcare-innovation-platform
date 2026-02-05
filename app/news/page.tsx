import { Suspense } from "react"
import Link from "next/link"
import Image from "next/image"
import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Metadata } from "next"
import type { NewsArticle } from "@/lib/types/database"
import { Calendar, User, Clock, ChevronLeft, ChevronRight, Inbox } from "lucide-react"
import { formatDistanceToNow, format } from "date-fns"

export const metadata: Metadata = {
  title: "Healthcare News",
  description: "Stay updated with the latest healthcare innovation news, trends, and industry insights.",
}

interface PageProps {
  searchParams: Promise<{
    category?: string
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

async function getArticles(params: { category?: string; page?: string }) {
  const supabase = await createClient()
  const page = Number(params.page) || 1
  const limit = 9
  const offset = (page - 1) * limit

  let query = supabase
    .from("news_articles")
    .select(`
      *,
      author:profiles(*),
      category:categories(*)
    `, { count: "exact" })
    .eq("status", "published")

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

  const { data, count } = await query
    .order("published_at", { ascending: false })
    .range(offset, offset + limit - 1)
  
  return {
    articles: data || [],
    total: count || 0,
    page,
    totalPages: Math.ceil((count || 0) / limit),
  }
}

async function getFeaturedArticle() {
  const supabase = await createClient()
  const { data } = await supabase
    .from("news_articles")
    .select(`
      *,
      author:profiles(*),
      category:categories(*)
    `)
    .eq("status", "published")
    .eq("featured", true)
    .order("published_at", { ascending: false })
    .limit(1)
    .single()
  
  return data
}

export default async function NewsPage({ searchParams }: PageProps) {
  const params = await searchParams
  const [categories, { articles, total, page, totalPages }, featuredArticle] = await Promise.all([
    getCategories(),
    getArticles(params),
    !params.category && !params.page ? getFeaturedArticle() : null,
  ])

  // Filter out featured article from main list if we're showing it
  const displayArticles = featuredArticle 
    ? articles.filter(a => a.id !== featuredArticle.id)
    : articles

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-muted/30 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <div className="max-w-2xl">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
                Healthcare News
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Stay informed with the latest healthcare innovation news, trends, and industry insights.
              </p>
            </div>

            {/* Category Filters */}
            <div className="mt-8 flex flex-wrap gap-2">
              <Link href="/news">
                <Badge 
                  variant={!params.category ? "default" : "outline"} 
                  className={!params.category ? "bg-primary text-primary-foreground" : ""}
                >
                  All
                </Badge>
              </Link>
              {categories.map((category) => (
                <Link key={category.id} href={`/news?category=${category.slug}`}>
                  <Badge 
                    variant={params.category === category.slug ? "default" : "outline"}
                    className={params.category === category.slug ? "bg-primary text-primary-foreground" : ""}
                  >
                    {category.name}
                  </Badge>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Article */}
        {featuredArticle && !params.category && page === 1 && (
          <section className="py-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <FeaturedArticleCard article={featuredArticle} />
            </div>
          </section>
        )}

        {/* Articles Grid */}
        <section className="py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-muted-foreground">
                Showing <span className="font-medium text-foreground">{displayArticles.length}</span> of{" "}
                <span className="font-medium text-foreground">{total}</span> articles
              </p>
            </div>

            <Suspense fallback={<ArticlesGridSkeleton />}>
              <ArticlesGrid 
                articles={displayArticles} 
                page={page}
                totalPages={totalPages}
                category={params.category}
              />
            </Suspense>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

function FeaturedArticleCard({ article }: { article: NewsArticle }) {
  return (
    <Card className="overflow-hidden bg-card border-border hover:shadow-lg transition-shadow">
      <Link href={`/news/${article.slug}`} className="grid grid-cols-1 lg:grid-cols-2">
        <div className="aspect-video lg:aspect-auto lg:h-full relative bg-muted overflow-hidden">
          {article.image_url ? (
            <Image
              src={article.image_url || "/placeholder.svg"}
              alt={article.title}
              fill
              className="object-cover"
              priority
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-primary/5">
              <Calendar className="h-16 w-16 text-primary/30" />
            </div>
          )}
          <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground">
            Featured
          </Badge>
        </div>
        <CardContent className="p-8 flex flex-col justify-center">
          {article.category && (
            <Badge variant="secondary" className="w-fit mb-4 bg-primary/10 text-primary">
              {article.category.name}
            </Badge>
          )}
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground hover:text-primary transition-colors line-clamp-3">
            {article.title}
          </h2>
          <p className="mt-4 text-muted-foreground line-clamp-3">
            {article.excerpt}
          </p>
          <div className="mt-6 flex items-center gap-4 text-sm text-muted-foreground">
            {article.author && (
              <span className="flex items-center gap-1.5">
                <User className="h-4 w-4" />
                {article.author.full_name}
              </span>
            )}
            {article.published_at && (
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {format(new Date(article.published_at), "MMM d, yyyy")}
              </span>
            )}
          </div>
        </CardContent>
      </Link>
    </Card>
  )
}

function ArticlesGrid({ 
  articles, 
  page, 
  totalPages,
  category 
}: { 
  articles: NewsArticle[]
  page: number
  totalPages: number
  category?: string
}) {
  if (articles.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="mx-auto h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
          <Inbox className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground">No articles found</h3>
        <p className="mt-2 text-muted-foreground">
          Check back later for new content.
        </p>
      </div>
    )
  }

  const buildPageUrl = (newPage: number) => {
    const params = new URLSearchParams()
    if (category) params.set("category", category)
    if (newPage > 1) params.set("page", newPage.toString())
    return `/news?${params.toString()}`
  }

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article) => (
          <Card key={article.id} className="group overflow-hidden bg-card border-border hover:shadow-lg transition-all duration-300 hover:border-primary/30">
            <Link href={`/news/${article.slug}`}>
              <div className="aspect-video relative bg-muted overflow-hidden">
                {article.image_url ? (
                  <Image
                    src={article.image_url || "/placeholder.svg"}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-primary/5">
                    <Calendar className="h-10 w-10 text-primary/30" />
                  </div>
                )}
                {article.category && (
                  <Badge className="absolute top-3 left-3 bg-card/90 text-foreground backdrop-blur-sm">
                    {article.category.name}
                  </Badge>
                )}
              </div>
              <CardContent className="p-5">
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                  {article.excerpt}
                </p>
                <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
                  {article.author && (
                    <span>{article.author.full_name}</span>
                  )}
                  {article.published_at && (
                    <span>{formatDistanceToNow(new Date(article.published_at), { addSuffix: true })}</span>
                  )}
                </div>
              </CardContent>
            </Link>
          </Card>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="icon"
            asChild
            disabled={page <= 1}
          >
            <Link href={buildPageUrl(page - 1)}>
              <ChevronLeft className="h-4 w-4" />
              <span className="sr-only">Previous page</span>
            </Link>
          </Button>
          
          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
              .map((p, idx, arr) => (
                <div key={p} className="flex items-center">
                  {idx > 0 && arr[idx - 1] !== p - 1 && (
                    <span className="px-2 text-muted-foreground">...</span>
                  )}
                  <Button
                    variant={p === page ? "default" : "outline"}
                    size="icon"
                    asChild
                    className={p === page ? "bg-primary text-primary-foreground" : ""}
                  >
                    <Link href={buildPageUrl(p)}>{p}</Link>
                  </Button>
                </div>
              ))}
          </div>

          <Button
            variant="outline"
            size="icon"
            asChild
            disabled={page >= totalPages}
          >
            <Link href={buildPageUrl(page + 1)}>
              <ChevronRight className="h-4 w-4" />
              <span className="sr-only">Next page</span>
            </Link>
          </Button>
        </div>
      )}
    </div>
  )
}

function ArticlesGridSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="h-72 bg-muted rounded-xl animate-pulse" />
      ))}
    </div>
  )
}

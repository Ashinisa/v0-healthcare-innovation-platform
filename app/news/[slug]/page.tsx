import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { Metadata } from "next"
import type { NewsArticle } from "@/lib/types/database"
import { ArrowLeft, Calendar, User, Clock, Share2, Bookmark, Twitter, Linkedin, Facebook } from "lucide-react"
import { format } from "date-fns"

interface PageProps {
  params: Promise<{ slug: string }>
}

async function getArticle(slug: string) {
  const supabase = await createClient()
  
  const { data } = await supabase
    .from("news_articles")
    .select(`
      *,
      author:profiles(*),
      category:categories(*)
    `)
    .eq("slug", slug)
    .eq("status", "published")
    .single()
  
  return data
}

async function getRelatedArticles(categoryId: string, currentId: string) {
  const supabase = await createClient()
  
  const { data } = await supabase
    .from("news_articles")
    .select(`
      *,
      author:profiles(*),
      category:categories(*)
    `)
    .eq("category_id", categoryId)
    .neq("id", currentId)
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .limit(3)
  
  return data || []
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticle(slug)
  
  if (!article) {
    return { title: "Article Not Found" }
  }

  return {
    title: article.title,
    description: article.excerpt || `Read ${article.title} on HealthInnovate Hub`,
  }
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const { slug } = await params
  const article = await getArticle(slug)

  if (!article) {
    notFound()
  }

  const relatedArticles = article.category_id 
    ? await getRelatedArticles(article.category_id, article.id)
    : []

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-muted/30 border-b border-border">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-4">
            <Link 
              href="/news" 
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to news
            </Link>
          </div>
        </div>

        {/* Article Content */}
        <article className="py-8 lg:py-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <header className="mb-8">
              {article.category && (
                <Badge className="mb-4 bg-primary/10 text-primary">
                  {article.category.name}
                </Badge>
              )}
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance leading-tight">
                {article.title}
              </h1>

              {article.excerpt && (
                <p className="mt-6 text-xl text-muted-foreground leading-relaxed">
                  {article.excerpt}
                </p>
              )}

              {/* Author and Meta */}
              <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-8 border-b border-border">
                <div className="flex items-center gap-4">
                  {article.author && (
                    <>
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={article.author.avatar_url || undefined} />
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {article.author.full_name?.charAt(0) || "A"}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-foreground">{article.author.full_name}</p>
                        {article.published_at && (
                          <p className="text-sm text-muted-foreground">
                            {format(new Date(article.published_at), "MMMM d, yyyy")}
                          </p>
                        )}
                      </div>
                    </>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon">
                    <Bookmark className="h-5 w-5" />
                    <span className="sr-only">Save article</span>
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Share2 className="h-5 w-5" />
                    <span className="sr-only">Share article</span>
                  </Button>
                </div>
              </div>
            </header>

            {/* Featured Image */}
            {article.image_url && (
              <div className="mb-8 aspect-video relative rounded-xl overflow-hidden bg-muted">
                <Image
                  src={article.image_url || "/placeholder.svg"}
                  alt={article.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            )}

            {/* Article Body */}
            <div className="prose prose-lg prose-gray max-w-none">
              <div className="text-foreground leading-relaxed whitespace-pre-wrap">
                {article.content || article.excerpt || "Full article content coming soon..."}
              </div>
            </div>

            {/* Share Section */}
            <div className="mt-12 py-8 border-t border-b border-border">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="font-medium text-foreground">Share this article</p>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon" asChild>
                    <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(`https://healthinnovate.com/news/${article.slug}`)}`} target="_blank" rel="noopener noreferrer">
                      <Twitter className="h-4 w-4" />
                      <span className="sr-only">Share on Twitter</span>
                    </a>
                  </Button>
                  <Button variant="outline" size="icon" asChild>
                    <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://healthinnovate.com/news/${article.slug}`)}`} target="_blank" rel="noopener noreferrer">
                      <Linkedin className="h-4 w-4" />
                      <span className="sr-only">Share on LinkedIn</span>
                    </a>
                  </Button>
                  <Button variant="outline" size="icon" asChild>
                    <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`https://healthinnovate.com/news/${article.slug}`)}`} target="_blank" rel="noopener noreferrer">
                      <Facebook className="h-4 w-4" />
                      <span className="sr-only">Share on Facebook</span>
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Author Bio */}
            {article.author && (
              <div className="mt-8">
                <Card className="border-border">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-16 w-16">
                        <AvatarImage src={article.author.avatar_url || undefined} />
                        <AvatarFallback className="bg-primary/10 text-primary text-xl">
                          {article.author.full_name?.charAt(0) || "A"}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-foreground">{article.author.full_name}</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          {article.author.bio || "Healthcare innovation writer and industry analyst."}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </article>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="py-12 bg-muted/30 border-t border-border">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl font-bold text-foreground mb-8">Related Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedArticles.map((related) => (
                  <RelatedArticleCard key={related.id} article={related} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  )
}

function RelatedArticleCard({ article }: { article: NewsArticle }) {
  return (
    <Card className="group overflow-hidden bg-card border-border hover:shadow-lg transition-all duration-300 hover:border-primary/30">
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
        </div>
        <CardContent className="p-5">
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
            {article.title}
          </h3>
          {article.published_at && (
            <p className="mt-2 text-sm text-muted-foreground">
              {format(new Date(article.published_at), "MMM d, yyyy")}
            </p>
          )}
        </CardContent>
      </Link>
    </Card>
  )
}

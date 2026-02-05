"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { createClient } from "@/lib/supabase/client"
import type { Community } from "@/lib/types/database"
import { ArrowRight, Users, Lock, Globe } from "lucide-react"

export function CommunitiesPreview() {
  const [communities, setCommunities] = useState<Community[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const fetchCommunities = async () => {
      const { data } = await supabase
        .from("communities")
        .select(`
          *,
          category:categories(*),
          creator:profiles(*)
        `)
        .order("member_count", { ascending: false })
        .limit(4)
      
      if (data) setCommunities(data)
      setLoading(false)
    }
    fetchCommunities()
  }, [supabase])

  if (loading) {
    return (
      <section className="py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded w-48 mb-4" />
            <div className="h-4 bg-muted rounded w-80 mb-12" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-64 bg-muted rounded-xl" />
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  // Placeholder communities if none exist
  const displayCommunities = communities.length > 0 ? communities : [
    {
      id: "1",
      name: "Digital Health Innovators",
      slug: "digital-health-innovators",
      description: "A community for pioneers in digital health transformation.",
      member_count: 2847,
      is_private: false,
      category: { name: "Digital Health", slug: "digital-health" },
    },
    {
      id: "2",
      name: "AI in Healthcare",
      slug: "ai-healthcare",
      description: "Exploring artificial intelligence applications in medical care.",
      member_count: 1923,
      is_private: false,
      category: { name: "Health IT", slug: "health-it" },
    },
    {
      id: "3",
      name: "Telemedicine Leaders",
      slug: "telemedicine-leaders",
      description: "For professionals shaping the future of virtual care.",
      member_count: 1456,
      is_private: true,
      category: { name: "Telemedicine", slug: "telemedicine" },
    },
    {
      id: "4",
      name: "MedTech Startups",
      slug: "medtech-startups",
      description: "Connect with fellow medical technology entrepreneurs.",
      member_count: 987,
      is_private: false,
      category: { name: "Medical Devices", slug: "medical-devices" },
    },
  ] as Community[]

  return (
    <section className="py-20 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl font-bold text-foreground">Join the Conversation</h2>
            <p className="mt-2 text-muted-foreground">
              Connect with healthcare professionals and innovators worldwide
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/communities">
              Explore Communities
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Communities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayCommunities.map((community) => (
            <Card key={community.id} className="group overflow-hidden bg-card hover:shadow-lg transition-all duration-300 border-border hover:border-primary/30">
              <Link href={`/communities/${community.slug}`}>
                <CardContent className="p-6">
                  {/* Icon/Image */}
                  <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    {community.image_url ? (
                      <Image
                        src={community.image_url || "/placeholder.svg"}
                        alt={community.name}
                        width={56}
                        height={56}
                        className="rounded-xl object-cover"
                      />
                    ) : (
                      <Users className="h-7 w-7 text-primary" />
                    )}
                  </div>

                  {/* Name */}
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                    {community.name}
                  </h3>

                  {/* Description */}
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                    {community.description}
                  </p>

                  {/* Footer */}
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Users className="h-4 w-4" />
                      <span>{community.member_count.toLocaleString()} members</span>
                    </div>
                    {community.is_private ? (
                      <Lock className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <Globe className="h-4 w-4 text-muted-foreground" />
                    )}
                  </div>

                  {/* Category Badge */}
                  {community.category && (
                    <Badge variant="secondary" className="mt-4 text-xs bg-primary/10 text-primary">
                      {community.category.name}
                    </Badge>
                  )}
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

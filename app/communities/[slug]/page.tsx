"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import {
  Users,
  MessageSquare,
  Calendar,
  Globe,
  Lock,
  Share2,
  Bell,
  Settings,
  ThumbsUp,
  Reply,
  MoreHorizontal,
  Pin,
  Send,
} from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import type { Community } from "@/lib/types/database"

interface Discussion {
  id: string
  title: string
  content: string
  author: {
    name: string
    avatar: string
    role: string
  }
  created_at: string
  likes: number
  replies: number
  isPinned?: boolean
}

export default function CommunityDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const [community, setCommunity] = useState<Community | null>(null)
  const [loading, setLoading] = useState(true)
  const [joined, setJoined] = useState(false)
  const [newPost, setNewPost] = useState("")

  useEffect(() => {
    async function fetchCommunity() {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("communities")
        .select("*")
        .eq("slug", slug)
        .single()

      if (!error && data) {
        setCommunity(data)
      }
      setLoading(false)
    }
    fetchCommunity()
  }, [slug])

  const discussions: Discussion[] = [
    {
      id: "1",
      title: "Best practices for AI-assisted diagnostics in primary care",
      content:
        "I have been implementing AI diagnostic tools in my practice and wanted to share some insights. The key is to use AI as a decision support tool, not a replacement for clinical judgment...",
      author: {
        name: "Dr. Sarah Chen",
        avatar: "/avatars/sarah.jpg",
        role: "Healthcare Provider",
      },
      created_at: "2 hours ago",
      likes: 45,
      replies: 12,
      isPinned: true,
    },
    {
      id: "2",
      title: "Regulatory considerations for digital health startups in 2026",
      content:
        "With the new FDA guidelines coming into effect, I thought it would be helpful to discuss the key changes and how they might affect our products...",
      author: {
        name: "Michael Torres",
        avatar: "/avatars/michael.jpg",
        role: "Health Tech Founder",
      },
      created_at: "5 hours ago",
      likes: 32,
      replies: 8,
    },
    {
      id: "3",
      title: "Integrating wearable data into EHR systems - practical challenges",
      content:
        "Our hospital has been working on integrating patient wearable data into our EHR. Here are some of the challenges we have encountered and solutions we have found...",
      author: {
        name: "Dr. Emily Watson",
        avatar: "/avatars/emily.jpg",
        role: "CTO, Regional Health System",
      },
      created_at: "1 day ago",
      likes: 67,
      replies: 23,
    },
  ]

  const members = [
    { name: "Dr. Sarah Chen", role: "Admin", avatar: "/avatars/sarah.jpg" },
    { name: "Michael Torres", role: "Moderator", avatar: "/avatars/michael.jpg" },
    { name: "Dr. Emily Watson", role: "Member", avatar: "/avatars/emily.jpg" },
    { name: "James Lee", role: "Member", avatar: "/avatars/james.jpg" },
    { name: "Anna Rodriguez", role: "Member", avatar: "/avatars/anna.jpg" },
  ]

  const events = [
    { title: "Monthly Virtual Meetup", date: "Feb 15, 2026", attendees: 45 },
    { title: "AI in Healthcare Workshop", date: "Feb 22, 2026", attendees: 120 },
  ]

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-12">
          <div className="animate-pulse space-y-6">
            <div className="h-48 bg-muted rounded-xl" />
            <div className="h-8 bg-muted rounded w-1/3" />
            <div className="h-4 bg-muted rounded w-2/3" />
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (!community) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Community not found</h1>
          <p className="text-muted-foreground mb-6">
            The community you are looking for does not exist or has been removed.
          </p>
          <Button asChild>
            <Link href="/communities">Browse Communities</Link>
          </Button>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        {/* Cover & Header */}
        <div className="relative">
          <div className="h-48 md:h-64 bg-gradient-to-br from-primary/30 via-secondary/20 to-accent/10 relative">
            {community.cover_image && (
              <Image
                src={community.cover_image || "/placeholder.svg"}
                alt={community.name}
                fill
                className="object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
          </div>
          <div className="container mx-auto px-4">
            <div className="relative -mt-16 pb-6 border-b">
              <div className="flex flex-col md:flex-row md:items-end gap-4">
                <div className="h-24 w-24 md:h-32 md:w-32 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground text-4xl font-bold shadow-lg">
                  {community.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h1 className="text-2xl md:text-3xl font-bold text-foreground">{community.name}</h1>
                    <Badge variant={community.is_public ? "default" : "secondary"}>
                      {community.is_public ? (
                        <><Globe className="h-3 w-3 mr-1" /> Public</>
                      ) : (
                        <><Lock className="h-3 w-3 mr-1" /> Private</>
                      )}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground mb-3">{community.description}</p>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {community.member_count?.toLocaleString() || 0} members
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageSquare className="h-4 w-4" />
                      {discussions.length} discussions
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      Created Jan 2025
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() => setJoined(!joined)}
                    className={
                      joined
                        ? "bg-muted text-foreground hover:bg-muted/80"
                        : "bg-primary hover:bg-primary/90 text-primary-foreground"
                    }
                  >
                    {joined ? "Joined" : "Join Community"}
                  </Button>
                  <Button variant="outline" size="icon">
                    <Bell className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3">
              <Tabs defaultValue="discussions" className="space-y-6">
                <TabsList>
                  <TabsTrigger value="discussions">Discussions</TabsTrigger>
                  <TabsTrigger value="members">Members</TabsTrigger>
                  <TabsTrigger value="events">Events</TabsTrigger>
                  <TabsTrigger value="resources">Resources</TabsTrigger>
                </TabsList>

                <TabsContent value="discussions" className="space-y-6">
                  {/* New Post */}
                  <Card>
                    <CardContent className="pt-6">
                      <div className="flex gap-3">
                        <Avatar>
                          <AvatarFallback>U</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <Textarea
                            placeholder="Start a discussion or share something with the community..."
                            value={newPost}
                            onChange={(e) => setNewPost(e.target.value)}
                            className="min-h-[80px] resize-none"
                          />
                          <div className="flex justify-end mt-3">
                            <Button
                              className="bg-primary hover:bg-primary/90 text-primary-foreground"
                              disabled={!newPost.trim()}
                            >
                              <Send className="h-4 w-4 mr-2" />
                              Post
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Discussions List */}
                  {discussions.map((discussion) => (
                    <Card
                      key={discussion.id}
                      className={`hover:shadow-md transition-shadow ${
                        discussion.isPinned ? "border-primary/30 bg-primary/5" : ""
                      }`}
                    >
                      <CardHeader className="pb-2">
                        <div className="flex items-start gap-3">
                          <Avatar>
                            <AvatarImage src={discussion.author.avatar || "/placeholder.svg"} />
                            <AvatarFallback>{discussion.author.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              {discussion.isPinned && (
                                <Pin className="h-4 w-4 text-primary" />
                              )}
                              <Link
                                href={`/communities/${slug}/discussion/${discussion.id}`}
                                className="font-semibold text-foreground hover:text-primary transition-colors"
                              >
                                {discussion.title}
                              </Link>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <span className="font-medium">{discussion.author.name}</span>
                              <span>·</span>
                              <span>{discussion.author.role}</span>
                              <span>·</span>
                              <span>{discussion.created_at}</span>
                            </div>
                          </div>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent className="pb-2">
                        <p className="text-muted-foreground line-clamp-2">{discussion.content}</p>
                      </CardContent>
                      <CardFooter className="pt-2 flex items-center gap-4">
                        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                          <ThumbsUp className="h-4 w-4 mr-1" />
                          {discussion.likes}
                        </Button>
                        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                          <Reply className="h-4 w-4 mr-1" />
                          {discussion.replies} replies
                        </Button>
                        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary ml-auto">
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </TabsContent>

                <TabsContent value="members">
                  <div className="grid md:grid-cols-2 gap-4">
                    {members.map((member) => (
                      <Card key={member.name} className="hover:shadow-md transition-shadow">
                        <CardContent className="pt-6">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-12 w-12">
                              <AvatarImage src={member.avatar || "/placeholder.svg"} />
                              <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="font-semibold text-foreground">{member.name}</div>
                              <Badge variant="outline" className="mt-1">
                                {member.role}
                              </Badge>
                            </div>
                            <Button variant="outline" size="sm">
                              Follow
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="events">
                  <div className="space-y-4">
                    {events.map((event) => (
                      <Card key={event.title} className="hover:shadow-md transition-shadow">
                        <CardContent className="pt-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="font-semibold text-foreground">{event.title}</h3>
                              <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <Calendar className="h-4 w-4" />
                                  {event.date}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Users className="h-4 w-4" />
                                  {event.attendees} attending
                                </span>
                              </div>
                            </div>
                            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                              RSVP
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="resources">
                  <Card className="p-12 text-center">
                    <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">No resources yet</h3>
                    <p className="text-muted-foreground mb-4">
                      Community resources will appear here.
                    </p>
                    <Button variant="outline">
                      Add Resource
                    </Button>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* About */}
              <Card>
                <CardHeader>
                  <h3 className="font-semibold text-foreground">About</h3>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-4">
                  <p>{community.description}</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>Created January 2025</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {community.is_public ? (
                        <><Globe className="h-4 w-4" /> <span>Public community</span></>
                      ) : (
                        <><Lock className="h-4 w-4" /> <span>Private community</span></>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Admins */}
              <Card>
                <CardHeader>
                  <h3 className="font-semibold text-foreground">Admins & Moderators</h3>
                </CardHeader>
                <CardContent className="space-y-3">
                  {members
                    .filter((m) => m.role !== "Member")
                    .map((member) => (
                      <div key={member.name} className="flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={member.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="text-sm font-medium text-foreground">{member.name}</div>
                          <div className="text-xs text-muted-foreground">{member.role}</div>
                        </div>
                      </div>
                    ))}
                </CardContent>
              </Card>

              {/* Rules */}
              <Card>
                <CardHeader>
                  <h3 className="font-semibold text-foreground">Community Rules</h3>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>1. Be respectful to all members</p>
                  <p>2. Stay on topic</p>
                  <p>3. No spam or self-promotion</p>
                  <p>4. Protect patient privacy</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

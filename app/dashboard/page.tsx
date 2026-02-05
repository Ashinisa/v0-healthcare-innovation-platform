"use client"

import { useState, useEffect } from "react"
import { redirect } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Bookmark,
  Calendar,
  Users,
  Bell,
  Settings,
  Activity,
  TrendingUp,
  MessageSquare,
  Star,
  ExternalLink,
  ChevronRight,
  Lightbulb,
  Clock,
  Edit,
} from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import type { User } from "@supabase/supabase-js"

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function getUser() {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        redirect("/auth/login")
      }
      setUser(user)
      setLoading(false)
    }
    getUser()
  }, [])

  const savedOfferings = [
    {
      id: "1",
      title: "AI-Powered Diagnostic Assistant",
      company: "MedAI Solutions",
      category: "Digital Health",
      image: "/offerings/ai-diagnostic.jpg",
    },
    {
      id: "2",
      title: "Remote Patient Monitoring Platform",
      company: "CareConnect",
      category: "Telemedicine",
      image: "/offerings/rpm.jpg",
    },
    {
      id: "3",
      title: "Clinical Trial Management System",
      company: "TrialTech",
      category: "Health IT",
      image: "/offerings/clinical-trial.jpg",
    },
  ]

  const registeredEvents = [
    {
      id: "1",
      title: "Healthcare Innovation Summit 2026",
      date: "Feb 15, 2026",
      location: "San Francisco, CA",
      isVirtual: false,
    },
    {
      id: "2",
      title: "AI in Healthcare Webinar Series",
      date: "Feb 22, 2026",
      location: "Virtual",
      isVirtual: true,
    },
  ]

  const joinedCommunities = [
    {
      id: "1",
      name: "Digital Health Innovators",
      members: 2450,
      newPosts: 12,
    },
    {
      id: "2",
      name: "AI in Healthcare",
      members: 1890,
      newPosts: 8,
    },
    {
      id: "3",
      name: "Telemedicine Professionals",
      members: 3200,
      newPosts: 15,
    },
  ]

  const recentActivity = [
    {
      type: "comment",
      content: "Commented on 'Best practices for AI diagnostics'",
      time: "2 hours ago",
    },
    {
      type: "save",
      content: "Saved 'Remote Patient Monitoring Platform'",
      time: "5 hours ago",
    },
    {
      type: "join",
      content: "Joined 'AI in Healthcare' community",
      time: "1 day ago",
    },
    {
      type: "register",
      content: "Registered for 'Healthcare Innovation Summit 2026'",
      time: "2 days ago",
    },
  ]

  const notifications = [
    {
      id: "1",
      title: "New discussion in Digital Health Innovators",
      time: "10 min ago",
      isRead: false,
    },
    {
      id: "2",
      title: "Event reminder: Healthcare Innovation Summit",
      time: "1 hour ago",
      isRead: false,
    },
    {
      id: "3",
      title: "Your saved offering has been updated",
      time: "3 hours ago",
      isRead: true,
    },
  ]

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-12">
          <div className="animate-pulse space-y-6">
            <div className="h-32 bg-muted rounded-xl" />
            <div className="grid md:grid-cols-3 gap-6">
              <div className="h-48 bg-muted rounded-xl" />
              <div className="h-48 bg-muted rounded-xl" />
              <div className="h-48 bg-muted rounded-xl" />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        {/* Profile Header */}
        <section className="bg-gradient-to-br from-primary/10 via-secondary/5 to-background py-8 border-b">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <Avatar className="h-20 w-20 border-4 border-background shadow-lg">
                <AvatarImage src={user?.user_metadata?.avatar_url || "/placeholder.svg"} />
                <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
                  {user?.email?.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-2xl font-bold text-foreground">
                    {user?.user_metadata?.full_name ||
                      user?.user_metadata?.first_name ||
                      "Welcome back!"}
                  </h1>
                  <Badge variant="secondary">Pro Member</Badge>
                </div>
                <p className="text-muted-foreground mb-2">{user?.email}</p>
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4" />3 communities
                  </span>
                  <span className="flex items-center gap-1">
                    <Bookmark className="h-4 w-4" />
                    {savedOfferings.length} saved
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {registeredEvents.length} events
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
                <Button variant="outline" size="icon" className="h-9 w-9 bg-transparent">
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-8">
          {/* Stats Overview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Activity className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground">87%</div>
                    <div className="text-sm text-muted-foreground">Profile Complete</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground">24</div>
                    <div className="text-sm text-muted-foreground">Interactions</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <MessageSquare className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground">12</div>
                    <div className="text-sm text-muted-foreground">Discussions</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Star className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground">4.8</div>
                    <div className="text-sm text-muted-foreground">Rating</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              <Tabs defaultValue="saved" className="space-y-6">
                <TabsList>
                  <TabsTrigger value="saved">Saved Offerings</TabsTrigger>
                  <TabsTrigger value="events">My Events</TabsTrigger>
                  <TabsTrigger value="communities">Communities</TabsTrigger>
                </TabsList>

                <TabsContent value="saved" className="space-y-4">
                  {savedOfferings.map((offering) => (
                    <Card
                      key={offering.id}
                      className="hover:shadow-md transition-shadow group"
                    >
                      <CardContent className="pt-6">
                        <div className="flex gap-4">
                          <div className="h-20 w-28 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 relative overflow-hidden flex-shrink-0">
                            {offering.image && (
                              <Image
                                src={offering.image || "/placeholder.svg"}
                                alt={offering.title}
                                fill
                                className="object-cover"
                              />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <Badge variant="outline" className="mb-2 text-xs">
                              {offering.category}
                            </Badge>
                            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
                              {offering.title}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {offering.company}
                            </p>
                          </div>
                          <div className="flex flex-col gap-2">
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <Bookmark className="h-4 w-4 fill-current text-primary" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <ExternalLink className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  <div className="text-center pt-4">
                    <Button variant="outline" asChild>
                      <Link href="/offerings">
                        Browse More Offerings
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </Link>
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="events" className="space-y-4">
                  {registeredEvents.map((event) => (
                    <Card
                      key={event.id}
                      className="hover:shadow-md transition-shadow group"
                    >
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-4">
                          <div className="h-16 w-16 rounded-lg bg-gradient-to-br from-accent/20 to-primary/20 flex flex-col items-center justify-center">
                            <span className="text-xl font-bold text-accent">
                              {event.date.split(" ")[1].replace(",", "")}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {event.date.split(" ")[0]}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
                              {event.title}
                            </h3>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Clock className="h-4 w-4" />
                              {event.date}
                              <span>·</span>
                              <Badge variant={event.isVirtual ? "default" : "secondary"}>
                                {event.location}
                              </Badge>
                            </div>
                          </div>
                          <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                            View Details
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  <div className="text-center pt-4">
                    <Button variant="outline" asChild>
                      <Link href="/events">
                        Discover More Events
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </Link>
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="communities" className="space-y-4">
                  {joinedCommunities.map((community) => (
                    <Card
                      key={community.id}
                      className="hover:shadow-md transition-shadow group"
                    >
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-4">
                          <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-secondary/20 to-primary/20 flex items-center justify-center">
                            <Users className="h-6 w-6 text-secondary" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                              {community.name}
                            </h3>
                            <div className="flex items-center gap-3 text-sm text-muted-foreground">
                              <span>{community.members.toLocaleString()} members</span>
                              {community.newPosts > 0 && (
                                <Badge variant="secondary" className="text-xs">
                                  {community.newPosts} new
                                </Badge>
                              )}
                            </div>
                          </div>
                          <Button variant="outline" size="sm">
                            Visit
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  <div className="text-center pt-4">
                    <Button variant="outline" asChild>
                      <Link href="/communities">
                        Explore Communities
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </Link>
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Profile Completion */}
              <Card>
                <CardHeader>
                  <h3 className="font-semibold text-foreground flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-primary" />
                    Complete Your Profile
                  </h3>
                </CardHeader>
                <CardContent>
                  <Progress value={87} className="mb-4" />
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2 text-muted-foreground line-through">
                      Add profile picture
                    </li>
                    <li className="flex items-center gap-2 text-muted-foreground line-through">
                      Verify email address
                    </li>
                    <li className="flex items-center gap-2 text-foreground">
                      Add professional bio
                    </li>
                    <li className="flex items-center gap-2 text-foreground">
                      Connect LinkedIn
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Notifications */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-foreground flex items-center gap-2">
                      <Bell className="h-5 w-5 text-primary" />
                      Notifications
                    </h3>
                    <Badge variant="secondary">
                      {notifications.filter((n) => !n.isRead).length}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`text-sm p-2 rounded-lg ${
                        notification.isRead ? "opacity-60" : "bg-primary/5"
                      }`}
                    >
                      <p className="text-foreground">{notification.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {notification.time}
                      </p>
                    </div>
                  ))}
                </CardContent>
                <CardFooter className="pt-0">
                  <Button variant="ghost" className="w-full text-primary">
                    View All Notifications
                  </Button>
                </CardFooter>
              </Card>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <h3 className="font-semibold text-foreground flex items-center gap-2">
                    <Activity className="h-5 w-5 text-primary" />
                    Recent Activity
                  </h3>
                </CardHeader>
                <CardContent className="space-y-3">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="text-sm">
                      <p className="text-foreground">{activity.content}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  ))}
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

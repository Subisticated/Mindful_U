"use client"

import { useState } from "react"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Users,
  MessageCircle,
  Heart,
  Search,
  Plus,
  Pin,
  Clock,
  Shield,
  TrendingUp,
  BookOpen,
  Coffee,
  GraduationCap,
  Zap,
} from "lucide-react"

const forumCategories = [
  {
    id: "general",
    name: "General Support",
    description: "Open discussions about mental health and wellbeing",
    icon: Users,
    color: "bg-primary/10 text-primary",
    posts: 234,
    members: 1420,
  },
  {
    id: "anxiety",
    name: "Anxiety & Stress",
    description: "Share experiences and coping strategies for anxiety",
    icon: Zap,
    color: "bg-chart-2/10 text-chart-2",
    posts: 189,
    members: 892,
  },
  {
    id: "academic",
    name: "Academic Pressure",
    description: "Discuss study stress, exams, and academic challenges",
    icon: GraduationCap,
    color: "bg-chart-3/10 text-chart-3",
    posts: 156,
    members: 743,
  },
  {
    id: "social",
    name: "Social Connection",
    description: "Building friendships and social skills in college",
    icon: Coffee,
    color: "bg-chart-4/10 text-chart-4",
    posts: 98,
    members: 567,
  },
  {
    id: "resources",
    name: "Resources & Tips",
    description: "Share helpful resources, apps, and self-care tips",
    icon: BookOpen,
    color: "bg-chart-5/10 text-chart-5",
    posts: 145,
    members: 623,
  },
]

const featuredPosts = [
  {
    id: 1,
    title: "How I overcame my fear of public speaking in class",
    author: "Sarah M.",
    authorInitials: "SM",
    category: "Anxiety & Stress",
    replies: 23,
    likes: 45,
    timeAgo: "2 hours ago",
    isPinned: true,
    preview:
      "After struggling with anxiety about speaking up in class for months, I finally found strategies that worked...",
  },
  {
    id: 2,
    title: "Study techniques that helped reduce my exam anxiety",
    author: "Alex K.",
    authorInitials: "AK",
    category: "Academic Pressure",
    replies: 18,
    likes: 32,
    timeAgo: "4 hours ago",
    isPinned: false,
    preview: "Finals season used to be my worst nightmare, but these techniques completely changed my approach...",
  },
  {
    id: 3,
    title: "Finding your support system in college",
    author: "Jordan L.",
    authorInitials: "JL",
    category: "Social Connection",
    replies: 31,
    likes: 67,
    timeAgo: "6 hours ago",
    isPinned: false,
    preview:
      "Moving away from home was scary, but I learned that building meaningful connections takes time and effort...",
  },
]

const recentPosts = [
  {
    id: 4,
    title: "Meditation apps that actually work for busy students",
    author: "Maya P.",
    authorInitials: "MP",
    category: "Resources & Tips",
    replies: 12,
    likes: 28,
    timeAgo: "1 hour ago",
    preview:
      "I've tried dozens of meditation apps, and these three are the only ones that fit into my hectic schedule...",
  },
  {
    id: 5,
    title: "Dealing with homesickness in sophomore year",
    author: "Chris R.",
    authorInitials: "CR",
    category: "General Support",
    replies: 8,
    likes: 15,
    timeAgo: "3 hours ago",
    preview: "I thought homesickness would go away after freshman year, but it hit me hard again this semester...",
  },
  {
    id: 6,
    title: "How to talk to professors about mental health accommodations",
    author: "Taylor B.",
    authorInitials: "TB",
    category: "Academic Pressure",
    replies: 19,
    likes: 41,
    timeAgo: "5 hours ago",
    preview: "I was nervous about asking for extensions, but here's what I learned about advocating for yourself...",
  },
]

export default function CommunityPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  return (
    <div className="space-y-8">
      <PageHeader
        title="Peer Support Community"
        description="Connect with fellow students, share experiences, and find support in a safe, moderated environment."
      />

      {/* Community Guidelines Banner */}
      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="p-6">
          <div className="flex items-start gap-3">
            <Shield className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-primary mb-2">Community Guidelines</h3>
              <p className="text-sm text-muted-foreground mb-3">
                This is a safe space for students to support each other. Please be respectful, kind, and remember that
                everyone's experiences are valid.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="text-xs">
                  Be respectful
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  No medical advice
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  Maintain privacy
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  Report concerns
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start">
                <Plus className="w-4 h-4 mr-2" />
                New Post
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent">
                <Search className="w-4 h-4 mr-2" />
                Browse Topics
              </Button>
            </CardContent>
          </Card>

          {/* Categories */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Categories</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {forumCategories.map((category) => {
                const IconComponent = category.icon
                return (
                  <div
                    key={category.id}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${category.color}`}>
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{category.name}</p>
                      <p className="text-xs text-muted-foreground">{category.posts} posts</p>
                    </div>
                  </div>
                )
              })}
            </CardContent>
          </Card>

          {/* Community Stats */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Community Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Total Members</span>
                <span className="font-semibold">2,847</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Posts This Week</span>
                <span className="font-semibold">156</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Active Now</span>
                <span className="font-semibold text-chart-4">23</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Search and Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search discussions..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="bg-transparent">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Trending
                  </Button>
                  <Button variant="outline" size="sm" className="bg-transparent">
                    <Clock className="w-4 h-4 mr-2" />
                    Recent
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="featured" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="featured">Featured</TabsTrigger>
              <TabsTrigger value="recent">Recent</TabsTrigger>
              <TabsTrigger value="categories">Categories</TabsTrigger>
            </TabsList>

            {/* Featured Posts */}
            <TabsContent value="featured" className="space-y-4">
              {featuredPosts.map((post) => (
                <Card key={post.id} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="bg-primary/10 text-primary text-sm">
                          {post.authorInitials}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          {post.isPinned && <Pin className="w-4 h-4 text-primary" />}
                          <Badge variant="secondary" className="text-xs">
                            {post.category}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{post.timeAgo}</span>
                        </div>
                        <h3 className="font-semibold text-lg mb-2 text-balance">{post.title}</h3>
                        <p className="text-muted-foreground text-sm mb-3 text-pretty">{post.preview}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="font-medium text-foreground">{post.author}</span>
                          <div className="flex items-center gap-1">
                            <MessageCircle className="w-4 h-4" />
                            <span>{post.replies}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Heart className="w-4 h-4" />
                            <span>{post.likes}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            {/* Recent Posts */}
            <TabsContent value="recent" className="space-y-4">
              {recentPosts.map((post) => (
                <Card key={post.id} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="bg-accent/10 text-accent text-sm">
                          {post.authorInitials}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline" className="text-xs">
                            {post.category}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{post.timeAgo}</span>
                        </div>
                        <h3 className="font-semibold text-lg mb-2 text-balance">{post.title}</h3>
                        <p className="text-muted-foreground text-sm mb-3 text-pretty">{post.preview}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="font-medium text-foreground">{post.author}</span>
                          <div className="flex items-center gap-1">
                            <MessageCircle className="w-4 h-4" />
                            <span>{post.replies}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Heart className="w-4 h-4" />
                            <span>{post.likes}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            {/* Categories Overview */}
            <TabsContent value="categories" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {forumCategories.map((category) => {
                  const IconComponent = category.icon
                  return (
                    <Card key={category.id} className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardHeader className="pb-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${category.color}`}>
                            <IconComponent className="w-5 h-5" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{category.name}</CardTitle>
                            <CardDescription className="text-sm">{category.description}</CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1 text-muted-foreground">
                              <MessageCircle className="w-4 h-4" />
                              <span>{category.posts} posts</span>
                            </div>
                            <div className="flex items-center gap-1 text-muted-foreground">
                              <Users className="w-4 h-4" />
                              <span>{category.members} members</span>
                            </div>
                          </div>
                          <Button variant="outline" size="sm" className="bg-transparent">
                            Browse
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}

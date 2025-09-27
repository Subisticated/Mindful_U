"use client"

import { useState, useMemo } from "react"
import { PageHeader } from "@/components/page-header"
import { ResourceCard, type Resource } from "@/components/resources/resource-card"
import { ResourceFilters, type FilterState } from "@/components/resources/resource-filters"
import { FeaturedResources } from "@/components/resources/featured-resources"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookOpen, Bookmark, Star, Grid, List } from "lucide-react"

// Mock data - in a real app, this would come from an API
const mockResources: Resource[] = [
  {
    id: "1",
    title: "Understanding Anxiety: A Student's Guide",
    description: "Comprehensive guide to recognizing and managing anxiety symptoms in college students.",
    type: "article",
    category: "anxiety",
    duration: "8 min read",
    author: "Dr. Sarah Johnson",
    url: "#",
    tags: ["anxiety", "coping", "students", "mental health"],
    featured: true,
    difficulty: "beginner",
  },
  {
    id: "2",
    title: "Mindfulness for Academic Stress",
    description: "Learn practical mindfulness techniques to manage academic pressure and improve focus.",
    type: "video",
    category: "stress",
    duration: "15 min",
    author: "Prof. Michael Chen",
    url: "#",
    tags: ["mindfulness", "stress", "academic", "meditation"],
    featured: true,
    difficulty: "beginner",
  },
  {
    id: "3",
    title: "Sleep Hygiene for Better Mental Health",
    description: "Evidence-based strategies for improving sleep quality and its impact on mental wellbeing.",
    type: "guide",
    category: "sleep",
    duration: "12 min read",
    author: "Dr. Emily Rodriguez",
    url: "#",
    tags: ["sleep", "hygiene", "mental health", "wellness"],
    featured: true,
    difficulty: "intermediate",
  },
  {
    id: "4",
    title: "Building Healthy Relationships in College",
    description: "Navigate social connections and build meaningful relationships during your college years.",
    type: "podcast",
    category: "relationships",
    duration: "25 min",
    author: "Dr. James Wilson",
    url: "#",
    tags: ["relationships", "social", "college", "communication"],
    difficulty: "beginner",
  },
  {
    id: "5",
    title: "Cognitive Behavioral Techniques for Depression",
    description: "Advanced CBT strategies for managing depressive symptoms and negative thought patterns.",
    type: "article",
    category: "depression",
    duration: "20 min read",
    author: "Dr. Lisa Thompson",
    url: "#",
    tags: ["depression", "CBT", "therapy", "mental health"],
    difficulty: "advanced",
  },
  {
    id: "6",
    title: "Time Management and Stress Reduction",
    description: "Practical strategies for managing your time effectively and reducing academic stress.",
    type: "video",
    category: "academic",
    duration: "18 min",
    author: "Prof. David Kim",
    url: "#",
    tags: ["time management", "productivity", "stress", "academic"],
    difficulty: "intermediate",
  },
]

export default function ResourcesPage() {
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    category: "all",
    type: "all",
    difficulty: "all",
    bookmarkedOnly: false,
  })
  const [bookmarkedResources, setBookmarkedResources] = useState<Set<string>>(new Set())
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [activeTab, setActiveTab] = useState("all")

  const filteredResources = useMemo(() => {
    return mockResources.filter((resource) => {
      // Search filter
      if (filters.search) {
        const searchTerm = filters.search.toLowerCase()
        const matchesSearch =
          resource.title.toLowerCase().includes(searchTerm) ||
          resource.description.toLowerCase().includes(searchTerm) ||
          resource.author.toLowerCase().includes(searchTerm) ||
          resource.tags.some((tag) => tag.toLowerCase().includes(searchTerm))
        if (!matchesSearch) return false
      }

      // Category filter
      if (filters.category !== "all" && resource.category !== filters.category) return false

      // Type filter
      if (filters.type !== "all" && resource.type !== filters.type) return false

      // Difficulty filter
      if (filters.difficulty !== "all" && resource.difficulty !== filters.difficulty) return false

      // Bookmarked only filter
      if (filters.bookmarkedOnly && !bookmarkedResources.has(resource.id)) return false

      return true
    })
  }, [filters, bookmarkedResources])

  const handleBookmark = (resourceId: string) => {
    setBookmarkedResources((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(resourceId)) {
        newSet.delete(resourceId)
      } else {
        newSet.add(resourceId)
      }
      return newSet
    })
  }

  const handleViewResource = (resource: Resource) => {
    // In a real app, this would open the resource or navigate to a detail page
    console.log("Viewing resource:", resource)
    window.open(resource.url, "_blank")
  }

  const bookmarkedResourcesList = mockResources.filter((r) => bookmarkedResources.has(r.id))

  return (
    <div className="space-y-8">
      <PageHeader
        title="Resource Library"
        description="Curated mental health resources, articles, videos, and guides to support your wellbeing journey."
      >
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="flex items-center gap-1">
            <BookOpen className="w-3 h-3" />
            {mockResources.length} resources
          </Badge>
          <Badge variant="secondary" className="flex items-center gap-1">
            <Bookmark className="w-3 h-3" />
            {bookmarkedResources.size} bookmarked
          </Badge>
        </div>
      </PageHeader>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 lg:w-[400px]">
          <TabsTrigger value="all" className="flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            All Resources
          </TabsTrigger>
          <TabsTrigger value="featured" className="flex items-center gap-2">
            <Star className="w-4 h-4" />
            Featured
          </TabsTrigger>
          <TabsTrigger value="bookmarked" className="flex items-center gap-2">
            <Bookmark className="w-4 h-4" />
            Bookmarked
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <ResourceFilters filters={filters} onFiltersChange={setFilters} resultCount={filteredResources.length} />
            </div>

            {/* Resources Grid */}
            <div className="lg:col-span-3 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">
                  {filteredResources.length} Resource{filteredResources.length !== 1 ? "s" : ""} Found
                </h3>
                <div className="flex items-center gap-2">
                  <Button
                    variant={viewMode === "grid" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                  >
                    <Grid className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 gap-4" : "space-y-4"}>
                {filteredResources.map((resource) => (
                  <ResourceCard
                    key={resource.id}
                    resource={resource}
                    isBookmarked={bookmarkedResources.has(resource.id)}
                    onBookmark={handleBookmark}
                    onView={handleViewResource}
                  />
                ))}
              </div>

              {filteredResources.length === 0 && (
                <div className="text-center py-12">
                  <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No resources found</h3>
                  <p className="text-muted-foreground mb-4">Try adjusting your filters or search terms.</p>
                  <Button
                    variant="outline"
                    onClick={() =>
                      setFilters({
                        search: "",
                        category: "all",
                        type: "all",
                        difficulty: "all",
                        bookmarkedOnly: false,
                      })
                    }
                  >
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="featured" className="space-y-6">
          <FeaturedResources resources={mockResources} onViewResource={handleViewResource} />
        </TabsContent>

        <TabsContent value="bookmarked" className="space-y-6">
          {bookmarkedResourcesList.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {bookmarkedResourcesList.map((resource) => (
                <ResourceCard
                  key={resource.id}
                  resource={resource}
                  isBookmarked={true}
                  onBookmark={handleBookmark}
                  onView={handleViewResource}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Bookmark className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No bookmarked resources</h3>
              <p className="text-muted-foreground mb-4">
                Start bookmarking resources you find helpful to access them quickly later.
              </p>
              <Button onClick={() => setActiveTab("all")}>Browse Resources</Button>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

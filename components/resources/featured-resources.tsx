"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, TrendingUp, Clock, ExternalLink } from "lucide-react"
import type { Resource } from "./resource-card"

interface FeaturedResourcesProps {
  resources: Resource[]
  onViewResource: (resource: Resource) => void
}

export function FeaturedResources({ resources, onViewResource }: FeaturedResourcesProps) {
  const featuredResources = resources.filter((r) => r.featured).slice(0, 3)
  const trendingResources = resources.slice(0, 4) // Mock trending logic

  return (
    <div className="space-y-6">
      {/* Featured Resources */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="w-5 h-5 text-primary" />
            Featured Resources
          </CardTitle>
          <CardDescription>Hand-picked resources recommended by our mental health experts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {featuredResources.map((resource) => (
              <div
                key={resource.id}
                className="p-4 border border-border rounded-lg hover:shadow-sm transition-shadow cursor-pointer"
                onClick={() => onViewResource(resource)}
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs capitalize">
                      {resource.type}
                    </Badge>
                    {resource.duration && (
                      <Badge variant="outline" className="text-xs flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {resource.duration}
                      </Badge>
                    )}
                  </div>
                  <div>
                    <h4 className="font-medium text-sm text-balance hover:text-primary transition-colors">
                      {resource.title}
                    </h4>
                    <p className="text-xs text-muted-foreground mt-1 text-pretty">{resource.description}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">By {resource.author}</span>
                    <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                      <ExternalLink className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Trending This Week */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-accent" />
            Trending This Week
          </CardTitle>
          <CardDescription>Popular resources among students this week</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {trendingResources.map((resource, index) => (
              <div
                key={resource.id}
                className="flex items-center gap-3 p-3 hover:bg-muted/30 rounded-lg transition-colors cursor-pointer"
                onClick={() => onViewResource(resource)}
              >
                <div className="w-6 h-6 bg-accent/10 rounded-full flex items-center justify-center text-xs font-bold text-accent">
                  {index + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-sm truncate hover:text-primary transition-colors">
                    {resource.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="secondary" className="text-xs capitalize">
                      {resource.type}
                    </Badge>
                    <span className="text-xs text-muted-foreground">By {resource.author}</span>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="flex-shrink-0">
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

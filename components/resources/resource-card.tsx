"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bookmark, BookmarkCheck, ExternalLink, Play, FileText, Headphones, Clock } from "lucide-react"

export interface Resource {
  id: string
  title: string
  description: string
  type: "article" | "video" | "podcast" | "guide"
  category: "anxiety" | "depression" | "stress" | "sleep" | "relationships" | "academic" | "general"
  duration?: string
  author: string
  url: string
  tags: string[]
  featured?: boolean
  difficulty: "beginner" | "intermediate" | "advanced"
}

interface ResourceCardProps {
  resource: Resource
  isBookmarked?: boolean
  onBookmark?: (resourceId: string) => void
  onView?: (resource: Resource) => void
}

export function ResourceCard({ resource, isBookmarked = false, onBookmark, onView }: ResourceCardProps) {
  const [bookmarked, setBookmarked] = useState(isBookmarked)

  const handleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation()
    setBookmarked(!bookmarked)
    onBookmark?.(resource.id)
  }

  const handleView = () => {
    onView?.(resource)
  }

  const getTypeIcon = () => {
    switch (resource.type) {
      case "video":
        return <Play className="w-4 h-4" />
      case "podcast":
        return <Headphones className="w-4 h-4" />
      case "article":
        return <FileText className="w-4 h-4" />
      case "guide":
        return <FileText className="w-4 h-4" />
      default:
        return <FileText className="w-4 h-4" />
    }
  }

  const getTypeColor = () => {
    switch (resource.type) {
      case "video":
        return "bg-destructive/10 text-destructive"
      case "podcast":
        return "bg-accent/10 text-accent"
      case "article":
        return "bg-primary/10 text-primary"
      case "guide":
        return "bg-chart-4/10 text-chart-4"
      default:
        return "bg-muted/10 text-muted-foreground"
    }
  }

  const getDifficultyColor = () => {
    switch (resource.difficulty) {
      case "beginner":
        return "bg-chart-4/10 text-chart-4"
      case "intermediate":
        return "bg-primary/10 text-primary"
      case "advanced":
        return "bg-destructive/10 text-destructive"
      default:
        return "bg-muted/10 text-muted-foreground"
    }
  }

  return (
    <Card className="group hover:shadow-md transition-all cursor-pointer" onClick={handleView}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className={`${getTypeColor()} text-xs`}>
                {getTypeIcon()}
                <span className="ml-1 capitalize">{resource.type}</span>
              </Badge>
              {resource.duration && (
                <Badge variant="outline" className="text-xs flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {resource.duration}
                </Badge>
              )}
              {resource.featured && <Badge className="text-xs">Featured</Badge>}
            </div>
            <CardTitle className="text-base text-balance group-hover:text-primary transition-colors">
              {resource.title}
            </CardTitle>
            <CardDescription className="text-sm text-pretty">{resource.description}</CardDescription>
          </div>
          <Button variant="ghost" size="sm" onClick={handleBookmark} className="flex-shrink-0 p-2 hover:bg-primary/10">
            {bookmarked ? (
              <BookmarkCheck className="w-4 h-4 text-primary" />
            ) : (
              <Bookmark className="w-4 h-4 text-muted-foreground" />
            )}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>By {resource.author}</span>
          <Badge variant="outline" className={`${getDifficultyColor()} text-xs capitalize`}>
            {resource.difficulty}
          </Badge>
        </div>

        <div className="flex flex-wrap gap-1">
          {resource.tags.slice(0, 3).map((tag, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
          {resource.tags.length > 3 && (
            <Badge variant="secondary" className="text-xs">
              +{resource.tags.length - 3}
            </Badge>
          )}
        </div>

        <Button
          variant="outline"
          size="sm"
          className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
        >
          <ExternalLink className="w-3 h-3 mr-2" />
          View Resource
        </Button>
      </CardContent>
    </Card>
  )
}

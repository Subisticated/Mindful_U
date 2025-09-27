"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Plus, X, AlertCircle, Send } from "lucide-react"

const categories = [
  { id: "general", name: "General Support" },
  { id: "anxiety", name: "Anxiety & Stress" },
  { id: "academic", name: "Academic Pressure" },
  { id: "social", name: "Social Connection" },
  { id: "resources", name: "Resources & Tips" },
]

const suggestedTags = [
  "anxiety",
  "depression",
  "stress",
  "academic",
  "social",
  "relationships",
  "self-care",
  "therapy",
  "medication",
  "exercise",
  "sleep",
  "study-tips",
  "freshman",
  "sophomore",
  "junior",
  "senior",
  "graduate",
  "success-story",
]

export default function NewPostPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    content: "",
    tags: [] as string[],
  })
  const [newTag, setNewTag] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleAddTag = (tag: string) => {
    if (tag && !formData.tags.includes(tag) && formData.tags.length < 5) {
      setFormData((prev) => ({
        ...prev,
        tags: [...prev.tags, tag],
      }))
      setNewTag("")
    }
  }

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((tag) => tag !== tagToRemove),
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      router.push("/community")
    }, 2000)
  }

  return (
    <div className="space-y-6">
      {/* Back Navigation */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => router.back()}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Community
        </Button>
      </div>

      <PageHeader
        title="Create New Post"
        description="Share your experience, ask for support, or offer help to fellow students."
      />

      {/* Community Guidelines Reminder */}
      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-medium text-primary mb-1">Before you post</h3>
              <p className="text-sm text-muted-foreground mb-2">
                Remember to be respectful, avoid giving medical advice, and maintain privacy. This is a safe space for
                peer support.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="text-xs">
                  Be supportive
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  Share experiences
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  Ask for help
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Post Form */}
      <Card>
        <CardHeader>
          <CardTitle>Your Post</CardTitle>
          <CardDescription>Share your story, ask questions, or offer support to the community</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                placeholder="What would you like to share or ask about?"
                value={formData.title}
                onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                required
              />
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose the most relevant category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Content */}
            <div className="space-y-2">
              <Label htmlFor="content">Your Message *</Label>
              <Textarea
                id="content"
                placeholder="Share your thoughts, experiences, or questions. Be as detailed as you'd like - your story might help someone else."
                value={formData.content}
                onChange={(e) => setFormData((prev) => ({ ...prev, content: e.target.value }))}
                rows={8}
                required
              />
              <p className="text-sm text-muted-foreground">
                Minimum 50 characters. Remember to be respectful and supportive.
              </p>
            </div>

            <Separator />

            {/* Tags */}
            <div className="space-y-4">
              <div>
                <Label>Tags (optional)</Label>
                <p className="text-sm text-muted-foreground">Add up to 5 tags to help others find your post</p>
              </div>

              {/* Current Tags */}
              {formData.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {formData.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="gap-1">
                      #{tag}
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-auto p-0 hover:bg-transparent"
                        onClick={() => handleRemoveTag(tag)}
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </Badge>
                  ))}
                </div>
              )}

              {/* Add New Tag */}
              {formData.tags.length < 5 && (
                <div className="flex gap-2">
                  <Input
                    placeholder="Add a tag..."
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault()
                        handleAddTag(newTag)
                      }
                    }}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => handleAddTag(newTag)}
                    disabled={!newTag || formData.tags.includes(newTag)}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              )}

              {/* Suggested Tags */}
              <div>
                <p className="text-sm font-medium mb-2">Suggested tags:</p>
                <div className="flex flex-wrap gap-2">
                  {suggestedTags
                    .filter((tag) => !formData.tags.includes(tag))
                    .slice(0, 8)
                    .map((tag) => (
                      <Button
                        key={tag}
                        type="button"
                        variant="outline"
                        size="sm"
                        className="h-7 text-xs bg-transparent"
                        onClick={() => handleAddTag(tag)}
                        disabled={formData.tags.length >= 5}
                      >
                        #{tag}
                      </Button>
                    ))}
                </div>
              </div>
            </div>

            <Separator />

            {/* Submit */}
            <div className="flex justify-between items-center">
              <p className="text-sm text-muted-foreground">
                Your post will be reviewed by moderators before being published.
              </p>
              <div className="flex gap-3">
                <Button type="button" variant="outline" onClick={() => router.back()}>
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting || !formData.title || !formData.category || !formData.content}
                >
                  {isSubmitting ? (
                    "Publishing..."
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Publish Post
                    </>
                  )}
                </Button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

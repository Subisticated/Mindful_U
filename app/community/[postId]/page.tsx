"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Heart, MessageCircle, Share2, Flag, Pin, ThumbsUp, Reply } from "lucide-react"

// Mock data for the post
const postData = {
  id: 1,
  title: "How I overcame my fear of public speaking in class",
  content: `After struggling with anxiety about speaking up in class for months, I finally found strategies that worked for me. I wanted to share them in case they help someone else going through the same thing.

**What I tried:**
1. **Started small** - I began by just asking one question per class, even if it was simple
2. **Prepared talking points** - I'd write down 2-3 things I wanted to say before class
3. **Breathing exercises** - The 4-7-8 technique really helped calm my nerves
4. **Reframed my thinking** - Instead of "everyone will judge me," I told myself "my classmates want to learn too"

**What made the biggest difference:**
The turning point was when my professor mentioned that participation shows engagement, not perfection. That really shifted my perspective.

**Results:**
Now I actually look forward to class discussions! My grades improved because I'm more engaged, and I've made friends with classmates who appreciate my contributions.

If you're struggling with this too, please know that it gets easier with practice. Start small and be patient with yourself. You've got this! 💪`,
  author: "Sarah M.",
  authorInitials: "SM",
  authorBio: "Psychology major, junior year. Mental health advocate.",
  category: "Anxiety & Stress",
  timeAgo: "2 hours ago",
  replies: 23,
  likes: 45,
  isLiked: false,
  isPinned: true,
  tags: ["anxiety", "public-speaking", "academic", "success-story"],
}

const replies = [
  {
    id: 1,
    author: "Alex K.",
    authorInitials: "AK",
    content:
      "Thank you so much for sharing this! I've been struggling with the same thing and your tips about starting small really resonates with me. Going to try the 4-7-8 breathing technique before my next class.",
    timeAgo: "1 hour ago",
    likes: 12,
    isLiked: false,
  },
  {
    id: 2,
    author: "Jordan L.",
    authorInitials: "JL",
    content:
      "This is so helpful! I especially love the reframing technique. I never thought about it that way - that my classmates want to learn too. That takes so much pressure off. Thank you for the encouragement! 🙏",
    timeAgo: "45 minutes ago",
    likes: 8,
    isLiked: true,
  },
  {
    id: 3,
    author: "Maya P.",
    authorInitials: "MP",
    content:
      "Sarah, you're amazing for sharing this! I'm a freshman and was feeling so intimidated in my larger lecture classes. The idea of preparing talking points beforehand is brilliant - I'm definitely going to try that.",
    timeAgo: "30 minutes ago",
    likes: 6,
    isLiked: false,
  },
]

export default function PostDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [newReply, setNewReply] = useState("")
  const [isLiked, setIsLiked] = useState(postData.isLiked)
  const [likeCount, setLikeCount] = useState(postData.likes)

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikeCount((prev) => (isLiked ? prev - 1 : prev + 1))
  }

  const handleReply = () => {
    if (newReply.trim()) {
      // In a real app, this would submit to an API
      console.log("New reply:", newReply)
      setNewReply("")
    }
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

      {/* Post Content */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4 flex-1">
              <Avatar className="w-12 h-12">
                <AvatarFallback className="bg-primary/10 text-primary">{postData.authorInitials}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  {postData.isPinned && <Pin className="w-4 h-4 text-primary" />}
                  <Badge variant="secondary">{postData.category}</Badge>
                  <span className="text-sm text-muted-foreground">{postData.timeAgo}</span>
                </div>
                <h1 className="text-2xl font-bold text-balance mb-2">{postData.title}</h1>
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-medium">{postData.author}</span>
                  <span className="text-muted-foreground">•</span>
                  <span className="text-muted-foreground">{postData.authorBio}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm">
                <Share2 className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Flag className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="prose prose-sm max-w-none mb-6">
            <div className="whitespace-pre-wrap text-foreground leading-relaxed">{postData.content}</div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {postData.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                #{tag}
              </Badge>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4 pt-4 border-t">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLike}
              className={isLiked ? "text-red-500 hover:text-red-600" : ""}
            >
              <Heart className={`w-4 h-4 mr-2 ${isLiked ? "fill-current" : ""}`} />
              {likeCount}
            </Button>
            <Button variant="ghost" size="sm">
              <MessageCircle className="w-4 h-4 mr-2" />
              {postData.replies} replies
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Reply Form */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Add a Reply</CardTitle>
          <CardDescription>Share your thoughts or experiences to help others</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Write your reply here... Remember to be supportive and respectful."
            value={newReply}
            onChange={(e) => setNewReply(e.target.value)}
            rows={4}
          />
          <div className="flex justify-between items-center">
            <p className="text-sm text-muted-foreground">Be kind and supportive. No medical advice please.</p>
            <Button onClick={handleReply} disabled={!newReply.trim()}>
              <Reply className="w-4 h-4 mr-2" />
              Post Reply
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Replies */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Replies ({replies.length})</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {replies.map((reply, index) => (
            <div key={reply.id}>
              <div className="flex items-start gap-4">
                <Avatar className="w-10 h-10">
                  <AvatarFallback className="bg-accent/10 text-accent text-sm">{reply.authorInitials}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-medium text-sm">{reply.author}</span>
                    <span className="text-xs text-muted-foreground">{reply.timeAgo}</span>
                  </div>
                  <p className="text-sm text-foreground leading-relaxed mb-3">{reply.content}</p>
                  <div className="flex items-center gap-4">
                    <Button variant="ghost" size="sm" className={`h-8 px-2 ${reply.isLiked ? "text-red-500" : ""}`}>
                      <ThumbsUp className={`w-3 h-3 mr-1 ${reply.isLiked ? "fill-current" : ""}`} />
                      {reply.likes}
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 px-2">
                      <Reply className="w-3 h-3 mr-1" />
                      Reply
                    </Button>
                  </div>
                </div>
              </div>
              {index < replies.length - 1 && <Separator className="mt-6" />}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

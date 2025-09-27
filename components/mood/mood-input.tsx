"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Heart, Save, Calendar } from "lucide-react"

const moodLabels = [
  "Very Low",
  "Low",
  "Below Average",
  "Average",
  "Good",
  "Very Good",
  "Great",
  "Excellent",
  "Amazing",
  "Outstanding",
]

const moodEmojis = ["😢", "😔", "😕", "😐", "🙂", "😊", "😄", "😁", "🤩", "🌟"]

interface MoodInputProps {
  onSave: (entry: { mood: number; notes: string; date: string }) => void
  existingEntry?: { mood: number; notes: string; date: string }
}

export function MoodInput({ onSave, existingEntry }: MoodInputProps) {
  const [mood, setMood] = useState(existingEntry?.mood ?? 5)
  const [notes, setNotes] = useState(existingEntry?.notes ?? "")
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async () => {
    setIsSaving(true)
    const entry = {
      mood,
      notes,
      date: new Date().toISOString().split("T")[0],
    }

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))

    onSave(entry)
    setIsSaving(false)
  }

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Heart className="w-5 h-5 text-primary" />
          </div>
          <div>
            <CardTitle className="flex items-center gap-2">
              Daily Mood Check-in
              <Calendar className="w-4 h-4 text-muted-foreground" />
            </CardTitle>
            <CardDescription>{today}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Mood Slider */}
        <div className="space-y-4">
          <Label className="text-sm font-medium">How are you feeling today?</Label>

          <div className="space-y-4">
            <div className="text-center">
              <div className="text-4xl mb-2">{moodEmojis[mood - 1]}</div>
              <Badge variant="secondary" className="text-sm">
                {moodLabels[mood - 1]}
              </Badge>
            </div>

            <Slider
              value={[mood]}
              onValueChange={(value) => setMood(value[0])}
              max={10}
              min={1}
              step={1}
              className="w-full"
            />

            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Very Low</span>
              <span>Outstanding</span>
            </div>
          </div>
        </div>

        {/* Notes Section */}
        <div className="space-y-2">
          <Label htmlFor="mood-notes" className="text-sm font-medium">
            What's on your mind? (Optional)
          </Label>
          <Textarea
            id="mood-notes"
            placeholder="Share your thoughts, feelings, or what influenced your mood today..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="min-h-[100px] resize-none"
          />
          <p className="text-xs text-muted-foreground">Your notes are private and help you track patterns over time.</p>
        </div>

        {/* Save Button */}
        <Button onClick={handleSave} disabled={isSaving} className="w-full">
          <Save className="w-4 h-4 mr-2" />
          {isSaving ? "Saving..." : existingEntry ? "Update Entry" : "Save Entry"}
        </Button>
      </CardContent>
    </Card>
  )
}

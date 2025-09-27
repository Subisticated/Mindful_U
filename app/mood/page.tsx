"use client"

import { useState } from "react"
import { PageHeader } from "@/components/page-header"
import { MoodInput } from "@/components/mood/mood-input"
import { MoodChart } from "@/components/mood/mood-chart"
import { MoodCalendar } from "@/components/mood/mood-calendar"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart3, Calendar, TrendingUp, Heart } from "lucide-react"

interface MoodEntry {
  date: string
  mood: number
  notes: string
}

export default function MoodPage() {
  const [entries, setEntries] = useState<MoodEntry[]>([])
  const [selectedPeriod, setSelectedPeriod] = useState<"week" | "month" | "3months">("week")

  const handleSaveMoodEntry = (entry: MoodEntry) => {
    setEntries((prev) => {
      const existing = prev.findIndex((e) => e.date === entry.date)
      if (existing >= 0) {
        const updated = [...prev]
        updated[existing] = entry
        return updated
      }
      return [...prev, entry]
    })
  }

  const handleDateSelect = (date: string) => {
    // Could open a modal or navigate to detailed view
    console.log("Selected date:", date)
  }

  // Get today's entry if it exists
  const today = new Date().toISOString().split("T")[0]
  const todayEntry = entries.find((e) => e.date === today)

  return (
    <div className="space-y-8">
      <PageHeader
        title="Mood Tracker"
        description="Track your daily emotions and discover patterns in your mental wellbeing over time."
      >
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="flex items-center gap-1">
            <Heart className="w-3 h-3" />
            {entries.length} entries
          </Badge>
        </div>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Mood Input */}
        <div className="lg:col-span-1">
          <MoodInput onSave={handleSaveMoodEntry} existingEntry={todayEntry} />
        </div>

        {/* Quick Stats */}
        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">This Week</p>
                    <p className="text-xl font-bold text-primary">7.2/10</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-chart-4/10 rounded-lg flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-chart-4" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Streak</p>
                    <p className="text-xl font-bold text-chart-4">5 days</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Best Day</p>
                    <p className="text-xl font-bold text-accent">Tuesday</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Charts and Calendar */}
      <Tabs defaultValue="trends" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 lg:w-[400px]">
          <TabsTrigger value="trends" className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Trends
          </TabsTrigger>
          <TabsTrigger value="calendar" className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Calendar
          </TabsTrigger>
        </TabsList>

        <TabsContent value="trends" className="space-y-4">
          <div className="flex items-center gap-2">
            <Button
              variant={selectedPeriod === "week" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedPeriod("week")}
            >
              Week
            </Button>
            <Button
              variant={selectedPeriod === "month" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedPeriod("month")}
            >
              Month
            </Button>
            <Button
              variant={selectedPeriod === "3months" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedPeriod("3months")}
            >
              3 Months
            </Button>
          </div>
          <MoodChart entries={entries} period={selectedPeriod} />
        </TabsContent>

        <TabsContent value="calendar">
          <MoodCalendar entries={entries} onDateSelect={handleDateSelect} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react"

interface MoodEntry {
  date: string
  mood: number
  notes: string
}

interface MoodCalendarProps {
  entries: MoodEntry[]
  onDateSelect: (date: string) => void
}

export function MoodCalendar({ entries, onDateSelect }: MoodCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date())

  const getMoodColor = (mood: number) => {
    if (mood >= 8) return "bg-chart-4"
    if (mood >= 6) return "bg-primary"
    if (mood >= 4) return "bg-chart-2"
    return "bg-destructive"
  }

  const getMoodEmoji = (mood: number) => {
    const emojis = ["😢", "😔", "😕", "😐", "🙂", "😊", "😄", "😁", "🤩", "🌟"]
    return emojis[Math.round(mood) - 1] || "😐"
  }

  const generateCalendarData = () => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const startDate = new Date(firstDay)
    startDate.setDate(startDate.getDate() - firstDay.getDay())

    const days = []
    const current = new Date(startDate)

    for (let i = 0; i < 42; i++) {
      const dateStr = current.toISOString().split("T")[0]
      const entry = entries.find((e) => e.date === dateStr)

      // Generate sample mood data for demonstration
      const sampleMood =
        current.getMonth() === month && current <= new Date() ? Math.floor(Math.random() * 6) + 4 : null

      days.push({
        date: new Date(current),
        dateStr,
        isCurrentMonth: current.getMonth() === month,
        isToday: current.toDateString() === new Date().toDateString(),
        mood: entry?.mood || sampleMood,
        notes: entry?.notes || "",
      })

      current.setDate(current.getDate() + 1)
    }

    return days
  }

  const calendarData = generateCalendarData()
  const monthName = currentDate.toLocaleDateString("en-US", { month: "long", year: "numeric" })

  const navigateMonth = (direction: "prev" | "next") => {
    const newDate = new Date(currentDate)
    newDate.setMonth(newDate.getMonth() + (direction === "next" ? 1 : -1))
    setCurrentDate(newDate)
  }

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              Mood Calendar
            </CardTitle>
            <CardDescription>Visual overview of your daily mood entries</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => navigateMonth("prev")}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="text-sm font-medium min-w-[120px] text-center">{monthName}</span>
            <Button variant="outline" size="sm" onClick={() => navigateMonth("next")}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Calendar Grid */}
        <div className="space-y-2">
          {/* Week Headers */}
          <div className="grid grid-cols-7 gap-1">
            {weekDays.map((day) => (
              <div key={day} className="text-center text-xs font-medium text-muted-foreground p-2">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-1">
            {calendarData.map((day, index) => (
              <button
                key={index}
                onClick={() => day.mood && onDateSelect(day.dateStr)}
                className={`
                  aspect-square p-1 rounded-lg text-xs font-medium transition-all
                  ${day.isCurrentMonth ? "text-foreground" : "text-muted-foreground"}
                  ${day.isToday ? "ring-2 ring-primary" : ""}
                  ${day.mood ? "hover:scale-105 cursor-pointer" : "cursor-default"}
                  ${!day.isCurrentMonth ? "opacity-50" : ""}
                `}
              >
                <div className="w-full h-full flex flex-col items-center justify-center gap-0.5">
                  <span>{day.date.getDate()}</span>
                  {day.mood && <div className="text-xs">{getMoodEmoji(day.mood)}</div>}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="mt-6 pt-4 border-t border-border">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Mood Scale:</span>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-destructive rounded-full"></div>
                <span>Low</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-chart-2 rounded-full"></div>
                <span>Fair</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                <span>Good</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-chart-4 rounded-full"></div>
                <span>Great</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

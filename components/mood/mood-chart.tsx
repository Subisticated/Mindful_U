"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface MoodEntry {
  date: string
  mood: number
  notes: string
}

interface MoodChartProps {
  entries: MoodEntry[]
  period: "week" | "month" | "3months"
}

export function MoodChart({ entries, period }: MoodChartProps) {
  // Generate sample data for demonstration
  const generateSampleData = () => {
    const data = []
    const days = period === "week" ? 7 : period === "month" ? 30 : 90

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)

      data.push({
        date: date.toISOString().split("T")[0],
        mood: Math.floor(Math.random() * 4) + 5 + Math.sin(i / 7) * 2, // Simulate mood variation
        displayDate: date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
      })
    }
    return data
  }

  const data = generateSampleData()
  const currentAverage = data.reduce((sum, entry) => sum + entry.mood, 0) / data.length
  const previousAverage = 6.5 // Mock previous period average
  const trend = currentAverage - previousAverage

  const getTrendIcon = () => {
    if (trend > 0.5) return <TrendingUp className="w-4 h-4 text-chart-4" />
    if (trend < -0.5) return <TrendingDown className="w-4 h-4 text-destructive" />
    return <Minus className="w-4 h-4 text-muted-foreground" />
  }

  const getTrendText = () => {
    if (trend > 0.5) return "Improving"
    if (trend < -0.5) return "Declining"
    return "Stable"
  }

  const getTrendColor = () => {
    if (trend > 0.5) return "text-chart-4"
    if (trend < -0.5) return "text-destructive"
    return "text-muted-foreground"
  }

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const mood = payload[0].value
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

      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="text-sm font-medium">{label}</p>
          <p className="text-sm text-primary">
            Mood: {mood.toFixed(1)}/10 ({moodLabels[Math.round(mood) - 1]})
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              Mood Trends
              {getTrendIcon()}
            </CardTitle>
            <CardDescription>
              Your emotional patterns over the{" "}
              {period === "week" ? "past week" : period === "month" ? "past month" : "past 3 months"}
            </CardDescription>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary">{currentAverage.toFixed(1)}</div>
            <div className={`text-sm ${getTrendColor()}`}>
              {getTrendText()} {Math.abs(trend).toFixed(1)}
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="moodGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="displayDate" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis domain={[1, 10]} stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="mood"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                fill="url(#moodGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Mood Statistics */}
        <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-border">
          <div className="text-center">
            <div className="text-lg font-semibold text-chart-4">{Math.max(...data.map((d) => d.mood)).toFixed(1)}</div>
            <div className="text-xs text-muted-foreground">Highest</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-primary">{currentAverage.toFixed(1)}</div>
            <div className="text-xs text-muted-foreground">Average</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-muted-foreground">
              {Math.min(...data.map((d) => d.mood)).toFixed(1)}
            </div>
            <div className="text-xs text-muted-foreground">Lowest</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

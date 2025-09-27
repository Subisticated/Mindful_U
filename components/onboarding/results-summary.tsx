"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { AlertTriangle, CheckCircle, Info, Heart, Brain, Zap } from "lucide-react"

interface ResultsSummaryProps {
  results: Record<string, number>
  onContinue: () => void
}

export function ResultsSummary({ results, onContinue }: ResultsSummaryProps) {
  // Calculate scores for each category
  const depressionScore = (results.phq1 || 0) + (results.phq2 || 0) + (results.phq3 || 0)
  const anxietyScore = (results.gad1 || 0) + (results.gad2 || 0) + (results.gad3 || 0)
  const stressScore = (results.gen1 || 0) + (results.gen2 || 0)

  // Determine risk levels and recommendations
  const getDepressionLevel = (score: number) => {
    if (score <= 2) return { level: "Minimal", color: "bg-chart-4", severity: "low" }
    if (score <= 5) return { level: "Mild", color: "bg-chart-2", severity: "moderate" }
    if (score <= 7) return { level: "Moderate", color: "bg-primary", severity: "moderate" }
    return { level: "Severe", color: "bg-destructive", severity: "high" }
  }

  const getAnxietyLevel = (score: number) => {
    if (score <= 2) return { level: "Minimal", color: "bg-chart-4", severity: "low" }
    if (score <= 5) return { level: "Mild", color: "bg-chart-2", severity: "moderate" }
    if (score <= 7) return { level: "Moderate", color: "bg-primary", severity: "moderate" }
    return { level: "Severe", color: "bg-destructive", severity: "high" }
  }

  const getStressLevel = (score: number) => {
    if (score <= 2) return { level: "Low", color: "bg-chart-4", severity: "low" }
    if (score <= 4) return { level: "Moderate", color: "bg-chart-2", severity: "moderate" }
    if (score <= 6) return { level: "High", color: "bg-primary", severity: "moderate" }
    return { level: "Very High", color: "bg-destructive", severity: "high" }
  }

  const depressionLevel = getDepressionLevel(depressionScore)
  const anxietyLevel = getAnxietyLevel(anxietyScore)
  const stressLevel = getStressLevel(stressScore)

  const hasHighRisk = [depressionLevel, anxietyLevel, stressLevel].some((level) => level.severity === "high")

  const recommendations = [
    "Daily mood tracking to monitor patterns",
    "Regular use of breathing exercises and meditation",
    "Connecting with peer support groups",
    "Maintaining a consistent sleep schedule",
    ...(hasHighRisk ? ["Consider scheduling a counseling session"] : []),
  ]

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-foreground">Your Assessment Results</h2>
        <p className="text-muted-foreground text-pretty">
          Based on your responses, here's a personalized overview of your mental health profile
        </p>
      </div>

      {/* Risk Alert */}
      {hasHighRisk && (
        <Card className="border-destructive/50 bg-destructive/5">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-destructive" />
              <div>
                <p className="font-medium text-destructive">Higher Support Recommended</p>
                <p className="text-sm text-muted-foreground">
                  Your responses suggest you might benefit from additional support. Consider reaching out to a
                  counselor.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Assessment Scores */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-primary" />
              <CardTitle className="text-sm">Depression</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold">{depressionScore}/9</span>
              <Badge variant="secondary" className={`${depressionLevel.color} text-white`}>
                {depressionLevel.level}
              </Badge>
            </div>
            <Progress value={(depressionScore / 9) * 100} className="h-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-accent" />
              <CardTitle className="text-sm">Anxiety</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold">{anxietyScore}/9</span>
              <Badge variant="secondary" className={`${anxietyLevel.color} text-white`}>
                {anxietyLevel.level}
              </Badge>
            </div>
            <Progress value={(anxietyScore / 9) * 100} className="h-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-chart-3" />
              <CardTitle className="text-sm">Stress</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold">{stressScore}/8</span>
              <Badge variant="secondary" className={`${stressLevel.color} text-white`}>
                {stressLevel.level}
              </Badge>
            </div>
            <Progress value={(stressScore / 8) * 100} className="h-2" />
          </CardContent>
        </Card>
      </div>

      {/* Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-chart-4" />
            Personalized Recommendations
          </CardTitle>
          <CardDescription>Based on your assessment, here are some suggested next steps</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {recommendations.map((recommendation, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">{recommendation}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Privacy Notice */}
      <Card className="bg-muted/30">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-muted-foreground mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-medium">Privacy & Confidentiality</p>
              <p className="text-xs text-muted-foreground">
                Your assessment results are stored locally and anonymously. This information helps personalize your
                experience but is never shared without your consent.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Continue Button */}
      <div className="text-center">
        <Button onClick={onContinue} size="lg" className="px-8">
          Continue to Dashboard
        </Button>
      </div>
    </div>
  )
}

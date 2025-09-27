"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Play, Pause, RotateCcw, Brain, Volume2, VolumeX } from "lucide-react"

interface MeditationSession {
  id: string
  title: string
  duration: number // in minutes
  description: string
  steps: string[]
}

const meditationSessions: MeditationSession[] = [
  {
    id: "mindfulness-basic",
    title: "Basic Mindfulness",
    duration: 5,
    description: "A gentle introduction to mindfulness meditation",
    steps: [
      "Find a comfortable seated position and close your eyes",
      "Take three deep breaths to center yourself",
      "Notice your breath flowing naturally in and out",
      "When your mind wanders, gently return focus to your breath",
      "Observe thoughts without judgment, like clouds passing by",
      "Continue breathing mindfully until the session ends",
    ],
  },
  {
    id: "body-scan",
    title: "Body Scan Relaxation",
    duration: 10,
    description: "Progressive relaxation through body awareness",
    steps: [
      "Lie down comfortably and close your eyes",
      "Start by noticing your toes and feet",
      "Slowly move your attention up through your legs",
      "Notice your torso, arms, and hands",
      "Focus on your neck, face, and head",
      "Feel your whole body relaxed and at peace",
    ],
  },
  {
    id: "stress-relief",
    title: "Stress Relief",
    duration: 7,
    description: "Release tension and find calm",
    steps: [
      "Sit comfortably and take a deep breath",
      "Identify areas of tension in your body",
      "Breathe into these tense areas",
      "Imagine stress leaving with each exhale",
      "Replace tension with feelings of calm",
      "End with gratitude for this peaceful moment",
    ],
  },
]

interface MeditationGuideProps {
  sessionId?: string
  onComplete?: () => void
}

export function MeditationGuide({ sessionId = "mindfulness-basic", onComplete }: MeditationGuideProps) {
  const session = meditationSessions.find((s) => s.id === sessionId) || meditationSessions[0]
  const [isActive, setIsActive] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [timeElapsed, setTimeElapsed] = useState(0)
  const [isMuted, setIsMuted] = useState(false)

  const totalSeconds = session.duration * 60
  const stepDuration = totalSeconds / session.steps.length

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null

    if (isActive) {
      interval = setInterval(() => {
        setTimeElapsed((prev) => {
          const newTime = prev + 1
          const newStep = Math.floor(newTime / stepDuration)

          if (newStep !== currentStep && newStep < session.steps.length) {
            setCurrentStep(newStep)
          }

          if (newTime >= totalSeconds) {
            setIsActive(false)
            onComplete?.()
          }

          return newTime
        })
      }, 1000)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isActive, currentStep, stepDuration, totalSeconds, session.steps.length, onComplete])

  const startMeditation = () => {
    setIsActive(true)
  }

  const pauseMeditation = () => {
    setIsActive(false)
  }

  const resetMeditation = () => {
    setIsActive(false)
    setCurrentStep(0)
    setTimeElapsed(0)
  }

  const progress = (timeElapsed / totalSeconds) * 100
  const remainingTime = Math.max(0, totalSeconds - timeElapsed)
  const minutes = Math.floor(remainingTime / 60)
  const seconds = remainingTime % 60

  return (
    <Card className="w-full max-w-lg mx-auto">
      <CardHeader className="text-center">
        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
          <Brain className="w-6 h-6 text-primary" />
        </div>
        <CardTitle>{session.title}</CardTitle>
        <CardDescription>{session.description}</CardDescription>
        <Badge variant="secondary">{session.duration} minutes</Badge>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Progress</span>
            <span>
              {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")} remaining
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Current Step */}
        <div className="text-center space-y-4">
          <div className="min-h-[120px] flex items-center justify-center">
            <div
              className={`
                w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 
                flex items-center justify-center transition-all duration-1000
                ${isActive ? "animate-pulse" : ""}
              `}
            >
              <div className="text-center">
                <div className="text-lg font-bold text-primary">{currentStep + 1}</div>
                <div className="text-xs text-muted-foreground">of {session.steps.length}</div>
              </div>
            </div>
          </div>

          <div className="bg-muted/30 p-4 rounded-lg">
            <p className="text-sm font-medium text-center text-pretty">{session.steps[currentStep]}</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-2">
          {!isActive && timeElapsed === 0 ? (
            <Button onClick={startMeditation} className="flex items-center gap-2">
              <Play className="w-4 h-4" />
              Start Meditation
            </Button>
          ) : (
            <>
              <Button
                variant="outline"
                onClick={isActive ? pauseMeditation : startMeditation}
                className="flex items-center gap-2 bg-transparent"
              >
                {isActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {isActive ? "Pause" : "Resume"}
              </Button>
              <Button variant="outline" onClick={resetMeditation} className="flex items-center gap-2 bg-transparent">
                <RotateCcw className="w-4 h-4" />
                Reset
              </Button>
              <Button variant="outline" onClick={() => setIsMuted(!isMuted)} className="flex items-center gap-2">
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </Button>
            </>
          )}
        </div>

        {/* All Steps Preview */}
        <div className="space-y-2">
          <p className="text-sm font-medium">Session Steps:</p>
          <div className="space-y-1">
            {session.steps.map((step, index) => (
              <div
                key={index}
                className={`text-xs p-2 rounded border-l-2 transition-colors ${
                  index === currentStep
                    ? "border-primary bg-primary/5 text-foreground"
                    : index < currentStep
                      ? "border-chart-4 bg-chart-4/5 text-muted-foreground"
                      : "border-muted bg-muted/20 text-muted-foreground"
                }`}
              >
                <span className="font-medium">{index + 1}.</span> {step}
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Play, Pause, RotateCcw, Wind } from "lucide-react"

interface BreathingExerciseProps {
  onComplete?: () => void
}

export function BreathingExercise({ onComplete }: BreathingExerciseProps) {
  const [isActive, setIsActive] = useState(false)
  const [phase, setPhase] = useState<"inhale" | "hold" | "exhale" | "pause">("inhale")
  const [cycleCount, setCycleCount] = useState(0)
  const [timeRemaining, setTimeRemaining] = useState(0)
  const [totalTime, setTotalTime] = useState(0)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const breathingPattern = {
    inhale: 4,
    hold: 4,
    exhale: 6,
    pause: 2,
  }

  const totalCycles = 5
  const phaseTime = breathingPattern[phase]

  useEffect(() => {
    if (isActive && timeRemaining > 0) {
      intervalRef.current = setInterval(() => {
        setTimeRemaining((prev) => prev - 1)
        setTotalTime((prev) => prev + 1)
      }, 1000)
    } else if (isActive && timeRemaining === 0) {
      // Move to next phase
      const phases: Array<"inhale" | "hold" | "exhale" | "pause"> = ["inhale", "hold", "exhale", "pause"]
      const currentIndex = phases.indexOf(phase)
      const nextIndex = (currentIndex + 1) % phases.length

      if (nextIndex === 0) {
        setCycleCount((prev) => prev + 1)
      }

      if (cycleCount >= totalCycles && nextIndex === 0) {
        // Exercise complete
        setIsActive(false)
        onComplete?.()
      } else {
        setPhase(phases[nextIndex])
        setTimeRemaining(breathingPattern[phases[nextIndex]])
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isActive, timeRemaining, phase, cycleCount, onComplete])

  const startExercise = () => {
    setIsActive(true)
    setPhase("inhale")
    setTimeRemaining(breathingPattern.inhale)
    setCycleCount(0)
    setTotalTime(0)
  }

  const pauseExercise = () => {
    setIsActive(false)
  }

  const resetExercise = () => {
    setIsActive(false)
    setPhase("inhale")
    setTimeRemaining(0)
    setCycleCount(0)
    setTotalTime(0)
  }

  const getPhaseInstruction = () => {
    switch (phase) {
      case "inhale":
        return "Breathe in slowly through your nose"
      case "hold":
        return "Hold your breath gently"
      case "exhale":
        return "Breathe out slowly through your mouth"
      case "pause":
        return "Rest and prepare for the next breath"
    }
  }

  const getPhaseColor = () => {
    switch (phase) {
      case "inhale":
        return "text-chart-4"
      case "hold":
        return "text-primary"
      case "exhale":
        return "text-accent"
      case "pause":
        return "text-muted-foreground"
    }
  }

  const progress =
    ((totalCycles * 4 - (totalCycles - cycleCount) * 4 + (4 - ["inhale", "hold", "exhale", "pause"].indexOf(phase))) /
      (totalCycles * 4)) *
    100

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
          <Wind className="w-6 h-6 text-primary" />
        </div>
        <CardTitle>4-4-6 Breathing</CardTitle>
        <CardDescription>A calming breathing technique to reduce stress and anxiety</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Progress</span>
            <span>
              {cycleCount}/{totalCycles} cycles
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Breathing Circle */}
        <div className="flex flex-col items-center space-y-4">
          <div
            className={`
              w-32 h-32 rounded-full border-4 border-primary/20 flex items-center justify-center
              transition-all duration-1000 ease-in-out
              ${isActive && phase === "inhale" ? "scale-125 border-chart-4" : ""}
              ${isActive && phase === "hold" ? "scale-125 border-primary" : ""}
              ${isActive && phase === "exhale" ? "scale-100 border-accent" : ""}
              ${isActive && phase === "pause" ? "scale-100 border-muted-foreground" : ""}
            `}
          >
            <div className="text-center">
              <div className={`text-3xl font-bold ${getPhaseColor()}`}>{timeRemaining || phaseTime}</div>
              <Badge variant="secondary" className="text-xs mt-1 capitalize">
                {phase}
              </Badge>
            </div>
          </div>

          <p className={`text-center text-sm font-medium ${getPhaseColor()}`}>{getPhaseInstruction()}</p>
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-2">
          {!isActive && cycleCount === 0 ? (
            <Button onClick={startExercise} className="flex items-center gap-2">
              <Play className="w-4 h-4" />
              Start Exercise
            </Button>
          ) : (
            <>
              <Button
                variant="outline"
                onClick={isActive ? pauseExercise : startExercise}
                className="flex items-center gap-2 bg-transparent"
              >
                {isActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {isActive ? "Pause" : "Resume"}
              </Button>
              <Button variant="outline" onClick={resetExercise} className="flex items-center gap-2 bg-transparent">
                <RotateCcw className="w-4 h-4" />
                Reset
              </Button>
            </>
          )}
        </div>

        {/* Instructions */}
        <div className="text-xs text-muted-foreground space-y-1 bg-muted/30 p-3 rounded-lg">
          <p className="font-medium">How it works:</p>
          <ul className="space-y-1 ml-2">
            <li>• Inhale for 4 seconds</li>
            <li>• Hold for 4 seconds</li>
            <li>• Exhale for 6 seconds</li>
            <li>• Pause for 2 seconds</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}

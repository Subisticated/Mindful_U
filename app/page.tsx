import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, BookOpen, Users, Calendar, Phone, TrendingUp, Clock, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Welcome to Mindful U"
        description="Your personal mental health companion. Track your mood, access self-help tools, and connect with support when you need it."
      />

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary" />
              </div>
              <div>
                <CardTitle className="text-sm font-medium">Log Mood</CardTitle>
                <CardDescription className="text-xs">Track how you're feeling</CardDescription>
              </div>
            </div>
          </CardHeader>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-accent" />
              </div>
              <div>
                <CardTitle className="text-sm font-medium">Self-Help Tools</CardTitle>
                <CardDescription className="text-xs">Breathing & meditation</CardDescription>
              </div>
            </div>
          </CardHeader>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-chart-3/10 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-chart-3" />
              </div>
              <div>
                <CardTitle className="text-sm font-medium">Peer Support</CardTitle>
                <CardDescription className="text-xs">Connect with others</CardDescription>
              </div>
            </div>
          </CardHeader>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-chart-4/10 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-chart-4" />
              </div>
              <div>
                <CardTitle className="text-sm font-medium">Book Session</CardTitle>
                <CardDescription className="text-xs">Schedule counseling</CardDescription>
              </div>
            </div>
          </CardHeader>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Mood Overview */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Mood Overview
                </CardTitle>
                <CardDescription>Your emotional wellbeing this week</CardDescription>
              </div>
              <Badge variant="secondary">7 days</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <div>
                  <p className="text-sm font-medium">Average Mood</p>
                  <p className="text-2xl font-bold text-primary">7.2/10</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Trending</p>
                  <p className="text-sm font-medium text-chart-4">+0.8 from last week</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-primary/5 rounded-lg">
                  <p className="text-sm text-muted-foreground">Best Day</p>
                  <p className="font-semibold text-primary">Tuesday</p>
                </div>
                <div className="text-center p-3 bg-accent/5 rounded-lg">
                  <p className="text-sm text-muted-foreground">Entries</p>
                  <p className="font-semibold text-accent">6/7 days</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Today's Activities */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-accent" />
              Today's Activities
            </CardTitle>
            <CardDescription>Recommended for you</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
              <CheckCircle className="w-4 h-4 text-chart-4" />
              <div className="flex-1">
                <p className="text-sm font-medium">Morning mood check</p>
                <p className="text-xs text-muted-foreground">Completed</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 border border-dashed border-border rounded-lg">
              <div className="w-4 h-4 border border-muted-foreground rounded-full" />
              <div className="flex-1">
                <p className="text-sm font-medium">5-minute breathing</p>
                <p className="text-xs text-muted-foreground">Recommended</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 border border-dashed border-border rounded-lg">
              <div className="w-4 h-4 border border-muted-foreground rounded-full" />
              <div className="flex-1">
                <p className="text-sm font-medium">Evening reflection</p>
                <p className="text-xs text-muted-foreground">Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Crisis Support Banner */}
      <Card className="bg-gradient-to-r from-destructive/10 to-destructive/5 border-destructive/20">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-destructive/10 rounded-lg flex items-center justify-center">
                <Phone className="w-5 h-5 text-destructive" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Need immediate support?</h3>
                <p className="text-sm text-muted-foreground">Crisis support is available 24/7</p>
              </div>
            </div>
            <Link href="/crisis">
              <Button variant="destructive" size="sm">
                Get Help Now
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

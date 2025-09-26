"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Activity, AlertCircle, Info, Clock } from "lucide-react"

interface ProcessingTabProps {
  currentAnalysis: any
  currentStage: string
  setActiveTab: (tab: string) => void
  processingAnalyses?: any[]
  getCurrentStage?: (id: string) => string
}

export function ProcessingTab({
  currentAnalysis,
  currentStage,
  setActiveTab,
  processingAnalyses = [],
  getCurrentStage,
}: ProcessingTabProps) {
  const [updateTrigger, setUpdateTrigger] = useState(0)

  // Update estimated completion times every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setUpdateTrigger(prev => prev + 1)
    }, 30000) // Update every 30 seconds

    return () => clearInterval(interval)
  }, [])

  const formatEstimatedCompletion = (analysis: any) => {
    // Handle both camelCase (from manual creation) and snake_case (from backend)
    const estimatedCompletion = analysis.estimatedCompletion || analysis.estimated_completion || analysis.data?.estimated_completion
    
    // Debug: Log what we have
    console.log('Processing Tab - Analysis object keys:', Object.keys(analysis))
    console.log('Processing Tab - analysis.estimatedCompletion:', analysis.estimatedCompletion)
    console.log('Processing Tab - analysis.estimated_completion:', analysis.estimated_completion)
    console.log('Processing Tab - analysis.data:', analysis.data)
    console.log('Processing Tab - Final estimatedCompletion found:', estimatedCompletion)
    
    if (!estimatedCompletion) return "Calculating..."
    try {
      const date = new Date(estimatedCompletion)
      if (isNaN(date.getTime())) return "Calculating..."
      
      const now = new Date()
      const timeRemaining = date.getTime() - now.getTime()
      
      if (timeRemaining <= 0) {
        return "Completing soon..."
      }
      
      // Calculate time remaining in minutes
      const minutesRemaining = Math.ceil(timeRemaining / (1000 * 60))
      
      if (minutesRemaining < 60) {
        return `~${minutesRemaining} min remaining`
      } else {
        const hoursRemaining = Math.ceil(minutesRemaining / 60)
        return `~${hoursRemaining} hour${hoursRemaining > 1 ? 's' : ''} remaining`
      }
    } catch {
      return "Calculating..."
    }
  }

  const formatCompletionTime = (analysis: any) => {
    const estimatedCompletion = analysis.estimatedCompletion || analysis.estimated_completion || analysis.data?.estimated_completion
    
    if (!estimatedCompletion) return null
    try {
      const date = new Date(estimatedCompletion)
      return isNaN(date.getTime()) ? null : date.toLocaleTimeString()
    } catch {
      return null
    }
  }

  const analysesToShow = processingAnalyses.length > 0 ? processingAnalyses : [currentAnalysis].filter(Boolean)

  if (analysesToShow.length === 0) {
    return (
      <div className="p-8 text-center">
        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle>No Active Analyses</CardTitle>
            <CardDescription>There are currently no analyses in progress.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => setActiveTab("search")}>Start New Analysis</Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="p-8 space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 flex items-center justify-center gap-3">
          <Activity className="w-8 h-8 text-primary" />
          Analysis in Progress
        </h2>
        <p className="text-gray-600 mt-2">
          Tracking {analysesToShow.length} active job{analysesToShow.length > 1 ? "s" : ""}. You can safely navigate
          away; progress will be saved.
        </p>
        <div className="mt-4">
          <Button onClick={() => setActiveTab("search")} variant="outline" size="sm">
            Start Another Analysis
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {analysesToShow.map((analysis) => {
          const stage = getCurrentStage ? getCurrentStage(analysis.id) : currentStage
          const progress = analysis.progress || 0

          return (
            <Card key={analysis.id}>
              <CardHeader>
                <CardTitle className="truncate">{analysis.url}</CardTitle>
                <CardDescription className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-primary" />
                    <span className="font-medium text-primary">{formatEstimatedCompletion(analysis)}</span>
                  </div>
                  {formatCompletionTime(analysis) && (
                    <div className="text-xs text-muted-foreground">
                      Expected completion: {formatCompletionTime(analysis)}
                    </div>
                  )}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                      <span className="font-medium text-gray-800">{stage}</span>
                    </div>
                    <span className="font-semibold text-primary bg-blue-50 px-2 py-1 rounded text-sm">
                      {Math.round(progress)}%
                    </span>
                  </div>
                  <Progress value={progress} className="h-2" />
                  <div className="text-xs text-muted-foreground">
                    Analysis is actively processing. Progress updates every few seconds.
                  </div>
                </div>
                {analysis.error && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Analysis Failed</AlertTitle>
                    <AlertDescription>{analysis.error}</AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Alert className="max-w-2xl mx-auto">
        <Info className="h-4 w-4" />
        <AlertTitle>Real-time Progress Tracking</AlertTitle>
        <AlertDescription>
          Progress updates are received from the server every few seconds. Multiple analyses can run simultaneously.
        </AlertDescription>
      </Alert>
    </div>
  )
}

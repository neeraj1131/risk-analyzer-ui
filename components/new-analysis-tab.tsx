"use client"

import type React from "react"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Search, Zap, AlertCircle, Globe, History, Building } from "lucide-react"
import type { AnalysisResult } from "@/types/analysis"
import { FuturisticCard } from "./futuristic-card"

interface NewAnalysisTabProps {
  onStartAnalysis: (payload: { url: string; company_name: string }) => Promise<string>
  searchHistory: AnalysisResult[]
  handleHistoryItemClick: (item: AnalysisResult) => void
  formatTimeAgo: (timestamp: string) => string
}

const getStatusBadgeVariant = (status: string): "default" | "secondary" | "destructive" | "outline" => {
  switch (status) {
    case "completed":
      return "default"
    case "processing":
      return "secondary"
    case "failed":
      return "destructive"
    default:
      return "outline"
  }
}

const getRiskBadgeClass = (level: string): string => {
  if (level?.toLowerCase().includes("low")) return "bg-green-100 text-green-800 border-green-200"
  if (level?.toLowerCase().includes("moderate")) return "bg-yellow-100 text-yellow-800 border-yellow-200"
  if (level?.toLowerCase().includes("high")) return "bg-red-100 text-red-800 border-red-200"
  return "bg-gray-100 text-gray-800 border-gray-200"
}

export function NewAnalysisTab({
                                 onStartAnalysis,
                                 searchHistory = [],
                                 handleHistoryItemClick,
                                 formatTimeAgo,
                               }: NewAnalysisTabProps) {
  const [url, setUrl] = useState("")
  const [companyName, setCompanyName] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const handleAnalyze = async () => {
    if (!url.trim() || !companyName.trim() || isSubmitting) return

    // Basic URL validation
    try {
      new URL(url.trim())
    } catch (_) {
      setError("Please enter a valid URL (e.g., https://example.com)")
      return
    }

    setIsSubmitting(true)
    setError(null)
    setSuccessMessage(null)

    try {
      await onStartAnalysis({ url: url.trim(), company_name: companyName.trim() })
      setUrl("") // Clear the input after successful start
      setCompanyName("")
      setSuccessMessage("Analysis started! You can start another analysis or check the Processing tab.")
      // Auto-clear success message after 3 seconds
      setTimeout(() => setSuccessMessage(null), 3000)
    } catch (error) {
      console.error("Failed to start analysis:", error)
      setError(error instanceof Error ? error.message : "Failed to start analysis")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !isSubmitting) {
      handleAnalyze()
    }
  }

  return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2">
          <FuturisticCard glowColor="blue" className="p-1">
            <Card className="border-none shadow-none bg-transparent">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <Search className="w-6 h-6 text-primary" />
                  Start New Analysis
                </CardTitle>
                <CardDescription>Enter a website URL to begin a comprehensive risk assessment. You can run multiple analyses simultaneously.</CardDescription>
                <Label className="text-sm font-medium">Website URL</Label>

              </CardHeader>
              <CardContent className="space-y-6">
                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                      type="url"
                      placeholder="https://xyz.com"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      onKeyPress={handleKeyPress}
                      disabled={isSubmitting}
                      className="pl-10 h-12 text-base bg-white/50"
                  />
                </div>
                <Label className="text-sm font-medium">Company name</Label>


                <div className="relative">
                  <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                      type="text"
                      placeholder="Company name"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      onKeyPress={handleKeyPress}
                      disabled={isSubmitting}
                      className="pl-10 h-12 text-base bg-white/50"
                  />
                </div>

                {error && (
                    <Alert variant="destructive">
                      <AlertCircle className="h-4 w-4" />
                      <AlertTitle>Error</AlertTitle>
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}

                {successMessage && (
                    <Alert className="border-green-200 bg-green-50">
                      <Zap className="h-4 w-4 text-green-600" />
                      <AlertTitle className="text-green-800">Success</AlertTitle>
                      <AlertDescription className="text-green-700">{successMessage}</AlertDescription>
                    </Alert>
                )}

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button onClick={handleAnalyze} disabled={!url.trim() || !companyName.trim() || isSubmitting} size="lg" className="flex-1">
                    {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                          Starting Analysis...
                        </>
                    ) : (
                        <>
                          <Zap className="w-5 h-5 mr-2" />
                          Analyze Website
                        </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </FuturisticCard>
        </div>

        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <History className="w-5 h-5 text-primary" />
                Recent Analyses
              </CardTitle>
              <CardDescription>Your last {searchHistory.slice(0, 5).length} analyses.</CardDescription>
            </CardHeader>
            <CardContent>
              {searchHistory.length > 0 ? (
                  <div className="space-y-4">
                    {searchHistory.slice(0, 5).map((item) => (
                        <div
                            key={item.id}
                            onClick={() => handleHistoryItemClick(item)}
                            className="p-3 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors group border border-gray-200"
                        >
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <div className="font-medium text-gray-800 group-hover:text-primary truncate">{item.url}</div>
                              <Badge variant={getStatusBadgeVariant(item.status)}>{item.status}</Badge>
                            </div>
                            <div className="flex items-center justify-between text-xs text-gray-500">
                              <span>{formatTimeAgo(item.timestamp)}</span>
                              {item.status === "completed" && (item.data?.risk_score !== undefined || item.data?.result?.risk_score !== undefined) && (
                                <div className="flex items-center gap-2">
                                  <span className="font-medium">Score: {item.data?.risk_score || item.data?.result?.risk_score}</span>
                                  <Badge className={`${getRiskBadgeClass(item.data?.risk_level || item.data?.result?.risk_level)} text-xs py-0 px-1`}>
                                    {item.data?.risk_level || item.data?.result?.risk_level}
                                  </Badge>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                    ))}
                  </div>
              ) : (
                  <p className="text-sm text-center text-gray-500 py-4">No recent analyses.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
  )
}
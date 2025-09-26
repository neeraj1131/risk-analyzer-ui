"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Globe, Clock, AlertCircle, Trash2, Eye, HistoryIcon } from "lucide-react"

interface HistoryTabProps {
  searchHistory?: any[]
  handleHistoryItemClick: (item: any) => void
  deleteHistoryItem: (id: string) => void
  clearAllHistory: () => void
  setActiveTab: (tab: string) => void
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

export function HistoryTab({
  searchHistory = [],
  handleHistoryItemClick,
  deleteHistoryItem,
  clearAllHistory,
  setActiveTab,
  formatTimeAgo,
}: HistoryTabProps) {
  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
          <HistoryIcon className="w-7 h-7 text-primary" />
          Analysis History
        </h2>
        <div className="flex gap-2">
          <Button onClick={() => setActiveTab("search")} variant="outline" size="sm">
            Start New Analysis
          </Button>
          {searchHistory.length > 0 && (
            <Button onClick={clearAllHistory} variant="destructive" size="sm">
              <Trash2 className="w-4 h-4 mr-2" />
              Clear All
            </Button>
          )}
        </div>
      </div>

      {searchHistory.length === 0 ? (
        <div className="text-center py-16 border-2 border-dashed border-gray-200 rounded-2xl">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <HistoryIcon className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="text-xl font-medium text-gray-900 mb-3">No analyses yet</h3>
          <p className="text-gray-500 mb-6">Start your first website risk analysis to see results here.</p>
          <Button onClick={() => setActiveTab("search")} size="lg">
            Start New Analysis
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {searchHistory.map((item) => (
            <Card key={item.id} className="flex flex-col">
              <CardHeader>
                <CardTitle className="flex items-start gap-3">
                  <Globe className="w-5 h-5 text-primary mt-1 shrink-0" />
                  <span className="truncate flex-1" title={item.url}>
                    {item.url}
                  </span>
                </CardTitle>
                <CardDescription className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {formatTimeAgo(item.timestamp)}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Status</span>
                  <Badge variant={getStatusBadgeVariant(item.status)}>{item.status}</Badge>
                </div>

                {item.status === "completed" && (item.data?.risk_score !== undefined || item.data?.result?.risk_score !== undefined) && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Risk Score</span>
                      <span className="font-bold text-lg">{item.data?.risk_score || item.data?.result?.risk_score}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Risk Level</span>
                      <Badge className={getRiskBadgeClass(item.data?.risk_level || item.data?.result?.risk_level)}>
                        {item.data?.risk_level || item.data?.result?.risk_level}
                      </Badge>
                    </div>
                  </div>
                )}

                {item.status === "processing" && (
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium">Progress</span>
                      <span>{Math.round(item.progress)}%</span>
                    </div>
                    <Progress value={item.progress} />
                  </div>
                )}

                {item.status === "failed" && item.error && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Analysis Failed</AlertTitle>
                    <AlertDescription className="text-xs">{item.error}</AlertDescription>
                  </Alert>
                )}
              </CardContent>
              <CardFooter className="flex gap-2">
                <Button
                  onClick={() => handleHistoryItemClick(item)}
                  className="flex-1"
                  disabled={item.status !== "completed"}
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View Report
                </Button>
                <Button
                  onClick={() => deleteHistoryItem(item.id)}
                  variant="outline"
                  size="icon"
                  aria-label="Delete analysis"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

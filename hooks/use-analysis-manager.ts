"use client"

import { useState, useCallback, useRef } from "react"
import type { AnalysisResult, ApiRequest, RiskData } from "../types/analysis"
import { RiskAnalysisAPI } from "../utils/api"
import { sampleAnalysis } from "../data/sample-analysis"

// Create sample result for immediate availability
const sampleResultForHistory: AnalysisResult = {
  id: "sample-analysis-id",
  url: "https://www.ripple.com",
  timestamp: new Date("2025-07-14T10:00:00Z").toISOString(),
  status: "completed",
  progress: 100,
  data: {
    job_id: "sample-analysis-id",
    status: "completed",
    progress: 100,
    stage: "Analysis completed",
    result: sampleAnalysis as RiskData,
  },
}

export function useAnalysisManager() {
  // Initialize with sample data
  const [searchHistory, setSearchHistory] = useState<AnalysisResult[]>([sampleResultForHistory])
  const [activeRequests, setActiveRequests] = useState<Map<string, ApiRequest>>(new Map())
  const activeRequestsRef = useRef<Map<string, ApiRequest>>(new Map())

  // Keep ref in sync with state
  activeRequestsRef.current = activeRequests

  const startAnalysis = useCallback(async (url: string, companyName?: string): Promise<string> => {
    const analysisId = Date.now().toString() + Math.random().toString(36).substr(2, 9)
    const abortController = new AbortController()

    // Create new analysis record
    const newAnalysis: AnalysisResult = {
      id: analysisId,
      url: url.trim(),
      timestamp: new Date().toISOString(),
      status: "processing",
      progress: 0,
      estimatedCompletion: new Date(Date.now() + 25 * 60 * 1000).toLocaleTimeString(),
    }

    // Add to history immediately
    setSearchHistory((prev) => [newAnalysis, ...prev])

    // Track the request
    const apiRequest: ApiRequest = {
      id: analysisId,
      url: url.trim(),
      timestamp: new Date().toISOString(),
      abortController,
    }

    setActiveRequests((prev) => new Map(prev).set(analysisId, apiRequest))

    // Start the analysis in the background (don't await it)
    const runAnalysis = async () => {
      try {
        const result = await RiskAnalysisAPI.analyzeWebsite(
          { url: url.trim(), company_name: companyName?.trim() },
          (progress, stage, statusResponse) => {
            // Debug: Log what we receive from the backend
            console.log('Analysis Manager - StatusResponse:', statusResponse)
            console.log('Analysis Manager - estimated_completion:', statusResponse?.estimated_completion)
            
            // Only update if this request is still active
            if (activeRequestsRef.current.has(analysisId)) {
              setSearchHistory((prev) =>
                prev.map((item) =>
                  item.id === analysisId
                    ? {
                        ...item,
                        progress,
                        // Store current stage in a custom property for display
                        currentStage: stage,
                        // Handle estimated_completion from backend response
                        ...(statusResponse?.estimated_completion && {
                          estimated_completion: statusResponse.estimated_completion,
                          estimatedCompletion: statusResponse.estimated_completion, // Store both formats
                        }),
                        // Preserve existing estimatedCompletion if backend doesn't provide one yet
                        ...(!statusResponse?.estimated_completion && item.estimatedCompletion && {
                          estimatedCompletion: item.estimatedCompletion,
                        }),
                        // Handle error state
                        ...(statusResponse?.error && {
                          error: statusResponse.error,
                        }),
                        // Handle failed status
                        ...(statusResponse?.status === "failed" && {
                          status: "failed" as const,
                        }),
                      }
                    : item,
                ),
              )
            }
          },
          abortController.signal,
        )

        // Only update if this request is still active (not cancelled)
        if (activeRequestsRef.current.has(analysisId)) {
          const completedAnalysis: AnalysisResult = {
            ...newAnalysis,
            status: "completed",
            progress: 100,
            data: result,
            // Store the final result in the expected format
            result: {
              job_id: analysisId,
              status: "completed",
              progress: 100,
              stage: "Analysis completed",
              result: result,
              estimated_completion: new Date().toISOString(),
              created_at: newAnalysis.timestamp,
              updated_at: new Date().toISOString(),
            },
          }

          setSearchHistory((prev) => prev.map((item) => (item.id === analysisId ? completedAnalysis : item)))

          // Remove from active requests
          setActiveRequests((prev) => {
            const newMap = new Map(prev)
            newMap.delete(analysisId)
            return newMap
          })
        }
      } catch (error) {
        // Only update if this request is still active (not cancelled)
        if (activeRequestsRef.current.has(analysisId)) {
          const failedAnalysis: AnalysisResult = {
            ...newAnalysis,
            status: "failed",
            progress: 0,
            error: error instanceof Error ? error.message : "Analysis failed",
          }

          setSearchHistory((prev) => prev.map((item) => (item.id === analysisId ? failedAnalysis : item)))

          // Remove from active requests
          setActiveRequests((prev) => {
            const newMap = new Map(prev)
            newMap.delete(analysisId)
            return newMap
          })
        }
      }
    }

    // Start the analysis in the background
    runAnalysis()

    // Return immediately with the analysis ID
    return analysisId
  }, [])

  const cancelAnalysis = useCallback((analysisId: string) => {
    const request = activeRequestsRef.current.get(analysisId)
    if (request) {
      request.abortController.abort()

      // Update analysis status to failed
      setSearchHistory((prev) =>
        prev.map((item) =>
          item.id === analysisId
            ? {
                ...item,
                status: "failed" as const,
                error: "Analysis was cancelled",
              }
            : item,
        ),
      )

      // Remove from active requests
      setActiveRequests((prev) => {
        const newMap = new Map(prev)
        newMap.delete(analysisId)
        return newMap
      })
    }
  }, [])

  const deleteHistoryItem = useCallback(
    (id: string) => {
      // Cancel if it's an active request
      cancelAnalysis(id)

      // Remove from history
      setSearchHistory((prev) => prev.filter((item) => item.id !== id))
    },
    [cancelAnalysis],
  )

  const clearAllHistory = useCallback(() => {
    // Cancel all active requests
    activeRequestsRef.current.forEach((request) => {
      request.abortController.abort()
    })

    setActiveRequests(new Map())
    setSearchHistory([])
  }, [])

  const getProcessingAnalyses = useCallback(() => {
    return searchHistory.filter((analysis) => analysis.status === "processing")
  }, [searchHistory])

  const getCurrentStage = useCallback(
    (analysisId: string): string => {
      const analysis = searchHistory.find((item) => item.id === analysisId)
      return (analysis as any)?.currentStage || "Processing..."
    },
    [searchHistory],
  )

  return {
    searchHistory,
    activeRequests,
    startAnalysis,
    cancelAnalysis,
    deleteHistoryItem,
    clearAllHistory,
    getProcessingAnalyses,
    getCurrentStage,
    setSearchHistory,
  }
}

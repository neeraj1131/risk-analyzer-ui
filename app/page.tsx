"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Navbar } from "../components/navbar"
import { Header } from "../components/header"
import { TabNavigation } from "../components/tab-navigation"
import { NewAnalysisTab } from "../components/new-analysis-tab"
import { HistoryTab } from "../components/history-tab"
import { ProcessingTab } from "../components/processing-tab"
import { RiskAnalysisReport } from "../components/risk-analysis-report"
import { useAnalysisManager } from "../hooks/use-analysis-manager"
import { formatTimeAgo } from "../utils/helpers"
import { sampleAnalysis } from "../data/sample-analysis"
import type { AnalysisResult, RiskData } from "../types/analysis"
import { motion } from "framer-motion"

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

const AnimatedWrapper = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay }}>
      {children}
    </motion.div>
)

export default function RiskDashboard() {
  const [activeTab, setActiveTab] = useState("search")
  const [selectedAnalysis, setSelectedAnalysis] = useState<AnalysisResult | null>(null)

  const {
    searchHistory,
    startAnalysis,
    deleteHistoryItem,
    clearAllHistory,
    getProcessingAnalyses,
    getCurrentStage,
    setSearchHistory,
  } = useAnalysisManager()

  // Load search history from localStorage on component mount
  useEffect(() => {
    const savedHistory = localStorage.getItem("riskAnalysisHistory")
    let history: AnalysisResult[] = []
    if (savedHistory) {
      try {
        const parsedHistory = JSON.parse(savedHistory)
        // Filter out any old processing items and the sample item to avoid duplicates
        history = parsedHistory.filter(
            (item: any) => item.status !== "processing" && item.id !== sampleResultForHistory.id,
        )
      } catch (error) {
        console.error("Failed to load search history:", error)
      }
    }

    // Add sample to the beginning of the history
    setSearchHistory([sampleResultForHistory, ...history])
  }, [setSearchHistory])

  // Save search history to localStorage whenever it changes
  useEffect(() => {
    const persistableHistory = searchHistory.filter((item) => item.status !== "processing")
    localStorage.setItem("riskAnalysisHistory", JSON.stringify(persistableHistory))
  }, [searchHistory])

  const handleStartAnalysis = async ({ url, company_name }: { url: string; company_name: string }): Promise<string> => {
    setSelectedAnalysis(null)
    const analysisId = await startAnalysis(url, company_name)
    setActiveTab("processing")
    return analysisId
  }

  const handleHistoryItemClick = (item: AnalysisResult) => {
    if (item.status === "completed") {
      setSelectedAnalysis(item)
    } else if (item.status === "processing") {
      setActiveTab("processing")
    } else {
      setActiveTab("history")
    }
  }

  const handleDeleteHistoryItem = (id: string) => {
    deleteHistoryItem(id)
    if (selectedAnalysis?.id === id) {
      setSelectedAnalysis(null)
      setActiveTab("search")
    }
  }

  const handleClearAllHistory = () => {
    clearAllHistory()
    setSelectedAnalysis(null)
    setActiveTab("search")
  }

  const processingAnalyses = getProcessingAnalyses()
  const currentProcessingAnalysis = processingAnalyses.length > 0 ? processingAnalyses[0] : null

  // Auto-switch to show report when analysis completes
  useEffect(() => {
    if (activeTab === "processing" && currentProcessingAnalysis) {
      const updatedAnalysis = searchHistory.find((item) => item.id === currentProcessingAnalysis.id)
      if (updatedAnalysis && updatedAnalysis.status === "completed") {
        setSelectedAnalysis(updatedAnalysis)
      }
    }
  }, [searchHistory, currentProcessingAnalysis, activeTab])

  const handleBackToMain = () => {
    setSelectedAnalysis(null)
    setActiveTab("search")
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case "search":
        return (
            <NewAnalysisTab
                onStartAnalysis={handleStartAnalysis}
                searchHistory={searchHistory}
                handleHistoryItemClick={handleHistoryItemClick}
                formatTimeAgo={formatTimeAgo}
            />
        )
      case "history":
        return (
            <HistoryTab
                searchHistory={searchHistory}
                handleHistoryItemClick={handleHistoryItemClick}
                deleteHistoryItem={handleDeleteHistoryItem}
                clearAllHistory={handleClearAllHistory}
                setActiveTab={setActiveTab}
                formatTimeAgo={formatTimeAgo}
            />
        )
      case "processing":
        return (
            <ProcessingTab
                currentAnalysis={currentProcessingAnalysis}
                currentStage={currentProcessingAnalysis ? getCurrentStage(currentProcessingAnalysis.id) : ""}
                setActiveTab={setActiveTab}
                processingAnalyses={processingAnalyses}
                getCurrentStage={getCurrentStage}
            />
        )
      default:
        return null
    }
  }

  if (selectedAnalysis && selectedAnalysis.data) {
    // Handle different data structures - sample data has .result, new analyses have data directly
    const analysisData = selectedAnalysis.data.result || selectedAnalysis.data;
    
    return (
        <div className="min-h-screen bg-slate-50">
          <Navbar />
          <main className="max-w-7xl mx-auto p-6">
            <RiskAnalysisReport
                data={analysisData}
                onBack={handleBackToMain}
                url={selectedAnalysis.url}
            />
          </main>
        </div>
    )
  }

  return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <main className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]">
            <div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_800px_at_100%_200px,#d5c5ff,transparent)]"></div>
          </div>
          <div className="max-w-7xl mx-auto p-6">
            <AnimatedWrapper>
              <Header />
            </AnimatedWrapper>
            <AnimatedWrapper delay={0.1}>
              <TabNavigation
                  activeTab={activeTab}
                  setActiveTab={setActiveTab}
                  searchHistoryLength={searchHistory.length}
                  currentAnalysis={currentProcessingAnalysis}
              />
            </AnimatedWrapper>
            <AnimatedWrapper delay={0.2}>
              <div className="mt-8">{renderTabContent()}</div>
            </AnimatedWrapper>
          </div>
        </main>
      </div>
  )
}

"use client"

import { TabButton } from "./tab-button"
import { Search, History, Activity } from "lucide-react"

interface TabNavigationProps {
  activeTab: string
  setActiveTab: (tab: string) => void
  searchHistoryLength: number
  currentAnalysis: any
}

export function TabNavigation({ activeTab, setActiveTab, searchHistoryLength, currentAnalysis }: TabNavigationProps) {
  // Count actual processing analyses from search history
  const processingAnalyses = currentAnalysis && currentAnalysis.status === "processing" ? 1 : 0

  // Check if there are any processing analyses
  const hasProcessingAnalyses = processingAnalyses > 0

  return (
    <div className="mb-8">
      {/* Main Navigation */}
      <div className="flex flex-wrap gap-4 justify-center mb-8">
        <TabButton
          id="search"
          label="New Analysis"
          active={activeTab === "search"}
          onClick={setActiveTab}
          icon={Search}
        />
        <TabButton
          id="history"
          label="History"
          active={activeTab === "history"}
          onClick={setActiveTab}
          icon={History}
          count={searchHistoryLength}
        />
        <TabButton
          id="processing"
          label="Processing"
          active={activeTab === "processing"}
          onClick={setActiveTab}
          disabled={!hasProcessingAnalyses}
          icon={Activity}
          count={processingAnalyses}
        />
      </div>
    </div>
  )
}

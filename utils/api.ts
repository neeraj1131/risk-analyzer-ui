export interface RiskAnalysisRequest {
  url: string
  company_name?: string
}

export interface RiskAnalysisResponse {
  risk_score: number
  risk_level: string
  justifications: string[]
  mitigating_factors: string[]
  analysis: any
  transparency_analysis: any
  jurisdictional_analysis: any
  governance_analysis: any
  compliance_analysis: any
  fraud_analysis: any
  source_quality: any
  evidence_strength: any
  evidence_summary: any
  risk_breakdown: any
  insights: any
  summary: any
  scoring_metadata: any
  company_name: string
  individuals: any[]
  relevant_entities: any[]
  gemini_risk_score: number
  metadata: any
  risk_score_justification: string
  executive_details: any[]
  quality_assurance: any
  justifications_with_sources: string[]
  mitigating_factors_with_sources: string[]
  onboarding_assessment: any
  legal_status: any
}

export interface JobStatusResponse {
  job_id: string
  status: "pending" | "processing" | "completed" | "failed"
  progress: number
  stage: string
  estimated_completion: string
  result?: RiskAnalysisResponse
  error?: string | null
  created_at: string
  updated_at: string
}

export class RiskAnalysisAPI {
  private static readonly BASE_URL = "http://0.0.0.0:9000"
  private static readonly START_ENDPOINT = "/website-risk"
  private static readonly STATUS_ENDPOINT = "/job-status"
  private static readonly AUTH_TOKEN = "pianoasdlfaskldjflahtg843456978326h34596hny3240-58yhdtshgjnsdfg-"

  // Extended timeout for long-running requests (25 minutes)
  private static readonly REQUEST_TIMEOUT = 25 * 60 * 1000

  static async analyzeWebsite(
    first: string | { url: string; company_name?: string },
    onProgress?: (progress: number, stage: string, statusResponse?: JobStatusResponse) => void,
    signal?: AbortSignal,
  ): Promise<RiskAnalysisResponse> {
    try {
      const url = typeof first === "string" ? first : first.url
      const companyName = typeof first === "string" ? undefined : first.company_name
      // First, try to start the analysis job
      const jobId = await this.startAnalysisJob(url, companyName, signal)

      // Then poll for results
      return await this.pollForResults(jobId, onProgress, signal)
    } catch (error) {
      if (error instanceof Error) {
        if (error.name === "AbortError") {
          throw new Error("Analysis was cancelled")
        }
        if (error.message.includes("fetch")) {
          throw new Error("Unable to connect to analysis service. Please check if the backend is running.")
        }
        throw error
      }
      throw new Error("Analysis failed: Unknown error")
    }
  }

  private static async startAnalysisJob(url: string, companyName?: string, signal?: AbortSignal): Promise<string> {
    // Create timeout signal
    const timeoutController = new AbortController()
    const timeoutId = setTimeout(() => timeoutController.abort(), 30000) // 30 second timeout for job start

    // Combine user signal with timeout signal
    const combinedSignal = signal ? this.combineSignals([signal, timeoutController.signal]) : timeoutController.signal

    try {
      const response = await fetch(`${this.BASE_URL}${this.START_ENDPOINT}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        const payload = {
          url,
          authorization: this.AUTH_TOKEN,
        }
        if (companyName) payload.company_name = companyName
        body: JSON.stringify(payload),
        signal: combinedSignal,
      })

      clearTimeout(timeoutId)

      if (!response.ok) {
        const errorMessage = await this.parseErrorResponse(response)
        throw new Error(errorMessage)
      }

      const data = await response.json()

      // If the response contains a job_id, return it
      if (data.job_id) {
        return data.job_id
      }

      // If the response is immediate (for testing), handle it
      if (data.risk_score !== undefined) {
        // Store the immediate result and return a fake job_id
        this.immediateResult = data
        return "immediate_" + Date.now()
      }

      throw new Error("Invalid response format: missing job_id")
    } finally {
      clearTimeout(timeoutId)
    }
  }

  private static immediateResult: any = null

  private static async pollForResults(
    jobId: string,
    onProgress?: (progress: number, stage: string, statusResponse?: JobStatusResponse) => void,
    signal?: AbortSignal,
  ): Promise<RiskAnalysisResponse> {
    // Handle immediate results (for testing)
    if (jobId.startsWith("immediate_")) {
      if (onProgress) {
        const mockStatusResponse: JobStatusResponse = {
          job_id: jobId,
          status: "completed",
          progress: 100,
          stage: "Analysis complete!",
          estimated_completion: new Date().toISOString(),
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }
        onProgress(100, "Analysis complete!", mockStatusResponse)
      }
      const result = this.immediateResult
      this.immediateResult = null
      return result
    }

    const startTime = Date.now()
    const maxDuration = this.REQUEST_TIMEOUT
    let lastProgress = 0

    while (Date.now() - startTime < maxDuration) {
      // Check if cancelled
      if (signal?.aborted) {
        throw new Error("Analysis was cancelled")
      }

      try {
        const statusResponse = await this.checkJobStatus(jobId, signal)

        // Handle completed status
        if (statusResponse.status === "completed") {
          if (statusResponse.result) {
            if (onProgress) onProgress(100, "Analysis complete!", statusResponse)
            return statusResponse.result
          } else {
            throw new Error("Analysis completed but no result data received")
          }
        }

        // Handle failed status
        if (statusResponse.status === "failed") {
          // Update progress callback with failed status before throwing error
          if (onProgress) {
            onProgress(statusResponse.progress || 0, statusResponse.stage || "Analysis failed", statusResponse)
          }
          const errorMessage = statusResponse.error || "Analysis failed without specific error message"
          throw new Error(errorMessage)
        }

        // Update progress for processing/pending status
        if (onProgress) {
          const progress = Math.min(95, statusResponse.progress || 0)
          const stage = statusResponse.stage || this.getStageFromProgress(progress)

          if (progress > lastProgress || stage !== this.lastStage) {
            onProgress(progress, stage, statusResponse)
            lastProgress = progress
            this.lastStage = stage
          }
        }

        // Log progress for debugging
        console.log(`Job ${jobId}: ${statusResponse.status} - ${statusResponse.progress}% - ${statusResponse.stage}`)
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          throw error
        }
        console.warn("Status check failed, retrying...", error)
      }

      // Wait before next poll (exponential backoff)
      const elapsed = Date.now() - startTime
      const pollInterval = Math.min(5000, 1000 + elapsed / 100) // Start at 1s, max 5s
      await this.sleep(pollInterval)
    }

    throw new Error("Analysis timed out after 25 minutes")
  }

  private static lastStage = ""

  private static async checkJobStatus(jobId: string, signal?: AbortSignal): Promise<JobStatusResponse> {
    const timeoutController = new AbortController()
    const timeoutId = setTimeout(() => timeoutController.abort(), 10000) // 10 second timeout for status check

    const combinedSignal = signal ? this.combineSignals([signal, timeoutController.signal]) : timeoutController.signal

    try {
      const response = await fetch(`${this.BASE_URL}${this.STATUS_ENDPOINT}/${jobId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        signal: combinedSignal,
      })

      if (!response.ok) {
        const errorMessage = await this.parseErrorResponse(response)
        throw new Error(errorMessage)
      }

      const data = await response.json()
      return data as JobStatusResponse
    } finally {
      clearTimeout(timeoutId)
    }
  }

  private static async parseErrorResponse(response: Response): Promise<string> {
    let errorMessage = `HTTP ${response.status}: ${response.statusText}`

    try {
      const errorData = await response.json()

      if (errorData.detail && Array.isArray(errorData.detail)) {
        const fieldErrors = errorData.detail
          .map((err: any) => {
            if (err.field && err.message) {
              return `${err.field}: ${err.message}`
            }
            return err.message || err.msg || JSON.stringify(err)
          })
          .join(", ")
        errorMessage = `Validation Error: ${fieldErrors}`
      } else if (errorData.error) {
        errorMessage = errorData.error
      } else if (errorData.message) {
        errorMessage = errorData.message
      } else if (errorData.detail) {
        errorMessage = errorData.detail
      }
    } catch (parseError) {
      console.warn("Could not parse error response:", parseError)
    }

    return errorMessage
  }

  private static getStageFromProgress(progress: number): string {
    if (progress < 10) return "Initializing crawl"
    if (progress < 30) return "Crawling website pages"
    if (progress < 45) return "Extracting content"
    if (progress < 55) return "Analyzing business model"
    if (progress < 70) return "Checking compliance indicators"
    if (progress < 80) return "Evaluating transparency"
    if (progress < 85) return "Assessing governance"
    if (progress < 95) return "Fraud risk analysis"
    return "Generating final report"
  }

  private static combineSignals(signals: AbortSignal[]): AbortSignal {
    const controller = new AbortController()

    for (const signal of signals) {
      if (signal.aborted) {
        controller.abort()
        break
      }
      signal.addEventListener("abort", () => controller.abort())
    }

    return controller.signal
  }

  private static sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms))
  }

  // Fallback method for backends that don't support job-based API
  static async analyzeWebsiteDirect(
    first: string | { url: string; company_name?: string },
    onProgress?: (progress: number, stage: string, statusResponse?: JobStatusResponse) => void,
    signal?: AbortSignal,
  ): Promise<RiskAnalysisResponse> {
    try {
      // Start progress simulation
      const progressInterval = this.simulateProgress(onProgress)

      // Create timeout signal for extended timeout
      const timeoutController = new AbortController()
      const timeoutId = setTimeout(() => timeoutController.abort(), this.REQUEST_TIMEOUT)

      const combinedSignal = signal ? this.combineSignals([signal, timeoutController.signal]) : timeoutController.signal

      const url = typeof first === "string" ? first : first.url
      const companyName = typeof first === "string" ? undefined : first.company_name

      const response = await fetch(`${this.BASE_URL}${this.START_ENDPOINT}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          url,
          ...(companyName ? { company_name: companyName } : {}),
          authorization: this.AUTH_TOKEN,
        }),
        signal: combinedSignal,
      })

      // Clear progress simulation and timeout
      if (progressInterval) {
        clearInterval(progressInterval)
      }
      clearTimeout(timeoutId)

      if (!response.ok) {
        const errorMessage = await this.parseErrorResponse(response)
        throw new Error(errorMessage)
      }

      const data = await response.json()

      // Complete progress
      if (onProgress) {
        onProgress(100, "Analysis complete!")
      }

      return data
    } catch (error) {
      if (error instanceof Error) {
        if (error.name === "AbortError") {
          throw new Error("Analysis was cancelled")
        }
        if (error.message.includes("fetch")) {
          throw new Error("Unable to connect to analysis service. Please check if the backend is running.")
        }
        throw error
      }
      throw new Error("Analysis failed: Unknown error")
    }
  }

  private static simulateProgress(onProgress?: (progress: number, stage: string, statusResponse?: JobStatusResponse) => void): NodeJS.Timeout | null {
    if (!onProgress) return null

    const stages = [
      { stage: "Initializing crawl", duration: 2000 },
      { stage: "Crawling website pages", duration: 8000 },
      { stage: "Extracting content", duration: 5000 },
      { stage: "Analyzing business model", duration: 4000 },
      { stage: "Checking compliance indicators", duration: 6000 },
      { stage: "Evaluating transparency", duration: 3000 },
      { stage: "Assessing governance", duration: 4000 },
      { stage: "Fraud risk analysis", duration: 3000 },
      { stage: "Generating final report", duration: 5000 },
    ]

    let currentStageIndex = 0
    let currentProgress = 0
    const totalDuration = stages.reduce((sum, stage) => sum + stage.duration, 0)
    let elapsedTime = 0

    return setInterval(() => {
      if (currentStageIndex < stages.length) {
        const currentStage = stages[currentStageIndex]
        elapsedTime += 1000

        // Calculate progress based on elapsed time
        currentProgress = Math.min(95, (elapsedTime / totalDuration) * 100)

        onProgress(currentProgress, currentStage.stage)

        // Move to next stage when current stage duration is reached
        if (elapsedTime >= stages.slice(0, currentStageIndex + 1).reduce((sum, stage) => sum + stage.duration, 0)) {
          currentStageIndex++
        }
      }
    }, 1000)
  }
}

import type React from "react"
interface FuturisticCardProps {
  children: React.ReactNode
  className?: string
  glowColor?: "blue" | "green" | "purple" | "red" | "yellow"
}

export function FuturisticCard({ children, className = "", glowColor = "blue" }: FuturisticCardProps) {
  const glowClasses = {
    blue: "shadow-blue-500/20 border-blue-200/30 hover:shadow-blue-500/30",
    green: "shadow-green-500/20 border-green-200/30 hover:shadow-green-500/30",
    purple: "shadow-purple-500/20 border-purple-200/30 hover:shadow-purple-500/30",
    red: "shadow-red-500/20 border-red-200/30 hover:shadow-red-500/30",
    yellow: "shadow-yellow-500/20 border-yellow-200/30 hover:shadow-yellow-500/30",
  }

  return (
    <div
      className={`bg-white/70 backdrop-blur-sm rounded-2xl border transition-all duration-300 hover:scale-[1.02] ${glowClasses[glowColor]} ${className}`}
    >
      {children}
    </div>
  )
}

import type { LucideIcon } from "lucide-react"

interface MetricCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon: LucideIcon
  color?: "blue" | "green" | "purple" | "red" | "yellow" | "gray"
  progress?: number
}

export function MetricCard({ title, value, subtitle, icon: Icon, color = "blue", progress }: MetricCardProps) {
  const colorClasses = {
    blue: {
      bg: "from-blue-50 to-cyan-50",
      border: "border-blue-200/50",
      icon: "text-blue-600",
      iconBg: "bg-blue-100",
      text: "text-blue-700",
      progress: "from-blue-500 to-cyan-500",
    },
    green: {
      bg: "from-green-50 to-emerald-50",
      border: "border-green-200/50",
      icon: "text-green-600",
      iconBg: "bg-green-100",
      text: "text-green-700",
      progress: "from-green-500 to-emerald-500",
    },
    purple: {
      bg: "from-purple-50 to-violet-50",
      border: "border-purple-200/50",
      icon: "text-purple-600",
      iconBg: "bg-purple-100",
      text: "text-purple-700",
      progress: "from-purple-500 to-violet-500",
    },
    red: {
      bg: "from-red-50 to-rose-50",
      border: "border-red-200/50",
      icon: "text-red-600",
      iconBg: "bg-red-100",
      text: "text-red-700",
      progress: "from-red-500 to-rose-500",
    },
    yellow: {
      bg: "from-yellow-50 to-amber-50",
      border: "border-yellow-200/50",
      icon: "text-yellow-600",
      iconBg: "bg-yellow-100",
      text: "text-yellow-700",
      progress: "from-yellow-500 to-amber-500",
    },
    gray: {
      bg: "from-gray-50 to-slate-50",
      border: "border-gray-200/50",
      icon: "text-gray-600",
      iconBg: "bg-gray-100",
      text: "text-gray-700",
      progress: "from-gray-500 to-slate-500",
    },
  }

  const colors = colorClasses[color]

  return (
    <div
      className={`bg-gradient-to-br ${colors.bg} rounded-2xl p-6 border ${colors.border} shadow-sm hover:shadow-md transition-all duration-300`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 ${colors.iconBg} rounded-xl`}>
          <Icon size={24} className={colors.icon} />
        </div>
      </div>

      <div className="space-y-2">
        <div className={`text-3xl font-bold ${colors.text}`}>{value}</div>
        <div className="text-sm font-medium text-gray-700">{title}</div>
        {subtitle && <div className="text-xs text-gray-600">{subtitle}</div>}
      </div>

      {progress !== undefined && (
        <div className="mt-4">
          <div className="w-full bg-white/60 rounded-full h-2">
            <div
              className={`bg-gradient-to-r ${colors.progress} h-2 rounded-full transition-all duration-1000`}
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      )}
    </div>
  )
}

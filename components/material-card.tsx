import type React from "react"
import type { LucideIcon } from "lucide-react"

interface MaterialCardProps {
  children: React.ReactNode
  className?: string
  elevation?: 1 | 2 | 3 | 4
  hover?: boolean
  icon?: LucideIcon
  title?: string
  subtitle?: string
}

export function MaterialCard({
  children,
  className = "",
  elevation = 1,
  hover = false,
  icon: Icon,
  title,
  subtitle,
}: MaterialCardProps) {
  const elevationClasses = {
    1: "shadow-sm",
    2: "shadow-md",
    3: "shadow-lg",
    4: "shadow-xl shadow-gray-200/50",
  }

  const hoverClass = hover ? "hover:shadow-xl hover:shadow-gray-200/60 hover:-translate-y-1" : ""

  return (
    <div
      className={`bg-white rounded-3xl border border-gray-100/50 transition-all duration-300 ${elevationClasses[elevation]} ${hoverClass} ${className}`}
    >
      {(title || Icon) && (
        <div className="px-6 py-4 border-b border-gray-100/50">
          <div className="flex items-center gap-3">
            {Icon && (
              <div className="p-2 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl">
                <Icon size={20} className="text-blue-600" />
              </div>
            )}
            <div>
              {title && <h3 className="font-semibold text-gray-900">{title}</h3>}
              {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
            </div>
          </div>
        </div>
      )}
      <div className="p-6">{children}</div>
    </div>
  )
}

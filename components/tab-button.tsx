"use client"

import type { LucideIcon } from "lucide-react"

interface TabButtonProps {
  id: string
  label: string
  active: boolean
  onClick: (id: string) => void
  disabled?: boolean
  icon?: LucideIcon
  count?: number
}

export function TabButton({ id, label, active, onClick, disabled = false, icon: Icon, count }: TabButtonProps) {
  return (
      <button
          onClick={() => !disabled && onClick(id)}
          disabled={disabled}
          className={`relative px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-3 border
      ${
              active
                  ? "bg-blue-600 text-white border-blue-700 shadow-lg shadow-blue-500/20"
                  : disabled
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200"
                      : "bg-white/60 backdrop-blur-sm text-gray-800 hover:bg-white border-gray-200/80 hover:shadow-md"
          }`}
      >
        {Icon && (
            <Icon
                size={20}
                className={`${active ? "text-white" : disabled ? "text-gray-400" : "text-blue-600"} transition-colors`}
            />
        )}
        <span>{label}</span>
        {count !== undefined && count > 0 && (
            <span
                className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                    active ? "bg-white/20 text-white" : "bg-blue-100 text-blue-600"
                }`}
            >
          {count}
        </span>
        )}
      </button>
  )
}
'use client'

import { AlertTriangle, AlertCircle, Info } from 'lucide-react'

interface ThreatBadgeProps {
  level: 'critical' | 'high' | 'moderate' | 'low'
}

export default function ThreatBadge({ level }: ThreatBadgeProps) {
  const config = {
    critical: {
      bg: 'bg-red-500/20',
      border: 'border-red-500/50',
      text: 'text-red-400',
      icon: AlertTriangle,
      label: 'CRITICAL',
      pulse: true,
    },
    high: {
      bg: 'bg-orange-500/20',
      border: 'border-orange-500/50',
      text: 'text-orange-400',
      icon: AlertTriangle,
      label: 'HIGH',
      pulse: false,
    },
    moderate: {
      bg: 'bg-amber-500/20',
      border: 'border-amber-500/50',
      text: 'text-amber-400',
      icon: AlertCircle,
      label: 'MODERATE',
      pulse: false,
    },
    low: {
      bg: 'bg-green-500/20',
      border: 'border-green-500/50',
      text: 'text-green-400',
      icon: Info,
      label: 'LOW',
      pulse: false,
    },
  }

  const { bg, border, text, icon: Icon, label, pulse } = config[level]

  return (
    <div
      className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${bg} ${border} ${pulse ? 'animate-pulse' : ''}`}
    >
      <Icon className={`w-4 h-4 ${text}`} />
      <span className={`text-xs font-bold ${text}`}>{label}</span>
    </div>
  )
}

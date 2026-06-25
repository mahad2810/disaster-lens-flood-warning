'use client'

import { AlertTriangle, MapPin } from 'lucide-react'

interface Zone {
  name?: string
  lat: number
  lon: number
  elevation_m: number
  risk_prob: number
}

interface DangerZonesListProps {
  zones: Zone[]
}

export default function DangerZonesList({ zones }: DangerZonesListProps) {
  const getStatus = (risk: number) => {
    if (risk >= 45) return 'critical'
    if (risk >= 15) return 'high'
    if (risk >= 5) return 'moderate'
    return 'low'
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical':
        return 'bg-red-500/20 border-red-500/30 text-red-400'
      case 'high':
        return 'bg-orange-500/20 border-orange-500/30 text-orange-400'
      case 'moderate':
        return 'bg-amber-500/20 border-amber-500/30 text-amber-400'
      case 'low':
      default:
        return 'bg-green-500/20 border-green-500/30 text-green-400'
    }
  }

  const getRiskHex = (risk: number) => {
    if (risk >= 45) return '#ef4444' // red
    if (risk >= 15) return '#f97316' // orange
    if (risk >= 5) return '#eab308'  // amber
    return '#22c55e'                 // green
  }

  return (
    <div className="space-y-2">
      {zones.map((zone) => {
        const riskPct = zone.risk_prob * 100
        const status = getStatus(riskPct)
        
        const displayName = zone.name || `${zone.lat.toFixed(3)}, ${zone.lon.toFixed(3)}`

        return (
          <div
            key={`${zone.lat}-${zone.lon}`}
            className="bg-white/5 border border-white/10 rounded-lg p-3 hover:bg-white/10 transition-colors duration-200 group cursor-pointer"
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors flex items-center gap-1 truncate max-w-[200px]">
                  <MapPin className="w-3 h-3 flex-shrink-0 text-muted-foreground" />
                  <span className="truncate" title={displayName}>{displayName}</span>
                </h4>
                <div className="flex items-center gap-1 mt-1">
                  <p className="text-xs text-muted-foreground">
                    Elevation: {zone.elevation_m}m
                  </p>
                </div>
              </div>
              <span
                className={`px-2 py-1 rounded text-xs font-bold border ${getStatusColor(status)}`}
              >
                {riskPct.toFixed(1)}%
              </span>
            </div>

            {/* Risk Bar */}
            <div className="relative h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${riskPct}%`,
                  background: getRiskHex(riskPct),
                }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}

'use client'

import { useEffect, useRef } from 'react'
import { X, AlertCircle, Droplet, Gauge } from 'lucide-react'
import RiskSlider from './risk-slider'
import DangerZonesList from './danger-zones-list'
import ThreatBadge from './threat-badge'

interface MobileBottomSheetProps {
  isOpen: boolean
  onClose: () => void
  topZones: any[]
  rainfallAmount: number
  setRainfallAmount: (value: number) => void
  soilMoisture: number
  setSoilMoisture: (value: number) => void
  isLoading: boolean
}

export default function MobileBottomSheet({
  isOpen,
  onClose,
  topZones,
  rainfallAmount,
  setRainfallAmount,
  soilMoisture,
  setSoilMoisture,
  isLoading
}: MobileBottomSheetProps) {
  const sheetRef = useRef<HTMLDivElement>(null)
  
  const maxRisk = topZones.length > 0 ? topZones[0].risk_prob * 100 : 0;
  const threatLevel =
    maxRisk > 45 ? 'critical' : maxRisk > 15 ? 'high' : maxRisk > 5 ? 'moderate' : 'low'

  // Handle swipe down to close
  useEffect(() => {
    if (!isOpen || !sheetRef.current) return

    let startY = 0
    let currentY = 0

    const handleTouchStart = (e: TouchEvent) => {
      startY = e.touches[0].clientY
    }

    const handleTouchMove = (e: TouchEvent) => {
      currentY = e.touches[0].clientY
      const diff = currentY - startY

      if (diff > 100 && diff > startY * 0.1) {
        onClose()
      }
    }

    const sheet = sheetRef.current
    sheet.addEventListener('touchstart', handleTouchStart)
    sheet.addEventListener('touchmove', handleTouchMove)

    return () => {
      sheet.removeEventListener('touchstart', handleTouchStart)
      sheet.removeEventListener('touchmove', handleTouchMove)
    }
  }, [isOpen, onClose])

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose()
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose])

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-200"
          onClick={onClose}
        />
      )}

      {/* Bottom Sheet */}
      <div
        ref={sheetRef}
        className={`fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-t from-card/95 to-card/80 backdrop-blur-xl border-t border-white/10 rounded-t-3xl transition-all duration-300 ease-out transform ${
          isOpen ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        {/* Handle bar */}
        <div className="flex justify-center pt-3">
          <div className="w-12 h-1 bg-white/20 rounded-full" />
        </div>

        {/* Content */}
        <div className="max-h-[85vh] overflow-y-auto p-6 pb-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center border border-primary/30">
                <AlertCircle className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-foreground">DisasterLens</h2>
                <p className="text-xs text-muted-foreground">Flood Risk Monitor</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>

          {/* Status */}
          <div className="mb-6">
            <ThreatBadge level={threatLevel} />
          </div>

          {/* Controls */}
          <div className="space-y-6">
            {/* Risk Threshold Removed for cleaner UI */}

            {/* Rainfall Amount */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Droplet className="w-4 h-4 text-primary" />
                <label className="text-sm font-semibold text-foreground">Rainfall</label>
              </div>
              <RiskSlider
                value={rainfallAmount}
                onChange={setRainfallAmount}
                label="mm"
                max={200}
              />
              <p className="text-xs text-muted-foreground">
                Predicted rainfall: {rainfallAmount}mm in next 72h
              </p>
            </div>

            {/* Soil Moisture */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Gauge className="w-4 h-4 text-primary" />
                <label className="text-sm font-semibold text-foreground">Soil Moisture</label>
              </div>
              <RiskSlider value={soilMoisture} onChange={setSoilMoisture} label="%" />
              <p className="text-xs text-muted-foreground">
                Soil saturation level: {soilMoisture}%
              </p>
            </div>

            {/* Divider */}
            <div className="h-px bg-white/10" />

            {/* Danger Zones */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                Critical Zones
              </h3>
              {isLoading ? <p className="text-xs text-muted-foreground">Loading...</p> : <DangerZonesList zones={topZones} />}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                <p className="text-xs text-muted-foreground">Areas at Risk</p>
                <p className="text-lg font-bold text-primary">847</p>
              </div>
              <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                <p className="text-xs text-muted-foreground">Residents Affected</p>
                <p className="text-lg font-bold text-primary">26.7K</p>
              </div>
            </div>

            {/* Footer */}
            <div className="text-center py-3 border-t border-white/10">
              <p className="text-xs text-muted-foreground">
                Data updated 2 mins ago
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

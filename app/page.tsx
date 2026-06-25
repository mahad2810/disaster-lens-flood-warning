'use client'

import { useState, useEffect } from 'react'
import DisasterLensMap from '@/components/disaster-lens/disaster-lens-map'
import ControlPanel from '@/components/disaster-lens/control-panel'
import MobileBottomSheet from '@/components/disaster-lens/mobile-bottom-sheet'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000'

export default function Home() {
  const [showMobilePanel, setShowMobilePanel] = useState(false)
  const [rainfallAmount, setRainfallAmount] = useState(0) // 6hr forecast
  const [soilMoisture, setSoilMoisture] = useState(0) // 48hr antecedent
  
  const [mapGrid, setMapGrid] = useState<number[][]>([])
  const [topZones, setTopZones] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // 1. Fetch Live Weather on Load and every 5 minutes
  useEffect(() => {
    const fetchLiveWeather = () => {
      fetch(`${API_URL}/api/weather/live`)
        .then(res => res.json())
        .then(data => {
          if (data.success || data.forecast_6h_mm !== undefined) {
            setRainfallAmount(data.forecast_6h_mm)
            setSoilMoisture(data.antecedent_48h_mm)
          }
        })
        .catch(err => console.error("Weather API error", err))
    }

    fetchLiveWeather()
    const interval = setInterval(fetchLiveWeather, 5 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  // 2. Fetch Map Forecast when sliders change
  useEffect(() => {
    setIsLoading(true)
    const timer = setTimeout(() => {
      fetch(`${API_URL}/api/forecast`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rain_fc_6h: rainfallAmount,
          rain_ant_48h: soilMoisture
        })
      })
      .then(res => res.json())
      .then(data => {
        setMapGrid(data.map_grid || [])
        setTopZones(data.top_10_zones || [])
        setIsLoading(false)
      })
      .catch(err => {
        console.error("Forecast API error", err)
        setIsLoading(false)
      })
    }, 500) // 500ms debounce

    return () => clearTimeout(timer)
  }, [rainfallAmount, soilMoisture])

  return (
    <main className="relative w-full h-screen overflow-hidden bg-background">
      {/* WebGL Map - Full bleed */}
      <DisasterLensMap 
        mapGrid={mapGrid}
        topZones={topZones}
        rainfallAmount={rainfallAmount}
        soilMoisture={soilMoisture}
        onToggleMobilePanel={() => setShowMobilePanel(!showMobilePanel)}
        isLoading={isLoading}
      />

      {/* Desktop Control Panel */}
      <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-96 z-40">
        <ControlPanel
          topZones={topZones}
          rainfallAmount={rainfallAmount}
          setRainfallAmount={setRainfallAmount}
          soilMoisture={soilMoisture}
          setSoilMoisture={setSoilMoisture}
          isLoading={isLoading}
        />
      </div>

      {/* Mobile Bottom Sheet */}
      <div className="lg:hidden">
        <MobileBottomSheet
          isOpen={showMobilePanel}
          onClose={() => setShowMobilePanel(false)}
          topZones={topZones}
          rainfallAmount={rainfallAmount}
          setRainfallAmount={setRainfallAmount}
          soilMoisture={soilMoisture}
          setSoilMoisture={setSoilMoisture}
          isLoading={isLoading}
        />
      </div>
    </main>
  )
}

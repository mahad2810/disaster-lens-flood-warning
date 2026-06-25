'use client'

import { useState } from 'react'
import DeckGL from '@deck.gl/react'
import { ScatterplotLayer, IconLayer } from '@deck.gl/layers'
import { Map } from 'react-map-gl/maplibre'
import { AlertTriangle, Menu, Loader2 } from 'lucide-react'
import 'maplibre-gl/dist/maplibre-gl.css'

interface DisasterLensMapProps {
  mapGrid: number[][]
  topZones: any[]
  rainfallAmount: number
  soilMoisture: number
  onToggleMobilePanel: () => void
  isLoading: boolean
}

export default function DisasterLensMap({
  mapGrid,
  topZones,
  rainfallAmount,
  soilMoisture,
  onToggleMobilePanel,
  isLoading
}: DisasterLensMapProps) {
  const [viewState, setViewState] = useState({
    longitude: 78.4867,
    latitude: 17.3850,
    zoom: 10.5,
    pitch: 45,
    bearing: 0,
  })

  // Determine highest risk to show header color
  const maxRisk = topZones.length > 0 ? topZones[0].risk_prob * 100 : 0

  const layers = [
    new ScatterplotLayer({
      id: 'flood-pixels',
      data: mapGrid,
      getPosition: (d: number[]) => [d[0], d[1]],
      getRadius: 30,
      getFillColor: (d: number[]) => {
        const risk = d[2]
        if (risk >= 0.45) return [239, 68, 68, 200] // red
        if (risk >= 0.15) return [251, 146, 60, 180] // orange
        return [59, 130, 246, 20] // blue / safe
      },
      pickable: true,
      updateTriggers: {
        getFillColor: [mapGrid]
      }
    }),
    new ScatterplotLayer({
      id: 'top-zones-marker',
      data: topZones,
      getPosition: (d: any) => [d.lon, d.lat],
      getRadius: 150,
      getFillColor: [255, 255, 255, 255],
      pickable: true,
    })
  ]

  return (
    <div className="relative w-full h-full bg-slate-950">
      <DeckGL
        initialViewState={viewState}
        controller={true}
        layers={layers}
        onViewStateChange={(e) => setViewState(e.viewState)}
        getTooltip={({object}) => object && {
          html: Array.isArray(object) 
            ? `<b>Risk:</b> ${(object[2]*100).toFixed(1)}%` 
            : `<b>Risk:</b> ${(object.risk_prob*100).toFixed(1)}%<br/><b>Elev:</b> ${object.elevation_m}m`,
          style: {backgroundColor: 'steelblue', color: 'white'}
        }}
      >
        {/* Base Map using CARTO Dark Matter (No API Key Required) */}
        <Map mapStyle="https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json" />
      </DeckGL>

      {/* Mobile Menu Button */}
      <button
        onClick={onToggleMobilePanel}
        className="lg:hidden absolute bottom-6 left-6 z-50 bg-black/80 backdrop-blur-md hover:bg-black text-white p-3 rounded-lg border border-white/20 shadow-lg"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Status Badge */}
      <div className="absolute top-6 left-6 z-30 flex items-center gap-3 bg-black/60 backdrop-blur-md px-4 py-3 rounded-lg border border-white/10 shadow-xl">
        {isLoading ? (
          <Loader2 className="w-6 h-6 text-blue-400 animate-spin" />
        ) : (
          <AlertTriangle className={`w-6 h-6 ${maxRisk > 45 ? 'text-red-500' : maxRisk > 15 ? 'text-orange-500' : 'text-green-500'}`} />
        )}
        <div>
          <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">City Threat Level</p>
          <p className="text-sm font-bold text-white">
            {isLoading ? 'CALCULATING...' : maxRisk > 45 ? 'CRITICAL' : maxRisk > 15 ? 'ELEVATED' : 'NOMINAL'}
          </p>
        </div>
      </div>
    </div>
  )
}

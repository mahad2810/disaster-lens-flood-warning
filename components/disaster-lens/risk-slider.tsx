'use client'

import { useCallback, useMemo } from 'react'

interface RiskSliderProps {
  value: number
  onChange: (value: number) => void
  label?: string
  min?: number
  max?: number
}

export default function RiskSlider({
  value,
  onChange,
  label = '%',
  min = 0,
  max = 100,
}: RiskSliderProps) {
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange(Number(e.target.value))
    },
    [onChange]
  )

  const percentage = useMemo(() => {
    return ((value - min) / (max - min)) * 100
  }, [value, min, max])

  const getColor = useCallback(() => {
    if (value > 70) return 'from-red-500 to-red-600'
    if (value > 50) return 'from-orange-500 to-orange-600'
    if (value > 30) return 'from-amber-500 to-amber-600'
    return 'from-green-500 to-green-600'
  }, [value])

  return (
    <div className="space-y-2">
      <div className="relative">
        {/* Background track */}
        <div className="absolute top-1/2 -translate-y-1/2 w-full h-2 bg-white/10 rounded-full border border-white/5" />
        
        {/* Filled track */}
        <div
          className={`absolute top-1/2 -translate-y-1/2 h-2 bg-gradient-to-r ${getColor()} rounded-full transition-all duration-150 shadow-lg shadow-primary/30`}
          style={{ width: `${percentage}%` }}
        />

        {/* Slider input */}
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={handleChange}
          className="relative w-full h-2 bg-transparent rounded-full appearance-none cursor-pointer slider-thumb z-10"
          style={{
            WebkitAppearance: 'none',
          }}
        />
      </div>

      {/* Value display */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-mono text-muted-foreground">{min}</span>
        <span className="px-3 py-1 bg-primary/20 rounded-md border border-primary/30 text-sm font-bold text-primary">
          {value}{label}
        </span>
        <span className="text-sm font-mono text-muted-foreground">{max}</span>
      </div>

      <style jsx>{`
        input[type='range']::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, rgb(61, 213, 243), rgb(6, 182, 212));
          border: 2px solid white;
          cursor: pointer;
          box-shadow: 0 0 12px rgba(61, 213, 243, 0.5);
          transition: all 0.2s ease;
        }

        input[type='range']::-webkit-slider-thumb:hover {
          transform: scale(1.15);
          box-shadow: 0 0 20px rgba(61, 213, 243, 0.7);
        }

        input[type='range']::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, rgb(61, 213, 243), rgb(6, 182, 212));
          border: 2px solid white;
          cursor: pointer;
          box-shadow: 0 0 12px rgba(61, 213, 243, 0.5);
          transition: all 0.2s ease;
        }

        input[type='range']::-moz-range-thumb:hover {
          transform: scale(1.15);
          box-shadow: 0 0 20px rgba(61, 213, 243, 0.7);
        }
      `}</style>
    </div>
  )
}

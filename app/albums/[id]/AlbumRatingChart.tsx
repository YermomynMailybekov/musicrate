"use client"

import { useMemo, useState } from "react"

type Props = { buckets: number[] }

// Simple SVG line/area chart for 11 buckets (0..10). No external libs.
export default function AlbumRatingChart({ buckets }: Props) {
  const [hover, setHover] = useState<{ idx: number; x: number; y: number } | null>(null)

  const max = Math.max(...buckets, 1)

  const points = useMemo(() => {
    const w = 440
    const h = 120
    const step = w / (buckets.length - 1)
    return buckets.map((v, i) => {
      const x = Math.round(i * step)
      const y = Math.round(h - (v / max) * h)
      return { x, y, v }
    })
  }, [buckets])

  const pathD = useMemo(() => {
    if (!points.length) return ""
    return points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ")
  }, [points])

  const areaD = useMemo(() => {
    if (!points.length) return ""
    const w = 440
    const h = 120
    return `${points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ")} L ${w} ${h} L 0 ${h} Z`
  }, [points])

  return (
    <div className="mt-4">
      <svg viewBox={`0 0 440 140`} width="100%" height={140} className="overflow-visible">
        <defs>
          <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        <path d={areaD} fill="url(#g)" />
        <path d={pathD} fill="none" stroke="#ffffff" strokeOpacity={0.9} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />

        {points.map((p, i) => (
          <g key={i} transform={`translate(${p.x}, ${p.y})`}>
            <circle
              r={4}
              fill={hover?.idx === i ? "#fff" : "#fff"}
              opacity={hover?.idx === i ? 1 : 0.9}
              onMouseEnter={(e) => setHover({ idx: i, x: e.clientX, y: e.clientY })}
              onMouseLeave={() => setHover(null)}
            />
          </g>
        ))}

        {/* x-axis labels */}
        {points.map((p, i) => (
          <text key={`t-${i}`} x={p.x} y={138} textAnchor="middle" fontSize={10} fill="#ffffff" opacity={0.6}>{i}</text>
        ))}
      </svg>

      {hover && (
        <div style={{ position: "relative" }}>
          <div className="absolute -mt-10 text-xs text-white/90 px-2 py-1 bg-black/60 rounded">
            {hover.idx}: {buckets[hover.idx]} votes
          </div>
        </div>
      )}
    </div>
  )
}

"use client"

import { useMemo } from "react"
import { NeuralNode } from "@/lib/romi-data"
import { Sparkles } from "lucide-react"

interface NeuralCanopyProps {
  nodes: NeuralNode[]
  highlightedNodeIds: string[]
  selectedNodeId: string | null
  onSelectNode: (node: NeuralNode) => void
  sosMode?: boolean
}

export function NeuralCanopy({
  nodes,
  highlightedNodeIds,
  selectedNodeId,
  onSelectNode,
  sosMode = false,
}: NeuralCanopyProps) {
  const nodeMap = useMemo(() => {
    const map = new Map<string, NeuralNode>()
    nodes.forEach((n) => map.set(n.id, n))
    return map
  }, [nodes])

  // Build unique edges between connected nodes
  const edges = useMemo(() => {
    const seen = new Set<string>()
    const result: { from: NeuralNode; to: NeuralNode; id: string }[] = []
    for (const node of nodes) {
      for (const targetId of node.connections) {
        const target = nodeMap.get(targetId)
        if (!target) continue
        const key = [node.id, target.id].sort().join("--")
        if (!seen.has(key)) {
          seen.add(key)
          result.push({ from: node, to: target, id: key })
        }
      }
    }
    return result
  }, [nodes, nodeMap])

  // Decorative organic root/trunk filaments rising into the canopy
  const trunkFilaments = [
    "M 50 96 C 49 85, 50 76, 50 66",
    "M 45 96 C 46 84, 48 75, 50 66",
    "M 55 96 C 54 84, 52 75, 50 66",
    "M 41 97 C 44 86, 42 72, 32 48",
    "M 59 97 C 56 86, 58 72, 68 47",
    "M 50 66 C 46 56, 44 45, 42 34",
    "M 50 66 C 54 56, 57 44, 59 32",
  ]

  return (
    <div className="relative w-full h-[520px] sm:h-[580px] rounded-3xl overflow-hidden border border-sky-400/20 bg-gradient-to-b from-[#040917] via-[#07142b] to-[#030712] shadow-[0_0_80px_rgba(56,189,248,0.12)]">
      {/* Ambient bioluminescent canopy glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 52% at 50% 38%, rgba(56,189,248,0.18) 0%, rgba(37,99,235,0.08) 45%, transparent 75%)",
        }}
      />

      {/* Header overlay */}
      <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/70 border border-sky-400/25 backdrop-blur-md text-xs text-sky-200">
          <Sparkles className="w-3.5 h-3.5 text-sky-400" />
          <span>Copa Neuronal Viva · {nodes.length} nodos</span>
        </div>
        <div className="hidden sm:flex items-center gap-3 px-3 py-1.5 rounded-full bg-slate-950/70 border border-sky-400/15 backdrop-blur-md text-[11px] text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
            Iluminado por la voz
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            Disponible S.O.S.
          </span>
        </div>
      </div>

      {/* Interactive SVG Neural Tree */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-full select-none"
      >
        <defs>
          <filter id="neuralGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="trunkGrad" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.08" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.7" />
          </linearGradient>
        </defs>

        {/* Subtle canopy silhouette */}
        <ellipse
          cx="50"
          cy="36"
          rx="40"
          ry="26"
          fill="rgba(56,189,248,0.035)"
          stroke="rgba(125,211,252,0.09)"
          strokeWidth="0.25"
          strokeDasharray="1 1.5"
        />

        {/* Trunk / roots rising into the neural crown */}
        {trunkFilaments.map((d, idx) => (
          <path
            key={idx}
            d={d}
            fill="none"
            stroke="url(#trunkGrad)"
            strokeWidth={idx === 0 ? "0.65" : "0.3"}
            strokeLinecap="round"
            opacity={0.75}
          />
        ))}

        {/* Synaptic connections between nodes */}
        {edges.map(({ from, to, id }) => {
          const isActive =
            highlightedNodeIds.includes(from.id) ||
            highlightedNodeIds.includes(to.id) ||
            selectedNodeId === from.id ||
            selectedNodeId === to.id

          const midX = (from.x + to.x) / 2
          const midY = (from.y + to.y) / 2 - 3.5
          const pathD = `M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`

          return (
            <g key={id}>
              <path
                d={pathD}
                fill="none"
                stroke={isActive ? "#38bdf8" : "#60a5fa"}
                strokeWidth={isActive ? "0.55" : "0.22"}
                strokeOpacity={isActive ? 0.85 : 0.24}
                filter={isActive ? "url(#neuralGlow)" : undefined}
                className="transition-all duration-500"
              />
              {isActive && (
                <circle r="0.65" fill="#e0f2fe" filter="url(#neuralGlow)">
                  <animateMotion dur="2.6s" repeatCount="indefinite" path={pathD} />
                </circle>
              )}
            </g>
          )
        })}

        {/* Neural Nodes (People) */}
        {nodes.map((node) => {
          const isHighlighted = highlightedNodeIds.includes(node.id)
          const isSelected = selectedNodeId === node.id
          const isSosLit = sosMode && node.availableForSos
          const lit = isHighlighted || isSelected || isSosLit
          const radius = node.layer === "trunk" ? 2.5 : lit ? 2.2 : 1.55

          return (
            <g
              key={node.id}
              onClick={() => onSelectNode(node)}
              className="cursor-pointer group"
            >
              {/* Expanding bioluminescent pulse ring */}
              {lit && (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={radius + 2.4}
                  fill="none"
                  stroke={node.availableForSos && sosMode ? "#34d399" : "#38bdf8"}
                  strokeWidth="0.35"
                  opacity="0.65"
                >
                  <animate
                    attributeName="r"
                    values={`${radius + 0.8};${radius + 3.8};${radius + 0.8}`}
                    dur="2.4s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.8;0.1;0.8"
                    dur="2.4s"
                    repeatCount="indefinite"
                  />
                </circle>
              )}

              {/* Soft outer halo */}
              <circle
                cx={node.x}
                cy={node.y}
                r={lit ? radius + 1.5 : radius + 0.8}
                fill={node.availableForSos ? "rgba(52,211,153,0.18)" : "rgba(56,189,248,0.16)"}
              />

              {/* Core illuminated synapse */}
              <circle
                cx={node.x}
                cy={node.y}
                r={radius}
                fill={lit ? "#e0f2fe" : node.color}
                stroke={node.availableForSos ? "#34d399" : "#7dd3fc"}
                strokeWidth={isSelected ? "0.7" : "0.35"}
                filter="url(#neuralGlow)"
                className="transition-all duration-300"
              />

              {/* Node label */}
              <text
                x={node.x}
                y={node.y + radius + 3.2}
                textAnchor="middle"
                fill={lit ? "#f0f9ff" : "#94a3b8"}
                fontSize={lit ? "2.45" : "2.05"}
                fontWeight={lit ? "600" : "400"}
                className="pointer-events-none transition-all duration-300"
              >
                {node.name.split(" ")[0]}
              </text>
              {lit && (
                <text
                  x={node.x}
                  y={node.y + radius + 5.6}
                  textAnchor="middle"
                  fill="#7dd3fc"
                  fontSize="1.6"
                  className="pointer-events-none"
                >
                  {node.discipline.split("&")[0].trim()}
                </text>
              )}
            </g>
          )
        })}
      </svg>

      {/* Bottom hint */}
      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-sky-200/70 pointer-events-none">
        <span>Haz clic en cualquier nodo para explorar de forma autónoma</span>
        <span className="hidden sm:inline">Las sinapsis se iluminan al conversar</span>
      </div>
    </div>
  )
}

"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import MapboxMap from "./mapbox-map"
import { NEURAL_NODES } from "@/lib/romi-data"
import { ArrowLeft, Sparkles, MapPin, Search, CheckCircle2 } from "lucide-react"

const COMMUNES = ["Todas", "Providencia", "Las Condes", "Ñuñoa", "Vitacura"] as const

export default function RomiMapPage() {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(NEURAL_NODES[0].id)
  const [communeFilter, setCommuneFilter] = useState<string>("Todas")
  const [searchTerm, setSearchTerm] = useState("")
  const [onlySos, setOnlySos] = useState(false)

  const filteredNodes = useMemo(() => {
    const q = searchTerm.trim().toLowerCase()
    return NEURAL_NODES.filter((node) => {
      if (communeFilter !== "Todas" && node.commune !== communeFilter) return false
      if (onlySos && !node.availableForSos) return false
      if (!q) return true
      return (
        node.name.toLowerCase().includes(q) ||
        node.discipline.toLowerCase().includes(q) ||
        node.address.toLowerCase().includes(q) ||
        node.commune.toLowerCase().includes(q)
      )
    })
  }, [communeFilter, searchTerm, onlySos])

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-sky-400/15 bg-[#030712]/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 group">
            <ArrowLeft className="w-4 h-4 text-sky-400 group-hover:-translate-x-0.5 transition" />
            <div className="w-8 h-8 rounded-xl bg-sky-500/15 border border-sky-400/35 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-sky-300" />
            </div>
            <div>
              <span className="font-semibold text-white text-sm sm:text-base">
                Red Neuronal · Romi
              </span>
              <p className="text-[11px] text-sky-300/75 hidden sm:block">
                Mapa de nodos en Santiago Oriente
              </p>
            </div>
          </Link>

          <Link
            href="/"
            className="px-3.5 py-2 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/35 text-xs font-medium text-sky-100 transition"
          >
            Volver a la Copa Neuronal
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-white">
            Mapa de la Red · Santiago Oriente
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Explora los nodos de la red en Las Condes, Providencia, Ñuñoa y Vitacura.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="p-4 rounded-2xl bg-[#061021]/90 border border-sky-400/20 flex flex-col md:flex-row items-stretch md:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por nombre, disciplina o dirección..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900/90 border border-sky-400/20 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {COMMUNES.map((c) => (
              <button
                key={c}
                onClick={() => setCommuneFilter(c)}
                className={`px-3 py-1.5 rounded-xl text-xs border transition ${
                  communeFilter === c
                    ? "bg-sky-500/25 border-sky-400 text-sky-100"
                    : "bg-slate-900/70 border-slate-800 text-slate-300 hover:border-sky-400/35"
                }`}
              >
                {c}
              </button>
            ))}

            <button
              onClick={() => setOnlySos(!onlySos)}
              className={`px-3 py-1.5 rounded-xl text-xs border transition inline-flex items-center gap-1.5 ${
                onlySos
                  ? "bg-emerald-500/20 border-emerald-400 text-emerald-200"
                  : "bg-slate-900/70 border-slate-800 text-slate-300 hover:border-emerald-400/35"
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              S.O.S.
            </button>
          </div>
        </div>

        {/* Map + List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 h-[560px] rounded-3xl border border-sky-400/25 overflow-hidden shadow-[0_0_60px_rgba(56,189,248,0.1)]">
            <MapboxMap
              nodes={filteredNodes}
              selectedNodeId={selectedNodeId}
              onNodeSelect={setSelectedNodeId}
            />
          </div>

          <div className="lg:col-span-4 space-y-3 max-h-[560px] overflow-y-auto pr-1">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-sm font-semibold text-sky-200">
                Nodos en el mapa ({filteredNodes.length})
              </h2>
              <span className="text-[11px] text-slate-400">Haz clic para enfocar</span>
            </div>

            {filteredNodes.map((node) => {
              const isSelected = selectedNodeId === node.id
              return (
                <button
                  key={node.id}
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all ${
                    isSelected
                      ? "bg-sky-500/15 border-sky-400 shadow-[0_0_24px_rgba(56,189,248,0.18)]"
                      : "bg-[#061021]/80 border-sky-400/15 hover:border-sky-400/40"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-white text-sm">{node.name}</span>
                    {node.availableForSos && (
                      <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        S.O.S.
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-sky-300 mt-0.5">{node.discipline}</p>
                  <p className="text-xs text-slate-400 mt-2 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    <span>{node.address}</span>
                  </p>
                </button>
              )
            })}
          </div>
        </div>
      </main>
    </div>
  )
}

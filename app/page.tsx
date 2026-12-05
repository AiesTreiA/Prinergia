"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { NEURAL_NODES, NeuralNode } from "@/lib/romi-data"
import { NeuralCanopy } from "@/components/romi/neural-canopy"
import { VoiceCompanion } from "@/components/romi/voice-companion"
import { SosModal } from "@/components/romi/sos-modal"
import {
  Sparkles,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Users,
  Search,
  CheckCircle2,
  Compass,
} from "lucide-react"

export default function RomiNeuralNetworkPage() {
  const [highlightedNodeIds, setHighlightedNodeIds] = useState<string[]>(["romi"])
  const [selectedNode, setSelectedNode] = useState<NeuralNode>(NEURAL_NODES[0])
  const [sosOpen, setSosOpen] = useState(false)
  const [sosKeyword, setSosKeyword] = useState("")
  const [externalPrompt, setExternalPrompt] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [onlySosAvailable, setOnlySosAvailable] = useState(false)

  const filteredNodes = useMemo(() => {
    const q = searchTerm.trim().toLowerCase()
    return NEURAL_NODES.filter((node) => {
      if (onlySosAvailable && !node.availableForSos) return false
      if (!q) return true
      return (
        node.name.toLowerCase().includes(q) ||
        node.discipline.toLowerCase().includes(q) ||
        node.role.toLowerCase().includes(q) ||
        node.tags.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [searchTerm, onlySosAvailable])

  const handleOpenSos = (keyword = "") => {
    setSosKeyword(keyword)
    setSosOpen(true)
  }

  const handleSelectNode = (node: NeuralNode) => {
    setSelectedNode(node)
    setHighlightedNodeIds((prev) => (prev.includes(node.id) ? prev : [...prev, node.id]))
  }

  const sosCount = NEURAL_NODES.filter((n) => n.availableForSos).length

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 selection:bg-sky-500/30">
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-sky-400/15 bg-[#030712]/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-sky-500/15 border border-sky-400/35 flex items-center justify-center shadow-[0_0_20px_rgba(56,189,248,0.25)]">
              <Sparkles className="w-4 h-4 text-sky-300" />
            </div>
            <div>
              <span className="font-semibold tracking-tight text-white text-sm sm:text-base">
                {process.env.NEXT_PUBLIC_APP_NAME || "Red Neuronal · Romi"}
              </span>
              <p className="text-[11px] text-sky-300/75 hidden sm:block">
                Conexiones vivas · Voz guía · Contención humana
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="#explorar-nodos"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs text-slate-300 hover:text-white hover:bg-white/5 transition"
            >
              <Compass className="w-3.5 h-3.5 text-sky-400" />
              Explorar nodos
            </a>
            <Link
              href="/map"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs text-slate-300 hover:text-white hover:bg-white/5 transition"
            >
              <MapPin className="w-3.5 h-3.5 text-sky-400" />
              Mapa
            </Link>
            <button
              onClick={() => handleOpenSos("")}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-xs font-medium text-emerald-100 shadow-[0_0_24px_rgba(52,211,153,0.18)] transition"
            >
              <HeartHandshake className="w-4 h-4 text-emerald-300" />
              <span>Espacio S.O.S.</span>
              <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-full bg-emerald-400/20 text-[10px] text-emerald-200">
                {sosCount} en línea
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Hero: Neural Tree Canopy + Voice Companion */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
        <div className="max-w-3xl space-y-2">
          <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white">
            Una copa neuronal que se ilumina contigo
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Conversa con la voz guía para descubrir qué nodos de la red resuenan con lo que necesitas hoy,
            explora cada persona de forma autónoma o entra al{" "}
            <button
              onClick={() => handleOpenSos("")}
              className="text-emerald-300 underline decoration-emerald-400/40 underline-offset-4 hover:text-emerald-200"
            >
              Espacio S.O.S.
            </button>{" "}
            si necesitas contención inmediata.
          </p>
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-7">
            <NeuralCanopy
              nodes={NEURAL_NODES}
              highlightedNodeIds={highlightedNodeIds}
              selectedNodeId={selectedNode?.id ?? null}
              onSelectNode={handleSelectNode}
              sosMode={sosOpen}
            />
          </div>

          <div className="lg:col-span-5">
            <VoiceCompanion
              onHighlightNodes={(ids) => {
                setHighlightedNodeIds(ids)
                const first = NEURAL_NODES.find((n) => n.id === ids[0])
                if (first) setSelectedNode(first)
              }}
              onOpenSos={handleOpenSos}
              externalPrompt={externalPrompt}
              onExternalPromptHandled={() => setExternalPrompt(null)}
            />
          </div>
        </section>

        {/* Active / Selected Node Spotlight */}
        {selectedNode && (
          <section className="p-5 sm:p-6 rounded-3xl border border-sky-400/25 bg-gradient-to-r from-[#07152c] via-[#081934] to-[#061124] shadow-[0_0_50px_rgba(56,189,248,0.08)]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs bg-sky-500/20 border border-sky-400/35 text-sky-200">
                    Nodo iluminado
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-sky-400" />
                    {selectedNode.city}
                  </span>
                  {selectedNode.availableForSos && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      {selectedNode.sosStatusText || "Disponible S.O.S."}
                    </span>
                  )}
                </div>

                <h2 className="text-xl sm:text-2xl font-semibold text-white">
                  {selectedNode.name}{" "}
                  <span className="text-sky-300 font-normal text-base">· {selectedNode.role}</span>
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">{selectedNode.bio}</p>
                <p className="text-xs text-sky-200/80">
                  <strong className="text-sky-200">Enfoque:</strong> {selectedNode.approach}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {selectedNode.sessionFormats.map((fmt) => (
                    <span
                      key={fmt}
                      className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300"
                    >
                      {fmt}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
                <button
                  onClick={() =>
                    setExternalPrompt(
                      `Cuéntame un poco más sobre cómo me podría ayudar ${selectedNode.name} (${selectedNode.discipline}).`
                    )
                  }
                  className="px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-medium text-xs transition flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Preguntar a la voz sobre {selectedNode.name.split(" ")[0]}
                </button>
                {selectedNode.availableForSos && (
                  <button
                    onClick={() => handleOpenSos("")}
                    className="px-4 py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-100 font-medium text-xs transition flex items-center justify-center gap-2"
                  >
                    <HeartHandshake className="w-4 h-4" />
                    Conversar unos minutos (S.O.S.)
                  </button>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Autonomous Node Explorer */}
        <section id="explorar-nodos" className="space-y-4 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-sky-400" />
              <h2 className="text-lg font-semibold text-white">
                Explorar cada nodo de forma autónoma
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Buscar por nombre, tema o disciplina..."
                  className="pl-8 pr-3 py-1.5 rounded-xl bg-slate-900 border border-sky-400/20 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400 w-60"
                />
              </div>
              <button
                onClick={() => setOnlySosAvailable(!onlySosAvailable)}
                className={`px-3 py-1.5 rounded-xl text-xs border transition flex items-center gap-1.5 ${
                  onlySosAvailable
                    ? "bg-emerald-500/20 border-emerald-400 text-emerald-200"
                    : "bg-slate-900 border-slate-800 text-slate-300 hover:border-emerald-400/40"
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Solo disponibles S.O.S.
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredNodes.map((node) => {
              const isHighlighted = highlightedNodeIds.includes(node.id)
              const isSelected = selectedNode?.id === node.id
              return (
                <button
                  key={node.id}
                  onClick={() => handleSelectNode(node)}
                  className={`text-left p-4 rounded-2xl border transition-all ${
                    isSelected
                      ? "bg-sky-500/15 border-sky-400 shadow-[0_0_30px_rgba(56,189,248,0.18)]"
                      : isHighlighted
                      ? "bg-slate-900/90 border-sky-400/50"
                      : "bg-slate-900/50 border-slate-800/90 hover:border-sky-400/30"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-white text-sm">{node.name}</span>
                    {node.availableForSos && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/25">
                        S.O.S.
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-sky-300 mt-0.5">{node.discipline}</p>
                  <p className="text-xs text-slate-400 mt-2 line-clamp-2">{node.bio}</p>
                  <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
                    <span>{node.city}</span>
                    <span className="text-sky-400">Ver nodo →</span>
                  </div>
                </button>
              )
            })}
          </div>
        </section>
      </main>

      {/* Espacio S.O.S. Modal */}
      <SosModal
        open={sosOpen}
        onClose={() => setSosOpen(false)}
        onSelectCompanion={(node) => handleSelectNode(node)}
        onStayInAiChat={(prompt) => setExternalPrompt(prompt)}
        initialKeyword={sosKeyword}
      />
    </div>
  )
}

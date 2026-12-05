"use client"

import { useState, useMemo } from "react"
import { NEURAL_NODES, REGULATION_VIDEOS, NeuralNode, RegulationVideo } from "@/lib/romi-data"
import { HeartHandshake, X, Play, Sparkles, MessageCircle, Wind, CheckCircle2 } from "lucide-react"

interface SosModalProps {
  open: boolean
  onClose: () => void
  onSelectCompanion: (node: NeuralNode) => void
  onStayInAiChat: (prompt: string) => void
  initialKeyword?: string
}

const QUICK_KEYWORDS = [
  { label: "Ansiedad", query: "ansiedad" },
  { label: "Pecho apretado", query: "pecho" },
  { label: "No puedo dormir", query: "insomnio" },
  { label: "Desborde / Pánico", query: "panico" },
  { label: "Tristeza", query: "tristeza" },
  { label: "Necesito respirar", query: "respirar" },
]

export function SosModal({
  open,
  onClose,
  onSelectCompanion,
  onStayInAiChat,
  initialKeyword = "",
}: SosModalProps) {
  const [keyword, setKeyword] = useState(initialKeyword)
  const [activeVideo, setActiveVideo] = useState<RegulationVideo | null>(null)
  const [breathPhase, setBreathPhase] = useState<"inhala" | "sostén" | "exhala" | null>(null)

  const availableCompanions = useMemo(
    () => NEURAL_NODES.filter((n) => n.availableForSos),
    []
  )

  const matchingVideos = useMemo(() => {
    const clean = keyword.trim().toLowerCase()
    if (!clean) return REGULATION_VIDEOS
    const matched = REGULATION_VIDEOS.filter(
      (v) =>
        v.keywords.some((k) => clean.includes(k) || k.includes(clean)) ||
        v.title.toLowerCase().includes(clean) ||
        v.category.toLowerCase().includes(clean)
    )
    return matched.length > 0 ? matched : REGULATION_VIDEOS
  }, [keyword])

  if (!open) return null

  const startQuickBreath = () => {
    setBreathPhase("inhala")
    setTimeout(() => setBreathPhase("sostén"), 4000)
    setTimeout(() => setBreathPhase("exhala"), 8000)
    setTimeout(() => setBreathPhase(null), 14000)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-emerald-400/30 bg-[#06101f] text-slate-100 shadow-[0_0_90px_rgba(52,211,153,0.18)]">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#06101f]/95 backdrop-blur border-b border-emerald-400/15">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center">
              <HeartHandshake className="w-5 h-5 text-emerald-300" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Espacio S.O.S. · Contención Inmediata</h2>
              <p className="text-xs text-emerald-200/80">
                No estás solo/a. Elige conversar unos minutos con alguien disponible, quedarte con la voz IA o hacer una pausa guiada.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition"
            aria-label="Cerrar Espacio S.O.S."
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Quick Breathing Banner */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-sky-500/10 border border-sky-400/25">
            <div className="flex items-center gap-3">
              <Wind className="w-5 h-5 text-sky-300 shrink-0" />
              <div>
                <p className="text-sm font-medium text-sky-100">
                  {breathPhase
                    ? breathPhase === "inhala"
                      ? "Inhala lento por la nariz (4 seg)..."
                      : breathPhase === "sostén"
                      ? "Sostén suave el aire (4 seg)..."
                      : "Exhala despacio por la boca (6 seg)..."
                    : "¿Necesitas bajar las pulsaciones ahora mismo?"}
                </p>
                <p className="text-xs text-sky-200/70">
                  Un ciclo breve de respiración te ayuda a recuperar piso en 14 segundos.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={startQuickBreath}
                className="px-4 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 text-xs font-medium text-sky-100 transition"
              >
                {breathPhase ? "Respirando..." : "Respirar 14s"}
              </button>
              <button
                onClick={() => {
                  onClose()
                  onStayInAiChat("Estoy en un momento de urgencia emocional y necesito calmarme un par de minutos.")
                }}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-medium text-white transition flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-sky-300" />
                Quedarme en el chat IA
              </button>
            </div>
          </div>

          {/* 1. Available Humans Right Now */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-300">
                Personas disponibles ahora ({availableCompanions.length})
              </h3>
              <span className="text-xs text-slate-400">Escucha breve · 5 a 15 minutos</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {availableCompanions.map((person) => (
                <div
                  key={person.id}
                  className="p-4 rounded-2xl bg-slate-900/70 border border-emerald-400/20 hover:border-emerald-400/50 transition flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold text-white">{person.name}</p>
                      <span className="inline-flex items-center gap-1.5 text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/25">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        En línea
                      </span>
                    </div>
                    <p className="text-xs text-sky-300 mt-0.5">{person.discipline}</p>
                    <p className="text-xs text-slate-400 mt-1.5">{person.sosStatusText}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        onSelectCompanion(person)
                        onClose()
                      }}
                      className="flex-1 py-2 px-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/35 text-xs font-medium text-emerald-100 transition flex items-center justify-center gap-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Conectar con {person.name.split(" ")[0]}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 2. Keyword-triggered Regulation Videos / Capsules */}
          <section className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-sky-300">
                Mini videos y técnicas de regulación por palabra clave
              </h3>
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Ej: ansiedad, insomnio, tristeza..."
                className="px-3 py-1.5 rounded-xl bg-slate-900 border border-sky-400/25 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {QUICK_KEYWORDS.map((item) => (
                <button
                  key={item.query}
                  onClick={() => setKeyword(item.query)}
                  className={`px-3 py-1 rounded-full text-xs border transition ${
                    keyword === item.query
                      ? "bg-sky-500/25 border-sky-400 text-sky-100"
                      : "bg-slate-900/70 border-slate-700 text-slate-300 hover:border-sky-400/40"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {matchingVideos.map((video) => {
                const isOpen = activeVideo?.id === video.id
                return (
                  <div
                    key={video.id}
                    className="p-4 rounded-2xl bg-slate-900/80 border border-sky-400/20 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-400/20">
                          {video.category} · {video.duration}
                        </span>
                        <h4 className="font-medium text-white text-sm mt-1.5">{video.title}</h4>
                        <p className="text-xs text-slate-400 mt-1">{video.description}</p>
                      </div>
                      <button
                        onClick={() => setActiveVideo(isOpen ? null : video)}
                        className="p-2.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/35 text-sky-200 shrink-0 transition"
                        title="Abrir técnica guiada"
                      >
                        <Play className="w-4 h-4" />
                      </button>
                    </div>

                    {isOpen && (
                      <div className="pt-3 border-t border-slate-800 space-y-2">
                        <p className="text-[11px] text-sky-300 font-medium">
                          Guía rápida por {video.guideName}:
                        </p>
                        <ol className="space-y-1.5">
                          {video.steps.map((step, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-slate-200">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

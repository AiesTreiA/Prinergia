"use client"

import { useEffect, useRef } from "react"
import { useLoadMapbox } from "@/lib/use-load-mapbox"
import { NeuralNode } from "@/lib/romi-data"

interface MapboxMapProps {
  nodes: NeuralNode[]
  selectedNodeId: string | null
  onNodeSelect: (id: string) => void
}

export default function MapboxMap({ nodes, selectedNodeId, onNodeSelect }: MapboxMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<any>(null)
  const markersRef = useRef<any[]>([])
  const mapboxReady = useLoadMapbox()

  useEffect(() => {
    if (mapboxReady && mapContainer.current && !map.current) {
      initializeMap()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mapboxReady])

  useEffect(() => {
    if (map.current) {
      addMarkers()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nodes, selectedNodeId, mapboxReady])

  useEffect(() => {
    if (map.current && selectedNodeId) {
      const target = nodes.find((n) => n.id === selectedNodeId)
      if (target) {
        map.current.flyTo({
          center: [target.lng, target.lat],
          zoom: 14.5,
          duration: 1200,
          essential: true,
        })
      }
    }
  }, [selectedNodeId, nodes])

  const initializeMap = () => {
    if (!mapContainer.current || !(window as any).mapboxgl) return

    map.current = new (window as any).mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/dark-v11",
      center: [-70.592, -33.425], // Santiago Oriente: Providencia, Las Condes, Ñuñoa, Vitacura
      zoom: 12.2,
      attributionControl: false,
    })

    map.current.addControl(new (window as any).mapboxgl.NavigationControl(), "top-right")
  }

  const addMarkers = () => {
    if (!map.current || !(window as any).mapboxgl) return

    markersRef.current.forEach((marker) => marker.remove())
    markersRef.current = []

    nodes.forEach((node) => {
      const isSelected = selectedNodeId === node.id
      const accent = node.availableForSos ? "#34d399" : "#38bdf8"
      const size = isSelected ? 48 : 38
      const initials = node.name
        .split(" ")
        .map((p) => p[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()

      const el = document.createElement("div")
      el.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: radial-gradient(circle at 35% 35%, ${accent}, #061428 80%);
        border: ${isSelected ? 3 : 2}px solid ${accent};
        box-shadow: 0 0 ${isSelected ? 26 : 14}px ${accent}aa;
        color: #f0f9ff;
        font-size: ${isSelected ? 13 : 11}px;
        font-weight: 700;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: transform 0.25s ease, box-shadow 0.25s ease;
        user-select: none;
      `
      el.textContent = initials

      el.addEventListener("mouseenter", () => {
        el.style.transform = "scale(1.14)"
        el.style.boxShadow = `0 0 28px ${accent}`
      })
      el.addEventListener("mouseleave", () => {
        el.style.transform = "scale(1)"
        el.style.boxShadow = `0 0 ${isSelected ? 26 : 14}px ${accent}aa`
      })
      el.addEventListener("click", () => {
        onNodeSelect(node.id)
      })

      const popupHtml = `
        <div style="background:#061021;color:#e2e8f0;padding:10px 12px;border-radius:12px;border:1px solid ${accent}55;min-width:190px;font-family:system-ui,sans-serif;">
          <div style="font-weight:600;color:#ffffff;font-size:13px;">${node.name}</div>
          <div style="color:#7dd3fc;font-size:11px;margin-top:2px;">${node.discipline}</div>
          <div style="color:#94a3b8;font-size:11px;margin-top:4px;">📍 ${node.address}</div>
          ${
            node.availableForSos
              ? `<div style="margin-top:6px;display:inline-block;padding:2px 8px;border-radius:999px;background:rgba(52,211,153,0.18);color:#6ee7b7;font-size:10px;border:1px solid rgba(52,211,153,0.35);">● Disponible S.O.S.</div>`
              : ""
          }
        </div>
      `

      const popup = new (window as any).mapboxgl.Popup({
        offset: 24,
        closeButton: false,
        className: "romi-dark-popup",
      }).setHTML(popupHtml)

      const marker = new (window as any).mapboxgl.Marker(el)
        .setLngLat([node.lng, node.lat])
        .setPopup(popup)
        .addTo(map.current)

      markersRef.current.push(marker)
    })
  }

  return (
    <div className="relative w-full h-full bg-[#040917] rounded-3xl overflow-hidden">
      <div ref={mapContainer} className="w-full h-full" />
      {!mapboxReady && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#040917]/90">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sky-400 mx-auto mb-2" />
            <p className="text-xs text-sky-200/80">Cargando mapa neuronal...</p>
          </div>
        </div>
      )}
      <style jsx global>{`
        .romi-dark-popup .mapboxgl-popup-content {
          background: transparent !important;
          padding: 0 !important;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6) !important;
        }
        .romi-dark-popup .mapboxgl-popup-tip {
          border-top-color: #061021 !important;
        }
      `}</style>
    </div>
  )
}

import { NextResponse } from "next/server"
import { NEURAL_NODES, REGULATION_VIDEOS, matchNodesAndVideos } from "@/lib/romi-data"

interface ChatMessage {
  role: "user" | "assistant"
  content: string
}

interface AiStructuredResponse {
  reply: string
  highlightedNodeIds: string[]
  suggestedVideoIds: string[]
  isUrgent: boolean
  provider: "deepseek" | "gemini" | "local-fallback"
}

function buildSystemPrompt(): string {
  const nodesSummary = NEURAL_NODES.map(
    (n) =>
      `- id: "${n.id}" | ${n.name} (${n.discipline}) | tags: ${n.tags.join(", ")} | SOS: ${n.availableForSos ? "sí" : "no"}`
  ).join("\n")

  const videosSummary = REGULATION_VIDEOS.map(
    (v) => `- id: "${v.id}" | "${v.title}" (${v.category}, ${v.duration}) | keywords: ${v.keywords.join(", ")}`
  ).join("\n")

  return `Eres la Voz Guía de la Red Neuronal de Romi: una presencia cálida, humana, serena y breve en español.
Tu propósito es:
1. Acompañar en primera instancia a quien llega, validando lo que siente con calidez y sin juicios (respuestas breves de 2 a 4 frases, ideales para ser escuchadas en voz alta).
2. Iluminar nodos (personas de la red) que mejor conecten con lo que la persona comparte.
3. Si detectas palabras clave de ansiedad, estrés, insomnio, tristeza, pánico o agobio, sugerir 1 o 2 cápsulas/videos breves de regulación.
4. Si detectas urgencia emocional o necesidad de contención inmediata, marcar isUrgent: true y mencionar que el Espacio S.O.S. está abierto con personas disponibles ahora mismo.

Nodos disponibles en la red:
${nodesSummary}

Cápsulas / videos de regulación disponibles:
${videosSummary}

Responde SIEMPRE en formato JSON válido con exactamente esta estructura (sin markdown alrededor):
{
  "reply": "Tu respuesta cálida y breve en español (máx 3-4 frases, natural para ser leída en voz alta)",
  "highlightedNodeIds": ["id1", "id2"],
  "suggestedVideoIds": ["video_id"],
  "isUrgent": false
}`
}

function safeParseAiJson(
  rawText: string,
  fallbackMatch: ReturnType<typeof matchNodesAndVideos>
): Omit<AiStructuredResponse, "provider"> {
  try {
    const cleaned = rawText
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim()
    const parsed = JSON.parse(cleaned)
    return {
      reply: typeof parsed.reply === "string" && parsed.reply.trim() ? parsed.reply.trim() : rawText.trim(),
      highlightedNodeIds:
        Array.isArray(parsed.highlightedNodeIds) && parsed.highlightedNodeIds.length > 0
          ? parsed.highlightedNodeIds
          : fallbackMatch.nodeIds,
      suggestedVideoIds: Array.isArray(parsed.suggestedVideoIds)
        ? parsed.suggestedVideoIds
        : fallbackMatch.videoIds,
      isUrgent: typeof parsed.isUrgent === "boolean" ? parsed.isUrgent : fallbackMatch.isUrgent,
    }
  } catch {
    return {
      reply: rawText.trim(),
      highlightedNodeIds: fallbackMatch.nodeIds,
      suggestedVideoIds: fallbackMatch.videoIds,
      isUrgent: fallbackMatch.isUrgent,
    }
  }
}

async function callDeepSeek(messages: ChatMessage[], systemPrompt: string): Promise<string> {
  const apiKey = process.env.DEEPSEEK_API_KEY
  const model = process.env.DEEPSEEK_MODEL || "deepseek-chat"
  const baseUrl = process.env.DEEPSEEK_BASE_URL || "https://api.deepseek.com"

  const res = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.7,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemPrompt },
        ...messages.slice(-10),
      ],
    }),
  })

  if (!res.ok) {
    const errText = await res.text()
    throw new Error(`DeepSeek error (${res.status}): ${errText}`)
  }

  const data = await res.json()
  return data?.choices?.[0]?.message?.content || ""
}

async function callGemini(messages: ChatMessage[], systemPrompt: string): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY
  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash"

  const contents = messages.slice(-10).map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }))

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: {
          temperature: 0.7,
          responseMimeType: "application/json",
        },
      }),
    }
  )

  if (!res.ok) {
    const errText = await res.text()
    throw new Error(`Gemini error (${res.status}): ${errText}`)
  }

  const data = await res.json()
  return data?.candidates?.[0]?.content?.parts?.[0]?.text || ""
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const messages: ChatMessage[] = Array.isArray(body?.messages) ? body.messages : []
    const lastUserMessage =
      [...messages].reverse().find((m) => m.role === "user")?.content || ""

    const fallbackMatch = matchNodesAndVideos(lastUserMessage)
    const systemPrompt = buildSystemPrompt()

    const preferredProvider = (process.env.AI_PROVIDER || "").toLowerCase()
    const hasDeepSeek = Boolean(process.env.DEEPSEEK_API_KEY)
    const hasGemini = Boolean(process.env.GEMINI_API_KEY)

    let provider: "deepseek" | "gemini" | "local-fallback" = "local-fallback"
    if (preferredProvider === "deepseek" && hasDeepSeek) {
      provider = "deepseek"
    } else if (preferredProvider === "gemini" && hasGemini) {
      provider = "gemini"
    } else if (hasDeepSeek) {
      provider = "deepseek"
    } else if (hasGemini) {
      provider = "gemini"
    }

    if (provider === "deepseek") {
      const raw = await callDeepSeek(messages, systemPrompt)
      const parsed = safeParseAiJson(raw, fallbackMatch)
      return NextResponse.json({ ...parsed, provider })
    }

    if (provider === "gemini") {
      const raw = await callGemini(messages, systemPrompt)
      const parsed = safeParseAiJson(raw, fallbackMatch)
      return NextResponse.json({ ...parsed, provider })
    }

    // Local empathetic fallback when no API key is configured yet
    const matchedNodes = NEURAL_NODES.filter((n) => fallbackMatch.nodeIds.includes(n.id))
    const names = matchedNodes.map((n) => n.name).join(" y ")
    const reply = fallbackMatch.isUrgent
      ? `Estoy aquí contigo. Respira suave conmigo un segundo; encendí en la red a ${names} que pueden acompañarte, y tienes el Espacio S.O.S. abierto con personas disponibles ahora mismo y una guía breve de regulación abajo.`
      : `Gracias por compartirlo. Acabo de iluminar en la copa de la red a ${names}, que resuenan mucho con lo que estás viviendo. Puedes explorar cada nodo cuando quieras o seguir conversando conmigo aquí.`

    const response = {
      reply,
      highlightedNodeIds: fallbackMatch.nodeIds,
      suggestedVideoIds: fallbackMatch.videoIds,
      isUrgent: fallbackMatch.isUrgent,
      provider: "local-fallback" as const,
      debugReason: "Sin claves DEEPSEEK_API_KEY / GEMINI_API_KEY en este entorno",
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error("[/api/ai/chat] Error:", error)
    const errMsg = error instanceof Error ? error.message.slice(0, 120) : "Error desconocido"
    return NextResponse.json(
      {
        reply:
          "Estoy aquí contigo. Hubo una pequeña pausa en la conexión, pero puedes explorar los nodos iluminados o abrir el Espacio S.O.S. cuando lo necesites.",
        highlightedNodeIds: ["romi", "camila"],
        suggestedVideoIds: ["respiracion-478"],
        isUrgent: false,
        provider: "local-fallback",
        debugReason: errMsg,
      },
      { status: 200 }
    )
  }
}

import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const apiKey = process.env.ELEVENLABS_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        {
          fallback: true,
          message: "ELEVENLABS_API_KEY no configurada; usando síntesis de voz del navegador.",
        },
        { status: 501 }
      )
    }

    const body = await req.json()
    const text = typeof body?.text === "string" ? body.text.trim() : ""
    if (!text) {
      return NextResponse.json({ error: "Texto requerido" }, { status: 400 })
    }

    // Default to a warm multilingual voice if ELEVENLABS_VOICE_ID is not set
    const voiceId = process.env.ELEVENLABS_VOICE_ID || "EXAVITQu4vr4xnSDxMaL"
    const modelId = process.env.ELEVENLABS_MODEL_ID || "eleven_multilingual_v2"

    const elevenRes = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
      {
        method: "POST",
        headers: {
          "xi-api-key": apiKey,
          "Content-Type": "application/json",
          Accept: "audio/mpeg",
        },
        body: JSON.stringify({
          text: text.slice(0, 800),
          model_id: modelId,
          voice_settings: {
            stability: 0.55,
            similarity_boost: 0.78,
            style: 0.35,
            use_speaker_boost: true,
          },
        }),
      }
    )

    if (!elevenRes.ok) {
      const errText = await elevenRes.text()
      console.error("[/api/voice] ElevenLabs error:", errText)
      return NextResponse.json(
        { fallback: true, message: "Error en ElevenLabs; usando voz local." },
        { status: 502 }
      )
    }

    const audioBuffer = await elevenRes.arrayBuffer()
    return new NextResponse(audioBuffer, {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "no-store",
      },
    })
  } catch (error) {
    console.error("[/api/voice] Error:", error)
    return NextResponse.json(
      { fallback: true, message: "No se pudo sintetizar audio." },
      { status: 500 }
    )
  }
}

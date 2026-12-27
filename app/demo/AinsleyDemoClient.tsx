'use client'
// classification: PUBLIC

import { useEffect, useRef, useState } from 'react'
import { buildDemoOpener, type BusinessDemoContext } from '../lib/ainsleyDemo'
import { CALENDLY_URL } from '../config'

function pcm16ToBase64(float32: Float32Array): string {
  const buf = new ArrayBuffer(float32.length * 2)
  const view = new DataView(buf)
  for (let i = 0; i < float32.length; i++) {
    const s = Math.max(-1, Math.min(1, float32[i]))
    view.setInt16(i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true)
  }
  const bytes = new Uint8Array(buf)
  let bin = ''
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i])
  return btoa(bin)
}

export default function AinsleyDemoClient({ voiceConfigured }: { voiceConfigured: boolean }) {
  const [urlInput, setUrlInput] = useState('')
  const [loadingSite, setLoadingSite] = useState(false)
  const [siteError, setSiteError] = useState<string | null>(null)
  const [demo, setDemo] = useState<BusinessDemoContext | null>(null)

  const [callState, setCallState] = useState<'idle' | 'connecting' | 'live'>('idle')
  const [statusMsg, setStatusMsg] = useState(
    voiceConfigured
      ? 'Ready. Click "Talk to Ainsley Live" to start a real-time browser call.'
      : 'The website preview works now. The live voice line is not switched on yet.'
  )
  const [logs, setLogs] = useState<string[]>([])

  const wsRef = useRef<WebSocket | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const ctxRef = useRef<AudioContext | null>(null)
  const procRef = useRef<ScriptProcessorNode | null>(null)
  const nextPlayRef = useRef(0)

  const appendLog = (line: string) => {
    const stamp = new Date().toLocaleTimeString()
    setLogs((prev) => [...prev.slice(-30), `[${stamp}] ${line}`])
  }

  const hangUp = (reason?: string) => {
    try { wsRef.current?.close() } catch { /* noop */ }
    wsRef.current = null
    try { procRef.current?.disconnect() } catch { /* noop */ }
    procRef.current = null
    streamRef.current?.getTracks().forEach((t) => t.stop())
    streamRef.current = null
    try { void ctxRef.current?.close() } catch { /* noop */ }
    ctxRef.current = null
    setCallState('idle')
    if (reason) {
      setStatusMsg(reason)
      appendLog(reason)
    }
  }

  useEffect(() => () => hangUp(), [])

  async function handleLoadSite(e: React.FormEvent) {
    e.preventDefault()
    setSiteError(null)
    if (!urlInput.trim()) {
      setDemo(null)
      return
    }
    setLoadingSite(true)
    try {
      const res = await fetch('/api/ainsley/scrape', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: urlInput.trim() }),
      })
      const data = (await res.json()) as BusinessDemoContext & { error?: string }
      if (!res.ok) throw new Error(data.error || 'Could not read website')
      setDemo(data)
      appendLog(`Loaded business profile: ${data.businessName}`)
    } catch (err) {
      setSiteError(err instanceof Error ? err.message : 'Could not read that website')
    } finally {
      setLoadingSite(false)
    }
  }

  function playPcm16Base64(b64: string) {
    const audioCtx = ctxRef.current
    if (!audioCtx) return
    const bin = atob(b64)
    const buf = new ArrayBuffer(bin.length)
    const bytes = new Uint8Array(buf)
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
    const view = new DataView(buf)
    const samples = new Float32Array(bin.length / 2)
    for (let i = 0; i < samples.length; i++) samples[i] = view.getInt16(i * 2, true) / 32768
    const audioBuffer = audioCtx.createBuffer(1, samples.length, 24000)
    audioBuffer.copyToChannel(samples, 0)
    const src = audioCtx.createBufferSource()
    src.buffer = audioBuffer
    src.connect(audioCtx.destination)
    const now = audioCtx.currentTime
    nextPlayRef.current = Math.max(now, nextPlayRef.current)
    src.start(nextPlayRef.current)
    nextPlayRef.current += audioBuffer.duration
  }

  async function handleStartCall() {
    setCallState('connecting')
    setStatusMsg('Requesting microphone access...')
    try {
      // Acquire microphone before minting an xAI token so a denied mic never burns rate-limit quota.
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { sampleRate: 24000, channelCount: 1, echoCancellation: true, noiseSuppression: true },
      })
      const audioCtx = new AudioContext({ sampleRate: 24000 })
      streamRef.current = stream
      ctxRef.current = audioCtx
      nextPlayRef.current = audioCtx.currentTime

      setStatusMsg('Starting real-time session...')
      const sres = await fetch('/api/ainsley/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ demo }),
      })
      const sdata = (await sres.json()) as {
        clientSecret?: string
        model?: string
        voice?: string
        opener?: string
        instructions?: string
        error?: string
        message?: string
      }
      if (!sres.ok || !sdata.clientSecret) {
        throw new Error(sdata.message || sdata.error || 'Voice line is not active yet')
      }

      const connectTs = performance.now()
      let loggedLatency = false
      const ws = new WebSocket(
        `wss://api.x.ai/v1/realtime?model=${encodeURIComponent(sdata.model || 'grok-voice-latest')}`,
        [`xai-client-secret.${sdata.clientSecret}`]
      )
      wsRef.current = ws

      ws.onopen = () => {
        setCallState('live')
        setStatusMsg(demo ? `Live with Ainsley (${demo.businessName} demo)` : 'Live with Ainsley')
        ws.send(
          JSON.stringify({
            type: 'session.update',
            session: {
              voice: sdata.voice || 'eve',
              instructions: sdata.instructions,
              turn_detection: { type: 'server_vad' },
              audio: {
                input: { format: { type: 'audio/pcm', rate: 24000 } },
                output: { format: { type: 'audio/pcm', rate: 24000 } },
              },
            },
          })
        )
        ws.send(
          JSON.stringify({
            type: 'response.create',
            response: {
              instructions: `Say this brief greeting naturally and stop to listen: "${sdata.opener}"`,
            },
          })
        )
        const source = audioCtx.createMediaStreamSource(stream)
        const proc = audioCtx.createScriptProcessor(4096, 1, 1)
        proc.onaudioprocess = (ev) => {
          if (ws.readyState === WebSocket.OPEN) {
            ws.send(
              JSON.stringify({
                type: 'input_audio_buffer.append',
                audio: pcm16ToBase64(ev.inputBuffer.getChannelData(0)),
              })
            )
          }
        }
        source.connect(proc)
        proc.connect(audioCtx.destination)
        procRef.current = proc
      }

      ws.onmessage = (ev) => {
        const msg = JSON.parse(String(ev.data)) as { type?: string; delta?: string; transcript?: string; error?: unknown }
        if ((msg.type === 'response.output_audio.delta' || msg.type === 'response.audio.delta') && msg.delta) {
          if (!loggedLatency) {
            loggedLatency = true
            appendLog(`First audio latency: ${Math.round(performance.now() - connectTs)} ms`)
          }
          playPcm16Base64(msg.delta)
        } else if (msg.type === 'response.output_audio_transcript.done' && msg.transcript) {
          appendLog(`Ainsley: ${msg.transcript}`)
        } else if (msg.type === 'error') {
          appendLog(`Voice error: ${JSON.stringify(msg.error)}`)
        }
      }
      ws.onclose = () => hangUp('Call ended.')
      ws.onerror = () => hangUp('Connection closed.')
    } catch (err) {
      hangUp(err instanceof Error ? err.message : 'Could not start voice call')
    }
  }

  const openerPreview = buildDemoOpener(demo)

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
        Live AI Front Desk Demo
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
        Test Ainsley on your business in 10 seconds
      </h1>
      <p className="mt-4 text-base leading-relaxed text-zinc-400">
        Paste your website URL below. Ainsley reads your services, builds a custom phone greeting on the spot,
        and answers calls as your front desk with sub-second response time.
      </p>
      {/* Claude Opus 5.6, 2026-12-27, why: says plainly that the voice is an AI. */}
      <p className="mt-3 text-sm text-zinc-400">
        Ainsley is an AI and can get things wrong. Check anything it says before you rely on it.
      </p>

      <form onSubmit={handleLoadSite} className="mt-8 rounded-2xl border border-white/10 bg-zinc-900/70 p-6">
        <label htmlFor="demo-url" className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Step 1: Enter your business website (optional)
        </label>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <input
            id="demo-url"
            type="text"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="https://yourbusiness.com"
            className="flex-1 rounded-xl border border-white/15 bg-zinc-950 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-indigo-400 focus:outline-none"
          />
          <button
            type="submit"
            disabled={loadingSite}
            className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200 disabled:opacity-60"
          >
            {loadingSite ? 'Reading site...' : 'Build Custom Front Desk'}
          </button>
        </div>
        {siteError && <p className="mt-3 text-sm text-amber-400">{siteError}</p>}

        <div className="mt-5 rounded-xl border border-white/10 bg-zinc-950/80 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Generated phone greeting
          </p>
          <p className="mt-2 text-sm text-zinc-200">&ldquo;{openerPreview}&rdquo;</p>
          {demo && (
            <div className="mt-3 space-y-1 border-t border-white/10 pt-3 text-xs text-zinc-400">
              <p><span className="text-zinc-300 font-medium">Business:</span> {demo.businessName}</p>
              {demo.summary && <p><span className="text-zinc-300 font-medium">Summary:</span> {demo.summary}</p>}
              {demo.services.length > 0 && (
                <p><span className="text-zinc-300 font-medium">Detected topics:</span> {demo.services.join(', ')}</p>
              )}
              {demo.phone && <p><span className="text-zinc-300 font-medium">Public phone:</span> {demo.phone}</p>}
            </div>
          )}
        </div>
      </form>

      <div className="mt-6 rounded-2xl border border-white/10 bg-zinc-900/70 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Step 2: Real-time voice test
            </p>
            <p className="mt-1 text-sm text-zinc-300">{statusMsg}</p>
          </div>
          <div className="flex gap-3">
            {callState === 'idle' ? (
              <button
                type="button"
                onClick={() => void handleStartCall()}
                disabled={!voiceConfigured}
                className="rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {voiceConfigured ? 'Talk to Ainsley Live' : 'Voice Line Activating Soon'}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => hangUp('Call ended by user.')}
                className="rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-500"
              >
                Hang Up
              </button>
            )}
          </div>
        </div>

        {!voiceConfigured && (
          <div className="mt-4 rounded-xl border border-indigo-400/20 bg-indigo-950/30 p-4 text-sm text-zinc-300">
            Want to hear Ainsley answer live for {demo?.businessName || 'your business'} on a phone line today?{' '}
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-indigo-300 underline hover:text-indigo-200"
            >
              Book a free 30-minute walkthrough
            </a>
            .
          </div>
        )}

        {logs.length > 0 && (
          <pre className="mt-4 max-h-48 overflow-auto rounded-xl border border-white/10 bg-zinc-950 p-3 text-xs text-zinc-300 whitespace-pre-wrap">
            {logs.join('\n')}
          </pre>
        )}
      </div>
    </div>
  )
}

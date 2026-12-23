'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Keeps a lead that starts before the page's scripts have loaded. Claude Opus 5.6, 2026-12-23.
 *
 * Before this, on a slow connection a press of the button reloaded the page and threw away what was typed, and text typed early
 * reached the server blank. scripts/early-submit-uat.mjs holds both cases for every lead form.
 *
 * - `live`: false until React has attached. Render the submit button disabled until then, so an early press waits instead of reloading.
 * - `adopt`: called once, at that moment, with a reader for what the visitor already typed. Copy it into state.
 */
export function useLiveForm(adopt: (typed: (id: string) => string) => void) {
  const formRef = useRef<HTMLFormElement>(null)
  const [live, setLive] = useState(false)
  const adoptRef = useRef(adopt)

  useEffect(() => {
    adoptRef.current((id) => {
      const field = formRef.current?.elements.namedItem(id)
      if (field instanceof HTMLInputElement && field.type === 'checkbox') return field.checked ? 'on' : ''
      return field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement ? field.value : ''
    })
    setLive(true)
  }, [])

  return { formRef, live }
}

/**
 * When the visitor could first see the page, for the server's "sent within 2 seconds" bot trap. Counting from when the scripts
 * loaded called a person on a slow connection a bot, and /api/contact answers a bot "ok" while it drops the lead.
 */
export function formShownAt(): number {
  return typeof performance === 'undefined' ? Date.now() : Math.round(performance.timeOrigin)
}

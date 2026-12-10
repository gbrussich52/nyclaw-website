import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { atomFor, CALL, CONTACT } from '../../lib/atoms'
import { CALENDLY_URL } from '../config'

/**
 * NextStep: the one link a page hands its reader, read from the atom map (lib/atoms.ts).
 *
 * Server component, no client JS. Renders nothing on pages whose atom has no next step
 * (legal, off-message), so it is safe to place on any page.
 */
export default function NextStep({ from }: { from: string }) {
  const here = atomFor(from)
  if (!here?.next) return null
  const target = atomFor(here.next)
  if (!target) return null

  const isCall = target.path === CALL
  const href = isCall ? CALENDLY_URL : target.path
  const label = target.path === CONTACT ? 'Your next step' : isCall ? 'Your next step' : 'Next, try this'

  const body = (
    <>
      <span className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-cyan-300">{label}</span>
        <span className="text-[17px] font-medium leading-snug text-white">{target.name}</span>
        <span className="text-[14px] leading-relaxed text-zinc-400">{target.value}</span>
      </span>
      <ArrowRight size={20} className="shrink-0 text-zinc-300 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
    </>
  )
  const className =
    'group panel panel-hover flex items-center justify-between gap-6 rounded-xl border-l-[3px] border-l-cyan-400 p-6'

  return (
    <nav aria-label="Next step" className="mt-16" data-next-step={here.path || '/'}>
      {isCall ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
          {body}
        </a>
      ) : (
        <Link href={href} className={className}>
          {body}
        </Link>
      )}
    </nav>
  )
}

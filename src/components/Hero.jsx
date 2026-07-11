import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FaDownload, FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa'
import { profile, typingRoles } from '../data/data'
import NodeNetwork from './NodeNetwork'

function useTypingEffect(words, speed = 70, pause = 1500) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex % words.length]
    let timeout

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), speed)
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), speed / 2)
    } else if (deleting && text.length === 0) {
      setDeleting(false)
      setWordIndex((i) => i + 1)
    }

    return () => clearTimeout(timeout)
  }, [text, deleting, wordIndex, words, speed, pause])

  return text
}

export default function Hero() {
  const typed = useTypingEffect(typingRoles)

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-grid-glow pt-28"
    >
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <div className="absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-accent-600/20 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-accent-500/10 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 sm:px-10 lg:grid-cols-2 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="eyebrow">service: online · uptime 4yrs+</span>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-slate-50 sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-3 h-8 font-mono text-lg text-accent-400 sm:text-xl">
            {typed}
            <span className="animate-blink">|</span>
          </p>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href={profile.resumeFile} download className="btn-primary focus-ring">
              <FaDownload /> Download Resume
            </a>
            <a href="#contact" className="btn-ghost focus-ring">
              <FaEnvelope /> Contact Me
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="focus-ring grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-slate-200 transition hover:border-accent-500/50 hover:text-accent-400"
            >
              <FaGithub />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="focus-ring grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-slate-200 transition hover:border-accent-500/50 hover:text-accent-400"
            >
              <FaLinkedin />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="glass relative aspect-square w-full rounded-[2rem] p-6">
            <NodeNetwork className="h-full w-full" />
            <div className="absolute inset-x-6 bottom-6 rounded-xl border border-white/10 bg-black/40 p-3 font-mono text-xs text-slate-300">
              <span className="text-accent-500">graph</span> · loan-platform-mesh
              <br />
              <span className="text-slate-500">7 services · 9 links · healthy</span>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-6 hidden animate-float rounded-2xl border border-white/10 bg-white/[0.04] p-4 font-mono text-xs text-accent-400 shadow-glass backdrop-blur-xl sm:block">
            200 OK — /api/v1/loan/disburse
          </div>
        </motion.div>
      </div>
    </section>
  )
}

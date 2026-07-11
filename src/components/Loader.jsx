import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const lines = [
  'booting portfolio-service...',
  'connecting to experience-db... ok',
  'loading skills-registry... ok',
  'starting server on :main',
]

export default function Loader({ onDone }) {
  const [lineIndex, setLineIndex] = useState(0)
  const [hide, setHide] = useState(false)

  useEffect(() => {
    if (lineIndex < lines.length - 1) {
      const t = setTimeout(() => setLineIndex((i) => i + 1), 260)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setHide(true), 420)
    const t2 = setTimeout(() => onDone?.(), 900)
    return () => {
      clearTimeout(t)
      clearTimeout(t2)
    }
  }, [lineIndex, onDone])

  return (
    <AnimatePresence>
      {!hide && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] grid place-items-center bg-base-950"
        >
          <div className="w-[min(90vw,420px)] rounded-xl border border-white/10 bg-black/40 p-5 font-mono text-sm text-accent-400 shadow-glow">
            {lines.slice(0, lineIndex + 1).map((line, i) => (
              <div key={i} className="mb-1 text-slate-300">
                <span className="text-accent-500">$</span> {line}
              </div>
            ))}
            <span className="inline-block h-4 w-2 animate-blink bg-accent-500 align-middle" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

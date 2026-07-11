import { motion } from 'framer-motion'
import { FaGraduationCap } from 'react-icons/fa'
import { education } from '../data/data'

export default function Education() {
  return (
    <section id="education" className="section-pad bg-white/[0.015]">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">education</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-slate-50 sm:text-4xl">
            Academic background
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass glass-hover mt-10 flex flex-col items-start gap-5 rounded-2xl p-7 sm:flex-row sm:items-center"
        >
          <span className="grid h-14 w-14 flex-shrink-0 place-items-center rounded-2xl bg-accent-500/10 text-2xl text-accent-400">
            <FaGraduationCap />
          </span>
          <div>
            <h3 className="font-display text-lg font-semibold text-slate-100">
              {education.degree}, {education.field}
            </h3>
            <p className="mt-1 text-sm text-slate-300">{education.institution}</p>
            <p className="mt-1 font-mono text-xs text-slate-400">
              {education.period} · {education.location}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

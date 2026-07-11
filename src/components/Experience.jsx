import { motion } from 'framer-motion'
import { FaBriefcase, FaMapMarkerAlt } from 'react-icons/fa'
import { experience } from '../data/data'

export default function Experience() {
  return (
    <section id="experience" className="section-pad">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">experience</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-slate-50 sm:text-4xl">
            Where I've shipped
          </h2>
        </motion.div>

        <div className="relative mt-14 pl-8 sm:pl-10">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-accent-500/60 via-accent-500/20 to-transparent sm:left-[9px]" />

          {experience.map((job, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative mb-12 last:mb-0"
            >
              <span className="absolute -left-8 top-1.5 grid h-4 w-4 place-items-center rounded-full border-2 border-accent-500 bg-base-900 sm:-left-10">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-400" />
              </span>

              <div className="glass glass-hover rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-slate-100">
                    {job.role} · <span className="text-accent-400">{job.company}</span>
                  </h3>
                  <span className="font-mono text-xs text-slate-400">{job.period}</span>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <FaBriefcase className="text-accent-500" /> {job.project}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaMapMarkerAlt className="text-accent-500" /> {job.location}
                  </span>
                </div>
                <ul className="mt-4 space-y-2">
                  {job.points.map((pt, j) => (
                    <li key={j} className="flex gap-2 text-sm leading-relaxed text-slate-300">
                      <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-accent-400" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

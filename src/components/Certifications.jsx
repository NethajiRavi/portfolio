import { motion } from 'framer-motion'
import { FaJava, FaAws, FaCertificate } from 'react-icons/fa'
import { SiSpringboot } from 'react-icons/si'
import { certifications } from '../data/data'

const iconMap = { FaJava, SiSpringboot, FaAws }

export default function Certifications() {
  return (
    <section id="certifications" className="section-pad">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">certifications</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-slate-50 sm:text-4xl">
            Credentials
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {certifications.map((c, i) => {
            const Icon = iconMap[c.icon] ?? FaCertificate
            return (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass glass-hover flex items-center gap-4 rounded-2xl p-6"
              >
                <span className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-xl bg-accent-500/10 text-2xl text-accent-400">
                  <Icon />
                </span>
                <div>
                  <p className="font-display font-semibold text-slate-100">{c.name}</p>
                  <p className="text-sm text-slate-400">{c.issuer}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

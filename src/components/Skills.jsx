import { motion } from 'framer-motion'
import {
  FaServer, FaDatabase, FaExchangeAlt, FaCloud, FaTools,
} from 'react-icons/fa'
import { skills } from '../data/data'

const iconMap = {
  FaServer: FaServer,
  FaDatabase: FaDatabase,
  FaExchangeAlt: FaExchangeAlt,
  FaCloud: FaCloud,
  FaTools: FaTools,
}

// Illustrative proficiency levels for the animated bars.
const proficiency = {
  Java: 92, 'Spring Boot': 90, 'Spring MVC': 85, 'Spring Security': 82,
  'Spring Cloud': 80, 'Hibernate/JPA': 85, 'REST APIs': 92, Microservices: 88,
  PostgreSQL: 80, MySQL: 85, MongoDB: 78, Redis: 72,
  Kafka: 68, RabbitMQ: 65,
  Docker: 75, Kubernetes: 60, AWS: 78, 'GitHub Actions': 65,
  Git: 90, Gradle: 70, Maven: 88, 'IntelliJ IDEA': 90, Postman: 90, Swagger: 85,
}

export default function Skills() {
  return (
    <section id="skills" className="section-pad bg-white/[0.015]">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">skills</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-slate-50 sm:text-4xl">
            Tools of the trade
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, gi) => {
            const Icon = iconMap[group.icon]
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: gi * 0.08 }}
                className="glass glass-hover rounded-2xl p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-500/10 text-lg text-accent-400">
                    <Icon />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-slate-100">
                    {group.category}
                  </h3>
                </div>

                <div className="mt-5 space-y-3">
                  {group.items.map((item, i) => (
                    <div key={item}>
                      <div className="mb-1 flex justify-between text-xs text-slate-400">
                        <span>{item}</span>
                        <span className="font-mono">{proficiency[item] ?? 70}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${proficiency[item] ?? 70}%` }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{ duration: 0.9, delay: 0.15 + i * 0.06, ease: 'easeOut' }}
                          className="h-full rounded-full bg-gradient-to-r from-accent-500 to-accent-400"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

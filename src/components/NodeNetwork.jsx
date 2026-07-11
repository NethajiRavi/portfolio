import { motion } from 'framer-motion'

// A subtle animated graph of nodes + connecting edges — a nod to the
// microservices / service-mesh architecture the subject builds for a living.
const nodes = [
  { id: 'gateway', x: 50, y: 12, r: 5, label: 'gateway' },
  { id: 'auth', x: 18, y: 32, r: 3.6, label: 'auth-svc' },
  { id: 'loan', x: 82, y: 30, r: 3.6, label: 'loan-svc' },
  { id: 'ledger', x: 12, y: 62, r: 3, label: 'ledger' },
  { id: 'bank', x: 88, y: 60, r: 3, label: 'bank-svc' },
  { id: 'sched', x: 50, y: 78, r: 3.6, label: 'scheduler' },
  { id: 'db', x: 50, y: 46, r: 2.6, label: 'db' },
]

const edges = [
  ['gateway', 'auth'],
  ['gateway', 'loan'],
  ['auth', 'ledger'],
  ['loan', 'bank'],
  ['loan', 'db'],
  ['auth', 'db'],
  ['sched', 'db'],
  ['sched', 'ledger'],
  ['sched', 'bank'],
]

function find(id) {
  return nodes.find((n) => n.id === id)
}

export default function NodeNetwork({ className = '' }) {
  return (
    <svg
      viewBox="0 0 100 90"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id="edgeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      {edges.map(([a, b], i) => {
        const na = find(a)
        const nb = find(b)
        return (
          <motion.line
            key={i}
            x1={na.x}
            y1={na.y}
            x2={nb.x}
            y2={nb.y}
            stroke="url(#edgeGrad)"
            strokeWidth="0.35"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.4, delay: 0.3 + i * 0.08, ease: 'easeInOut' }}
          />
        )
      })}

      {nodes.map((n, i) => (
        <g key={n.id}>
          <motion.circle
            cx={n.x}
            cy={n.y}
            r={n.r}
            fill="#0f1420"
            stroke="#3B82F6"
            strokeWidth="0.5"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
          />
          <motion.circle
            cx={n.x}
            cy={n.y}
            r={n.r * 0.4}
            fill="#3B82F6"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.25 }}
          />
        </g>
      ))}
    </svg>
  )
}

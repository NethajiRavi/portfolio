import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub, FaPaperPlane } from 'react-icons/fa'
import { profile } from '../data/data'

// Set these from your EmailJS dashboard (emailjs.com) before deploying.
const SERVICE_ID = 'YOUR_EMAILJS_SERVICE_ID'
const TEMPLATE_ID = 'YOUR_EMAILJS_TEMPLATE_ID'
const PUBLIC_KEY = 'YOUR_EMAILJS_PUBLIC_KEY'

const contactDetails = [
  { icon: FaEnvelope, label: profile.email, href: `mailto:${profile.email}` },
  { icon: FaPhone, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  { icon: FaMapMarkerAlt, label: profile.location, href: null },
  { icon: FaLinkedin, label: 'linkedin.com/in/nethaji1997', href: profile.linkedin },
  { icon: FaGithub, label: 'github.com/nethaji1997', href: profile.github },
]

export default function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      if (SERVICE_ID.startsWith('YOUR_')) {
        // EmailJS isn't configured yet — surface a friendly message instead of failing silently.
        await new Promise((r) => setTimeout(r, 700))
        setStatus('error')
        return
      }
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, { publicKey: PUBLIC_KEY })
      setStatus('sent')
      formRef.current.reset()
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section-pad bg-white/[0.015]">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">contact</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-slate-50 sm:text-4xl">
            Let's build something reliable
          </h2>
          <p className="mt-3 max-w-xl text-slate-400">
            Open to backend engineering roles, freelance integrations, or just a chat about
            distributed systems. Reach out below.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="space-y-4 lg:col-span-2"
          >
            {contactDetails.map(({ icon: Icon, label, href }) => {
              const content = (
                <div className="glass glass-hover flex items-center gap-4 rounded-xl p-4">
                  <span className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-lg bg-accent-500/10 text-accent-400">
                    <Icon />
                  </span>
                  <span className="text-sm text-slate-200">{label}</span>
                </div>
              )
              return href ? (
                <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="focus-ring block">
                  {content}
                </a>
              ) : (
                <div key={label}>{content}</div>
              )
            })}
          </motion.div>

          <motion.form
            ref={formRef}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="glass space-y-4 rounded-2xl p-6 lg:col-span-3"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1 block text-xs font-medium text-slate-400">
                  Name
                </label>
                <input
                  id="name"
                  name="user_name"
                  required
                  type="text"
                  placeholder="Jane Doe"
                  className="focus-ring w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1 block text-xs font-medium text-slate-400">
                  Email
                </label>
                <input
                  id="email"
                  name="user_email"
                  required
                  type="email"
                  placeholder="jane@company.com"
                  className="focus-ring w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500"
                />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="mb-1 block text-xs font-medium text-slate-400">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                required
                type="text"
                placeholder="Let's talk about..."
                className="focus-ring w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500"
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-1 block text-xs font-medium text-slate-400">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                placeholder="Tell me about your project or opportunity..."
                className="focus-ring w-full resize-none rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500"
              />
            </div>

            <button type="submit" disabled={status === 'sending'} className="btn-primary focus-ring w-full justify-center disabled:opacity-60">
              <FaPaperPlane />
              {status === 'sending' ? 'Sending…' : 'Send Message'}
            </button>

            {status === 'sent' && (
              <p className="text-center text-sm text-emerald-400">
                Message sent — thanks for reaching out! I'll reply soon.
              </p>
            )}
            {status === 'error' && (
              <p className="text-center text-sm text-amber-400">
                Contact form isn't connected to EmailJS yet — email me directly at {profile.email}.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}

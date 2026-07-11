import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import { profile } from '../data/data'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-10 sm:px-10 lg:px-24">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="font-display text-sm text-slate-400">
          Nethaji<span className="text-accent-500">.</span>dev
        </p>

        <div className="flex items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="focus-ring text-slate-400 transition hover:text-accent-400"
          >
            <FaGithub size={18} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="focus-ring text-slate-400 transition hover:text-accent-400"
          >
            <FaLinkedin size={18} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="focus-ring text-slate-400 transition hover:text-accent-400"
          >
            <FaEnvelope size={18} />
          </a>
        </div>

        <p className="font-mono text-xs text-slate-500">
          © {new Date().getFullYear()} {profile.name}. Built with React &amp; Tailwind.
        </p>
      </div>
    </footer>
  )
}

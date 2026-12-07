import React from 'react'

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600">
      <div className="mx-auto max-w-6xl px-6 py-10">
        {/* Top Row: Brand, Links & Socials */}
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Brand & Tagline */}
          <div className="text-center md:text-left">
            <a href="#" className="text-xl font-bold tracking-tight text-slate-900">
              Ali<span className="text-blue-600">.dev</span>
            </a>
            <p className="mt-1 text-sm text-slate-500">
              Junior Full Stack Developer • Islamabad, Pakistan
            </p>
          </div>

     
          {/* Social / Contact Links */}
          <div className="flex items-center gap-4 text-sm font-medium">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-slate-700 transition hover:border-blue-600 hover:text-blue-600"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-slate-700 transition hover:border-blue-600 hover:text-blue-600"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* Bottom Divider & Copyright */}
        <div className="mt-8 border-t border-slate-100 pt-6 flex flex-col items-center justify-between gap-2 text-xs text-slate-400 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Ali.dev. All rights reserved.</p>
          <p>Built with React &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
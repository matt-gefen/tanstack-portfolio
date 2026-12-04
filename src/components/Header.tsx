import { Link } from '@tanstack/react-router'
import ThemeToggle from './ThemeToggle'
import { useState } from 'react'
import styles from './header.module.css'

export default function Header() {
  const [logoUrl, setLogoUrl] = useState('/M@Logo.png')
  const swapLogoUrl = () => {
    if (logoUrl === '/M@Logo.png') {
      setLogoUrl('/M@LogoWink.png')
    } else {
      setLogoUrl('/M@Logo.png')
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-(--line) bg-(--header-bg) px-4 backdrop-blur-lg">
      <nav className="page-wrap flex flex-wrap items-center gap-x-3 gap-y-2 py-3 sm:py-4">
        <Link
          to="/"
          onMouseEnter={() => {
            swapLogoUrl()
          }}
          onMouseLeave={() => {
            swapLogoUrl()
          }}
          onFocus={() => {
            swapLogoUrl()
          }}
          onBlur={() => {
            swapLogoUrl()
          }}
          className=" px-3 py-1.5 inline-flex items-center gap-2 rounded-full text-sm text-(--sea-ink) no-underline shadow-[0_8px_24px_rgba(30,90,72,0.08)] sm:px-4 sm:py-2 transition hover:-translate-y-0.5"
        >
          <img
            src={logoUrl}
            className="size-10 object-cover bg-emerald-300 rounded-3xl"
          />
          <div className="hidden sm:block">
            <h2 className="m-0 shrink-0 text-base font-semibold tracking-tight">
              Matt Gefen
            </h2>
            <p className="text-xs font-normal">Full Stack Engineer</p>
          </div>
        </Link>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          <div className="flex w-full flex-wrap items-center gap-x-4 gap-y-1 pb-1 text-sm font-semibold sm:w-auto sm:flex-nowrap sm:pb-0 mr-1">
            <Link
              to="/"
              className={styles['nav-link']}
              activeProps={{ className: `nav-link ${styles['is-active']}` }}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={styles['nav-link']}
              activeProps={{ className: `nav-link ${styles['is-active']}` }}
            >
              About
            </Link>
            <Link
              to="/projects"
              className={styles['nav-link']}
              activeProps={{ className: `nav-link ${styles['is-active']}` }}
            >
              Projects
            </Link>
            <Link
              to="/contact"
              className={styles['nav-link']}
              activeProps={{ className: `nav-link ${styles['is-active']}` }}
            >
              Contact
            </Link>
          </div>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}

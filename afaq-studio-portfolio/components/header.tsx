import Link from "next/link"

export default function Header() {
  return (
    <header className="header">
      <nav className="header-inner">
        <Link href="/" className="header-logo">
          <svg className="logo-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
          <span className="logo-text">Afaq Studio</span>
        </Link>
        <div className="header-nav">
          <Link href="/" className="nav-link">Home</Link>
          <Link href="#about" className="nav-link">About</Link>
        </div>
      </nav>
    </header>
  )
}
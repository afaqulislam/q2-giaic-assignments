import Header from "@/components/header"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="page-wrapper">
      <Header />

      <main className="main-content" id="about">
        <section className="about-section">
          <div className="about-hero">
            <div className="about-text">
              <h1 className="about-title">About Me</h1>
              <p className="about-subtitle">
                Building professional digital experiences
              </p>
              <div className="about-description">
                <p>
                  I&apos;m a passionate full-stack developer specializing in modern
                  web technologies. With a focus on clean code, performance,
                  and user experience, I help bring digital products to life.
                </p>
              </div>
            </div>
          </div>

          <div className="about-cards">
            <div className="about-card">
              <div className="card-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                </svg>
              </div>
              <h3 className="card-title">Experience</h3>
              <p className="card-text">
                3+ years building web applications with React, Next.js,
                TypeScript, and modern CSS frameworks.
              </p>
            </div>

            <div className="about-card">
              <div className="card-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
                  <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
                </svg>
              </div>
              <h3 className="card-title">Skills</h3>
              <p className="card-text">
                React 18, Next.js 14, TypeScript, CSS/SCSS, Tailwind CSS,
                Node.js, Git, Vercel, and more.
              </p>
            </div>

            <div className="about-card">
              <div className="card-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-4h2v2h-2zm0-10h2v6h-2z" />
                </svg>
              </div>
              <h3 className="card-title">Goal</h3>
              <p className="card-text">
                Creating fast, accessible, and beautiful digital experiences
                that solve real-world problems.
              </p>
            </div>
          </div>

          <div className="about-stats">
            <div className="stat">
              <span className="stat-number">3+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="stat">
              <span className="stat-number">20+</span>
              <span className="stat-label">Projects Completed</span>
            </div>
            <div className="stat">
              <span className="stat-number">100%</span>
              <span className="stat-label">Client Satisfaction</span>
            </div>
            <div className="stat">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Support Available</span>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
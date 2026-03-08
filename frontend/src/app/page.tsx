import './globals.css';
import Link from 'next/link';
import SlugInput from './SlugInput';

async function getMySurveys() {
  try {
    const res = await fetch('http://localhost:3001/api/surveys', { cache: 'no-store' });
    if (!res.ok) return [];
    return await res.json();
  } catch (err) {
    console.error("Failed to fetch surveys", err);
    return [];
  }
}


export const metadata = {
  title: 'SurveyNova | Next-Gen Analytics Platform',
  description: 'Create, distribute, and analyze surveys with unprecedented power and aesthetic brilliance.',
};

export default async function Home() {
  const surveys = await getMySurveys();

  return (
    <main className="landing-container">
      <nav className="navbar glass-panel animate-fade-up">
        <div className="logo">
          <div className="logo-orb"></div>
          <span className="font-bold">SurveyNova</span>
        </div>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#analytics">Analytics</a>
          <button className="btn-secondary">Log in</button>
          <Link href="/builder" className="btn-primary">Get Started</Link>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <span className="badge animate-fade-up">✨ Advanced Analytics 2.0 is here</span>
          <h1 className="hero-title animate-fade-up delay-1">
            Build Intelligence, NOT <br />
            Just <span className="text-gradient">Surveys.</span>
          </h1>
          <p className="hero-subtitle animate-fade-up delay-2">
            The world's most stunning survey editor meets enterprise-grade data distribution.
            Capture responses dynamically and drill down with our unified high-performance dashboard.
          </p>
          <div className="hero-actions animate-fade-up delay-3">
            <Link href="/builder" className="btn-primary" id="start-building-btn">
              Start Building Free
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <SlugInput />
        </div>

        <div className="hero-visual glass-panel animate-fade-up delay-3">
          {/* Abstract representation of the survey dashboard */}
          <div className="dashboard-mockup">
            <div className="mockup-header">
              <div className="dot red"></div>
              <div className="dot yellow"></div>
              <div className="dot green"></div>
            </div>
            <div className="mockup-body">
              <div className="chart-bar-group">
                <div className="chart-bar" style={{ height: '60%' }}></div>
                <div className="chart-bar" style={{ height: '100%', background: 'linear-gradient(to top, #7c3aed, #f472b6)' }}></div>
                <div className="chart-bar" style={{ height: '40%' }}></div>
                <div className="chart-bar" style={{ height: '80%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {surveys && surveys.length > 0 && (
        <section className="my-surveys-section animate-fade-up delay-4">
          <h2 className="section-title">Your Created Surveys</h2>
          <div className="surveys-grid">
            {surveys.map((s: any) => (
              <div key={s.id} className="survey-card glass-panel">
                <div className="survey-meta">
                  <h3>{s.title}</h3>
                  <p className="survey-desc">{s.description || 'No description provided.'}</p>
                </div>
                <div className="survey-actions">
                  <span className="survey-slug">Slug: {s.unique_slug}</span>
                  <Link href={`/s/${s.unique_slug}`} className="btn-primary btn-small">
                    Take Survey
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <style>{`
        .landing-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem;
        }

        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 2rem;
          margin-bottom: 6rem;
          opacity: 0;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 1.25rem;
        }

        .logo-orb {
          width: 24px;
          height: 24px;
          background: linear-gradient(135deg, #a78bfa, #ec4899);
          border-radius: 50%;
          box-shadow: 0 0 15px rgba(236, 72, 153, 0.5);
        }

        .font-bold {
          font-weight: 700;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 2rem;
          font-weight: 500;
        }

        .nav-links a:hover {
          color: #a78bfa;
          transition: color 0.2s ease;
        }

        .hero {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          opacity: 1;
        }

        .badge {
          display: inline-block;
          padding: 0.5rem 1rem;
          background: rgba(124, 58, 237, 0.1);
          border: 1px solid rgba(124, 58, 237, 0.3);
          border-radius: var(--radius-full);
          font-size: 0.875rem;
          font-weight: 500;
          color: #d8b4fe;
          margin-bottom: 2rem;
          opacity: 0;
        }

        .hero-title {
          font-size: 4rem;
          font-weight: 700;
          margin-bottom: 1.5rem;
          opacity: 0;
        }

        .hero-subtitle {
          font-size: 1.125rem;
          color: #9ca3af;
          line-height: 1.6;
          margin-bottom: 2.5rem;
          max-width: 90%;
          opacity: 0;
        }

        .hero-actions {
          display: flex;
          gap: 1rem;
          opacity: 0;
        }

        .hero-visual {
          width: 100%;
          aspect-ratio: 1 / 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          background: rgba(255, 255, 255, 0.02);
          opacity: 0;
        }

        .dashboard-mockup {
          width: 100%;
          height: 100%;
          background: var(--surface);
          border-radius: var(--radius-md);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0,0,0,0.5);
          border: 1px solid var(--surface-border);
        }

        .mockup-header {
          height: 40px;
          background: rgba(0,0,0,0.2);
          display: flex;
          align-items: center;
          padding: 0 1rem;
          gap: 0.5rem;
        }

        .dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
        }
        .red { background: #ef4444; }
        .yellow { background: #f59e0b; }
        .green { background: #10b981; }

        .mockup-body {
          flex: 1;
          padding: 2rem;
          display: flex;
          align-items: flex-end;
          gap: 1rem;
        }

        .chart-bar-group {
          display: flex;
          align-items: flex-end;
          gap: 1rem;
          width: 100%;
          height: 100%;
        }

        .chart-bar {
          flex: 1;
          background: rgba(255,255,255,0.05);
          border-radius: 4px 4px 0 0;
          transition: height 1s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @media (max-width: 900px) {
          .hero {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .hero-subtitle {
            margin: 0 auto 2.5rem auto;
          }
          .hero-actions {
            justify-content: center;
          }
          .nav-links {
            display: none;
          }
        }

        .my-surveys-section {
          margin-top: 6rem;
        }

        .section-title {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 2rem;
          color: white;
        }

        .surveys-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1.5rem;
        }

        .survey-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 1.5rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg);
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .survey-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.5);
          border-color: rgba(167, 139, 250, 0.4);
        }

        .survey-meta h3 {
          font-size: 1.25rem;
          font-weight: 600;
          color: white;
          margin-bottom: 0.5rem;
        }

        .survey-desc {
          font-size: 0.875rem;
          color: #9ca3af;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          margin-bottom: 1.5rem;
        }

        .survey-actions {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px solid rgba(255,255,255,0.05);
        }

        .survey-slug {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: #d8b4fe;
          background: rgba(124, 58, 237, 0.1);
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
        }

        .btn-small {
          padding: 0.5rem 1rem;
          font-size: 0.875rem;
        }
      `}</style>
    </main>
  );
}

import logo from '../../../docs/octofitapp-small.png'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <header className="hero-banner">
        <div className="container py-5">
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <p className="eyebrow">OctoFit Tracker</p>
              <h1 className="display-5 fw-bold">Train smarter with a modern fitness command center.</h1>
              <p className="lead text-muted">
                Track workouts, manage teams, and compete on a leaderboard from one polished experience.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <a className="btn btn-primary btn-lg" href="#features">Explore features</a>
                <a className="btn btn-outline-secondary btn-lg" href="http://localhost:8000/api/health">API health</a>
              </div>
            </div>
            <div className="col-lg-5 text-center">
              <img src={logo} alt="OctoFit app logo" className="hero-logo" />
            </div>
          </div>
        </div>
      </header>

      <main id="features" className="container py-5">
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h2 className="h5">Activity logging</h2>
                <p className="card-text">Capture workouts, progress, and milestones in a structured dashboard.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h2 className="h5">Team management</h2>
                <p className="card-text">Create groups, coordinate challenges, and share progress with teammates.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h2 className="h5">Leaderboard insights</h2>
                <p className="card-text">Stay motivated with clear rankings and personalized recommendations.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App

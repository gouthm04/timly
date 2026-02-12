import { Link } from 'react-router-dom'

function LandingPage({ stats }) {
  return (
    <section className="landing-layout">
      <section className="landing-hero card">
        <div className="landing-copy">
          <p className="eyebrow">Deadline Manager</p>
          <h1>Plan your week. Protect your deadlines.</h1>
          <p className="landing-subtext">
            A clean workspace to add tasks fast, surface urgency, and finish work before it gets overdue.
          </p>
          <div className="cta-row">
            <Link to="/dashboard" className="btn btn-primary">Open Dashboard</Link>
            <Link to="/add-task" className="btn btn-ghost">Add New Task</Link>
          </div>
          <div className="landing-tags">
            <span>Priority aware</span>
            <span>Deadline driven</span>
            <span>Minimal workflow</span>
          </div>
        </div>

        <div className="landing-panel">
          <h3>Today at a glance</h3>
          <div className="mini-metrics">
            <article>
              <strong>{stats.highUrgency.length}</strong>
              <small>High urgency</small>
            </article>
            <article>
              <strong>{stats.upcoming.length}</strong>
              <small>Upcoming</small>
            </article>
            <article>
              <strong>{stats.overdue.length}</strong>
              <small>Overdue</small>
            </article>
          </div>
          <div className="mini-metrics secondary">
            <article>
              <strong>{stats.total}</strong>
              <small>Total tasks</small>
            </article>
            <article>
              <strong>{stats.completedCount}</strong>
              <small>Completed</small>
            </article>
            <article>
              <strong>{stats.completionRate}%</strong>
              <small>Progress</small>
            </article>
          </div>
          <div className="landing-tip">
            Keep overdue tasks to zero by checking the dashboard first each day.
          </div>
        </div>
      </section>

      <section className="landing-lower">
        <article className="card landing-workflow">
          <h3>Simple 3-step flow</h3>
          <div className="flow-grid">
            <div>
              <span>01</span>
              <p>Add tasks with clear deadlines and priority.</p>
            </div>
            <div>
              <span>02</span>
              <p>Review urgency from dashboard sections.</p>
            </div>
            <div>
              <span>03</span>
              <p>Mark completed and keep overdue at zero.</p>
            </div>
          </div>
        </article>

        <article className="card landing-side">
          <h3>Quick Start</h3>
          <Link to="/add-task" className="quick-link">+ Create your next task</Link>
          <Link to="/tasks" className="quick-link">View task grid and status</Link>
          <Link to="/dashboard" className="quick-link">Check urgency overview</Link>
          <div className="mini-note">
            Tip: use high priority only for tasks that are deadline-critical.
          </div>
        </article>
      </section>
    </section>
  )
}

export default LandingPage

import { Link } from 'react-router-dom'
import Badge from '../components/Badge'
import EmptyState from '../components/EmptyState'
import StatCard from '../components/StatCard'

const getTimeLabel = (days) => {
  if (days < 0) return `${Math.abs(days)} day(s) overdue`
  if (days === 0) return 'Due today'
  return `${days} day(s) left`
}

function TaskSection({ title, tone, tasks, emptyText, getDaysRemaining }) {
  return (
    <article className={`card dashboard-section ${tone}`}>
      <div className="section-head">
        <h2>{title}</h2>
        <span className="count-badge">{tasks.length}</span>
      </div>

      {tasks.length === 0 ? (
        <EmptyState title="All clear" message={emptyText} />
      ) : (
        <ul className="task-list-plain">
          {tasks.map((task) => {
            const daysRemaining = getDaysRemaining(task.deadline)
            return (
              <li key={task.id} className="dashboard-task-item">
                <div>
                  <span>{task.title}</span>
                  <small>
                    <Badge kind={task.priority}>{task.priority}</Badge>
                  </small>
                </div>
                <span className={`time-chip ${daysRemaining < 0 ? 'chip-overdue' : 'chip-safe'}`}>
                  {getTimeLabel(daysRemaining)}
                </span>
              </li>
            )
          })}
        </ul>
      )}
    </article>
  )
}

function DashboardPage({ stats, onQuickAddPath, getDaysRemaining, isLoading }) {
  return (
    <section className="dashboard-wrap">
      <div className="stats-row">
        <StatCard label="Total Tasks" value={stats.total} />
        <StatCard label="Overdue" value={stats.overdue.length} tone="danger" />
        <StatCard label="Due Today" value={stats.dueTodayCount} />
        <StatCard label="Completed" value={`${stats.completionRate}%`} />
      </div>

      <div className="card progress-card">
        <div className="section-head">
          <h2>Overall Progress</h2>
          <small>{stats.completedCount}/{stats.total} completed</small>
        </div>
        <div className="progress-track" role="progressbar" aria-label="Overall completion" aria-valuenow={stats.completionRate} aria-valuemin="0" aria-valuemax="100">
          <div className="progress-fill" style={{ width: `${stats.completionRate}%` }} />
        </div>
      </div>

      {isLoading ? (
        <div className="dashboard-grid">
          <div className="task-skeleton" />
          <div className="task-skeleton" />
          <div className="task-skeleton" />
          <div className="task-skeleton" />
        </div>
      ) : (
        <div className="dashboard-grid">
          <TaskSection
            title="High Urgency"
            tone="section-urgent"
            tasks={stats.highUrgency}
            emptyText="No high-priority tasks waiting right now."
            getDaysRemaining={getDaysRemaining}
          />
          <TaskSection
            title="Upcoming Deadlines"
            tone="section-upcoming"
            tasks={stats.upcoming}
            emptyText="No pending deadlines coming up."
            getDaysRemaining={getDaysRemaining}
          />
          <TaskSection
            title="Overdue Tasks"
            tone="section-overdue"
            tasks={stats.overdue}
            emptyText="Nothing overdue. Keep this streak."
            getDaysRemaining={getDaysRemaining}
          />

          <div className="card dashboard-action">
            <h2>Add New Task</h2>
            <p>Capture work now and keep your queue organized.</p>
            <Link to={onQuickAddPath} className="btn btn-primary">Add Task</Link>
          </div>
        </div>
      )}
    </section>
  )
}

export default DashboardPage

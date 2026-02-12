import { useMemo, useState } from 'react'

function TaskListPage({ tasks, onMarkCompleted, onDeleteTask, getDaysRemaining }) {
  const [filter, setFilter] = useState('all')

  const taskClassByDeadline = (days) => {
    if (days < 0) return 'task-card overdue'
    if (days <= 2) return 'task-card about-to'
    return 'task-card on-time'
  }

  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1
    return new Date(a.deadline) - new Date(b.deadline)
  })

  const timeLabel = (daysRemaining) => {
    if (daysRemaining < 0) return `${Math.abs(daysRemaining)} day(s) overdue`
    if (daysRemaining === 0) return 'Due today'
    return `${daysRemaining} day(s) left`
  }

  const filteredTasks = useMemo(() => {
    if (filter === 'pending') return sortedTasks.filter((task) => !task.completed)
    if (filter === 'completed') return sortedTasks.filter((task) => task.completed)
    if (filter === 'overdue') return sortedTasks.filter((task) => !task.completed && getDaysRemaining(task.deadline) < 0)
    return sortedTasks
  }, [filter, getDaysRemaining, sortedTasks])

  const counts = useMemo(() => {
    const pending = sortedTasks.filter((task) => !task.completed).length
    const completed = sortedTasks.filter((task) => task.completed).length
    const overdue = sortedTasks.filter((task) => !task.completed && getDaysRemaining(task.deadline) < 0).length
    return {
      all: sortedTasks.length,
      pending,
      completed,
      overdue,
    }
  }, [getDaysRemaining, sortedTasks])

  return (
    <section>
      <div className="task-list-header">
        <h2 className="page-title">Task List</h2>
        <div className="task-filters">
          <button type="button" className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>
            All <span>{counts.all}</span>
          </button>
          <button type="button" className={`filter-btn ${filter === 'pending' ? 'active' : ''}`} onClick={() => setFilter('pending')}>
            Pending <span>{counts.pending}</span>
          </button>
          <button type="button" className={`filter-btn ${filter === 'completed' ? 'active' : ''}`} onClick={() => setFilter('completed')}>
            Completed <span>{counts.completed}</span>
          </button>
          <button type="button" className={`filter-btn ${filter === 'overdue' ? 'active' : ''}`} onClick={() => setFilter('overdue')}>
            Overdue <span>{counts.overdue}</span>
          </button>
        </div>
      </div>
      {filteredTasks.length === 0 && (
        <div className="task-empty-message">
          No tasks found for <strong>{filter}</strong>. Try another filter or add a new task.
        </div>
      )}
      <div className="task-grid">
        {filteredTasks.map((task) => {
          const daysRemaining = getDaysRemaining(task.deadline)
          return (
            <article key={task.id} className={taskClassByDeadline(daysRemaining)}>
              <h3>{task.title}</h3>
              <p>{task.description || 'No description'}</p>
              <div className="meta">
                <span><strong>Deadline:</strong> {task.deadline}</span>
                <span><strong>Time Remaining:</strong> {timeLabel(daysRemaining)}</span>
                <span><strong>Status:</strong> {task.completed ? 'Completed' : 'Pending'}</span>
                <span><strong>Priority:</strong> {task.priority}</span>
              </div>
              {!task.completed && (
                <div className="task-actions">
                  <button className="btn btn-ghost" onClick={() => onMarkCompleted(task.id)}>
                    Mark as Completed
                  </button>
                  <button className="btn btn-danger" onClick={() => onDeleteTask(task.id)}>
                    Delete
                  </button>
                </div>
              )}
              {task.completed && (
                <button className="btn btn-danger" onClick={() => onDeleteTask(task.id)}>
                  Delete
                </button>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default TaskListPage

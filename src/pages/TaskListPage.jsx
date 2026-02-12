function TaskListPage({ tasks, onMarkCompleted, getDaysRemaining }) {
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

  return (
    <section>
      <h2 className="page-title">Task List</h2>
      <div className="task-grid">
        {sortedTasks.map((task) => {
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
                <button className="btn btn-ghost" onClick={() => onMarkCompleted(task.id)}>
                  Mark as Completed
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

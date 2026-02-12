import { Link } from 'react-router-dom'
import Badge from './Badge'

function TaskCard({ task, daysRemaining, timeLabel, onMarkCompleted, onDeleteTask, compact = false }) {
  const taskClassByDeadline = () => {
    if (daysRemaining < 0) return 'task-card overdue'
    if (daysRemaining <= 2) return 'task-card about-to'
    return 'task-card on-time'
  }

  return (
    <article className={`${taskClassByDeadline()} ${compact ? 'compact' : ''}`}>
      <div className="task-card-top">
        <h3>{task.title}</h3>
        <div className="task-badges">
          <Badge kind={task.priority}>{task.priority}</Badge>
          <Badge kind={task.completed ? 'completed' : 'pending'}>{task.completed ? 'Completed' : 'Pending'}</Badge>
        </div>
      </div>
      {!compact && <p>{task.description || 'No description'}</p>}
      <div className="meta">
        <span><strong>Deadline:</strong> {task.deadline}</span>
        <span><strong>Time:</strong> {timeLabel(daysRemaining)}</span>
      </div>
      <div className="task-actions">
        {!task.completed && (
          <button className="btn btn-ghost" onClick={() => onMarkCompleted(task.id)}>
            Mark Completed
          </button>
        )}
        <Link className="btn btn-ghost" to={`/edit-task/${task.id}`}>Edit</Link>
        <button className="btn btn-danger" onClick={() => onDeleteTask(task.id)}>Delete</button>
      </div>
    </article>
  )
}

export default TaskCard

import { useMemo, useState } from 'react'
import FilterChips from '../components/FilterChips'
import TaskCard from '../components/TaskCard'
import EmptyState from '../components/EmptyState'

const priorityRank = { high: 0, medium: 1, low: 2 }

function TaskListPage({ tasks, onMarkCompleted, onDeleteTask, getDaysRemaining, isLoading }) {
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState('deadline_asc')
  const [compactView, setCompactView] = useState(false)

  const timeLabel = (daysRemaining) => {
    if (daysRemaining < 0) return `${Math.abs(daysRemaining)} day(s) overdue`
    if (daysRemaining === 0) return 'Due today'
    return `${daysRemaining} day(s) left`
  }

  const baseFiltered = useMemo(() => {
    const q = query.trim().toLowerCase()

    return tasks.filter((task) => {
      const statusMatch =
        filter === 'all' ||
        (filter === 'pending' && !task.completed) ||
        (filter === 'completed' && task.completed) ||
        (filter === 'overdue' && !task.completed && getDaysRemaining(task.deadline) < 0)

      const textMatch =
        q.length === 0 ||
        task.title.toLowerCase().includes(q) ||
        task.description.toLowerCase().includes(q)

      return statusMatch && textMatch
    })
  }, [filter, getDaysRemaining, query, tasks])

  const sortedTasks = useMemo(() => {
    const cloned = [...baseFiltered]

    cloned.sort((a, b) => {
      if (a.completed !== b.completed) return a.completed ? 1 : -1

      if (sortBy === 'deadline_asc') return new Date(a.deadline) - new Date(b.deadline)
      if (sortBy === 'deadline_desc') return new Date(b.deadline) - new Date(a.deadline)
      if (sortBy === 'priority') return priorityRank[a.priority] - priorityRank[b.priority]
      return b.createdAt - a.createdAt
    })

    return cloned
  }, [baseFiltered, sortBy])

  const counts = useMemo(() => {
    const pending = tasks.filter((task) => !task.completed).length
    const completed = tasks.filter((task) => task.completed).length
    const overdue = tasks.filter((task) => !task.completed && getDaysRemaining(task.deadline) < 0).length
    return {
      all: tasks.length,
      pending,
      completed,
      overdue,
    }
  }, [getDaysRemaining, tasks])

  const filterOptions = [
    { value: 'all', label: 'All', count: counts.all },
    { value: 'pending', label: 'Pending', count: counts.pending },
    { value: 'completed', label: 'Completed', count: counts.completed },
    { value: 'overdue', label: 'Overdue', count: counts.overdue },
  ]

  return (
    <section>
      <div className="task-list-header">
        <h2 className="page-title">Task List</h2>
        <FilterChips options={filterOptions} value={filter} onChange={setFilter} />
      </div>

      <div className="task-controls">
        <label className="control-item" htmlFor="task-search">
          Search
          <input
            id="task-search"
            type="search"
            placeholder="Search title or description"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>

        <label className="control-item" htmlFor="task-sort">
          Sort
          <select id="task-sort" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="deadline_asc">Deadline: nearest first</option>
            <option value="deadline_desc">Deadline: latest first</option>
            <option value="priority">Priority: high to low</option>
            <option value="newest">Recently created</option>
          </select>
        </label>

        <button
          type="button"
          className={`btn btn-ghost compact-toggle ${compactView ? 'active' : ''}`}
          aria-pressed={compactView}
          onClick={() => setCompactView((prev) => !prev)}
        >
          {compactView ? 'Standard View' : 'Compact View'}
        </button>
      </div>

      {isLoading && (
        <div className="task-grid" aria-label="Loading tasks">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="task-skeleton" />
          ))}
        </div>
      )}

      {!isLoading && sortedTasks.length === 0 && (
        <EmptyState
          title="No matching tasks"
          message="Try changing filters/search, or add a new task to get started."
        />
      )}

      {!isLoading && sortedTasks.length > 0 && (
        <div className="task-grid">
          {sortedTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              daysRemaining={getDaysRemaining(task.deadline)}
              timeLabel={timeLabel}
              onMarkCompleted={onMarkCompleted}
              onDeleteTask={onDeleteTask}
              compact={compactView}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default TaskListPage

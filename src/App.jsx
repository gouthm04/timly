import { Link, Navigate, Route, Routes } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import LandingPage from './pages/LandingPage'
import DashboardPage from './pages/DashboardPage'
import AddTaskPage from './pages/AddTaskPage'
import TaskListPage from './pages/TaskListPage'

const todayDate = () => new Date().toISOString().split('T')[0]

const seedTasks = [
  {
    id: 1,
    title: 'Client proposal review',
    description: 'Final pass before sendoff',
    deadline: todayDate(),
    priority: 'high',
    completed: false,
  },
  {
    id: 2,
    title: 'Team sprint planning',
    description: 'Align tasks and velocity',
    deadline: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0],
    priority: 'medium',
    completed: false,
  },
]

const getDaysRemaining = (deadline) => {
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  const due = new Date(deadline)
  due.setHours(0, 0, 0, 0)
  return Math.ceil((due - now) / 86400000)
}

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const stored = localStorage.getItem('timly.tasks')
      return stored ? JSON.parse(stored) : seedTasks
    } catch {
      return seedTasks
    }
  })

  useEffect(() => {
    localStorage.setItem('timly.tasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = (task) => {
    setTasks((prev) => [...prev, { ...task, id: Date.now(), completed: false }])
  }

  const markCompleted = (id) => {
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, completed: true } : task)))
  }

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  const stats = useMemo(() => {
    const total = tasks.length
    const pending = tasks.filter((t) => !t.completed)
    const completed = tasks.filter((t) => t.completed)
    const overdue = pending.filter((t) => getDaysRemaining(t.deadline) < 0)
    const upcoming = pending
      .filter((t) => getDaysRemaining(t.deadline) >= 0)
      .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
    const dueToday = pending.filter((t) => getDaysRemaining(t.deadline) === 0)

    const highUrgency = pending
      .filter((t) => t.priority === 'high')
      .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))

    const completionRate = total === 0 ? 0 : Math.round((completed.length / total) * 100)

    return {
      total,
      pendingCount: pending.length,
      completedCount: completed.length,
      completionRate,
      dueTodayCount: dueToday.length,
      overdue,
      upcoming,
      highUrgency,
    }
  }, [tasks])

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link to="/" className="logo">Deadline.</Link>
        <nav className="nav-links">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/add-task">Add Task</Link>
          <Link to="/tasks">Task List</Link>
        </nav>
      </header>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<LandingPage stats={stats} />} />
          <Route
            path="/dashboard"
            element={<DashboardPage stats={stats} onQuickAddPath="/add-task" getDaysRemaining={getDaysRemaining} />}
          />
          <Route path="/add-task" element={<AddTaskPage onAddTask={addTask} />} />
          <Route
            path="/tasks"
            element={
              <TaskListPage
                tasks={tasks}
                onMarkCompleted={markCompleted}
                onDeleteTask={deleteTask}
                getDaysRemaining={getDaysRemaining}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default App

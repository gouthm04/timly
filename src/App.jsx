import { Link, Navigate, Route, Routes } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import LandingPage from './pages/LandingPage'
import DashboardPage from './pages/DashboardPage'
import AddTaskPage from './pages/AddTaskPage'
import TaskListPage from './pages/TaskListPage'
import ToastHost from './components/ToastHost'

const todayDate = () => new Date().toISOString().split('T')[0]
const dateFromNow = (days) => new Date(Date.now() + days * 86400000).toISOString().split('T')[0]

const seedTasks = [
  {
    id: 1,
    title: 'Client proposal review',
    description: 'Final pass before sendoff',
    deadline: dateFromNow(0),
    priority: 'high',
    completed: false,
    createdAt: Date.now() - 9 * 86400000,
  },
  {
    id: 2,
    title: 'Team sprint planning',
    description: 'Align tasks and velocity',
    deadline: dateFromNow(3),
    priority: 'medium',
    completed: false,
    createdAt: Date.now() - 8 * 86400000,
  },
  {
    id: 3,
    title: 'Submit design assignment',
    description: 'Upload final draft and references.',
    deadline: dateFromNow(1),
    priority: 'high',
    completed: false,
    createdAt: Date.now() - 7 * 86400000,
  },
  {
    id: 4,
    title: 'Pay electricity bill',
    description: 'Use auto-pay portal before due time.',
    deadline: dateFromNow(-1),
    priority: 'medium',
    completed: false,
    createdAt: Date.now() - 6 * 86400000,
  },
  {
    id: 5,
    title: 'Backend API research',
    description: 'Compare Express and Fastify for MVP.',
    deadline: dateFromNow(5),
    priority: 'low',
    completed: false,
    createdAt: Date.now() - 5 * 86400000,
  },
  {
    id: 6,
    title: 'Daily workout',
    description: '30 minutes strength + stretch.',
    deadline: dateFromNow(0),
    priority: 'low',
    completed: true,
    createdAt: Date.now() - 4 * 86400000,
  },
  {
    id: 7,
    title: 'Prepare interview questions',
    description: 'Create question bank for candidate screening.',
    deadline: dateFromNow(2),
    priority: 'high',
    completed: false,
    createdAt: Date.now() - 3 * 86400000,
  },
  {
    id: 8,
    title: 'Database schema draft',
    description: 'Define tables for users, tasks, and activity.',
    deadline: dateFromNow(6),
    priority: 'medium',
    completed: false,
    createdAt: Date.now() - 2 * 86400000,
  },
  {
    id: 9,
    title: 'Read product feedback',
    description: 'Summarize user pain points into action items.',
    deadline: dateFromNow(-2),
    priority: 'high',
    completed: false,
    createdAt: Date.now() - 86400000,
  },
  {
    id: 10,
    title: 'Fix lint warnings',
    description: 'Resolve outstanding warnings across UI pages.',
    deadline: dateFromNow(4),
    priority: 'low',
    completed: true,
    createdAt: Date.now(),
  },
]

const getDaysRemaining = (deadline) => {
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  const due = new Date(deadline)
  due.setHours(0, 0, 0, 0)
  return Math.ceil((due - now) / 86400000)
}

const normalizeTask = (task) => ({
  id: task.id,
  title: task.title ?? '',
  description: task.description ?? '',
  deadline: task.deadline ?? todayDate(),
  priority: task.priority ?? 'medium',
  completed: Boolean(task.completed),
  createdAt: task.createdAt ?? Date.now(),
})

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const stored = localStorage.getItem('timly.tasks')
      if (!stored) return seedTasks
      const parsed = JSON.parse(stored)
      return Array.isArray(parsed) ? parsed.map(normalizeTask) : seedTasks
    } catch {
      return seedTasks
    }
  })
  const [toasts, setToasts] = useState([])
  const [isBooting, setIsBooting] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsBooting(false), 300)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    localStorage.setItem('timly.tasks', JSON.stringify(tasks))
  }, [tasks])

  const pushToast = (message, tone = 'info') => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, message, tone }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id))
    }, 2400)
  }

  const addTask = (task) => {
    setTasks((prev) => [...prev, normalizeTask({ ...task, id: Date.now(), completed: false, createdAt: Date.now() })])
    pushToast('Task created', 'success')
  }

  const updateTask = (id, taskUpdates) => {
    setTasks((prev) => prev.map((task) => (task.id === id ? normalizeTask({ ...task, ...taskUpdates }) : task)))
    pushToast('Task updated', 'success')
  }

  const markCompleted = (id) => {
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, completed: true } : task)))
    pushToast('Task marked completed', 'success')
  }

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
    pushToast('Task deleted', 'danger')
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
        <Link to="/" className="logo">Timly.</Link>
        <nav className="nav-links" aria-label="Primary navigation">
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
            element={<DashboardPage stats={stats} onQuickAddPath="/add-task" getDaysRemaining={getDaysRemaining} isLoading={isBooting} />}
          />
          <Route
            path="/add-task"
            element={<AddTaskPage tasks={tasks} onAddTask={addTask} onUpdateTask={updateTask} />}
          />
          <Route
            path="/edit-task/:taskId"
            element={<AddTaskPage tasks={tasks} onAddTask={addTask} onUpdateTask={updateTask} />}
          />
          <Route
            path="/tasks"
            element={
              <TaskListPage
                tasks={tasks}
                onMarkCompleted={markCompleted}
                onDeleteTask={deleteTask}
                getDaysRemaining={getDaysRemaining}
                isLoading={isBooting}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <ToastHost toasts={toasts} />
    </div>
  )
}

export default App

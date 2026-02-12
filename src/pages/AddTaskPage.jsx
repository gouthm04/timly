import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import EmptyState from '../components/EmptyState'

const getToday = () => new Date().toISOString().split('T')[0]

const validateForm = (form) => {
  const errors = {}

  if (!form.title.trim()) {
    errors.title = 'Title is required.'
  } else if (form.title.trim().length < 3) {
    errors.title = 'Title should be at least 3 characters.'
  }

  if (form.description.length > 300) {
    errors.description = 'Description should be 300 characters or fewer.'
  }

  if (!form.deadline) {
    errors.deadline = 'Deadline is required.'
  } else if (form.deadline < getToday()) {
    errors.deadline = 'Deadline cannot be in the past.'
  }

  if (!['low', 'medium', 'high'].includes(form.priority)) {
    errors.priority = 'Choose a valid priority.'
  }

  return errors
}

function AddTaskPage({ tasks, onAddTask, onUpdateTask }) {
  const navigate = useNavigate()
  const { taskId } = useParams()
  const isEditMode = Boolean(taskId)
  const existingTask = tasks.find((task) => String(task.id) === String(taskId))

  const [form, setForm] = useState({
    title: '',
    description: '',
    deadline: '',
    priority: 'medium',
  })
  const [touched, setTouched] = useState({})

  useEffect(() => {
    if (isEditMode && existingTask) {
      setForm({
        title: existingTask.title,
        description: existingTask.description,
        deadline: existingTask.deadline,
        priority: existingTask.priority,
      })
    }
  }, [existingTask, isEditMode])

  const errors = useMemo(() => validateForm(form), [form])
  const isValid = Object.keys(errors).length === 0

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const onBlur = (e) => {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    setTouched({ title: true, description: true, deadline: true, priority: true })
    if (!isValid) return

    if (isEditMode && existingTask) {
      onUpdateTask(existingTask.id, form)
    } else {
      onAddTask(form)
    }
    navigate('/tasks')
  }

  if (isEditMode && !existingTask) {
    return (
      <section className="card">
        <EmptyState title="Task not found" message="This task does not exist anymore. Open task list to continue." />
        <div className="cta-row">
          <Link to="/tasks" className="btn btn-primary">Go to Task List</Link>
        </div>
      </section>
    )
  }

  return (
    <section className="add-task-layout">
      <section className="card form-card">
        <p className="eyebrow">{isEditMode ? 'Update Task' : 'Create New'}</p>
        <h2>{isEditMode ? 'Edit Task' : 'Add Task'}</h2>
        <p className="form-intro">
          {isEditMode ? 'Refine your task details and keep your plan accurate.' : 'Capture what needs to be done and assign a clear deadline.'}
        </p>

        <form onSubmit={onSubmit} className="task-form" noValidate>
          <label htmlFor="title">
            Title
            <input
              id="title"
              name="title"
              value={form.title}
              onChange={onChange}
              onBlur={onBlur}
              placeholder="Ex: Submit project report"
              aria-invalid={Boolean(touched.title && errors.title)}
              aria-describedby={errors.title ? 'title-error' : undefined}
            />
            {touched.title && errors.title && <small id="title-error" className="field-error">{errors.title}</small>}
          </label>

          <label htmlFor="description">
            Description
            <textarea
              id="description"
              name="description"
              value={form.description}
              onChange={onChange}
              onBlur={onBlur}
              placeholder="Add useful context for this task"
              rows="4"
              aria-invalid={Boolean(touched.description && errors.description)}
              aria-describedby={errors.description ? 'description-error' : undefined}
            />
            {touched.description && errors.description && <small id="description-error" className="field-error">{errors.description}</small>}
          </label>

          <div className="form-row">
            <label htmlFor="deadline">
              Deadline (Date)
              <input
                id="deadline"
                type="date"
                name="deadline"
                value={form.deadline}
                onChange={onChange}
                onBlur={onBlur}
                aria-invalid={Boolean(touched.deadline && errors.deadline)}
                aria-describedby={errors.deadline ? 'deadline-error' : undefined}
              />
              {touched.deadline && errors.deadline && <small id="deadline-error" className="field-error">{errors.deadline}</small>}
            </label>

            <label htmlFor="priority">
              Priority
              <select
                id="priority"
                name="priority"
                value={form.priority}
                onChange={onChange}
                onBlur={onBlur}
                aria-invalid={Boolean(touched.priority && errors.priority)}
                aria-describedby={errors.priority ? 'priority-error' : undefined}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
              {touched.priority && errors.priority && <small id="priority-error" className="field-error">{errors.priority}</small>}
            </label>
          </div>

          <button type="submit" className="btn btn-primary create-btn" disabled={!isValid}>
            {isEditMode ? 'Save Changes' : 'Create Task'}
          </button>
        </form>
      </section>

      <aside className="card add-task-art">
        <div className="art-header">
          <span className="dot" />
          <h3>Plan Better</h3>
        </div>
        <p>Set priority and timeline now to avoid last-minute rush later.</p>

        <div className="art-graphic" aria-hidden="true">
          <div className="circle one" />
          <div className="circle two" />
          <div className="card-mini">
            <strong>Weekly Focus</strong>
            <ul>
              <li>Review assignment scope</li>
              <li>Split into actionable tasks</li>
              <li>Finish before deadline day</li>
            </ul>
          </div>
        </div>

        <div className="tips-list">
          <span>High priority: deadline-critical work.</span>
          <span>Medium: important but not urgent today.</span>
          <span>Low: flexible tasks with buffer time.</span>
        </div>
      </aside>
    </section>
  )
}

export default AddTaskPage

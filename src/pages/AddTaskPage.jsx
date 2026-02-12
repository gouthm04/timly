import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function AddTaskPage({ onAddTask }) {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    title: '',
    description: '',
    deadline: '',
    priority: 'medium',
  })

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim() || !form.deadline) return
    onAddTask(form)
    navigate('/tasks')
  }

  return (
    <section className="add-task-layout">
      <section className="card form-card">
        <p className="eyebrow">Create New</p>
        <h2>Add Task</h2>
        <p className="form-intro">Capture what needs to be done and assign a clear deadline.</p>
        <form onSubmit={onSubmit} className="task-form">
          <label>
            Title
            <input name="title" value={form.title} onChange={onChange} placeholder="Ex: Submit project report" required />
          </label>

          <label>
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={onChange}
              placeholder="Add useful context for this task"
              rows="4"
            />
          </label>

          <div className="form-row">
            <label>
              Deadline (Date)
              <input type="date" name="deadline" value={form.deadline} onChange={onChange} required />
            </label>

            <label>
              Priority
              <select name="priority" value={form.priority} onChange={onChange}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </label>
          </div>

          <button type="submit" className="btn btn-primary create-btn">Create Task</button>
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

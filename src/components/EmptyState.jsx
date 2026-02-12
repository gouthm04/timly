function EmptyState({ title, message }) {
  return (
    <div className="empty-state enhanced" role="status" aria-live="polite">
      <div className="empty-icon" aria-hidden="true">◌</div>
      <strong>{title}</strong>
      <p>{message}</p>
    </div>
  )
}

export default EmptyState

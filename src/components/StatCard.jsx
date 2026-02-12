function StatCard({ label, value, tone = 'normal' }) {
  return (
    <article className={`card stat-card ${tone === 'danger' ? 'stat-danger' : ''}`}>
      <small>{label}</small>
      <strong>{value}</strong>
    </article>
  )
}

export default StatCard

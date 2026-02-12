function ToastHost({ toasts }) {
  return (
    <section className="toast-stack" aria-live="polite" aria-label="Notifications">
      {toasts.map((toast) => (
        <article key={toast.id} className={`toast toast-${toast.tone}`}>
          {toast.message}
        </article>
      ))}
    </section>
  )
}

export default ToastHost

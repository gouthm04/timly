function FilterChips({ options, value, onChange }) {
  return (
    <div className="task-filters" role="tablist" aria-label="Task filters">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="tab"
          aria-selected={value === option.value}
          aria-pressed={value === option.value}
          className={`filter-btn ${value === option.value ? 'active' : ''}`}
          onClick={() => onChange(option.value)}
        >
          {option.label} <span>{option.count}</span>
        </button>
      ))}
    </div>
  )
}

export default FilterChips

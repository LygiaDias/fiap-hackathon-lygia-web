interface ToggleProps {
  id: string
  label: string
  description?: string
  checked: boolean
  onChange: (checked: boolean) => void
}

export function Toggle({ id, label, description, checked, onChange }: ToggleProps) {
  return (
    <div className="toggle-row">
      <div className="toggle-row__text">
        <label htmlFor={id}>{label}</label>
        {description && <p className="toggle-row__description">{description}</p>}
      </div>
      <input
        type="checkbox"
        role="switch"
        id={id}
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
    </div>
  )
}

interface RadioOption<T extends string> {
  value: T
  label: string
  description?: string
}

interface RadioGroupProps<T extends string> {
  legend: string
  name: string
  options: RadioOption<T>[]
  value: T
  onChange: (value: T) => void
}

export function RadioGroup<T extends string>({ legend, name, options, value, onChange }: RadioGroupProps<T>) {
  return (
    <fieldset className="radio-group">
      <legend>{legend}</legend>
      <div className="radio-group__options">
        {options.map((option) => {
          const inputId = `${name}-${option.value}`
          return (
            <label key={option.value} htmlFor={inputId} className="radio-card">
              <input
                type="radio"
                id={inputId}
                name={name}
                value={option.value}
                checked={value === option.value}
                onChange={() => onChange(option.value)}
              />
              <span className="radio-card__label">{option.label}</span>
              {option.description && <span className="radio-card__description">{option.description}</span>}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

export default function FormField({
  name, label, type = 'text', as = 'input', value, onChange, error, ...options
}) {
  const id = `order-${name}`
  const props = {
    ...options,
    id, name, value, onChange,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${id}-error` : undefined,
  }

  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      {as === 'textarea' ? <textarea {...props} rows={4} /> : <input {...props} type={type} />}
      {error && <p className="field-error" id={`${id}-error`}>{error}</p>}
    </div>
  )
}

interface InputProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  type?: 'text' | 'search'
  hideLabel?: boolean
}

export default function Input({ id, label, value, onChange, placeholder, type = 'text', hideLabel = false }: InputProps) {
  return (
    <div>
      <label htmlFor={id} className={hideLabel ? 'sr-only' : 'mb-2 block text-sm text-muted'}>{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded border border-muted bg-surface px-3 py-2 text-sm placeholder:text-muted focus:border-accent focus-visible:outline-none"
      />
    </div>
  )
}

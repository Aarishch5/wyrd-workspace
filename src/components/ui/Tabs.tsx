import { useId, useRef, useState } from 'react'
import type { ReactNode } from 'react'

interface TabsProps {
  label: string
  items: { id: string; label: string; content: ReactNode }[]
}

export default function Tabs({ label, items }: TabsProps) {
  const [selected, setSelected] = useState(0)
  const id = useId()
  const buttons = useRef<(HTMLButtonElement | null)[]>([])

  return (
    <div>
      <div role="tablist" aria-label={label} className="flex flex-wrap gap-2 border-b border-border">
        {items.map((item, index) => (
          <button
            key={item.id}
            ref={(button) => { buttons.current[index] = button }}
            id={`${id}-${item.id}-tab`}
            type="button"
            role="tab"
            aria-selected={selected === index}
            aria-controls={`${id}-${item.id}-panel`}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => {
              let next = index
              if (event.key === 'ArrowRight') next = (index + 1) % items.length
              else if (event.key === 'ArrowLeft') next = (index - 1 + items.length) % items.length
              else if (event.key === 'Home') next = 0
              else if (event.key === 'End') next = items.length - 1
              else return
              event.preventDefault()
              setSelected(next)
              buttons.current[next]?.focus()
            }}
            className={`min-h-11 border-b-2 px-3 py-2 text-sm ${selected === index ? 'border-accent font-medium text-accent' : 'border-transparent text-muted hover:text-main'}`}
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item, index) => (
        <div
          key={item.id}
          id={`${id}-${item.id}-panel`}
          role="tabpanel"
          aria-labelledby={`${id}-${item.id}-tab`}
          hidden={selected !== index}
          tabIndex={0}
          className="pt-4"
        >
          {item.content}
        </div>
      ))}
    </div>
  )
}

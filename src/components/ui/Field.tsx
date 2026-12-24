import { useId, type ComponentProps, type ReactNode } from 'react'

type FieldText = {
  label: string
  /** Extra help shown under the label. */
  hint?: string
  /** What is wrong and how to fix it. Shown only when present. */
  error?: string
}

const control =
  'min-h-13 w-full min-w-0 rounded-control border border-muted bg-block px-4 py-3 text-body text-ink transition-colors placeholder:text-muted hover:border-ink aria-invalid:border-accent aria-invalid:ring-1 aria-invalid:ring-accent'

function useField({ hint, error }: FieldText) {
  const id = useId()
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`]
    .filter(Boolean)
    .join(' ')

  return {
    id,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy || undefined,
  }
}

type FieldFrameProps = FieldText & { id: string; children: ReactNode }

function FieldFrame({ id, label, hint, error, children }: FieldFrameProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-medium">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="-mt-1 text-small text-muted">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className="text-small text-accent">
          {error}
        </p>
      )}
    </div>
  )
}

type TextFieldProps = FieldText & Omit<ComponentProps<'input'>, 'className'>

export function TextField({ label, hint, error, ...props }: TextFieldProps) {
  const field = useField({ label, hint, error })
  return (
    <FieldFrame id={field.id} label={label} hint={hint} error={error}>
      <input
        {...props}
        {...field}
        className={`${control} appearance-none text-left`}
      />
    </FieldFrame>
  )
}

type SelectFieldProps = FieldText &
  Omit<ComponentProps<'select'>, 'className' | 'children'> & {
    options: (string | { value: string; label: string })[]
  }

export function SelectField({
  label,
  hint,
  error,
  options,
  ...props
}: SelectFieldProps) {
  const field = useField({ label, hint, error })
  return (
    <FieldFrame id={field.id} label={label} hint={hint} error={error}>
      <div className="relative">
        <select
          {...props}
          {...field}
          className={`${control} cursor-pointer appearance-none pr-12`}
        >
          {options.map((option) => {
            const { value, label: text } =
              typeof option === 'string'
                ? { value: option, label: option }
                : option
            return (
              <option key={value} value={value}>
                {text}
              </option>
            )
          })}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 12 8"
          className="pointer-events-none absolute top-1/2 right-5 w-3 -translate-y-1/2 fill-none stroke-current stroke-[1.5]"
        >
          <path d="m1 1.5 5 5 5-5" />
        </svg>
      </div>
    </FieldFrame>
  )
}

type TextAreaFieldProps = FieldText &
  Omit<ComponentProps<'textarea'>, 'className'>

export function TextAreaField({
  label,
  hint,
  error,
  ...props
}: TextAreaFieldProps) {
  const field = useField({ label, hint, error })
  return (
    <FieldFrame id={field.id} label={label} hint={hint} error={error}>
      <textarea rows={4} {...props} {...field} className={control} />
    </FieldFrame>
  )
}

type FormValue = unknown

function append(form: FormData, key: string, value: FormValue) {
  if (value === undefined || value === null) return

  if (value instanceof Blob) {
    form.append(key, value)
  } else if (Array.isArray(value)) {
    value.forEach((item, index) => {
      // Files and primitives → key[] ; objects → key[0][field]
      const isNested = item !== null && typeof item === 'object' && !(item instanceof Blob)
      append(form, isNested ? `${key}[${index}]` : `${key}[]`, item)
    })
  } else if (value instanceof Date) {
    form.append(key, value.toISOString())
  } else if (typeof value === 'object') {
    Object.entries(value as Record<string, FormValue>).forEach(([child, childValue]) =>
      append(form, `${key}[${child}]`, childValue),
    )
  } else if (typeof value === 'boolean') {
    form.append(key, value ? '1' : '0')
  } else {
    form.append(key, String(value))
  }
}

/**
 * Converts a plain object into FormData using Laravel's bracket conventions:
 * arrays → `key[]`, nested objects → `key[child]`, booleans → 1/0, null/undefined skipped.
 */
export function toFormData(data: object): FormData {
  const form = new FormData()
  Object.entries(data).forEach(([key, value]) => append(form, key, value))
  return form
}

/** The card grid: one column on phones, two on tablets, three on wide pages (`narrow` stops at two). */
export const gridClass = (width: 'wide' | 'narrow' = 'wide') =>
  `grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 ${width === 'wide' ? 'lg:grid-cols-3' : ''}`

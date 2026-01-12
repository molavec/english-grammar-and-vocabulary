

const textColors = {
  green: 'text-green-700',
  blue: 'text-blue-700',
  purple: 'text-purple-700',
  slate: 'text-slate-700'
}

const bgColors = {
  green: 'bg-green-500',
  blue: 'bg-blue-500',
  purple: 'bg-purple-500',
  slate: 'bg-slate-500'
}

const borderColors = {
  green: 'border-green-700',
  blue: 'border-blue-700',
  purple: 'border-purple-700',
  slate: 'border-slate-700'
}

const getTenseCategoryColor = (cat: string) => {
  if (cat.includes('Present')) return 'green'
  if (cat.includes('Past')) return 'blue'
  if (cat.includes('Future')) return 'purple'
  return 'slate'
}

export const getCategoryClasses = (cat: string) => {
  const color = getTenseCategoryColor(cat)
  return {
    text: textColors[color],
    bg: bgColors[color],
    border: borderColors[color]
  }
}
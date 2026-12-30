const looks = {
  brand: 'bg-brand text-ink hover:bg-paper',
  ink: 'bg-ink text-paper hover:bg-brand hover:text-ink',
  outline: 'border border-current hover:border-brand hover:bg-brand hover:text-ink',
}

export default function Button({ look = 'brand', className = '', ...props }) {
  return (
    <a
      className={`inline-flex min-h-13 items-center justify-center px-7 text-center font-semibold transition-colors duration-300 ${looks[look]} ${className}`}
      {...props}
    />
  )
}

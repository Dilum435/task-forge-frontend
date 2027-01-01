const styles = {
  primary: 'bg-linear-to-r from-[#1249b8] to-[#0468ff] text-white shadow-lg shadow-[#0468ff]/25 hover:shadow-xl hover:shadow-[#0468ff]/35 hover:brightness-110',
  outline: 'border border-slate-200 bg-white text-[#071a52] shadow-sm hover:border-slate-300 hover:bg-slate-50',
  soft: 'border border-blue-200 bg-brand-light text-brand-dark hover:bg-blue-100',
}

export default function Button({ variant = 'primary', className = '', ...props }) {
  return (
    <button
      className={`group flex h-13 w-full items-center justify-center gap-3 rounded-2xl px-4 text-sm font-semibold transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0468ff] enabled:hover:-translate-y-0.5 enabled:active:translate-y-0 disabled:opacity-70 ${styles[variant]} ${className}`}
      {...props}
    />
  )
}

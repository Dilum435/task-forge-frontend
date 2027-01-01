import { useState } from 'react'

const icons = {
  email: <path d="M4 5h16a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1zM3.5 6.5l8.5 6.5 8.5-6.5" />,
  password: <path d="M6 10h12a1 1 0 011 1v8a2 2 0 01-2 2H7a2 2 0 01-2-2v-8a1 1 0 011-1zM8 10V7a4 4 0 018 0v3M12 14.5v2.5" />,
}

function Icon({ children }) {
  return (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  )
}

export default function TextField({ label, type = 'text', ...props }) {
  const [show, setShow] = useState(false)
  const isPassword = type === 'password'

  return (
    <div className="group flex h-13 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 text-slate-400 transition hover:border-slate-300 focus-within:border-[#0468ff] focus-within:bg-white focus-within:text-[#0468ff] focus-within:ring-4 focus-within:ring-[#0468ff]/10">
      {icons[type] && <Icon>{icons[type]}</Icon>}
      <input
        className="h-full w-full min-w-0 bg-transparent text-sm text-[#071a52] outline-none placeholder:text-slate-400 read-only:text-slate-500"
        required
        {...props}
        type={isPassword && show ? 'text' : type}
        placeholder={label}
        aria-label={label}
      />
      {isPassword && (
        <button type="button" className="-mr-1 rounded-lg p-1 text-slate-400 transition hover:text-[#0468ff] focus-visible:outline-2 focus-visible:outline-[#0468ff]" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>
          <Icon>
            <path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z" />
            <circle cx="12" cy="12" r="3" />
            {!show && <path d="M4 20L20 4" />}
          </Icon>
        </button>
      )}
    </div>
  )
}

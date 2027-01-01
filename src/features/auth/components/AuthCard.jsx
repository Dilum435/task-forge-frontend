import Logo from '../../../components/Logo.jsx'

export default function AuthCard({ title, subtitle, children }) {
  return (
    <div className="w-full max-w-[24rem]">
      <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-linear-to-b from-white to-[#e8f1ff] shadow-md ring-1 shadow-[#0468ff]/10 ring-[#0468ff]/10">
        <Logo className="size-10 text-[#0b63f6]" />
      </div>
      <h1 className="mt-4 text-center text-[1.75rem] leading-tight font-bold tracking-tight text-[#071a52]">{title}</h1>
      <p className="mt-1.5 mb-7 text-center text-sm text-slate-500">{subtitle}</p>
      {children}
    </div>
  )
}

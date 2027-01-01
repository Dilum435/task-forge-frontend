import { Outlet } from 'react-router-dom'
import illustration from '../assets/auth-illustration.svg'
import Logo from '../components/Logo.jsx'

// Glossy background circles on mobile
const bubbles = [
  '-top-16 -left-24 size-56',
  '-top-28 -right-20 size-60',
  'top-44 -left-32 size-60',
  'top-40 -right-36 size-64',
  '-bottom-24 -left-24 size-60',
  '-bottom-20 -right-28 size-64',
]

export default function AuthLayout() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-linear-to-b from-[#001650] via-[#0041c4] via-40% to-[#e8f0ff] to-65% lg:grid lg:grid-cols-[51.6%_48.4%] lg:bg-white lg:bg-none">
      {bubbles.map((position) => (
        <div key={position} className={`absolute -z-10 rounded-full bg-linear-to-bl from-[#1677ff]/70 to-[#0038a8]/20 lg:hidden ${position}`} />
      ))}

      <aside className="relative z-10 flex flex-col items-center px-4 pt-7 text-center text-white lg:z-0 lg:justify-center lg:overflow-hidden lg:bg-linear-to-b lg:from-[#0b1f46] lg:from-30% lg:to-[#165df0] lg:py-10 lg:[clip-path:polygon(0_0,100%_0,83%_100%,0_100%)]">
        {/* Soft circle, bottom left of the desktop panel */}
        <div className="absolute top-[55%] -left-72 hidden size-[41rem] rounded-full bg-[#2a6ae0]/15 lg:block" />

        <p className="flex items-center gap-2 text-xl font-semibold lg:absolute lg:top-7 lg:left-10 lg:text-3xl lg:font-bold">
          <Logo className="size-10 text-[#1a75ff] lg:text-[#1a5fe0]" />
          <span className="lg:hidden">
            Task<span className="text-[#1e9bff]">Forge</span>
          </span>
          <span className="hidden lg:inline">
            TASK <span className="text-[#1a5fe6]">FORGE</span>
          </span>
        </p>

        <div className="relative lg:mr-14">
          <h2 className="mt-4 text-[1.7rem] leading-tight font-bold lg:mt-10 lg:text-5xl lg:leading-[1.65]">
            Plan. organize.
            <span className="block text-[2.1rem] text-[#1e9bff] lg:text-5xl lg:text-[#1553d6]">
              Achieve<span className="lg:hidden">.</span>
            </span>
          </h2>
          <p className="mt-1 text-sm lg:mt-6 lg:text-2xl lg:leading-9 lg:font-semibold">
            Make every second count.
            <br />
            Sign in now
          </p>
          <img src={illustration} alt="" className="relative z-10 mx-auto mt-2 -mb-5 w-40 lg:mt-7 lg:mb-0 lg:w-72" />
        </div>
      </aside>

      <main className="relative mx-4 mb-5 flex justify-center rounded-[2rem] bg-white/95 px-5 pt-7 pb-5 shadow-xl shadow-blue-900/20 sm:mx-auto sm:w-full sm:max-w-md lg:m-0 lg:max-w-none lg:items-center lg:rounded-none lg:bg-white lg:p-10 lg:shadow-none">
        <Outlet />
      </main>
    </div>
  )
}

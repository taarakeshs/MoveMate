import { HeartPulse } from 'lucide-react'

function Logo() {
  return (
    <div className="flex flex-col items-center text-center">

      <div className="bg-[#E3EDDF] p-5 rounded-2xl mb-5">
        <HeartPulse
          size={42}
          className="text-[#50795C]"
        />
      </div>

      <h1 className="text-5xl font-bold text-[#50795C]">
        MoveMate
      </h1>

      <p className="mt-3 text-lg text-slate-600">
        Your Recovery, Our Priority
      </p>

    </div>
  )
}

export default Logo

import { useNavigate } from 'react-router-dom'
import {
  UserRound,
  Stethoscope,
  ArrowRight,
  ArrowLeft
} from 'lucide-react'

function RoleSelection() {

  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-[#F8F6F0] flex items-center justify-center p-6">

      <div className="w-full max-w-md">

        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-slate-500 hover:text-[#50795C] cursor-pointer mb-8"
        >
          <ArrowLeft size={20} />
          Back
        </button>

        <h1 className="text-3xl font-bold text-[#50795C]">
          Welcome to MoveMate
        </h1>

        <p className="mt-3 text-slate-600">
          Choose how you would like to continue.
        </p>

        {/* Patient Card */}

        <button
          onClick={() => navigate('/patient/login')}
          className="mt-8 w-full flex items-center gap-4 bg-[#E3EDDF] border border-[#A8C3A0] p-5 rounded-2xl text-left hover:shadow-md transition-all cursor-pointer"
        >

          <div className="bg-white p-3 rounded-xl">
            <UserRound
              size={30}
              className="text-[#50795C]"
            />
          </div>

          <div className="flex-1">

            <h2 className="text-lg font-semibold text-[#344054]">
              I'm a Patient
            </h2>

            <p className="text-sm text-slate-600 mt-1">
              Continue your recovery journey.
            </p>

          </div>

          <ArrowRight className="text-[#50795C]" />

        </button>

        {/* Therapist Card */}

        <button
          onClick={() => navigate('/therapist/login')}
          className="mt-4 w-full flex items-center gap-4 bg-white border border-slate-200 p-5 rounded-2xl text-left hover:shadow-md transition-all cursor-pointer"
        >

          <div className="bg-[#E3EDDF] p-3 rounded-xl">
            <Stethoscope
              size={30}
              className="text-[#50795C]"
            />
          </div>

          <div className="flex-1">

            <h2 className="text-lg font-semibold text-[#344054]">
              I'm a Physiotherapist
            </h2>

            <p className="text-sm text-slate-600 mt-1">
              Support and manage your patients.
            </p>

          </div>

          <ArrowRight className="text-[#50795C]" />

        </button>

        <p className="mt-8 text-center text-sm text-slate-500">
          Better recovery begins with small steps.
        </p>

      </div>

    </div>
  )
}

export default RoleSelection

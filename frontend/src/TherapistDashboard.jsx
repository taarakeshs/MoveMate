import DemoPlan from "./DemoPlan"
function TherapistDashboard({ onBack, plan, onSavePlan }) {
  return (
    <div className="min-h-screen bg-[#F8F6F0] px-5 py-8 sm:px-8">
      <div className="mx-auto max-w-5xl">

        {/* Top bar */}
        <header className="flex items-center justify-between">
          <div>
            <p className="text-xl font-bold text-[#50795C]">
              MoveMate
            </p>

            <p className="text-xs text-slate-500">
              Physiotherapist workspace
            </p>
          </div>

          <button
            type="button"
            onClick={onBack}
            className="rounded-xl border border-[#DDE7DD] bg-white px-4 py-2 text-sm font-medium text-[#34553D] hover:bg-[#EEF4EE]"
          >
            Switch role
          </button>
        </header>

        {/* Welcome */}
        <section className="mt-12">
          <p className="text-sm font-medium text-[#50795C]">
            YOUR WORKSPACE
          </p>

          <h1 className="mt-2 text-3xl font-bold text-[#263B2D] sm:text-4xl">
            Welcome, physiotherapist
          </h1>

          <p className="mt-3 max-w-2xl text-slate-600">
            Manage recovery plans and stay connected with your patients
            in one place.
          </p>
        </section>
<DemoPlan
  role="therapist"
  plan={plan}
  onSavePlan={onSavePlan}
/>
        {/* Dashboard cards */}
        <section className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-[#E1E9DF] bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-[#50795C]">
              YOUR PATIENTS
            </p>

            <h2 className="mt-2 text-xl font-semibold text-[#263B2D]">
              Patient list
            </h2>

            <div className="mt-5 rounded-2xl bg-[#F1F6EF] p-5">
              <p className="font-medium text-[#34553D]">
                No patients added yet
              </p>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Your assigned patients will appear here once patient
                management is connected.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-[#E1E9DF] bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-[#50795C]">
              RECOVERY PLANS
            </p>

            <h2 className="mt-2 text-xl font-semibold text-[#263B2D]">
              Exercise plans
            </h2>

            <div className="mt-5 rounded-2xl bg-[#F8F6F0] p-5">
              <p className="font-medium text-[#34553D]">
                No plans created yet
              </p>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                You’ll be able to create and update plans for your
                patients in a future phase.
              </p>
            </div>
          </div>
        </section>

        {/* Messages */}
        <section className="mt-5 rounded-3xl bg-[#50795C] p-6 text-white sm:p-8">
          <p className="text-sm font-medium text-[#DCEADD]">
            STAY CONNECTED
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            Patient messages
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#EFF6EF]">
            Patient questions and messages will appear here when
            messaging is connected.
          </p>
        </section>

        <p className="mt-6 text-center text-xs text-slate-500">
          Demo dashboard · No patient information is stored yet
        </p>
      </div>
    </div>
  )
}

export default TherapistDashboard
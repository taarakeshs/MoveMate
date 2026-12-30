import DemoPlan from "./DemoPlan"
function PatientDashboard({ onBack, plan }) {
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
              Your Recovery, Our Priority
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
            YOUR PERSONAL RECOVERY SPACE
          </p>

          <h1 className="mt-2 text-3xl font-bold text-[#263B2D] sm:text-4xl">
            Welcome to your recovery journey
          </h1>

          <p className="mt-3 max-w-2xl text-slate-600">
            Take things one step at a time. Your physiotherapist’s plan
            and support will be here when you need them.
          </p>
        </section>
<DemoPlan role="patient" plan={plan} />
        {/* Dashboard cards */}
        <section className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-[#E1E9DF] bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-[#50795C]">
              YOUR DAILY PLAN
            </p>

            <h2 className="mt-2 text-xl font-semibold text-[#263B2D]">
              Today’s activities
            </h2>

            <div className="mt-5 rounded-2xl bg-[#F1F6EF] p-5">
              <p className="font-medium text-[#34553D]">
                No activities assigned yet
              </p>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Once your physiotherapist creates a plan, your
                activities will appear here.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-[#E1E9DF] bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-[#50795C]">
              YOUR PROGRESS
            </p>

            <h2 className="mt-2 text-xl font-semibold text-[#263B2D]">
              Every step matters
            </h2>

            <div className="mt-5 rounded-2xl bg-[#F8F6F0] p-5">
              <p className="font-medium text-[#34553D]">
                Your progress will appear here
              </p>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                As you complete activities, you’ll be able to look back
                on your journey.
              </p>
            </div>
          </div>
        </section>

        {/* Support */}
        <section className="mt-5 rounded-3xl bg-[#50795C] p-6 text-white sm:p-8">
          <p className="text-sm font-medium text-[#DCEADD]">
            YOU’RE NOT ALONE
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            Need help with your plan?
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#EFF6EF]">
            Your physiotherapist is the right person to ask about your
            exercises or any concerns during recovery.
          </p>

          <p className="mt-5 text-sm text-[#E1EEE2]">
            Messaging with your therapist will be available in a future
            update.
          </p>
        </section>

        <p className="mt-6 text-center text-xs text-slate-500">
          Demo dashboard · Your information is not saved yet
        </p>
      </div>
    </div>
  )
}

export default PatientDashboard
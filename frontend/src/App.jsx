import { useEffect, useState } from "react"
import PatientDashboard from "./PatientDashboard"
import TherapistDashboard from "./TherapistDashboard"

const API_URL = "http://127.0.0.1:8000/api/demo-plan"

function App() {
  const [screen, setScreen] = useState("welcome")
  const [plan, setPlan] = useState("")
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState("")

  useEffect(() => {
    const controller = new AbortController()

    async function loadPlan() {
      try {
        const response = await fetch(API_URL, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error("Could not load the plan.")
        }

        const data = await response.json()
        setPlan(data.instructions)
      } catch (error) {
        if (error.name !== "AbortError") {
          setLoadError(
            "Could not connect to the backend. Check that it is running on port 8000."
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadPlan()

    return () => controller.abort()
  }, [])

  async function savePlan(instructions) {
    const response = await fetch(API_URL, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ instructions }),
    })

    if (!response.ok) {
      throw new Error("Could not save the plan.")
    }

    const data = await response.json()
    setPlan(data.instructions)
    setLoadError("")
  }

  return (
    <div className="min-h-screen bg-[#F8F6F0]">
      {loading && (
        <p className="bg-[#EEF4EE] p-3 text-center text-sm text-[#34553D]">
          Connecting to the demo backend...
        </p>
      )}

      {loadError && (
        <p
          role="alert"
          className="bg-red-100 p-3 text-center text-sm text-red-800"
        >
          {loadError}
        </p>
      )}

      {screen === "welcome" && (
        <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
          <h1 className="text-5xl font-bold text-[#50795C]">
            MoveMate
          </h1>

          <p className="mt-4 text-lg text-slate-600">
            Your Recovery, Our Priority
          </p>

          <button
            type="button"
            onClick={() => setScreen("role")}
            className="mt-8 rounded-xl bg-[#50795C] px-8 py-3 text-white transition-colors hover:bg-[#34553D]"
          >
            Get Started
          </button>
        </div>
      )}

      {screen === "role" && (
        <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
          <h1 className="text-3xl font-bold text-[#50795C] sm:text-4xl">
            Welcome to MoveMate
          </h1>

          <p className="mt-3 text-slate-600">
            How will you be using MoveMate?
          </p>

          <div className="mt-8 flex w-full max-w-md flex-col gap-4">
            <button
              type="button"
              onClick={() => setScreen("patient")}
              className="rounded-2xl border border-[#DDE7DD] bg-white p-6 text-left shadow-sm transition hover:border-[#50795C] hover:shadow-md"
            >
              <span className="block text-xl font-semibold text-[#34553D]">
                I’m a Patient
              </span>

              <span className="mt-2 block text-sm text-slate-600">
                Follow your therapist’s plan and track your progress.
              </span>
            </button>

            <button
              type="button"
              onClick={() => setScreen("therapist")}
              className="rounded-2xl border border-[#DDE7DD] bg-white p-6 text-left shadow-sm transition hover:border-[#50795C] hover:shadow-md"
            >
              <span className="block text-xl font-semibold text-[#34553D]">
                I’m a Physiotherapist
              </span>

              <span className="mt-2 block text-sm text-slate-600">
                Create exercise plans and support your patients.
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setScreen("welcome")}
            className="mt-8 text-sm font-medium text-[#50795C] hover:underline"
          >
            ← Back
          </button>
        </div>
      )}

      {screen === "patient" && (
        <PatientDashboard
          onBack={() => setScreen("role")}
          plan={plan}
        />
      )}

      {screen === "therapist" && (
        <TherapistDashboard
          onBack={() => setScreen("role")}
          plan={plan}
          onSavePlan={savePlan}
        />
      )}
    </div>
  )
}

export default App
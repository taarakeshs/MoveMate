import { useState } from "react"

function DemoPlan({ role, plan, onSavePlan }) {
  const [draft, setDraft] = useState("")
  const [status, setStatus] = useState("")
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()

    const cleanedDraft = draft.trim()

    if (!cleanedDraft) {
      setError("Please enter some demo instructions.")
      return
    }

    setError("")
    setStatus("")
    setSaving(true)

    try {
      await onSavePlan(cleanedDraft)
      setDraft("")
      setStatus("Demo plan saved to the backend.")
    } catch {
      setError(
        "Could not save the plan. Check that the backend is running and try again."
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="mt-8 rounded-3xl border border-[#E1E9DF] bg-white p-6 shadow-sm">
      <p className="text-sm font-medium text-[#50795C]">
        DEMO PLAN
      </p>

      {role === "therapist" ? (
        <>
          <h2 className="mt-2 text-xl font-semibold text-[#263B2D]">
            Create a plan for the demo patient
          </h2>

          <p className="mt-2 text-sm text-slate-600">
            Enter fictional instructions to test the connection to the backend.
          </p>

          <form onSubmit={handleSubmit} className="mt-5">
            <label
              htmlFor="plan"
              className="block text-sm font-medium text-[#34553D]"
            >
              Plan instructions
            </label>

            <textarea
              id="plan"
              value={draft}
              onChange={(event) => {
                setDraft(event.target.value)
                setStatus("")
                setError("")
              }}
              rows="4"
              maxLength={2000}
              placeholder="Enter fictional plan instructions..."
              className="mt-2 w-full rounded-xl border border-[#DDE7DD] p-3 text-slate-700 outline-none focus:border-[#50795C]"
              required
            />

            <button
              type="submit"
              disabled={saving}
              className="mt-4 rounded-xl bg-[#50795C] px-5 py-3 font-medium text-white hover:bg-[#34553D] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save demo plan"}
            </button>

            {status && (
              <p role="status" className="mt-3 text-sm text-[#34553D]">
                {status}
              </p>
            )}

            {error && (
              <p role="alert" className="mt-3 text-sm text-red-700">
                {error}
              </p>
            )}
          </form>
        </>
      ) : (
        <>
          <h2 className="mt-2 text-xl font-semibold text-[#263B2D]">
            Your therapist’s demo plan
          </h2>

          {plan ? (
            <p className="mt-4 whitespace-pre-wrap rounded-2xl bg-[#F1F6EF] p-5 text-slate-700">
              {plan}
            </p>
          ) : (
            <p className="mt-4 rounded-2xl bg-[#F1F6EF] p-5 text-slate-600">
              No demo plan has been created yet.
            </p>
          )}
        </>
      )}

      <p className="mt-4 text-xs text-slate-500">
        Demo only. The plan is cleared when the backend restarts.
      </p>
    </section>
  )
}

export default DemoPlan

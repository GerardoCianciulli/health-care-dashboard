import { useEffect, useState } from 'react'
import { fetchPatients } from './api/patients'
import type { Patient } from './types'
import Header from './components/Header'
import PatientsList from './components/PatientsList'
import DiagnosisHistory from './components/DiagnosisHistory'
import DiagnosticList from './components/DiagnosticList'
import PatientProfile from './components/PatientProfile'
import LabResults from './components/LabResults'

// The design shows Jessica Taylor; open on her if she's in the data.
const DEFAULT_PATIENT = 'Jessica Taylor'

type LoadState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; patients: Patient[] }

function App() {
  const [state, setState] = useState<LoadState>({ status: 'loading' })
  const [selectedIndex, setSelectedIndex] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    fetchPatients(controller.signal)
      .then((patients) => {
        const preferred = patients.findIndex((p) => p.name === DEFAULT_PATIENT)
        setSelectedIndex(preferred >= 0 ? preferred : 0)
        setState({ status: 'ready', patients })
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        setState({
          status: 'error',
          message: error instanceof Error ? error.message : 'Could not load patients.',
        })
      })
    return () => controller.abort()
  }, [])

  const patients = state.status === 'ready' ? state.patients : []
  const patient = patients[selectedIndex]

  return (
    <div className="app">
      <Header />

      {state.status === 'loading' && (
        <main className="status" aria-busy="true">
          <p>Loading patients…</p>
        </main>
      )}

      {state.status === 'error' && (
        <main className="status status--error" role="alert">
          <p>{state.message}</p>
        </main>
      )}

      {state.status === 'ready' && (
        <main className="dashboard">
          <div className="dashboard__col dashboard__col--patients">
            <PatientsList
              patients={patients}
              selectedIndex={selectedIndex}
              onSelect={setSelectedIndex}
            />
          </div>

          {patient ? (
            <>
              <div className="dashboard__col dashboard__col--main">
                <DiagnosisHistory history={patient.diagnosis_history} />
                <DiagnosticList diagnostics={patient.diagnostic_list} />
              </div>
              <div className="dashboard__col dashboard__col--side">
                <PatientProfile patient={patient} />
                <LabResults results={patient.lab_results} />
              </div>
            </>
          ) : (
            <p className="empty-state">No patients found.</p>
          )}
        </main>
      )}
    </div>
  )
}

export default App

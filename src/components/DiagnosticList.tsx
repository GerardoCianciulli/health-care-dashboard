import type { Diagnostic } from '../types'

type DiagnosticListProps = {
  diagnostics: Diagnostic[]
}

const DiagnosticList = ({ diagnostics }: DiagnosticListProps) => {
  return (
    <section className="card diagnostics" aria-labelledby="diagnostics-title">
      <h2 id="diagnostics-title" className="card-title">
        Diagnostic List
      </h2>

      <div className="diagnostics__table">
        <div className="diagnostics__head" aria-hidden="true">
          <span>Problem/Diagnosis</span>
          <span>Description</span>
          <span>Status</span>
        </div>
        <div className="diagnostics__body scroll-area">
          <table>
            <colgroup>
              <col className="diagnostics__col-name" />
              <col className="diagnostics__col-description" />
              <col />
            </colgroup>
            <thead className="visually-hidden">
              <tr>
                <th scope="col">Problem/Diagnosis</th>
                <th scope="col">Description</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {diagnostics.map((item, index) => (
                <tr key={`${item.name}-${index}`}>
                  <td>{item.name}</td>
                  <td>{item.description}</td>
                  <td>{item.status}</td>
                </tr>
              ))}
              {diagnostics.length === 0 && (
                <tr>
                  <td colSpan={3}>No diagnoses on record.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default DiagnosticList

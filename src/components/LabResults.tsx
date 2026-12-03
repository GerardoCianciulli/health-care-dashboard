import DownloadIcon from '../../assets/download_FILL0_wght300_GRAD0_opsz24 (1).svg?react'

type LabResultsProps = {
  results: string[]
}

const LabResults = ({ results }: LabResultsProps) => {
  return (
    <section className="card lab-results" aria-labelledby="lab-results-title">
      <h2 id="lab-results-title" className="card-title">
        Lab Results
      </h2>
      <ul className="lab-results__list scroll-area">
        {results.map((result) => (
          <li className="lab-results__item" key={result}>
            <span>{result}</span>
            <button type="button" className="icon-button" aria-label={`Download ${result}`}>
              <DownloadIcon aria-hidden="true" />
            </button>
          </li>
        ))}
        {results.length === 0 && <li className="lab-results__empty">No lab results on record.</li>}
      </ul>
    </section>
  )
}

export default LabResults

import { useEffect, useMemo, useRef, useState } from 'react'
import $ from 'jquery'
import type { ComponentType, SVGProps } from 'react'
import RespiratoryIcon from '../../assets/respiratory rate.svg?react'
import TemperatureIcon from '../../assets/temperature.svg?react'
import HeartIcon from '../../assets/HeartBPM.svg?react'
import ExpandMoreIcon from '../../assets/expand_more_FILL0_wght300_GRAD0_opsz24.svg?react'
import type { DiagnosisRecord } from '../types'
import { monthIndex } from '../utils/format'
import BloodPressureChart, { DIASTOLIC_COLOR, SYSTOLIC_COLOR } from './BloodPressureChart'
import LevelIndicator from './LevelIndicator'

type DiagnosisHistoryProps = {
  history: DiagnosisRecord[]
}

const RANGES = [
  { months: 6, label: 'Last 6 months' },
  { months: 12, label: 'Last 12 months' },
  { months: 24, label: 'Last 24 months' },
]

type VitalCardProps = {
  title: string
  value: string
  level: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
  variant: 'respiratory' | 'temperature' | 'heart'
}

const VitalCard = ({ title, value, level, icon: Icon, variant }: VitalCardProps) => (
  <article className={`vital vital--${variant}`}>
    <Icon className="vital__icon" aria-hidden="true" />
    <h4 className="vital__title">{title}</h4>
    <p className="vital__value">{value}</p>
    <LevelIndicator level={level} className="vital__level" />
  </article>
)

const DiagnosisHistory = ({ history }: DiagnosisHistoryProps) => {
  const [months, setMonths] = useState(6)
  const rangeRef = useRef<HTMLSelectElement>(null)

  // Newest first, whatever order the API returns.
  const sorted = useMemo(
    () =>
      [...history].sort(
        (a, b) => b.year - a.year || monthIndex(b.month) - monthIndex(a.month),
      ),
    [history],
  )
  const latest = sorted[0]
  const hasHistory = Boolean(latest)
  const chartRecords = useMemo(() => sorted.slice(0, months).reverse(), [sorted, months])

  // jQuery handles the range dropdown.
  useEffect(() => {
    if (!rangeRef.current) return
    const $range = $(rangeRef.current)
    $range.on('change.range', function () {
      setMonths(Number($(this).val()))
    })
    return () => {
      $range.off('.range')
    }
  }, [hasHistory])

  return (
    <section className="card diagnosis" aria-labelledby="diagnosis-title">
      <h2 id="diagnosis-title" className="card-title">
        Diagnosis History
      </h2>

      {latest ? (
        <>
          <div className="bp">
            <div className="bp__chart">
              <div className="bp__header">
                <h3 className="inner-card-title">Blood Pressure</h3>
                <label className="bp__range">
                  <span className="visually-hidden">Time range</span>
                  <select ref={rangeRef} defaultValue={months}>
                    {RANGES.map(({ months, label }) => (
                      <option key={months} value={months}>
                        {label}
                      </option>
                    ))}
                  </select>
                  <ExpandMoreIcon className="bp__range-icon" aria-hidden="true" />
                </label>
              </div>
              <BloodPressureChart records={chartRecords} />
            </div>

            <div className="bp__legend">
              <div className="bp__stat">
                <p className="bp__stat-label">
                  <span className="bp__dot" style={{ backgroundColor: SYSTOLIC_COLOR }} />
                  Systolic
                </p>
                <p className="bp__stat-value">{latest.blood_pressure.systolic.value}</p>
                <LevelIndicator level={latest.blood_pressure.systolic.levels} />
              </div>
              <div className="bp__stat">
                <p className="bp__stat-label">
                  <span className="bp__dot" style={{ backgroundColor: DIASTOLIC_COLOR }} />
                  Diastolic
                </p>
                <p className="bp__stat-value">{latest.blood_pressure.diastolic.value}</p>
                <LevelIndicator level={latest.blood_pressure.diastolic.levels} />
              </div>
            </div>
          </div>

          <div className="vitals">
            <VitalCard
              variant="respiratory"
              icon={RespiratoryIcon}
              title="Respiratory Rate"
              value={`${latest.respiratory_rate.value} bpm`}
              level={latest.respiratory_rate.levels}
            />
            <VitalCard
              variant="temperature"
              icon={TemperatureIcon}
              title="Temperature"
              value={`${latest.temperature.value}°F`}
              level={latest.temperature.levels}
            />
            <VitalCard
              variant="heart"
              icon={HeartIcon}
              title="Heart Rate"
              value={`${latest.heart_rate.value} bpm`}
              level={latest.heart_rate.levels}
            />
          </div>
        </>
      ) : (
        <p className="empty-state">No diagnosis history on record.</p>
      )}
    </section>
  )
}

export default DiagnosisHistory

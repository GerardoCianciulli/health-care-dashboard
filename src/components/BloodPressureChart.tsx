import { useEffect, useRef } from 'react'
import {
  CategoryScale,
  Chart,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  Tooltip,
  type ChartConfiguration,
} from 'chart.js'
import type { DiagnosisRecord } from '../types'
import { formatChartMonth } from '../utils/format'

Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, Tooltip)

export const SYSTOLIC_COLOR = '#E66FD2'
export const DIASTOLIC_COLOR = '#8C6FE6'
const SYSTOLIC_LINE = '#C26EB4'
const DIASTOLIC_LINE = '#7E6CAB'
const TEXT_COLOR = '#072635'
const GRID_COLOR = '#CBC8D4'

type BloodPressureChartProps = {
  /** Records in chronological order (oldest first). */
  records: DiagnosisRecord[]
}

const pointStyle = (color: string, line: string) => ({
  borderColor: line,
  backgroundColor: color,
  pointBackgroundColor: color,
  pointBorderColor: '#FFFFFF',
  pointBorderWidth: 1,
  pointRadius: 7,
  pointHoverRadius: 8,
  borderWidth: 2,
  // Chart.js "Interpolation Modes": default cubic interpolation, as in the design.
  cubicInterpolationMode: 'default' as const,
  tension: 0.4,
})

const BloodPressureChart = ({ records }: BloodPressureChartProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const chartRef = useRef<Chart<'line'> | null>(null)

  // Create the chart once.
  useEffect(() => {
    if (!canvasRef.current) return
    const font = { family: 'Manrope, sans-serif', size: 12 }

    const config: ChartConfiguration<'line'> = {
      type: 'line',
      data: {
        labels: [],
        datasets: [
          { label: 'Systolic', data: [], ...pointStyle(SYSTOLIC_COLOR, SYSTOLIC_LINE) },
          { label: 'Diastolic', data: [], ...pointStyle(DIASTOLIC_COLOR, DIASTOLIC_LINE) },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        layout: { padding: { top: 8, right: 8 } },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: TEXT_COLOR,
            titleFont: { ...font, weight: 'bold' },
            bodyFont: font,
            padding: 10,
            boxPadding: 4,
            usePointStyle: true,
          },
        },
        scales: {
          x: {
            grid: { display: false },
            border: { display: false },
            ticks: { color: TEXT_COLOR, font, padding: 6, maxRotation: 0, autoSkipPadding: 12 },
          },
          y: {
            suggestedMin: 60,
            suggestedMax: 180,
            grid: { color: GRID_COLOR },
            border: { color: GRID_COLOR },
            ticks: { color: TEXT_COLOR, font, stepSize: 20, padding: 10 },
          },
        },
      },
    }

    chartRef.current = new Chart(canvasRef.current, config)
    // Canvas text doesn't reflow like HTML: redraw once Manrope has loaded.
    document.fonts?.ready.then(() => chartRef.current?.update('none'))
    return () => {
      chartRef.current?.destroy()
      chartRef.current = null
    }
  }, [])

  // Feed it the selected patient's readings.
  useEffect(() => {
    const chart = chartRef.current
    if (!chart) return
    chart.data.labels = records.map((r) => formatChartMonth(r.month, r.year))
    chart.data.datasets[0].data = records.map((r) => r.blood_pressure.systolic.value)
    chart.data.datasets[1].data = records.map((r) => r.blood_pressure.diastolic.value)
    chart.update()
  }, [records])

  return (
    <div className="bp-chart__canvas">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={`Blood pressure, systolic and diastolic, ${records.length} months`}
      />
    </div>
  )
}

export default BloodPressureChart

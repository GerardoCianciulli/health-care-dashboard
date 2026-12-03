import ArrowUp from '../../assets/ArrowUp.svg?react'
import ArrowDown from '../../assets/ArrowDown.svg?react'
import { levelTrend } from '../utils/format'

type LevelIndicatorProps = {
  level: string
  className?: string
}

/** "Higher than Average" / "Lower than Average" / "Normal", with the matching arrow. */
const LevelIndicator = ({ level, className = '' }: LevelIndicatorProps) => {
  const trend = levelTrend(level)
  return (
    <p className={`level level--${trend} ${className}`.trim()}>
      {trend === 'up' && <ArrowUp className="level__arrow" aria-hidden="true" />}
      {trend === 'down' && <ArrowDown className="level__arrow" aria-hidden="true" />}
      <span>{level}</span>
    </p>
  )
}

export default LevelIndicator

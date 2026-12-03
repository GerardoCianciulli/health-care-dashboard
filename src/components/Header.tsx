import type { ComponentType, SVGProps } from 'react'
import Logo from '../../assets/TestLogo.svg?react'
import HomeIcon from '../../assets/home_FILL0_wght300_GRAD0_opsz24.svg?react'
import GroupIcon from '../../assets/group_FILL0_wght300_GRAD0_opsz24.svg?react'
import CalendarIcon from '../../assets/calendar_today_FILL0_wght300_GRAD0_opsz24.svg?react'
import ChatIcon from '../../assets/chat_bubble_FILL0_wght300_GRAD0_opsz24.svg?react'
import CardIcon from '../../assets/credit_card_FILL0_wght300_GRAD0_opsz24.svg?react'
import DoctorProfile from './DoctorProfile'

type NavItem = {
  label: string
  href: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
  active?: boolean
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Overview', href: 'index.html', icon: HomeIcon },
  { label: 'Patients', href: '', icon: GroupIcon, active: true },
  { label: 'Schedule', href: '', icon: CalendarIcon },
  { label: 'Message', href: '', icon: ChatIcon },
  { label: 'Transactions', href: '', icon: CardIcon },
]

const Header = () => {
  return (
    <header className="header">
      <a className="header__logo" href="index.html" aria-label="Tech.Care home">
        <Logo aria-hidden="true" />
      </a>

      <nav className="header__nav" aria-label="Main">
        <ul>
          {NAV_ITEMS.map(({ label, href, icon: Icon, active }) => (
            <li key={label}>
              <a
                href={href}
                className={`nav-link${active ? ' nav-link--active' : ''}`}
                aria-current={active ? 'page' : undefined}
              >
                <Icon className="nav-link__icon" aria-hidden="true" />
                <span className="nav-link__label">{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <DoctorProfile />
    </header>
  )
}

export default Header

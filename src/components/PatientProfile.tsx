import type { ComponentType, SVGProps } from 'react'
import BirthIcon from '../../assets/BirthIcon.svg?react'
import FemaleIcon from '../../assets/FemaleIcon.svg?react'
import MaleIcon from '../../assets/MaleIcon.svg?react'
import PhoneIcon from '../../assets/PhoneIcon.svg?react'
import InsuranceIcon from '../../assets/InsuranceIcon.svg?react'
import type { Patient } from '../types'
import { getAvatar } from '../utils/avatars'
import { formatDateOfBirth } from '../utils/format'

type PatientProfileProps = {
  patient: Patient
}

type InfoRow = {
  label: string
  value: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
}

const PatientProfile = ({ patient }: PatientProfileProps) => {
  const avatar = getAvatar(patient.profile_picture, 'large')

  const rows: InfoRow[] = [
    { label: 'Date Of Birth', value: formatDateOfBirth(patient.date_of_birth), icon: BirthIcon },
    {
      label: 'Gender',
      value: patient.gender,
      icon: patient.gender.toLowerCase() === 'female' ? FemaleIcon : MaleIcon,
    },
    { label: 'Contact Info.', value: patient.phone_number, icon: PhoneIcon },
    { label: 'Emergency Contacts', value: patient.emergency_contact, icon: PhoneIcon },
    { label: 'Insurance Provider', value: patient.insurance_type, icon: InsuranceIcon },
  ]

  return (
    <section className="card profile" aria-labelledby="profile-name">
      <img
        className="profile__photo"
        src={avatar.src}
        srcSet={avatar.srcSet}
        width={200}
        height={200}
        alt={patient.name}
      />
      <h2 id="profile-name" className="profile__name">
        {patient.name}
      </h2>

      <dl className="profile__info">
        {rows.map(({ label, value, icon: Icon }) => (
          <div className="profile__row" key={label}>
            <Icon className="profile__icon" aria-hidden="true" />
            <div>
              <dt className="profile__label">{label}</dt>
              <dd className="profile__value">{value}</dd>
            </div>
          </div>
        ))}
      </dl>

      <button type="button" className="button-primary profile__button">
        Show All Information
      </button>
    </section>
  )
}

export default PatientProfile

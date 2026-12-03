import doctorAvatar from '../../assets/senior-woman-doctor-and-portrait-smile-for-health-2023-11-27-05-18-16-utc.png'
import doctorAvatar2x from '../../assets/senior-woman-doctor-and-portrait-smile-for-health-2023-11-27-05-18-16-utc@2x.png'
import SettingsIcon from '../../assets/settings_FILL0_wght300_GRAD0_opsz24.svg?react'
import MoreVertIcon from '../../assets/more_vert_FILL0_wght300_GRAD0_opsz24.svg?react'

// Settings and the vertical dots are visual only: they don't open any menus.
const DoctorProfile = () => {
  return (
    <div className="doctor">
      <img
        className="doctor__avatar"
        src={doctorAvatar}
        srcSet={`${doctorAvatar} 1x, ${doctorAvatar2x} 2x`}
        width={44}
        height={44}
        alt="Dr. Jose Simmons"
      />
      <div className="doctor__text">
        <p className="doctor__name">Dr. Jose Simmons</p>
        <p className="doctor__role">General Practitioner</p>
      </div>
      <span className="doctor__divider" aria-hidden="true" />
      <button type="button" className="icon-button doctor__settings" aria-label="Settings">
        <SettingsIcon aria-hidden="true" />
      </button>
      <button type="button" className="icon-button doctor__more" aria-label="More options">
        <MoreVertIcon aria-hidden="true" />
      </button>
    </div>
  )
}

export default DoctorProfile

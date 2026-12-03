import { useEffect, useMemo, useRef, useState } from 'react'
import $ from 'jquery'
import SearchIcon from '../../assets/search_FILL0_wght300_GRAD0_opsz24.svg?react'
import MoreHorizIcon from '../../assets/more_horiz_FILL0_wght300_GRAD0_opsz24.svg?react'
import type { Patient } from '../types'
import { getAvatar } from '../utils/avatars'

type PatientsListProps = {
  patients: Patient[]
  selectedIndex: number
  onSelect: (index: number) => void
}

/** Every word typed must match the patient's name, gender or age. */
function matchesQuery(patient: Patient, query: string): boolean {
  const terms = query.toLowerCase().split(/[\s,]+/).filter(Boolean)
  return terms.every(
    (term) =>
      patient.name.toLowerCase().includes(term) ||
      patient.gender.toLowerCase().startsWith(term) ||
      String(patient.age).startsWith(term),
  )
}

const PatientsList = ({ patients, selectedIndex, onSelect }: PatientsListProps) => {
  const [query, setQuery] = useState('')
  const sectionRef = useRef<HTMLElement>(null)
  const onSelectRef = useRef(onSelect)

  useEffect(() => {
    onSelectRef.current = onSelect
  }, [onSelect])

  const visiblePatients = useMemo(
    () =>
      patients
        .map((patient, index) => ({ patient, index }))
        .filter(({ patient }) => matchesQuery(patient, query)),
    [patients, query],
  )

  // jQuery handles the interactions: the search toggle, the search field and choosing a patient.
  useEffect(() => {
    if (!sectionRef.current) return
    const $section = $(sectionRef.current)
    const $search = $section.find('.patients__search')
    const $input = $section.find<HTMLInputElement>('.patients__search-input')
    const $toggle = $section.find('.patients__search-toggle')

    const closeSearch = () => {
      $input.val('')
      setQuery('')
      $search.stop(true, true).slideUp(150)
      $toggle.attr('aria-expanded', 'false').trigger('focus')
    }

    $toggle.on('click.patients', () => {
      if ($search.is(':visible')) {
        closeSearch()
        return
      }
      $toggle.attr('aria-expanded', 'true')
      $search.stop(true, true).slideDown(150, () => $input.trigger('focus'))
    })

    $input.on('input.patients', function () {
      setQuery(String($(this).val() ?? ''))
    })

    $input.on('keydown.patients', (event) => {
      if (event.key === 'Escape') closeSearch()
    })

    $section.on('click.patients', '.patient__select', function () {
      onSelectRef.current(Number($(this).attr('data-index')))
    })

    return () => {
      $section.off('.patients')
      $toggle.off('.patients')
      $input.off('.patients')
    }
  }, [])

  return (
    <section className="card patients" ref={sectionRef} aria-labelledby="patients-title">
      <div className="patients__header">
        <h2 id="patients-title" className="card-title">
          Patients
        </h2>
        <button
          type="button"
          className="icon-button patients__search-toggle"
          aria-label="Search patients"
          aria-controls="patients-search"
          aria-expanded="false"
        >
          <SearchIcon aria-hidden="true" />
        </button>
      </div>

      <div className="patients__search" id="patients-search" hidden>
        <label className="visually-hidden" htmlFor="patients-search-input">
          Search by name, gender or age
        </label>
        <input
          id="patients-search-input"
          className="patients__search-input"
          type="search"
          placeholder="Search name, gender or age"
          autoComplete="off"
        />
      </div>

      <ul className="patients__list scroll-area">
        {visiblePatients.map(({ patient, index }) => {
          const avatar = getAvatar(patient.profile_picture)
          const isActive = index === selectedIndex
          return (
            <li key={`${patient.name}-${index}`} className={`patient${isActive ? ' patient--active' : ''}`}>
              <button
                type="button"
                className="patient__select"
                data-index={index}
                aria-pressed={isActive}
              >
                <img
                  className="patient__avatar"
                  src={avatar.src}
                  srcSet={avatar.srcSet}
                  width={48}
                  height={48}
                  alt=""
                  loading="lazy"
                />
                <span className="patient__text">
                  <span className="patient__name">{patient.name}</span>
                  <span className="patient__meta">
                    {patient.gender}, {patient.age}
                  </span>
                </span>
              </button>
              {/* Visual only: does not open a menu. */}
              <button type="button" className="icon-button patient__more" aria-label={`More options for ${patient.name}`}>
                <MoreHorizIcon aria-hidden="true" />
              </button>
            </li>
          )
        })}
        {visiblePatients.length === 0 && (
          <li className="patients__empty">No patients match “{query}”.</li>
        )}
      </ul>
    </section>
  )
}

export default PatientsList

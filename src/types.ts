export type Level = string

export interface Reading {
  value: number
  levels: Level
}

export interface DiagnosisRecord {
  month: string
  year: number
  blood_pressure: {
    systolic: Reading
    diastolic: Reading
  }
  heart_rate: Reading
  respiratory_rate: Reading
  temperature: Reading
}

export interface Diagnostic {
  name: string
  description: string
  status: string
}

export interface Patient {
  name: string
  gender: string
  age: number
  profile_picture: string
  date_of_birth: string
  phone_number: string
  emergency_contact: string
  insurance_type: string
  diagnosis_history: DiagnosisRecord[]
  diagnostic_list: Diagnostic[]
  lab_results: string[]
}

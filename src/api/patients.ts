import type { Patient } from '../types'

const API_URL = import.meta.env.VITE_API_URL
// Base64-encoded "username:password", read from .env
const API_AUTH = import.meta.env.VITE_API_AUTH

/** GET Get All Patients, using HTTP Basic Auth. */
export async function fetchPatients(signal?: AbortSignal): Promise<Patient[]> {
  if (!API_URL || !API_AUTH) {
    throw new Error('Missing VITE_API_URL or VITE_API_AUTH in .env')
  }

  const response = await fetch(API_URL, {
    method: 'GET',
    headers: {
      Authorization: `Basic ${API_AUTH}`,
      Accept: 'application/json',
    },
    signal,
  })

  if (!response.ok) {
    throw new Error(`Patient API responded ${response.status} ${response.statusText}`)
  }

  return (await response.json()) as Patient[]
}

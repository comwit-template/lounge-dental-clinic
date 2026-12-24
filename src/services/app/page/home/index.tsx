'use client'

import { useClinic } from '@/services/app/state/clinic'
import { DoctorRow } from './doctor-row'
import { Hero } from './hero'
import { LengthChart } from './length-chart'
import { SpaceBanner } from './space-banner'
import { VisitGuide } from './visit-guide'

export default function Home() {
  const clinic = useClinic((state) => ({ view: state.view.suspend() }))
  if (!clinic.view.data) return null
  const { clinic: info, doctors } = clinic.view.data
  return (
    <>
      <Hero clinic={info} doctors={doctors} />
      <LengthChart clinic={info} />
      <SpaceBanner space={info.space} />
      <DoctorRow clinic={info} doctors={doctors} />
      <VisitGuide clinic={info} />
    </>
  )
}

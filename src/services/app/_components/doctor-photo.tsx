import type { Doctor } from '@/lib/clinic'
import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import { Photo } from './photo'

export function hasDoctorPhotoSlot(doctor: Doctor) {
  return sampleSite || Boolean(doctor.photo)
}

export function DoctorPhoto({ doctor, sizes, className, eager, decorative }: {
  doctor: Doctor
  sizes: string
  className: string
  eager?: boolean
  decorative?: boolean
}) {
  if (doctor.photo) {
    return <Photo image={doctor.photo} alt={decorative ? '' : `${doctor.name} ${doctor.role}`.trim()} sizes={sizes} className={className} eager={eager} />
  }
  if (!sampleSite) return null
  return (
    <span
      aria-hidden="true"
      className={cn('block border border-border bg-secondary/60', className)}
      style={{ backgroundImage: 'linear-gradient(to bottom right, transparent calc(50% - 0.5px), var(--line) 50%, transparent calc(50% + 0.5px))' }}
    />
  )
}

'use client'

import Link from 'next/link'
import { quickWorkDays, type Clinic, type Doctor } from '@/lib/clinic'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { container, DoctorPhoto, hasDoctorPhotoSlot, sectionTitle, textLink } from '@/services/app/_components'

/** 의사마다 점심과 퇴근 후에 있는 요일을 적는다. */
export function DoctorRow({ clinic, doctors }: { clinic: Clinic; doctors: Doctor[] }) {
  if (!doctors.length) return null
  return (
    <section className={cn(container, 'pt-24 md:pt-32')}>
      <div className="flex items-end justify-between gap-6">
        <h2 className={sectionTitle}>요일별 진료 일정</h2>
        <Link href="/doctors" className={cn(textLink, 'shrink-0')}>진료 시간표</Link>
      </div>
      <ul className="no-scrollbar -mx-5 mt-7 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 sm:-mx-10 sm:scroll-px-10 sm:px-10 md:mx-0 md:mt-12 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0">
        {doctors.map((doctor) => (
          <li key={doctor.id} className="w-[calc(100vw-4rem)] max-w-96 shrink-0 snap-start md:w-auto md:max-w-none">
            <Link href={`/doctors#${doctor.slug}`} className={cn('group block', hasDoctorPhotoSlot(doctor) && 'max-md:grid max-md:grid-cols-[min(32vw,8rem)_minmax(0,1fr)] max-md:gap-x-3', focusRing)}>
              <DoctorPhoto doctor={doctor} sizes="(min-width: 768px) 33vw, min(32vw, 8rem)" className="aspect-[4/5] w-full max-md:row-span-2 max-md:self-start" />
              <span className="flex items-baseline gap-2 max-md:flex-wrap md:mt-4"><span className="text-title-lg font-medium group-hover:underline group-hover:decoration-1 group-hover:underline-offset-[7px]">{doctor.name}</span>{doctor.role ? <span className="text-label text-muted-foreground">{doctor.role}</span> : null}</span>
              <span className="mt-3 block border-t border-border text-label">
                {clinic.booking.quick.map((window) => (
                  <span key={window.name} className="flex justify-between gap-2 border-b border-border py-2.5 md:gap-4">
                    <span className="text-muted-foreground">{window.name}</span>
                    <span>{quickWorkDays(clinic, doctor.week, window) || '–'}</span>
                  </span>
                ))}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

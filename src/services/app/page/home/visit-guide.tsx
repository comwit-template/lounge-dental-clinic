'use client'

import Link from 'next/link'
import type { Clinic } from '@/lib/clinic'
import { cn } from '@/lib/utils'
import { container, HoursTable, Photo, sectionTitle, textLink } from '@/services/app/_components'

export function VisitGuide({ clinic }: { clinic: Clinic }) {
  const { location } = clinic
  return (
    <section className={cn(container, 'grid gap-9 pt-24 pb-20 md:pt-32 md:pb-32 lg:grid-cols-[4fr_8fr] lg:gap-16')}>
      <div className="flex flex-col">
        <h2 className={sectionTitle}>진료 시간</h2>
        <HoursTable hours={clinic.hours} className="mt-6 md:mt-8" />
        <p className="mt-8 text-body lg:mt-auto lg:pt-8">{location.address}</p>
        <Link href="/location" className={cn(textLink, 'self-start')}>오시는 길</Link>
      </div>
      <Photo image={location.image} alt={`${clinic.koreanName} 입구`} sizes="(min-width: 1024px) 62vw, 100vw" className="-mx-5 aspect-[3/2] w-[calc(100%+2.5rem)] max-w-none max-md:order-first sm:mx-0 sm:w-full" />
    </section>
  )
}

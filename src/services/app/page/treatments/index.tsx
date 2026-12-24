'use client'

import Link from 'next/link'
import { Button } from '@/lib/components/ui/button'
import type { Doctor, Treatment } from '@/lib/clinic'
import { cn } from '@/lib/utils'
import { container, pageTitle, Photo, sectionTitle } from '@/services/app/_components'
import { useClinic } from '@/services/app/state/clinic'

export default function Treatments() {
  const clinic = useClinic((state) => ({ view: state.view.suspend() }))
  if (!clinic.view.data) return null
  const { clinic: info, doctors } = clinic.view.data
  return (
    <div className={cn(!info.fees.length && 'pb-24 md:pb-36')}>
      <div className={cn(container, 'pt-8 pb-8 md:pt-16 md:pb-14')}>
        <h1 className={pageTitle}>진료 안내</h1>
        <nav aria-label="진료 고르기" className="mt-5 md:mt-7">
          <ul className="flex flex-wrap gap-x-6 md:gap-x-9">
            {info.treatments.map(({ id, name }) => (
              <li key={id}><a href={`#${id}`} className="flex h-11 items-center text-body text-soft-foreground underline-offset-8 hover:text-foreground hover:underline">{name}</a></li>
            ))}
          </ul>
        </nav>
      </div>
      {info.treatments.map((treatment) => (
        <TreatmentRow key={treatment.id} treatment={treatment} doctors={doctors.filter(({ treatmentIds }) => treatmentIds.includes(treatment.id))} />
      ))}
      {info.fees.length ? (
        <section id="fees" className="scroll-mt-14 bg-primary-surface lg:scroll-mt-18">
          <div className={cn(container, 'grid gap-7 py-14 md:grid-cols-[4fr_8fr] md:gap-16 md:py-24')}>
            <div>
              <h2 className={sectionTitle}>비급여 진료비용</h2>
              <p className="mt-3 max-w-sm text-body text-pretty text-soft-foreground">건강보험이 되지 않는 진료의 비용이에요. 재료와 개수에 따라 달라지면 상담할 때 먼저 말씀드려요.</p>
            </div>
            <dl className="border-t border-input">
              {info.fees.map(({ name, price }) => (
                <div key={name} className="flex justify-between gap-6 border-b border-input py-4 text-body"><dt>{name}</dt><dd className="text-right tabular-nums">{price}</dd></div>
              ))}
            </dl>
          </div>
        </section>
      ) : null}
    </div>
  )
}

/** 줄마다 걸리는 시간을 큰 숫자로 앞에 둔다. */
function TreatmentRow({ treatment, doctors }: { treatment: Treatment; doctors: Doctor[] }) {
  return (
    <section id={treatment.id} className={cn(container, 'scroll-mt-14 lg:scroll-mt-18')}>
      <div className="grid gap-x-10 gap-y-6 border-t border-border py-10 md:grid-cols-[2fr_3fr] md:py-14 lg:grid-cols-[3fr_4fr_5fr] lg:gap-x-14">
        <div className="flex items-baseline justify-between gap-4 md:max-lg:col-span-2 lg:flex-col lg:justify-start">
          <h2 className="text-[1.625rem] leading-snug font-medium tracking-[-0.03em] md:text-[2rem]">{treatment.name}</h2>
          <p className="flex shrink-0 items-baseline gap-1.5"><span className="numeral text-[2.75rem] leading-none lg:text-[5.5rem]">{treatment.minutes}</span><span className="text-label text-soft-foreground">분</span></p>
        </div>
        <Photo image={treatment.image} alt="" sizes="(min-width: 1024px) 32vw, (min-width: 768px) 40vw, 100vw" className="-mx-5 aspect-[4/5] w-[calc(100%+2.5rem)] max-w-none sm:mx-0 sm:w-full" />
        <div className="flex flex-col">
          <p className="text-title-md font-medium text-pretty">{treatment.summary}</p>
          <p className="mt-3 text-body text-pretty text-soft-foreground">{treatment.when}</p>
          <ol className="mt-6 border-t border-border">
            {treatment.steps.map((step, index) => (
              <li key={step} className="flex items-baseline gap-5 border-b border-border py-3 text-body"><span className="numeral w-4 text-title-lg leading-none text-muted-foreground">{index + 1}</span>{step}</li>
            ))}
          </ol>
          <h3 className="mt-6 text-label font-medium">미리 알아 두세요</h3>
          <p className="mt-1 text-body-sm text-pretty text-soft-foreground">{treatment.caution}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 md:mt-auto md:pt-8">
            <Button asChild className="h-12 px-7 text-body font-medium"><Link href={`/reserve?treatment=${treatment.id}`}>시각 고르기</Link></Button>
            {doctors.length ? <p className="text-label text-muted-foreground">{doctors.map(({ name }) => name).join(' · ')}</p> : null}
          </div>
        </div>
      </div>
    </section>
  )
}

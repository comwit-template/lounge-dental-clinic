'use client'

import { clock, dayLabel } from '@/lib/booking'
import { Button } from '@/lib/components/ui/button'
import type { Clinic } from '@/lib/clinic'
import { cn } from '@/lib/utils'
import { pageTitle, Photo } from '@/services/app/_components'
import type { Draft } from './use-draft'

/**
 * 진료를 누르면 바로 다음으로 간다. 시각을 먼저 누르고 왔으면 줄마다 끝나는 시각을 적고 예약자로 넘어간다.
 * 그 시각에 다 볼 수 없는 진료는 시각을 다시 고르게 한다.
 */
export function TreatmentStep({ clinic, draft: { held, fits, treatment: picked, go } }: { clinic: Clinic; draft: Draft }) {
  return (
    <div className="lg:grid lg:grid-cols-[4fr_8fr] lg:gap-16">
      <div className="lg:sticky lg:top-28 lg:self-start">
        {held ? (
          <p className="mb-3 flex flex-wrap items-baseline gap-x-3">
            <span className="numeral text-[2.75rem] leading-none md:text-[5rem]">{clock(held.start)}</span>
            <span className="text-body text-soft-foreground">{dayLabel(held.day)}</span>
          </p>
        ) : null}
        <h1 className={pageTitle}>어떤 진료가 필요하신가요?</h1>
        <p className="mt-3 text-label text-pretty text-muted-foreground">{held ? '진료 시간은 예상치이며 첫 방문에는 더 걸릴 수 있습니다.' : '진료를 선택하면 담당 의료진과 예약 가능한 시간을 확인할 수 있습니다.'}</p>
      </div>
      <ul className="mt-6 border-t border-border md:mt-9 lg:mt-2">
        {clinic.treatments.map((treatment) => {
          const fit = held && fits(treatment)
          return (
            <li key={treatment.id} className="border-b border-border">
              <Button
                type="button"
                variant="plain"
                size="none"
                aria-pressed={picked?.id === treatment.id}
                onClick={() => (fit ? go({ treatment: treatment.id, step: 'person' }, 'push') : go({ treatment: treatment.id, at: null, step: 'time' }, 'push'))}
                className="flex w-full items-center gap-4 py-3 text-left whitespace-normal hover:bg-primary-surface md:gap-7"
              >
                <Photo image={treatment.image} alt="" sizes="96px" className={cn('aspect-[4/5] w-16 shrink-0 md:w-20', held && !fit && 'opacity-50')} />
                <span className="min-w-0 flex-1">
                  <span className="block text-title-md font-medium">{treatment.name}</span>
                  <span className="mt-1 block text-label font-normal text-pretty text-soft-foreground">{treatment.summary}</span>
                </span>
                <span className="shrink-0 text-right md:pr-5">
                  {held && !fit ? (
                    <span className="block max-w-20 text-caption font-normal text-muted-foreground md:max-w-none">다른 시간 선택</span>
                  ) : (
                    <>
                      <span className="block text-label font-normal tabular-nums">{treatment.minutes}분</span>
                      {held ? <span className="block text-caption font-normal text-muted-foreground tabular-nums">{clock(held.start + treatment.minutes)} 종료 예상</span> : null}
                    </>
                  )}
                </span>
              </Button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

'use client'

import { useState } from 'react'
import Link from 'next/link'
import { clock } from '@/lib/booking'
import type { Clinic } from '@/lib/clinic'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { container, Photo, sectionTitle } from '@/services/app/_components'

const hourName = (minute: number) => (minute % 60 ? clock(minute) : `${Math.floor(minute / 60)}시`)

/** 첫 시간대에 오면 진료마다 언제 끝나는지. 띠의 길이가 걸리는 시간이다. */
export function LengthChart({ clinic: { treatments, booking } }: { clinic: Clinic }) {
  const [{ from, to }] = booking.quick
  const [picked, setPicked] = useState(treatments[0].id)
  const whole = Math.max(to - from, ...treatments.map(({ minutes }) => minutes))
  const ticks = Array.from({ length: Math.floor(whole / 30) + 1 }, (_, index) => index * 30)
  const place = (minutes: number) => `${(minutes / whole) * 100}%`
  return (
    <section className={cn(container, 'grid gap-10 pt-20 md:pt-36 lg:grid-cols-[4fr_8fr] lg:gap-16')}>
      <div className="flex flex-col">
        <h2 className={sectionTitle}>{hourName(from)}에 오시면<br />언제 끝날까요?</h2>
        <p className="mt-3 max-w-xs text-body text-pretty text-soft-foreground">진료별 예상 소요 시간입니다. 첫 방문에는 시간이 더 걸릴 수 있습니다.</p>
        <div className="mt-auto pt-10 max-lg:hidden">
          <div className="relative aspect-[4/5] w-full max-w-[19rem] overflow-hidden">
            {treatments.map(({ id, image }) => (
              <Photo key={id} image={image} alt="" sizes="304px" className={cn('absolute inset-0 size-full transition-opacity duration-500', id === picked ? 'opacity-100' : 'opacity-0')} />
            ))}
          </div>
        </div>
      </div>
      <div className="relative">
        <div aria-hidden="true" className="relative ml-44 h-7 max-md:hidden lg:ml-48">
          {ticks.map((tick) => <span key={tick} style={{ left: place(tick) }} className={cn('numeral absolute text-body text-muted-foreground', tick === whole && '-translate-x-full')}>{clock(from + tick)}</span>)}
        </div>
        <div aria-hidden="true" className="absolute inset-y-0 right-0 left-44 max-md:hidden lg:left-48">
          {ticks.map((tick) => <span key={tick} style={{ left: place(tick) }} className="absolute top-7 bottom-0 w-px bg-border" />)}
        </div>
        <ul className="relative max-md:border-t max-md:border-border">
          {treatments.map(({ id, name, minutes }) => (
            <li key={id} className="max-md:border-b max-md:border-border">
              <Link
                href={`/reserve?treatment=${id}`}
                onPointerEnter={() => setPicked(id)}
                onFocus={() => setPicked(id)}
                className={cn('group grid grid-cols-[1fr_auto] items-center gap-y-2 py-3.5 md:grid-cols-[11rem_1fr] md:py-2 lg:grid-cols-[12rem_1fr]', focusRing)}
              >
                <span className="text-title-md font-medium underline-offset-[7px] group-hover:underline group-hover:decoration-1">{name}</span>
                <span className="numeral text-right text-[1.5rem] leading-none md:hidden">{clock(from + minutes)}</span>
                <span className="flex items-center gap-4 max-md:col-span-2">
                  <span style={{ width: place(minutes) }} className={cn('stretch flex h-2 shrink-0 items-center px-4 transition-colors duration-base md:h-14 lg:h-[3.75rem]', id === picked ? 'bg-fog lg:bg-walnut lg:text-linen' : 'bg-fog')}>
                    <span className="text-label tabular-nums max-md:hidden">{minutes}분</span>
                  </span>
                  <span className="text-label text-muted-foreground tabular-nums md:hidden">{minutes}분</span>
                  <span className="numeral text-[1.875rem] leading-none max-md:hidden">{clock(from + minutes)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

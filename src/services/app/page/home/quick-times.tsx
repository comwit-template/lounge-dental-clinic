'use client'

import type { CSSProperties } from 'react'
import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { addDays, clock, dayLabel, shortDay, WEEKDAYS, weekday, type Day } from '@/lib/booking'
import { Skeleton } from '@/lib/components/ui/skeleton'
import { quickDays, type Clinic, type Doctor, type TimeGroup } from '@/lib/clinic'
import { sampleSite } from '@/lib/site-mode'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { textLink, useVisits } from '@/services/app/_components'

/** 휴대폰은 한 줄에 셋, 넓은 화면은 세로로 넷까지 */
const MANY = 4
const nameOf = (day: Day, today: Day) => (day === today ? '오늘' : day === addDays(today, 1) ? '내일' : `${WEEKDAYS[weekday(day)]}요일`)

/** 점심과 퇴근 후에 비어 있는 가까운 이틀의 시각. 누르면 그 시각을 쥔 채로 진료를 고른다. */
export function QuickTimes({ clinic, doctors }: { clinic: Clinic; doctors: Doctor[] }) {
  const { calendar, failed } = useVisits()
  const { quick } = clinic.booking
  const days = calendar ? quickDays(clinic, doctors, calendar) : null
  return (
    <section aria-label="예약 가능 시간" className="flex flex-col bg-fog px-5 pt-5 [@media(max-height:560px)]:max-md:pt-3 pb-8 sm:px-10 md:pt-8 lg:px-9 lg:pt-20 lg:pb-10 xl:px-11">
      <h2 className="text-title-lg font-medium">예약 가능 시간</h2>
      <p className="mt-1 mb-5 [@media(max-height:560px)]:max-md:mb-2 text-label text-pretty text-foreground/80">시간을 고르면 진료별 예상 종료 시간이 나옵니다.</p>
      {failed || days?.length === 0 ? (
        <p className="py-6 text-body text-pretty">{failed ?? '이 시간대에는 예약 가능한 시간이 없습니다.'}{!sampleSite && clinic.contact.phone ? <> 전화 문의 <a href={`tel:${clinic.contact.phone}`} className="tabular-nums underline underline-offset-4">{clinic.contact.phone}</a></> : null}</p>
      ) : (
        <div style={{ '--rows': quick.length + 1 } as CSSProperties} className="grid gap-x-6 max-md:space-y-6 md:grid-flow-col md:auto-cols-fr md:grid-rows-[auto_repeat(calc(var(--rows)-1),auto)]">
          {days && calendar
            ? days.map(({ day, groups }, column) => (
                <div key={day} className="md:contents">
                  <h2 className="flex items-baseline gap-2 pb-2.5 md:pb-4">
                    <span className="text-title-md font-semibold">{nameOf(day, calendar.now.day)}</span>
                    <span className="text-label text-foreground/75 tabular-nums">{shortDay(day)} {WEEKDAYS[weekday(day)]}</span>
                  </h2>
                  {groups.map((group, row) => (
                    <Group key={group.name} group={group} day={day} order={column * 3 + row * 4} />
                  ))}
                </div>
              ))
            : [0, 1].map((column) => (
                <div key={column} aria-hidden="true" className="md:contents">
                  <Skeleton className="mb-4 h-6 w-20 bg-linen/40" />
                  {quick.map(({ name }) => <div key={name} className="border-t border-foreground/25 py-4"><Skeleton className="h-10 w-full bg-linen/40 lg:h-44" /></div>)}
                </div>
              ))}
        </div>
      )}
      <Link href="/reserve" className={cn(textLink, 'mt-3 self-start decoration-foreground/40 lg:mt-auto')}>진료부터 선택하기 <ArrowRightIcon className="size-4" /></Link>
    </section>
  )
}

function Group({ group: { name, times }, day, order }: { group: TimeGroup; day: Day; order: number }) {
  return (
    <div className="grid grid-cols-[4rem_1fr] items-center border-t border-foreground/25 py-1.5 md:block md:pt-3 md:pb-5">
      <h3 className="text-label font-medium">{name}</h3>
      {times.length ? (
        <ul className="grid grid-cols-3 gap-1.5 md:mt-2 lg:grid-cols-1">
          {times.slice(0, MANY).map(({ start }, index) => (
            <li key={start} style={{ '--order': order + index } as CSSProperties} className={cn('settle', index === MANY - 1 && 'max-lg:hidden')}>
              <Link
                href={`/reserve?day=${day}&at=${clock(start)}`}
                aria-label={`${dayLabel(day)} ${clock(start)} 진료 선택`}
                className={cn('numeral flex h-11 items-center justify-center border border-foreground/35 text-[clamp(1.25rem,6.6vw,1.75rem)] leading-none transition-colors duration-fast hover:bg-walnut hover:text-linen lg:h-[1.35em] lg:text-[clamp(2rem,2.65vw,3.5rem)]', focusRing)}
              >
                {clock(start)}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="flex h-12 items-center text-label text-foreground/70">예약 가능 시간 없음</p>
      )}
    </div>
  )
}

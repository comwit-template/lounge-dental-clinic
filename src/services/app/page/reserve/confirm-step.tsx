'use client'

import { clock, clockLabel, dayLabel, type Day } from '@/lib/booking'
import type { Doctor, Question, Treatment } from '@/lib/clinic'
import { sampleSite } from '@/lib/site-mode'
import { pageTitle } from '@/services/app/_components'
import type { Person } from './person-step'

export function ConfirmStep({ visit, person, questions }: { visit: { treatment: Treatment; doctor: Doctor; day: Day; start: number }; person: Person; questions: Question[] }) {
  const { treatment, doctor, day, start } = visit
  const rows = [
    ['진료', `${treatment.name}, ${treatment.minutes}분`],
    ['담당', `${doctor.name} ${doctor.role}`],
    ['진료 시간', `${dayLabel(day)} ${clockLabel(start)} · ${clock(start + treatment.minutes)} 종료 예상`],
    ['예약자', [person.name, person.phone].filter(Boolean).join(' · ')],
    ...questions.flatMap(({ id, label }) => (person.answers[id] ? [[label, person.answers[id]]] : [])),
    ...(person.memo.trim() ? [['전달 사항', person.memo]] : []),
  ]
  return (
    <>
      <h1 className={pageTitle}>예약 내용 확인</h1>
      {sampleSite ? <p className="mt-4 bg-primary-surface px-4 py-3 text-label text-pretty">이 브라우저에만 저장합니다. 병원에 신청서를 보내거나 진료를 예약하지 않습니다.</p> : null}
      <dl className="mt-7 border-t border-border">
        {rows.map(([name, value]) => (
          <div key={name} className="grid gap-0.5 border-b border-border py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-6">
            <dt className="text-label text-muted-foreground">{name}</dt>
            <dd className="text-body whitespace-pre-line">{value}</dd>
          </div>
        ))}
      </dl>
      {!sampleSite ? (
        <>
          <h2 className="mt-9 text-title-md font-medium">예약 확정과 결제</h2>
          <p className="mt-2 text-body text-pretty text-soft-foreground">병원이 신청 내용을 확인한 뒤 전화나 문자로 예약 확정 여부를 안내합니다. 진료비는 진료 당일 병원에서 결제합니다.</p>
        </>
      ) : null}
      <h2 className="mt-7 text-title-md font-medium">진료 전 주의사항</h2>
      <p className="mt-2 text-body text-pretty text-soft-foreground">{treatment.caution}</p>
    </>
  )
}

'use client'

import Link from 'next/link'
import { clock, dayLabel } from '@/lib/booking'
import { Button } from '@/lib/components/ui/button'
import type { Booking, Clinic, Doctor } from '@/lib/clinic'
import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import { container, pageTitle, Photo } from '@/services/app/_components'
import { useBooking } from '@/services/app/state/booking'

const HEADS: Record<Booking['status'], { title: string; text: string }> = {
  requested: { title: '예약 신청 완료', text: '병원 확인 대기 중입니다. 예약을 확정하면 입력하신 번호로 안내합니다.' },
  confirmed: { title: '예약 확정', text: '진료 5분 전까지 방문해 주세요.' },
  cancelled: { title: '예약 취소 완료', text: '새로 예약하려면 진료 날짜와 시간을 다시 선택해 주세요.' },
  done: { title: '진료 완료', text: '불편한 곳이 있으면 전화로 알려 주세요.' },
}

export function BookingCard({ booking: item, clinic, doctor }: { booking: Booking; clinic: Clinic; doctor?: Doctor }) {
  const booking = useBooking((state) => ({ busy: state.busy, actions: state.actions }))
  const head = sampleSite
    ? { title: item.status === 'cancelled' ? '저장한 예약 취소 완료' : '이 브라우저에만 저장했습니다', text: '병원에 전송하지 않았습니다. 실제 예약 내역은 없습니다.' }
    : HEADS[item.status]
  const live = item.status === 'requested' || item.status === 'confirmed'
  const rows = [
    ['예약번호', item.code],
    ['진료', `${item.treatment}, ${item.minutes}분`],
    ['종료 예상', clock(item.start + item.minutes)],
    ['담당', item.doctorName],
    ['예약자', `${item.name} · ${item.phone}`],
    ...item.answers.map(({ label, value }) => [label, value]),
    ...(item.memo ? [['전달 사항', item.memo]] : []),
    ...(!sampleSite ? [['오시는 곳', clinic.location.address]] : []),
  ]
  return (
    <div className={cn(container, 'grid gap-10 pt-8 pb-24 md:pt-16 md:pb-36 lg:gap-20', !sampleSite && 'lg:grid-cols-[1fr_24rem]')}>
      <div>
        <h1 className={pageTitle}>{head.title}</h1>
        <p className="mt-2 text-body text-soft-foreground">{head.text}</p>
        <p className={cn('mt-8 flex flex-wrap items-baseline gap-x-4 text-title-lg font-normal', item.status === 'cancelled' && 'text-muted-foreground line-through decoration-1')}><span className="numeral text-[4rem] leading-none md:text-[5.5rem]">{clock(item.start)}</span>{dayLabel(item.day)}</p>
        <dl className="mt-7 border-t border-border">
          {rows.map(([name, value]) => (
            <div key={name} className="grid gap-0.5 border-b border-border py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-6">
              <dt className="text-label text-muted-foreground">{name}</dt>
              <dd className={cn('text-body whitespace-pre-line', name === '예약번호' && 'font-medium tracking-wider')}>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-7 flex flex-wrap gap-2">
          <Button type="button" variant="outline" className="h-12 px-5" onClick={() => booking.actions.show(null)}>다른 예약 찾기</Button>
          {item.status === 'requested' ? (
            <Button type="button" variant="ghost" className="h-12 px-5 text-destructive" disabled={booking.busy} onClick={() => booking.actions.cancel(item).then(() => window.scrollTo({ top: 0, behavior: 'smooth' }))}>{sampleSite ? '저장한 예약 취소' : '신청 취소'}</Button>
          ) : null}
          {live ? null : <Button asChild className="h-12 px-5"><Link href="/reserve">다시 예약하기</Link></Button>}
        </div>
        {!sampleSite && item.status === 'confirmed' && clinic.contact.phone ? <p className="mt-4 text-label text-muted-foreground">시간을 바꾸거나 취소하려면 <a href={`tel:${clinic.contact.phone}`} className="tabular-nums underline underline-offset-4">{clinic.contact.phone}</a>로 전화해 주세요.</p> : null}
      </div>
      {!sampleSite ? <aside className="self-start">
        {doctor?.photo ? <Photo image={doctor.photo} alt={`${doctor.name} ${doctor.role}`} sizes="(min-width: 1024px) 384px, 100vw" className="aspect-[4/5] w-full" /> : null}
        <h2 className="mt-7 text-title-md font-medium">오시기 전에</h2>
        <dl className="mt-3 border-t border-border">
          {clinic.guides.map(({ title, text }) => (
            <div key={title} className="border-b border-border py-4"><dt className="text-body font-medium">{title}</dt><dd className="mt-1 text-body-sm text-pretty text-soft-foreground">{text}</dd></div>
          ))}
        </dl>
      </aside> : null}
    </div>
  )
}

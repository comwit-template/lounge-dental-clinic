'use client'

import { clock, minuteOf, WEEKDAYS } from '@/lib/booking'
import { Checkbox } from '@/lib/components/ui/checkbox'
import { Label } from '@/lib/components/ui/label'
import { TextField } from '@/lib/components/ui/text-field'
import { TimePicker } from '@/lib/components/ui/time-picker'
import type { Clinic } from '@/lib/clinic'
import { AdminSection, NumberInput, RowsEditor, TextInput } from '@/services/admin/_components'

type Hours = Clinic['hours']

/** 병원이 여는 시간, 쉬는 시간, 쉬는 날. 의료진의 시간표는 이 안에서만 열린다. */
export function HoursSection({ hours, onChange }: { hours: Hours; onChange(change: Partial<Hours>): void }) {
  return (
    <AdminSection title="진료 시간과 쉬는 날" description="여기서 닫은 시간은 모든 의료진의 예약이 함께 닫혀요.">
      <ul className="divide-y divide-border border-y border-border">
        {[1, 2, 3, 4, 5, 6, 0].map((day) => {
          const hour = hours.week[day]
          const change = (next: Partial<typeof hour>) => onChange({ week: hours.week.map((other, index) => (index === day ? { ...other, ...next } : other)) })
          return (
            <li key={day} className="grid min-h-15 items-center gap-x-4 gap-y-1 py-2 sm:grid-cols-[5.5rem_1fr_7rem]">
              <Label className="flex h-11 items-center gap-2.5 text-body"><Checkbox checked={hour.open} onCheckedChange={(open) => change({ open: open === true })} /> {WEEKDAYS[day]}</Label>
              {hour.open ? (
                <>
                  <span className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
                    <TimePicker value={clock(hour.opensAt)} onChange={(value) => change({ opensAt: minuteOf(value) })} className="h-11 bg-card" />
                    <span aria-hidden="true">–</span>
                    <TimePicker value={clock(hour.closesAt)} onChange={(value) => change({ closesAt: minuteOf(value) })} className="h-11 bg-card" />
                  </span>
                  <Label className="flex h-11 items-center gap-2 text-label"><Checkbox checked={hour.lunch} onCheckedChange={(lunch) => change({ lunch: lunch === true })} /> 쉬는 시간</Label>
                </>
              ) : (
                <span className="text-label text-muted-foreground">휴진</span>
              )}
            </li>
          )
        })}
      </ul>
      <div className="grid max-w-md grid-cols-2 gap-4">
        <TextField label="쉬는 시간 시작"><TimePicker value={clock(hours.lunch.from)} onChange={(value) => onChange({ lunch: { ...hours.lunch, from: minuteOf(value) } })} className="h-11 bg-card" /></TextField>
        <TextField label="쉬는 시간 끝"><TimePicker value={clock(hours.lunch.to)} onChange={(value) => onChange({ lunch: { ...hours.lunch, to: minuteOf(value) } })} className="h-11 bg-card" /></TextField>
      </div>
      <div>
        <p className="mb-1 text-label font-semibold">병원이 쉬는 날</p>
        <p className="mb-4 text-body-sm text-muted-foreground">해마다 쉬는 날은 12-25, 그해만 쉬는 날은 2027-02-08처럼 적어 주세요.</p>
        <RowsEditor rows={hours.closures} noun="쉬는 날" blank={() => ({ day: '', name: '' })} onChange={(closures) => onChange({ closures })}>
          {(row, change) => (
            <>
              <TextInput label="날짜" value={row.day} placeholder="12-25" onChange={(day) => change({ day: day.trim() })} />
              <TextInput label="까닭" value={row.name} onChange={(name) => change({ name })} />
            </>
          )}
        </RowsEditor>
      </div>
    </AdminSection>
  )
}

export function BookingSection({ booking, onChange }: { booking: Clinic['booking']; onChange(change: Partial<Clinic['booking']>): void }) {
  return (
    <AdminSection title="예약 받기">
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberInput label="시각 간격" unit="분" value={booking.step} helperText="30이면 10:00, 10:30, 11:00으로 보여요." onChange={(step) => onChange({ step })} />
        <NumberInput label="진료 뒤 정리 시간" unit="분" value={booking.buffer} helperText="이만큼 비운 뒤 다음 예약을 받아요." onChange={(buffer) => onChange({ buffer })} />
        <NumberInput label="적어도 몇 분 뒤부터" unit="분" value={booking.lead} helperText="60이면 지금부터 한 시간 뒤부터 받아요." onChange={(lead) => onChange({ lead })} />
        <NumberInput label="몇 달 뒤까지" unit="달" value={booking.months} onChange={(months) => onChange({ months })} />
      </div>
    </AdminSection>
  )
}

/** 첫 화면과 예약 맨 앞에 먼저 보이는 시간대 */
export function QuickSection({ booking, onChange }: { booking: Clinic['booking']; onChange(change: Partial<Clinic['booking']>): void }) {
  return (
    <AdminSection title="먼저 보여 줄 시간대" description="이 사이에 비어 있는 시각을 첫 화면에 보여 줘요. 진료 시간 밖이면 나오지 않으니 위의 진료 시간도 함께 맞춰 주세요.">
      <RowsEditor rows={booking.quick} noun="시간대" blank={() => ({ name: '', from: 600, to: 720 })} onChange={(quick) => onChange({ quick })}>
        {(row, change) => (
          <>
            <TextInput label="이름" value={row.name} placeholder="점심" onChange={(name) => change({ name })} />
            <div className="grid grid-cols-2 gap-3">
              <TextField label="부터"><TimePicker value={clock(row.from)} onChange={(value) => change({ from: minuteOf(value) })} className="h-11 bg-card" /></TextField>
              <TextField label="까지"><TimePicker value={clock(row.to)} onChange={(value) => change({ to: minuteOf(value) })} className="h-11 bg-card" /></TextField>
            </div>
          </>
        )}
      </RowsEditor>
    </AdminSection>
  )
}

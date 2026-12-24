'use client'

import type { Clinic } from '@/lib/clinic'
import { AdminSection, ImageField, NumberInput, RowsEditor, TextInput } from '@/services/admin/_components'

const newId = () => crypto.randomUUID().slice(0, 8)
const lines = (value: string) => value.split('\n')

/** 진료와 비급여 비용. 첫 화면, 진료 안내, 예약이 모두 이 목록을 쓴다. */
export function CareSection({ clinic, onChange }: { clinic: Clinic; onChange(change: Partial<Clinic>): void }) {
  const { treatments, fees, hero } = clinic
  return (
    <>
      <AdminSection title="진료" description="걸리는 시간만큼 예약표를 비워요. 효과를 약속하는 말, 후기, 할인은 의료법에 걸려요.">
        <RowsEditor
          rows={treatments}
          noun="진료"
          blank={() => ({ id: newId(), name: '', summary: '', minutes: 30, image: treatments[0]?.image ?? hero.image, when: '', steps: [''], caution: '' })}
          onChange={(rows) => onChange({ treatments: rows })}
        >
          {(row, change) => (
            <>
              <TextInput label="이름" value={row.name} onChange={(name) => change({ name })} />
              <NumberInput label="걸리는 시간" unit="분" value={row.minutes} onChange={(minutes) => change({ minutes })} />
              <div className="sm:col-span-2"><TextInput label="한 줄 설명" value={row.summary} onChange={(summary) => change({ summary })} /></div>
              <TextInput label="어떤 때" multiline value={row.when} onChange={(when) => change({ when })} />
              <TextInput label="순서" multiline helperText="한 줄에 하나씩 적어 주세요." value={row.steps.join('\n')} onChange={(value) => change({ steps: lines(value) })} />
              <div className="sm:col-span-2"><TextInput label="부작용과 주의할 점" multiline value={row.caution} onChange={(caution) => change({ caution })} /></div>
              <ImageField label="사진 (세로 4:5)" image={row.image} onChange={(image) => image && change({ image })} />
            </>
          )}
        </RowsEditor>
      </AdminSection>

      <AdminSection title="비급여 진료비용">
        <RowsEditor rows={fees} noun="항목" blank={() => ({ name: '', price: '' })} onChange={(rows) => onChange({ fees: rows })}>
          {(row, change) => (
            <>
              <TextInput label="항목" value={row.name} onChange={(name) => change({ name })} />
              <TextInput label="비용" value={row.price} placeholder="50,000원" onChange={(price) => change({ price })} />
            </>
          )}
        </RowsEditor>
      </AdminSection>
    </>
  )
}

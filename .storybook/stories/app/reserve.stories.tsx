import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { clock } from '../../../src/lib/booking'
import { quickDays, type Doctor } from '../../../src/lib/clinic'
import { sampleCalendar, sampleData } from '../../../src/lib/sample-clinic'
import Reserve from '../../../src/services/app/page/reserve'

const [first] = sampleData.clinic.treatments
const doctors: Doctor[] = sampleData.doctors.map((doctor) => ({ ...doctor, id: doctor.slug }))
/** 첫 화면에서 누른 것과 같은 가장 가까운 빈 시각 */
const [near] = quickDays(sampleData.clinic, doctors, sampleCalendar())
const start = near.groups.flatMap(({ times }) => times)[0].start

const meta = {
  id: 'app-reserve',
  title: '사용자/예약',
  component: Reserve,
  parameters: { nextjs: { navigation: { pathname: '/reserve' } } },
} satisfies Meta<typeof Reserve>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '진료 고르기' }
export const Time: Story = {
  name: '의사와 시각 고르기',
  parameters: { nextjs: { navigation: { pathname: '/reserve', query: { treatment: first.id } } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const [day] = await canvas.findAllByRole('button', { name: /월 .*일.*가능/ })
    await expect(day).toBeEnabled()
  },
}
export const Picking: Story = {
  name: '진료 누르기',
  play: async ({ canvasElement }) => {
    await userEvent.click(await within(canvasElement).findByRole('button', { name: new RegExp(first.name) }))
  },
}
export const Held: Story = {
  name: '첫 화면에서 시각을 누르고 옴',
  parameters: { nextjs: { navigation: { pathname: '/reserve', query: { day: near.day, at: clock(start) } } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click((await canvas.findAllByRole('button', { name: /에 끝나요/ }))[0])
    await expect(await canvas.findByRole('heading', { name: '누가 오시나요?' })).toBeVisible()
  },
}

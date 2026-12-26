import type { ImageAsset } from '@/lib/image'
import type { Clinic, DoctorInput, QuestionInput } from '@/lib/clinic'

/** 견본 사진. 만든 방법은 docs/images.md 에 있다. */
const wide = (name: string): ImageAsset => ({ url: `/clinic/${name}.webp`, width: 1536, height: 1024, thumb: `/clinic/${name}-s.webp` })
/** 세로 4:5. 휴대폰 첫 화면, 의료진, 진료 안내에서 쓴다. */
const card = (name: string): ImageAsset => ({ ...wide(name), width: 1024, height: 1280 })
/** 같은 장면의 넓은 화면용과 휴대폰용 */
const both = (name: string) => ({ image: wide(name), mobileImage: card(`${name}-m`) })
const at = (hour: number, minute = 0) => hour * 60 + minute

const day = (opensAt: number, closesAt: number, lunch = true) => ({ open: true, opensAt, closesAt, lunch })

export const clinic: Clinic = {
  name: 'ALDEN',
  koreanName: '알든치과',
  hero: {
    title: '점심시간에 들르는\n조용한 치과',
    text: '평일은 점심시간에도 진료하며 저녁 8시까지 문을 엽니다. 쉬는 시간은 오후 2시부터 3시까지입니다.',
    ...both('lounge'),
  },
  treatments: [
    {
      id: 'checkup', name: '검진과 상담', summary: '치아와 잇몸 상태를 살피고 치료 순서와 비용을 상담합니다.', minutes: 20, image: card('note'),
      when: '첫 방문이거나 검진을 받은 지 오래됐을 때, 다른 병원에서 권한 치료를 상담하고 싶을 때',
      steps: ['불편한 부위와 복용약 확인', '촬영한 사진 함께 보기', '치료 순서와 비용 안내'],
      caution: '방사선 사진을 찍을 수 있습니다. 임신 중이거나 임신 가능성이 있다면 미리 알려 주세요.',
    },
    {
      id: 'scaling', name: '스케일링', summary: '칫솔질로 잘 떨어지지 않는 치석을 제거합니다.', minutes: 30, image: card('cup'),
      when: '양치할 때 피가 나거나 치석이 만져질 때, 스케일링을 받은 지 1년이 넘었을 때',
      steps: ['잇몸 상태 확인', '치석 제거', '칫솔질 방법 안내'],
      caution: '며칠 동안 이가 시리거나 잇몸에서 피가 조금 날 수 있습니다. 피가 멎지 않으면 전화해 주세요.',
    },
    {
      id: 'cavity', name: '충치 치료', summary: '충치 부위를 제거하고 빈 곳을 메웁니다.', minutes: 40, image: card('lamp'),
      when: '차거나 단 음식을 먹을 때 이가 시리거나 치아에 검은 점이나 구멍이 보일 때',
      steps: ['충치 위치와 깊이 확인', '마취 후 충치 제거', '빈 곳을 메우고 높이 조절'],
      caution: '마취가 풀릴 때까지 두세 시간은 씹지 마세요. 치료 후에도 이가 시릴 수 있습니다.',
    },
    {
      id: 'gum', name: '잇몸 치료', summary: '여러 차례에 걸쳐 잇몸 아래 치석을 제거합니다.', minutes: 40, image: card('brush'),
      when: '잇몸이 붓거나 내려앉을 때, 이가 흔들리는 느낌이 들 때',
      steps: ['잇몸 깊이 측정', '마취 후 잇몸 아래 치석 제거', '다음 치료 부위와 날짜 결정'],
      caution: '여러 차례 방문이 필요합니다. 며칠 동안 잇몸이 붓거나 피가 나고 이가 시릴 수 있습니다.',
    },
    {
      id: 'root', name: '신경 치료', summary: '치아 안의 염증을 제거하고 뿌리 안쪽을 채웁니다.', minutes: 50, image: card('loupe'),
      when: '가만히 있어도 이가 욱신거리거나 뜨거운 음식에 통증을 느낄 때, 씹을 때 이가 울릴 때',
      steps: ['사진으로 치아 뿌리 모양 확인', '마취 후 뿌리 안쪽 세척', '뿌리 안쪽을 채우고 임시로 덮기'],
      caution: '보통 여러 차례 방문합니다. 치료 후 며칠간 씹을 때 아플 수 있고 재치료가 필요할 수도 있습니다.',
    },
    {
      id: 'wisdom', name: '사랑니 발치', summary: '사랑니 뿌리와 신경의 위치를 보고 발치 여부를 정합니다.', minutes: 50, image: card('pack'),
      when: '사랑니 주변이 자주 붓거나 음식이 낄 때, 사랑니가 옆 치아를 밀 때',
      steps: ['사진으로 신경과의 거리 확인', '마취 후 발치', '지혈 확인과 복약 안내'],
      caution: '붓기와 통증, 출혈이 며칠 이어질 수 있고 드물게 입술이나 혀의 감각이 둔해질 수 있습니다. 이틀간 음주와 흡연, 빨대 사용을 피해 주세요.',
    },
    {
      id: 'crown', name: '보철 치료', summary: '손상된 치아를 씌우거나 빠진 자리에 임플란트를 심습니다.', minutes: 60, image: card('hands'),
      when: '치아가 많이 깨졌거나 신경 치료를 마쳤을 때, 빠진 치아가 있을 때',
      steps: ['남은 치아와 뼈 상태 확인', '재료와 비용, 방문 횟수 안내', '본뜨기 또는 다음 진료일 정하기'],
      caution: '임플란트 수술 후 붓기, 출혈, 감염, 신경 손상이 생길 수 있습니다. 앓고 있는 질환과 복용 중인 약을 꼭 알려 주세요.',
    },
  ],
  fees: [
    { name: '레진 치료 1개', price: '미정' },
    { name: '인레이 1개', price: '미정' },
    { name: '크라운 1개', price: '미정' },
    { name: '임플란트 1개', price: '미정' },
    { name: '비급여 스케일링', price: '미정' },
    { name: '진단서', price: '미정' },
  ],
  space: {
    title: '의자 하나, 방 하나',
    ...both('room-window'),
    scenes: [
      { name: '라운지', text: '진료 차례가 오면 이름을 불러 드립니다.', image: wide('lounge') },
      { name: '복도 끝 진료실', text: '눈부심이 불편하다면 조명이 어두운 이 방을 요청하실 수 있습니다.', image: wide('room-walnut') },
      { name: '작은 진료실', text: '주로 검진과 스케일링을 진행합니다.', image: wide('room-quiet') },
      { name: '상담실', text: '촬영한 사진을 함께 보며 치료 방법과 비용을 상담합니다.', image: wide('consult') },
      { name: '세면 공간', text: '진료 전이나 후에 사용할 칫솔과 컵을 준비해 두었습니다.', image: card('wash') },
    ],
  },
  hours: {
    week: [
      { open: false, opensAt: at(10), closesAt: at(14), lunch: false },
      day(at(10), at(20)),
      day(at(10), at(20)),
      day(at(10), at(20)),
      day(at(10), at(20)),
      day(at(10), at(20)),
      day(at(10), at(14), false),
    ],
    lunch: { from: at(14), to: at(15) },
    closures: [
      { day: '01-01', name: '새해 첫날' },
      { day: '03-01', name: '삼일절' },
      { day: '05-05', name: '어린이날' },
      { day: '08-15', name: '광복절' },
      { day: '10-03', name: '개천절' },
      { day: '10-09', name: '한글날' },
      { day: '12-25', name: '성탄절' },
    ],
  },
  booking: {
    step: 30,
    buffer: 10,
    lead: 60,
    months: 2,
    quick: [
      { name: '점심', from: at(12), to: at(14) },
      { name: '퇴근 후', from: at(18), to: at(20) },
    ],
  },
  guides: [
    { title: '첫 방문은 5분 일찍', text: '첫 방문에는 서류 작성 시간이 필요합니다. 세면 공간에서 양치하실 수 있습니다.' },
    { title: '드시는 약을 알려 주세요', text: '피를 묽게 하는 약이나 뼈 질환 치료제를 복용한다면 진료 전에 알려 주세요. 약 이름을 모르면 약 봉투 사진을 보여 주세요.' },
    { title: '늦으면 전화 주세요', text: '10분 이상 늦으면 다음 진료에 영향을 줄 수 있습니다. 전화로 가까운 시간에 다시 예약하실 수 있습니다.' },
  ],
  location: {
    address: '○○시 ○○구 안개길 12, 1층',
    map: wide('map'),
    mapUrl: '',
    x: 70,
    y: 39,
    image: wide('door'),
    guides: [
      { title: '지하철', text: '○○역 2번 출구에서 큰길을 따라 걸어서 약 4분 거리입니다.' },
      { title: '주차', text: '건물 지하에 주차한 뒤 엘리베이터로 1층에 오시면 됩니다.' },
      { title: '휠체어와 유아차', text: '입구에 턱이 없고 진료실까지 출입문이 넓습니다.' },
    ],
  },
  contact: { phone: '010-0000-0000', email: '', owner: '', businessNumber: '', licenseNumber: '' },
}

/** 일하는 요일과 시각. 하루를 빼먹으면 쉬는 날이다. 쉬는 시간과 병원이 쉬는 날은 위의 hours 에서 저절로 뺀다. */
const week = (days: Record<number, [from: number, to: number]>): DoctorInput['week'] =>
  Array.from({ length: 7 }, (_, index) => ({ open: index in days, opensAt: days[index]?.[0] ?? at(10), closesAt: days[index]?.[1] ?? at(20) }))

export const doctors: (DoctorInput & { slug: string })[] = [
  {
    slug: 'yoon',
    name: '진료팀 A',
    role: '',
    line: '',
    intro: '',
    photo: null,
    career: [],
    treatmentIds: ['checkup', 'scaling', 'gum', 'cavity', 'crown'],
    week: week({ 1: [at(10), at(20)], 2: [at(10), at(18)], 4: [at(10), at(20)], 5: [at(10), at(18)], 6: [at(10), at(14)] }),
    active: true,
  },
  {
    slug: 'cha',
    name: '진료팀 B',
    role: '',
    line: '',
    intro: '',
    photo: null,
    career: [],
    treatmentIds: ['checkup', 'scaling', 'cavity', 'root'],
    week: week({ 1: [at(12), at(20)], 2: [at(12), at(20)], 3: [at(12), at(20)], 5: [at(12), at(20)] }),
    active: true,
  },
  {
    slug: 'seok',
    name: '진료팀 C',
    role: '',
    line: '',
    intro: '',
    photo: null,
    career: [],
    treatmentIds: ['checkup', 'gum', 'root', 'wisdom', 'crown'],
    week: week({ 2: [at(10), at(20)], 3: [at(10), at(20)], 4: [at(10), at(20)], 5: [at(15), at(20)], 6: [at(10), at(14)] }),
    active: true,
  },
]

export const questions: (QuestionInput & { id: string })[] = [
  { id: 'first', label: '방문 구분', kind: 'choice', options: ['초진', '재진'], required: true },
  { id: 'medicine', label: '복용 중인 약과 알레르기 (선택)', kind: 'text', options: [], required: false },
]

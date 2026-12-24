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
    text: '점심에는 문을 닫지 않고, 평일은 저녁 8시까지 봐요. 비어 있는 시각을 누르면 바로 예약해요.',
    ...both('lounge'),
  },
  treatments: [
    {
      id: 'checkup', name: '검진과 상담', summary: '어디부터 봐야 할지 모를 때 여기서 시작해요.', minutes: 20, image: card('note'),
      when: '처음 오셨거나, 오래 치과에 가지 않았거나, 다른 병원에서 들은 치료를 다시 묻고 싶을 때예요.',
      steps: ['불편한 곳과 드시는 약 묻기', '사진 찍고 함께 보기', '필요한 치료와 비용, 순서 설명'],
      caution: '방사선 사진을 찍을 수 있어요. 임신 중이거나 임신했을 수 있으면 먼저 알려 주세요.',
    },
    {
      id: 'scaling', name: '스케일링', summary: '양치로 떨어지지 않는 치석을 걷어 내요.', minutes: 30, image: card('cup'),
      when: '양치할 때 피가 나거나, 치석이 만져지거나, 한 해 넘게 받지 않았을 때예요.',
      steps: ['잇몸 상태 살피기', '치석 걷어 내기', '집에서 닦는 법 안내'],
      caution: '며칠 동안 이가 시리거나 잇몸에서 피가 조금 날 수 있어요. 피가 멎지 않으면 전화해 주세요.',
    },
    {
      id: 'cavity', name: '충치 치료', summary: '썩은 부분을 덜어 내고 빈 곳을 메워요.', minutes: 40, image: card('lamp'),
      when: '차거나 단 것에 시리거나, 이에 검은 점이나 구멍이 보일 때예요.',
      steps: ['깊이와 자리 확인', '마취하고 썩은 부분 덜어 내기', '빈 곳을 메우고 높이 맞추기'],
      caution: '마취가 풀릴 때까지 두세 시간은 씹는 것을 피해 주세요. 치료한 뒤 시린 느낌이 남을 수 있어요.',
    },
    {
      id: 'gum', name: '잇몸 치료', summary: '잇몸 아래에 쌓인 치석을 나누어 걷어 내요.', minutes: 40, image: card('brush'),
      when: '잇몸이 붓거나 내려앉거나, 이가 흔들리는 느낌이 들 때예요.',
      steps: ['잇몸 깊이 재기', '마취하고 잇몸 아래 치석 걷어 내기', '다음에 볼 자리와 날짜 정하기'],
      caution: '여러 번 나누어 치료해요. 붓기나 피, 시린 느낌이 며칠 이어질 수 있어요.',
    },
    {
      id: 'root', name: '신경 치료', summary: '이 안쪽의 염증을 치우고 빈 관을 채워요.', minutes: 50, image: card('loupe'),
      when: '가만히 있어도 욱신거리거나, 뜨거운 것에 아프거나, 씹을 때 울릴 때예요.',
      steps: ['사진으로 뿌리 모양 보기', '마취하고 관 안을 씻어 내기', '관을 채우고 임시로 덮기'],
      caution: '보통 여러 번 오셔야 해요. 치료한 뒤 며칠은 씹을 때 아플 수 있고, 다시 치료가 필요할 수도 있어요.',
    },
    {
      id: 'wisdom', name: '사랑니 발치', summary: '뿌리와 신경의 자리를 보고 뺄지 함께 정해요.', minutes: 50, image: card('pack'),
      when: '사랑니 둘레가 자주 붓거나, 음식이 끼거나, 옆 이를 밀 때예요.',
      steps: ['사진으로 신경과의 거리 보기', '마취하고 빼기', '피가 멎는지 보고 약 안내'],
      caution: '붓기, 통증, 피가 며칠 이어질 수 있고 드물게 입술이나 혀의 느낌이 둔해져요. 이틀은 술과 담배, 빨대를 피해 주세요.',
    },
    {
      id: 'crown', name: '보철 치료', summary: '씌우거나 심어서 씹는 자리를 다시 만들어요.', minutes: 60, image: card('hands'),
      when: '이가 많이 깨졌거나, 신경 치료를 마쳤거나, 빠진 자리가 있을 때예요.',
      steps: ['남은 이와 뼈 상태 보기', '재료와 비용, 오시는 횟수 설명', '본을 뜨거나 다음 날짜 정하기'],
      caution: '임플란트는 수술이라 붓기, 출혈, 감염, 신경 손상이 생길 수 있어요. 앓는 병과 드시는 약을 꼭 알려 주세요.',
    },
  ],
  fees: [
    { name: '레진 치료 1개', price: '000,000원 (견본)' },
    { name: '인레이 1개', price: '000,000원 (견본)' },
    { name: '크라운 1개', price: '000,000원 (견본)' },
    { name: '임플란트 1개', price: '0,000,000원 (견본)' },
    { name: '비급여 스케일링', price: '00,000원 (견본)' },
    { name: '진단서', price: '00,000원 (견본)' },
  ],
  space: {
    title: '의자 하나, 방 하나',
    ...both('room-window'),
    scenes: [
      { name: '라운지', text: '의자 사이를 넓게 두었어요. 물 한 잔 드시고 있으면 이름을 불러 드려요.', image: wide('lounge') },
      { name: '복도 끝 진료실', text: '빛이 적은 방이에요. 눈이 부신 게 싫으면 이 방을 말씀해 주세요.', image: wide('room-walnut') },
      { name: '작은 진료실', text: '검진과 스케일링을 주로 하는 방이에요.', image: wide('room-quiet') },
      { name: '상담실', text: '사진을 화면에 띄워 놓고 나란히 앉아 봐요. 비용도 여기서 말씀드려요.', image: wide('consult') },
      { name: '세면 공간', text: '진료 앞뒤로 양치하는 곳이에요. 칫솔과 컵을 두었어요.', image: card('wash') },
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
    { title: '5분 먼저 오시면 돼요', text: '처음 오시면 적을 것이 조금 있어요. 양치는 세면 공간에서 하실 수 있어요.' },
    { title: '드시는 약을 알려 주세요', text: '피를 묽게 하는 약이나 뼈에 쓰는 약은 치료 전에 꼭 알아야 해요. 이름을 모르면 약 봉투를 찍어 오세요.' },
    { title: '늦으면 전화 주세요', text: '10분이 지나면 다음 분 진료가 밀려요. 전화를 주시면 가까운 시각으로 옮겨 드려요.' },
  ],
  location: {
    address: '○○시 ○○구 안개길 12, 1층 (견본 주소)',
    map: wide('map'),
    mapUrl: '',
    x: 70,
    y: 39,
    image: wide('door'),
    guides: [
      { title: '지하철', text: '○○역 2번 출구로 나와 큰길을 따라 4분쯤 걸으면 호두나무 문이 보여요.' },
      { title: '차', text: '건물 지하에 세울 수 있어요. 승강기로 1층에 올라오면 바로예요.' },
      { title: '휠체어와 유아차', text: '입구에 턱이 없고 진료실까지 문이 넓어요.' },
    ],
  },
  contact: { phone: '010-0000-0000', email: '', owner: '홍길동', businessNumber: '000-00-00000', licenseNumber: '' },
}

/** 일하는 요일과 시각. 하루를 빼먹으면 쉬는 날이다. 쉬는 시간과 병원이 쉬는 날은 위의 hours 에서 저절로 뺀다. */
const week = (days: Record<number, [from: number, to: number]>): DoctorInput['week'] =>
  Array.from({ length: 7 }, (_, index) => ({ open: index in days, opensAt: days[index]?.[0] ?? at(10), closesAt: days[index]?.[1] ?? at(20) }))

const CAREER = ['자격과 전문 과목을 적는 자리', '수련한 병원을 적는 자리', '학회 활동을 적는 자리']

export const doctors: (DoctorInput & { slug: string })[] = [
  {
    slug: 'yoon',
    name: '윤해인',
    role: '대표원장',
    line: '치료하기 전에 사진부터 같이 봐요.',
    intro: '검진과 잇몸 치료를 주로 봅니다. 지금 할 것과 지켜봐도 되는 것을 나누어 말씀드려요.',
    photo: card('doctor-yoon'),
    career: CAREER,
    treatmentIds: ['checkup', 'scaling', 'gum', 'cavity', 'crown'],
    week: week({ 1: [at(10), at(20)], 2: [at(10), at(18)], 4: [at(10), at(20)], 5: [at(10), at(18)], 6: [at(10), at(14)] }),
    active: true,
  },
  {
    slug: 'cha',
    name: '차도원',
    role: '원장',
    line: '점심과 저녁에 오시는 분을 주로 만나요.',
    intro: '충치와 신경 치료를 맡습니다. 끝나는 시각을 먼저 말씀드리고 시작해요.',
    photo: card('doctor-cha'),
    career: CAREER,
    treatmentIds: ['checkup', 'scaling', 'cavity', 'root'],
    week: week({ 1: [at(12), at(20)], 2: [at(12), at(20)], 3: [at(12), at(20)], 5: [at(12), at(20)] }),
    active: true,
  },
  {
    slug: 'seok',
    name: '석민재',
    role: '원장',
    line: '빼지 않아도 되는 이는 남겨요.',
    intro: '사랑니와 보철 치료를 맡습니다. 수술이 필요하면 순서와 회복 기간을 종이에 적어 드려요.',
    photo: card('doctor-seok'),
    career: CAREER,
    treatmentIds: ['checkup', 'gum', 'root', 'wisdom', 'crown'],
    week: week({ 2: [at(10), at(20)], 3: [at(10), at(20)], 4: [at(10), at(20)], 5: [at(15), at(20)], 6: [at(10), at(14)] }),
    active: true,
  },
]

export const questions: (QuestionInput & { id: string })[] = [
  { id: 'first', label: '이 병원은 처음이세요?', kind: 'choice', options: ['처음이에요', '다녀간 적 있어요'], required: true },
  { id: 'medicine', label: '드시는 약이나 알레르기가 있나요?', kind: 'text', options: [], required: false },
]

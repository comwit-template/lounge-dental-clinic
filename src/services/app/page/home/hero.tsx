'use client'

import type { Clinic, Doctor } from '@/lib/clinic'
import { cn } from '@/lib/utils'
import { Picture, wordmark } from '@/services/app/_components'
import { QuickTimes } from './quick-times'

/**
 * 왼쪽 3분의 2는 라운지 사진, 오른쪽은 비어 있는 시각이다. 로고 글자는 사진 속 호두나무 벽에 간판처럼 놓는다.
 * 휴대폰에서는 세로 사진 바로 아래에 시각이 이어진다. 화면이 낮으면 사진을 줄이되 바닥 쪽을 남겨 의자와 글이 겹치지 않게 한다.
 */
export function Hero({ clinic, doctors }: { clinic: Clinic; doctors: Doctor[] }) {
  const { title, text, image, mobileImage } = clinic.hero
  return (
    <section className="lg:grid lg:min-h-[min(100svh,72rem)] lg:grid-cols-[2fr_1fr]">
      <div className="relative flex flex-col">
        <div className="@container relative overflow-hidden">
          <Picture
            image={image}
            mobileImage={mobileImage}
            alt=""
            eager
            className="daylight aspect-[4/5] max-h-[max(16rem,45svh)] w-full object-bottom md:aspect-[3/2] md:max-h-none"
          />
          <p aria-hidden="true" className={cn(wordmark, 'absolute top-[11.5%] left-5 [@media(max-height:560px)]:max-md:top-3 [@media(max-height:560px)]:max-md:text-[1.25rem] text-[2rem] text-linen sm:left-10 md:top-[17%] md:text-[4.1cqw] lg:left-12')}>{clinic.name}</p>
        </div>
        <div className="max-md:absolute max-md:inset-x-0 max-md:bottom-0 max-md:px-5 max-md:pb-5 [@media(max-height:560px)]:max-md:pb-2 md:flex md:flex-1 md:items-end md:justify-between md:gap-10 md:px-10 md:py-9 lg:px-12 lg:py-10">
          <h1 className="text-[1.625rem] leading-[1.35] font-medium tracking-[-0.035em] whitespace-pre-line md:text-[clamp(2rem,2.9vw,3.25rem)] md:leading-[1.28]">
            <span className="sr-only">{clinic.koreanName}. </span>
            {title}
          </h1>
          {text ? <p className="max-w-[18rem] text-body-sm text-pretty text-soft-foreground max-md:hidden">{text}</p> : null}
        </div>
      </div>
      <QuickTimes clinic={clinic} doctors={doctors} />
    </section>
  )
}

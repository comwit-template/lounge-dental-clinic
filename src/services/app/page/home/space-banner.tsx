'use client'

import Link from 'next/link'
import type { Clinic } from '@/lib/clinic'
import { cn } from '@/lib/utils'
import { container, Photo, Picture, sectionTitle, textLink } from '@/services/app/_components'

/** 짙은 호두나무 바탕에 진료실 사진을 크게 둔다. 홈에서 어두운 면은 여기 하나다. */
export function SpaceBanner({ space }: { space: Clinic['space'] }) {
  const small = space.scenes.slice(1, 3)
  return (
    <section className="mt-24 bg-walnut text-linen md:mt-32">
      <div className="lg:grid lg:grid-cols-[2fr_1fr]">
        <Picture image={space.image} mobileImage={space.mobileImage} alt="" className="aspect-[4/5] w-full bg-walnut md:aspect-[3/2]" />
        <div className={cn(container, 'flex flex-col justify-between gap-10 py-10 lg:px-11 lg:py-12')}>
          <div>
            <h2 className={sectionTitle}>{space.title}</h2>
            <Link href="/space" className={cn(textLink, 'mt-2 decoration-linen/50')}>공간 보기</Link>
          </div>
          <ul className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:gap-6 xl:max-w-[17.5rem]">
            {small.map(({ name, image }, index) => (
              <li key={name} className={cn(index > 0 && 'lg:max-xl:hidden')}>
                <Photo image={image} alt={name} sizes="(min-width: 1024px) 30vw, 50vw" className={cn('w-full bg-walnut', image.height > image.width ? 'aspect-[4/5]' : 'aspect-[3/2]')} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

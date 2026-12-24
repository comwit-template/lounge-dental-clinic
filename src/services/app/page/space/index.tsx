'use client'

import type { Clinic } from '@/lib/clinic'
import { cn } from '@/lib/utils'
import { container, pageTitle, Photo, Picture } from '@/services/app/_components'
import { useClinic } from '@/services/app/state/clinic'

/** 자리마다 폭을 달리한다. 다섯 장이 한 묶음이다. */
const PLACE = ['md:col-span-12', 'md:col-span-6', 'md:col-span-6', 'md:col-span-7', 'md:col-span-5']

export default function Space() {
  const clinic = useClinic((state) => ({ view: state.view.suspend() }))
  if (!clinic.view.data) return null
  const { title, image, mobileImage, scenes } = clinic.view.data.clinic.space
  return (
    <div className="pb-24 md:pb-36">
      <div className="bg-walnut text-linen">
        <Picture image={image} mobileImage={mobileImage} alt="" eager className="mx-auto aspect-[4/5] w-full max-w-[1440px] bg-walnut md:aspect-[3/2]" />
        <div className={cn(container, 'py-9 md:py-14')}><h1 className={pageTitle}>{title}</h1></div>
      </div>
      <ul className={cn(container, 'mt-10 grid gap-x-5 gap-y-12 md:mt-20 md:grid-cols-12 md:gap-y-20')}>
        {scenes.map((scene, index) => <Scene key={scene.name} scene={scene} className={PLACE[index % PLACE.length]} />)}
      </ul>
    </div>
  )
}

function Scene({ scene: { name, text, image }, className }: { scene: Clinic['space']['scenes'][number]; className: string }) {
  return (
    <li className={className}>
      <Photo image={image} alt={name} sizes="(min-width: 768px) 60vw, 100vw" className={cn('-mx-5 w-[calc(100%+2.5rem)] max-w-none sm:mx-0 sm:w-full', image.height > image.width ? 'aspect-[4/5]' : 'aspect-[3/2]')} />
      <h2 className="mt-4 text-title-lg font-medium">{name}</h2>
      <p className="mt-1 max-w-md text-body text-pretty text-soft-foreground">{text}</p>
    </li>
  )
}

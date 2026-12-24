'use client'

import { useSyncExternalStore } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { Clinic } from '@/lib/clinic'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { container, wordmark } from '@/services/app/_components'
import { menu } from './menu'

const onScroll = (update: () => void) => {
  addEventListener('scroll', update, { passive: true })
  return () => removeEventListener('scroll', update)
}
const link = cn('flex min-h-11 items-center text-label font-medium underline-offset-8 hover:underline', focusRing)

/**
 * 홈의 첫 화면에서는 막대 없이 메뉴만 오른쪽에 얹는다. 로고 글자는 사진 속 벽에 있으니 두 번 보이지 않게 비워 두고,
 * 벽이 지나간 뒤에 막대가 내려온다.
 */
export function Header({ clinic }: { clinic: Clinic }) {
  const pathname = usePathname()
  const passed = useSyncExternalStore(onScroll, () => scrollY > innerHeight * 0.4, () => false)
  const bare = pathname === '/' && !passed
  return (
    <header
      className={cn(
        'top-0 z-sticky',
        pathname !== '/' ? 'sticky border-b border-border bg-background' : bare ? 'absolute inset-x-0' : 'fixed inset-x-0 animate-in border-b border-border bg-background duration-300 slide-in-from-top',
      )}
    >
      <div className={cn(bare ? 'flex w-full px-5 sm:px-10 lg:ml-auto lg:w-1/3 lg:px-9 xl:px-11' : cn(container, 'flex'), 'h-14 items-center justify-between gap-6 lg:h-18')}>
        {bare ? <span className="lg:hidden" /> : (
          <Link href="/" aria-label={`${clinic.name} ${clinic.koreanName} 첫 화면`} className={cn('flex min-h-11 items-center', focusRing)}>
            <span className={cn(wordmark, 'text-[1.25rem] lg:text-[1.375rem]')}>{clinic.name}</span>
          </Link>
        )}
        <nav aria-label="주요 메뉴" className={cn(bare && 'lg:w-full')}>
          <ul className={cn('flex items-center', bare ? 'gap-7 lg:justify-between lg:gap-2' : 'gap-8')}>
            {menu.map(({ href, label }) => (
              <li key={href} className="max-md:hidden">
                <Link href={href} aria-current={pathname === href ? 'page' : undefined} className={cn(link, pathname === href && 'underline decoration-1')}>{label}</Link>
              </li>
            ))}
            <li><Link href="/booking" aria-current={pathname === '/booking' ? 'page' : undefined} className={cn(link, pathname === '/booking' && 'underline decoration-1')}>예약 확인</Link></li>
            {bare ? null : (
              <li className="max-md:hidden"><Link href="/reserve" className={cn('flex h-10 items-center bg-primary px-6 text-label font-medium text-primary-foreground transition-colors hover:bg-primary-strong', focusRing)}>예약</Link></li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  )
}

import { useState } from 'react'
import { Menu, Scissors, CalendarCheck, Phone } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import { CONTACT, hasPhone } from '@/lib/settings'

const NAV = [
  { id: 'services', label: 'الخدمات' },
  { id: 'gallery', label: 'الجاليري' },
  { id: 'offers', label: 'العروض' },
  { id: 'team', label: 'الفريق' },
  { id: 'faq', label: 'أسئلة شائعة' },
]

export default function Header({ onSection }) {
  const [open, setOpen] = useState(false)

  const pick = id => {
    setOpen(false)
    onSection(id)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <a href="#/" onClick={e => { e.preventDefault(); pick('top') }} className="flex items-center gap-2.5">
          <span className="grid size-10 place-items-center rounded-full bg-primary text-primary-foreground shadow-sm">
            <Scissors className="size-5" />
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-bold tracking-tight">صالون لمسة</span>
            <span className="hidden text-[11px] text-muted-foreground sm:block">تجميل · قص · عناية</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 min-[786px]:flex" aria-label="التنقل الرئيسي">
          {NAV.map(item => (
            <button
              key={item.id}
              onClick={() => pick(item.id)}
              className="rounded-full px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-2 min-[786px]:flex">
          <a href="#/my" className={cn(buttonVariants({ variant: 'ghost', size: 'lg' }), 'h-10 px-3 text-sm')}>حجوزاتي</a>
          <a href="#/book" className={cn(buttonVariants({ size: 'lg' }), 'h-10 gap-2 px-4 text-sm')}>
            <CalendarCheck className="size-4" />
            احجزي موعدك
          </a>
        </div>

        <div className="flex items-center gap-2 min-[786px]:hidden">
          <a href="#/book" className={cn(buttonVariants({ size: 'sm' }), 'h-9 gap-1.5 px-3 text-xs')}>
            <CalendarCheck className="size-3.5" />
            احجزي
          </a>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="فتح القائمة"
              className="grid size-9 place-items-center rounded-lg border border-border bg-background text-foreground"
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="flex w-[86%] max-w-xs flex-col p-0">
              <SheetHeader className="border-b border-border/70 px-5 py-4">
                <SheetTitle className="flex items-center gap-2 text-base">
                  <span className="grid size-8 place-items-center rounded-full bg-primary text-primary-foreground">
                    <Scissors className="size-4" />
                  </span>
                  صالون لمسة
                </SheetTitle>
              </SheetHeader>

              <nav className="flex flex-1 flex-col gap-1 px-3 py-4" aria-label="قائمة الجوال">
                {NAV.map(item => (
                  <button
                    key={item.id}
                    onClick={() => pick(item.id)}
                    className="rounded-xl px-3 py-3 text-start text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    {item.label}
                  </button>
                ))}
                <a
                  href="#/my"
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 text-start text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  حجوزاتي
                </a>
              </nav>

              <div className="space-y-3 border-t border-border/70 p-4">
                <a
                  href="#/book"
                  onClick={() => setOpen(false)}
                  className={cn(buttonVariants({ size: 'lg' }), 'h-11 w-full gap-2 text-sm')}
                >
                  <CalendarCheck className="size-4" />
                  احجزي موعدك
                </a>
                {hasPhone && (
                  <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                    <Phone className="size-3.5" />
                    <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="ltr">{CONTACT.phone}</a>
                  </p>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

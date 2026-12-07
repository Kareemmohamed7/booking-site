import { useState } from 'react'
import { motion } from 'motion/react'
import { Search, CalendarX2, Phone, CalendarDays, ArrowLeft, XCircle } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { DAYS, STATUS, fmtTime } from '@/lib/store'
import { cn } from '@/lib/utils'

const DEMO_PHONE = '01000000001'

export default function MyBookings({ store }) {
  const { bookings, services, staff, setStatus } = store
  const [phone, setPhone] = useState('')
  const [q, setQ] = useState('')

  const mine = q
    ? bookings.filter(b => b.phone === q).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
    : []

  return (
    <div className="container-x py-10">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-2xl font-bold sm:text-3xl">حجوزاتي</h1>
        <p className="mt-1 text-sm text-muted-foreground">اكتبي رقم الموبايل اللي حجزتي بيه، وهتلاقي كل حجوزاتك.</p>

        <Card className="mt-6">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Phone className="size-4 text-primary" />
              بحث برقم الموبايل
            </CardTitle>
            <CardDescription className="text-xs">
              مفيش حجوزات؟ اضغطي "بيانات تجريبية" وهتلاقي حجزين جاهزين للتجربة.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={e => { e.preventDefault(); setQ(phone.replace(/\D/g, '')) }} className="flex flex-col gap-2 sm:flex-row">
              <Input
                value={phone}
                onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 11))}
                placeholder="01xxxxxxxxx"
                inputMode="numeric"
                dir="ltr"
                className="h-11 flex-1 text-start"
              />
              <Button type="submit" className="h-11 gap-1.5 px-5">
                <Search className="size-4" />
                بحث
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-11 gap-1.5 px-4 text-xs"
                onClick={() => { setPhone(DEMO_PHONE); setQ(DEMO_PHONE) }}
              >
                بيانات تجريبية
              </Button>
            </form>
          </CardContent>
        </Card>

        {q && mine.length === 0 && (
          <Card className="mt-4 border-dashed">
            <CardContent className="flex flex-col items-center gap-3 p-8 text-center">
              <span className="grid size-12 place-items-center rounded-full bg-muted text-muted-foreground">
                <CalendarX2 className="size-6" />
              </span>
              <p className="text-sm font-semibold">مفيش حجوزات بالرقم ده</p>
              <p className="text-xs text-muted-foreground">اتأكدي إن الرقم صح، أو اعملي حجز جديد.</p>
              <a href="#/book" className={cn(buttonVariants({ size: 'lg' }), 'h-10 gap-1.5 text-xs')}>
                <CalendarDays className="size-4" />
                احجزي موعدك
              </a>
            </CardContent>
          </Card>
        )}

        <div className="mt-4 space-y-3">
          {mine.map((b, i) => {
            const s = services.find(x => x.id === b.serviceId)
            const p = staff.find(x => x.id === b.staffId)
            const st = STATUS[b.status] || STATUS.pending
            return (
              <motion.div key={b.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <Card>
                  <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold">{s?.name}</span>
                        <Badge className={cn('rounded-full text-[10px]', st.cls)}>{st.label}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        مع {p?.name} · {DAYS[new Date(b.date + 'T00:00:00').getDay()]} {b.date} · {fmtTime(b.time)}
                      </p>
                      <p className="text-[11px] text-muted-foreground">كود الحجز: <span className="ltr font-semibold">{b.code}</span></p>
                    </div>
                    {b.status !== 'cancelled' && (
                      <Button
                        variant="outline"
                        className="h-9 shrink-0 gap-1.5 text-xs text-destructive"
                        onClick={() => { if (confirm('متأكدة إنك عايزة تلغي الحجز؟')) setStatus(b.id, 'cancelled') }}
                      >
                        <XCircle className="size-3.5" />
                        إلغاء الحجز
                      </Button>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        <a href="#/" className={cn(buttonVariants({ variant: 'ghost', size: 'lg' }), 'mt-6 h-10 w-full gap-1.5 text-xs')}>
          <ArrowLeft className="size-3.5" />
          رجوع للرئيسية
        </a>
      </div>
    </div>
  )
}

import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import {
  Check, CalendarDays, Clock, User, Scissors, ChevronLeft, ChevronRight,
  CircleCheck, CalendarCheck, Phone, ArrowLeft,
} from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { images } from '@/lib/images'
import { EGP, SLOTS, DAYS, dayKey, fmtTime, nextDays } from '@/lib/store'
import { cn } from '@/lib/utils'

const STEPS = [
  { key: 'service', label: 'الخدمة', icon: Scissors },
  { key: 'staff', label: 'المختصة', icon: User },
  { key: 'day', label: 'اليوم', icon: CalendarDays },
  { key: 'time', label: 'الساعة', icon: Clock },
  { key: 'details', label: 'بياناتك', icon: Phone },
]

export default function BookingWizard({ store, preselect, onGoBookings }) {
  const { services, staff, daysOff, taken, isPast, addBooking } = store
  const days = useMemo(() => nextDays(14), [])

  const [step, setStep] = useState(preselect?.serviceId ? (preselect?.staffId ? 2 : 1) : 0)
  const [serviceId, setServiceId] = useState(preselect?.serviceId || '')
  const [staffId, setStaffId] = useState(preselect?.staffId || '')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [err, setErr] = useState('')
  const [done, setDone] = useState(null)

  const service = services.find(s => s.id === serviceId)
  const stylist = staff.find(p => p.id === staffId)

  const isOff = d => daysOff.includes(dayKey(d)) || d.getDay() === 5
  const canNext = [!!serviceId, !!staffId, !!date, !!time, name.trim().length > 1 && /^01\d{9}$/.test(phone)][step]

  const next = () => {
    setErr('')
    if (step === 4) return submit()
    setStep(s => Math.min(s + 1, 4))
  }
  const back = () => setStep(s => Math.max(s - 1, 0))

  const submit = () => {
    const b = addBooking({ name: name.trim(), phone, serviceId, staffId, date, time })
    if (!b) { setErr('الوقت ده اتحجز في نفس اللحظة — اختاري ساعة تانية.'); setStep(3); return }
    setDone(b)
  }

  const restart = () => {
    setDone(null); setStep(0); setServiceId(''); setStaffId(''); setDate(''); setTime(''); setName(''); setPhone('')
  }

  if (done) {
    return (
      <div className="container-x flex flex-1 flex-col justify-center py-12">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-lg">
          <Card className="text-center">
            <CardContent className="space-y-4 p-8">
              <span className="mx-auto grid size-16 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                <CircleCheck className="size-8" />
              </span>
              <h1 className="text-xl font-bold">تم الحجز ✅</h1>
              <p className="text-sm text-muted-foreground">
                {service?.name} مع {stylist?.name} — {DAYS[new Date(done.date + 'T00:00:00').getDay()]} {done.date} الساعة {fmtTime(done.time)}
              </p>
              <div className="rounded-2xl bg-muted/70 p-4">
                <p className="text-xs text-muted-foreground">كود الحجز</p>
                <p className="text-2xl font-extrabold tracking-wider text-primary ltr">{done.code}</p>
              </div>
              <p className="text-xs text-muted-foreground">هنتواصل معاكي على {done.phone} لتأكيد الموعد.</p>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Button className="h-11 flex-1" onClick={onGoBookings}>حجوزاتي</Button>
                <Button variant="outline" className="h-11 flex-1" onClick={restart}>حجز تاني</Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="container-x flex flex-1 flex-col justify-center py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold sm:text-3xl">احجزي موعدك</h1>
        <p className="mt-1 text-sm text-muted-foreground">خمس خطوات صغيرة وموعدك محجوز.</p>
      </div>

      <ol className="mb-6 flex items-center gap-1 overflow-x-auto pb-1">
        {STEPS.map((s, i) => {
          const active = i === step, doneStep = i < step
          return (
            <li key={s.key} className="flex min-w-0 flex-1 items-center gap-1">
              <button
                onClick={() => (i < step ? setStep(i) : null)}
                className={cn(
                  'flex min-w-0 items-center gap-2 rounded-full px-2.5 py-1.5 text-[11px] font-medium transition-colors sm:px-3 sm:text-xs',
                  active && 'bg-primary text-primary-foreground',
                  doneStep && 'bg-primary/10 text-primary',
                  !active && !doneStep && 'text-muted-foreground',
                )}
              >
                <span className={cn(
                  'grid size-5 shrink-0 place-items-center rounded-full text-[10px]',
                  active ? 'bg-primary-foreground/20' : doneStep ? 'bg-primary text-primary-foreground' : 'bg-muted',
                )}>
                  {doneStep ? <Check className="size-3" /> : i + 1}
                </span>
                <span className="truncate">{s.label}</span>
              </button>
              {i < STEPS.length - 1 && <span className="h-px flex-1 bg-border" />}
            </li>
          )
        })}
      </ol>

      <div className="grid gap-6 lg:grid-cols-[1.7fr_1fr]">
        <div className="order-2 lg:order-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              transition={{ duration: 0.2 }}
            >
              {step === 0 && (
                <div className="grid gap-3 sm:grid-cols-2">
                  {services.map(s => (
                    <button
                      key={s.id}
                      onClick={() => { setServiceId(s.id); setStep(1) }}
                      className={cn(
                        'flex items-center gap-3 rounded-2xl border p-3 text-start transition-all hover:shadow-md',
                        serviceId === s.id ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'border-border bg-card',
                      )}
                    >
                      <img src={images[s.img]} alt="" className="size-16 shrink-0 rounded-xl object-cover" />
                      <span className="min-w-0">
                        <span className="block text-sm font-bold">{s.name}</span>
                        <span className="mt-0.5 block text-[11px] text-muted-foreground">{s.minutes} دقيقة · {EGP(s.price)}</span>
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {step === 1 && (
                <div className="grid gap-3 sm:grid-cols-2">
                  {staff.map(p => (
                    <button
                      key={p.id}
                      onClick={() => { setStaffId(p.id); setStep(2) }}
                      className={cn(
                        'flex items-center gap-3 rounded-2xl border p-3 text-start transition-all hover:shadow-md',
                        staffId === p.id ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'border-border bg-card',
                      )}
                    >
                      <img src={images[p.img]} alt="" className="size-16 shrink-0 rounded-xl object-cover" />
                      <span className="min-w-0">
                        <span className="block text-sm font-bold">{p.name}</span>
                        <span className="mt-0.5 block text-[11px] text-primary">{p.role}</span>
                        <span className="mt-1 block truncate text-[11px] text-muted-foreground">{p.bio}</span>
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {step === 2 && (
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-5">
                  {days.map(d => {
                    const k = dayKey(d)
                    const off = isOff(d)
                    return (
                      <button
                        key={k}
                        disabled={off}
                        onClick={() => { setDate(k); setTime(''); setStep(3) }}
                        className={cn(
                          'rounded-2xl border p-2 text-center transition-all',
                          date === k ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card hover:shadow-md',
                          off && 'cursor-not-allowed opacity-40 hover:shadow-none',
                        )}
                      >
                        <span className="block text-[11px] opacity-80">{DAYS[d.getDay()]}</span>
                        <span className="block text-lg font-bold">{d.getDate()}</span>
                        <span className="block text-[10px] opacity-70">{off ? 'إجازة' : 'متاح'}</span>
                      </button>
                    )
                  })}
                </div>
              )}

              {step === 3 && (
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-5">
                  {SLOTS.map(t => {
                    const busy = taken(staffId, date, t) || isPast(date, t)
                    return (
                      <button
                        key={t}
                        disabled={busy}
                        onClick={() => { setTime(t); setStep(4) }}
                        className={cn(
                          'rounded-xl border px-2 py-3 text-xs font-semibold transition-all',
                          time === t ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card hover:shadow-md',
                          busy && 'cursor-not-allowed opacity-40 line-through hover:shadow-none',
                        )}
                      >
                        {fmtTime(t)}
                      </button>
                    )
                  })}
                </div>
              )}

              {step === 4 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">بياناتك</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="name">الاسم</Label>
                      <Input id="name" value={name} onChange={e => setName(e.target.value)} placeholder="مثال: منى أحمد" className="h-11" />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="phone">رقم الموبايل</Label>
                      <Input
                        id="phone"
                        value={phone}
                        onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 11))}
                        placeholder="01xxxxxxxxx"
                        inputMode="numeric"
                        className="h-11 ltr text-start"
                        dir="ltr"
                      />
                      <p className="text-[11px] text-muted-foreground">بنستخدم الرقم لمتابعة الحجز والتأكيد بس.</p>
                    </div>
                    {err && <p className="rounded-lg bg-destructive/10 px-3 py-2 text-xs text-destructive">{err}</p>}
                  </CardContent>
                </Card>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-5 flex items-center justify-between gap-3">
            <Button variant="ghost" onClick={back} disabled={step === 0} className="h-11 gap-1.5">
              <ChevronRight className="size-4" />
              رجوع
            </Button>
            <Button onClick={next} disabled={!canNext} className="h-11 min-w-32 gap-1.5 px-6">
              {step === 4 ? 'تأكيد الحجز' : 'التالي'}
              <ChevronLeft className="size-4" />
            </Button>
          </div>
        </div>

        <div className={cn('order-2 lg:order-1', !service && 'hidden lg:block')}>
          <Card className="lg:sticky lg:top-24">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-sm">
                <CalendarCheck className="size-4 text-primary" />
                ملخص الحجز
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5 text-sm">
              <Row label="الخدمة" value={service ? service.name : '—'} />
              <Row label="المختصة" value={stylist ? stylist.name : '—'} />
              <Row label="اليوم" value={date ? `${DAYS[new Date(date + 'T00:00:00').getDay()]} ${date}` : '—'} />
              <Row label="الساعة" value={time ? fmtTime(time) : '—'} />
              <Separator className="my-2" />
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">السعر التقديري</span>
                <span className="text-base font-bold text-primary">{service ? EGP(service.price) : '—'}</span>
              </div>
              <p className="text-[11px] leading-6 text-muted-foreground">الدفع في الصالون كاش أو فيزا. الحجز أونلاين مجاني.</p>
            </CardContent>
          </Card>
          <a href="#/" className={cn(buttonVariants({ variant: 'ghost', size: 'lg' }), 'mt-3 hidden h-10 w-full gap-1.5 text-xs lg:flex')}>
            <ArrowLeft className="size-3.5" />
            رجوع للرئيسية
          </a>
        </div>
      </div>
    </div>
  )
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="truncate text-xs font-semibold">{value}</span>
    </div>
  )
}

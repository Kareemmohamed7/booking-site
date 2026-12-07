import { useMemo, useState } from 'react'
import { LockKeyhole, LogOut, Check, X, CalendarDays, TrendingUp, RotateCcw, ClipboardList, ArrowLeft } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { DAYS, STATUS, fmtTime } from '@/lib/store'
import { cn } from '@/lib/utils'

const DEMO = { user: 'admin', pass: 'admin123' }

export function AdminLogin({ store, onDone }) {
  const { login } = store
  const [user, setUser] = useState('')
  const [pass, setPass] = useState('')
  const [err, setErr] = useState('')

  return (
    <div className="container-x flex flex-1 items-center py-10">
      <div className="mx-auto w-full max-w-md">
        <Card>
          <CardHeader className="items-center text-center">
            <span className="mx-auto mb-2 grid size-12 place-items-center rounded-full bg-primary/10 text-primary">
              <LockKeyhole className="size-6" />
            </span>
            <CardTitle>دخول الإدارة</CardTitle>
            <CardDescription className="text-xs">الصفحة دي للتجربة: بيانات الدخول تحت.</CardDescription>
          </CardHeader>
          <CardContent>
            <form
              className="space-y-4"
              onSubmit={e => {
                e.preventDefault()
                if (login(user.trim(), pass)) onDone()
                else setErr('اسم المستخدم أو كلمة المرور غير صحيحة')
              }}
            >
              <div className="space-y-1.5">
                <Label htmlFor="u" className="text-xs">اسم المستخدم</Label>
                <Input id="u" value={user} onChange={e => { setUser(e.target.value); setErr('') }} dir="ltr" className="h-11 text-start" placeholder="admin" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="p" className="text-xs">كلمة المرور</Label>
                <Input id="p" type="password" value={pass} onChange={e => { setPass(e.target.value); setErr('') }} dir="ltr" className="h-11 text-start" placeholder="••••••••" />
              </div>
              {err && <p className="text-xs font-medium text-destructive">{err}</p>}
              <Button type="submit" className="h-11 w-full">دخول</Button>
            </form>

            <div className="mt-5 rounded-xl border border-dashed border-border bg-muted/40 p-3 text-center text-xs text-muted-foreground">
              بيانات التجربة:
              <span className="ltr mx-1 inline-block rounded bg-background px-1.5 py-0.5 font-semibold text-foreground">{DEMO.user}</span>
              /
              <span className="ltr mx-1 inline-block rounded bg-background px-1.5 py-0.5 font-semibold text-foreground">{DEMO.pass}</span>
            </div>

            <a href="#/" className={cn(buttonVariants({ variant: 'ghost', size: 'lg' }), 'mt-4 h-10 w-full gap-1.5 text-xs')}>
              <ArrowLeft className="size-3.5" />
              رجوع للرئيسية
            </a>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function Row({ b, services, staff, setStatus }) {
  const s = services.find(x => x.id === b.serviceId)
  const p = staff.find(x => x.id === b.staffId)
  const st = STATUS[b.status] || STATUS.pending
  return (
    <div className="flex flex-col gap-2 border-b border-border/60 py-3 last:border-0 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold">{b.name}</span>
          <Badge className={cn('rounded-full text-[10px]', st.cls)}>{st.label}</Badge>
        </div>
        <p className="mt-0.5 truncate text-xs text-muted-foreground">
          {s?.name} · {p?.name} · {DAYS[new Date(b.date + 'T00:00:00').getDay()]} {b.date} · {fmtTime(b.time)}
        </p>
        <p className="text-[11px] text-muted-foreground">
          <span className="ltr">{b.phone}</span> · كود <span className="ltr">{b.code}</span>
        </p>
      </div>
      {b.status === 'pending' && (
        <div className="flex shrink-0 gap-2">
          <Button size="sm" className="h-8 gap-1 text-xs" onClick={() => setStatus(b.id, 'confirmed')}>
            <Check className="size-3.5" /> تأكيد
          </Button>
          <Button size="sm" variant="outline" className="h-8 gap-1 text-xs text-destructive" onClick={() => setStatus(b.id, 'cancelled')}>
            <X className="size-3.5" /> إلغاء
          </Button>
        </div>
      )}
    </div>
  )
}

export default function AdminArea({ store }) {
  const { bookings, services, staff, setStatus, logout, resetDemo, loggedIn } = store
  const today = new Date().toISOString().slice(0, 10)

  const stats = useMemo(() => {
    const pending = bookings.filter(b => b.status === 'pending').length
    const confirmed = bookings.filter(b => b.status === 'confirmed').length
    const todayCount = bookings.filter(b => b.date === today && b.status !== 'cancelled').length
    return { pending, confirmed, todayCount, total: bookings.length }
  }, [bookings, today])

  if (!loggedIn) return <AdminLogin store={store} onDone={() => {}} />

  const sorted = [...bookings].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
  const list = (filter) => (
    <Card>
      <CardContent className="px-4 py-2">
        {sorted.filter(filter).length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-10 text-center">
            <ClipboardList className="size-8 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">مفيش حجوزات هنا</p>
          </div>
        ) : (
          sorted.filter(filter).map(b => <Row key={b.id} b={b} services={services} staff={staff} setStatus={setStatus} />)
        )}
      </CardContent>
    </Card>
  )

  return (
    <div className="container-x flex flex-1 flex-col justify-center py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">لوحة الإدارة</h1>
          <p className="mt-1 text-sm text-muted-foreground">كل الحجوزات في مكان واحد، مع تأكيد أو إلغاء بضغطة.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="h-9 gap-1.5 text-xs" onClick={() => { if (confirm('رجّع البيانات التجريبية من الأول؟')) resetDemo() }}>
            <RotateCcw className="size-3.5" /> إعادة ضبط
          </Button>
          <Button variant="ghost" size="sm" className="h-9 gap-1.5 text-xs" onClick={logout}>
            <LogOut className="size-3.5" /> خروج
          </Button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { k: 'pending', label: 'بانتظار التأكيد', val: stats.pending, icon: CalendarDays },
          { k: 'confirmed', label: 'مؤكدة', val: stats.confirmed, icon: Check },
          { k: 'today', label: 'حجوزات النهاردة', val: stats.todayCount, icon: TrendingUp },
          { k: 'all', label: 'إجمالي الحجوزات', val: stats.total, icon: ClipboardList },
        ].map(x => (
          <Card key={x.k}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{x.label}</span>
                <x.icon className="size-4 text-primary" />
              </div>
              <p className="mt-2 text-2xl font-bold tabular-nums">{x.val}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="pending" className="mt-6">
        <TabsList className="w-full justify-start overflow-x-auto">
          <TabsTrigger value="pending">بانتظار التأكيد</TabsTrigger>
          <TabsTrigger value="today">النهاردة</TabsTrigger>
          <TabsTrigger value="all">الكل</TabsTrigger>
        </TabsList>
        <TabsContent value="pending" className="mt-4">{list(b => b.status === 'pending')}</TabsContent>
        <TabsContent value="today" className="mt-4">{list(b => b.date === today && b.status !== 'cancelled')}</TabsContent>
        <TabsContent value="all" className="mt-4">{list(() => true)}</TabsContent>
      </Tabs>
    </div>
  )
}

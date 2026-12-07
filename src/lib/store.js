import { useEffect, useState } from 'react'

export const ADMIN = { user: 'admin', pass: 'admin123' }
export const SLOTS = ['10:00', '10:45', '11:30', '12:15', '13:00', '13:45', '15:00', '15:45', '16:30', '17:15']

export const seedServices = [
  { id: 's1', name: 'قص وتسريح', minutes: 45, price: 150, img: 'haircut', desc: 'قص وتصفيف يناسب شكل الوجه وطبيعة الشعر، مع غسيل وتصفيف نهائي.' },
  { id: 's2', name: 'صبغة شعر', minutes: 90, price: 400, img: 'color', desc: 'صبغة كاملة أو هايلايت بألوان تدوم، مع علاج مغذي بعد الصبغة.' },
  { id: 's3', name: 'مكياج', minutes: 60, price: 500, img: 'makeup', desc: 'مكياج سواريه أو ناعم للنهار، بمنتجات أصلية وثبات طويل.' },
  { id: 's4', name: 'عناية بالبشرة', minutes: 50, price: 300, img: 'skin', desc: 'تنظيف عميق وترطيب وعلاج حسب نوع البشرة، مع مساج للوجه.' },
]

export const seedStaff = [
  { id: 'p1', name: 'نورا', role: 'مصففة شعر', img: 'nora', bio: '١٠ سنين خبرة في القص والتصفيف، ومتخصصة في الشعر الكيرلي.', tags: ['قص', 'تصفيف', 'كيرلي'] },
  { id: 'p2', name: 'دينا', role: 'خبيرة مكياج', img: 'dina', bio: 'فنانة مكياج للأفراح والمناسبات، وبتحب المكياج الطبيعي الهادي.', tags: ['سواريه', 'مكياج ناعم'] },
  { id: 'p3', name: 'ياسمين', role: 'عناية بالبشرة', img: 'yasmine', bio: 'أخصائية بشرة، بتعمل برامج عناية للبشرة الدهنية والحساسة.', tags: ['تنظيف', 'ترطيب'] },
  { id: 'p4', name: 'هبة', role: 'صبغات', img: 'heba', bio: 'متخصصة في الصبغات والهايلايت والألوان الفاتحة.', tags: ['صبغة', 'هايلايت'] },
]

export const REVIEWS = [
  { n: 'منى أحمد', t: 'خدمة ممتازة والحجز كان سهل جدًا. هروح تاني أكيد.', s: 5 },
  { n: 'سارة علي', t: 'مواعيد دقيقة وشغل نضيف، والمكان مريح جدًا.', s: 5 },
  { n: 'إيمان محمد', t: 'أحسن صبغة عملتها، واللون طلع زي ما كنت عايزة بالظبط.', s: 4 },
]

export const HOURS = [
  { d: 'السبت – الخميس', h: '١٠ ص – ٦ م' },
  { d: 'الجمعة', h: 'إجازة' },
]

const iso = d => d.toISOString().slice(0, 10)
export const dayKey = iso
export const nextDays = n => Array.from({ length: n }, (_, i) => {
  const d = new Date()
  d.setDate(d.getDate() + i)
  return d
})

const read = (k, d) => {
  try {
    const v = JSON.parse(localStorage.getItem(k))
    return v ?? d
  } catch { return d }
}

const demoBookings = () => {
  const t = iso(new Date())
  const t2 = iso(nextDays(2)[1])
  return [
    { id: 'b1', code: 'LM-1001', name: 'منى أحمد', phone: '01000000001', serviceId: 's2', staffId: 'p4', date: t, time: '10:00', status: 'confirmed' },
    { id: 'b2', code: 'LM-1002', name: 'سارة علي', phone: '01000000002', serviceId: 's1', staffId: 'p1', date: t, time: '11:30', status: 'pending' },
    { id: 'b3', code: 'LM-1003', name: 'إيمان محمد', phone: '01000000003', serviceId: 's3', staffId: 'p2', date: t2, time: '13:00', status: 'confirmed' },
  ]
}

export function useStore() {
  const [services, setServices] = useState(() => read('bk2_services', seedServices))
  const [staff] = useState(seedStaff)
  const [bookings, setBookings] = useState(() => read('bk2_bookings', demoBookings()))
  const [daysOff, setDaysOff] = useState(() => read('bk2_off', []))
  const [admin, setAdmin] = useState(() => read('bk2_admin', false))

  useEffect(() => localStorage.setItem('bk2_services', JSON.stringify(services)), [services])
  useEffect(() => localStorage.setItem('bk2_bookings', JSON.stringify(bookings)), [bookings])
  useEffect(() => localStorage.setItem('bk2_off', JSON.stringify(daysOff)), [daysOff])
  useEffect(() => localStorage.setItem('bk2_admin', JSON.stringify(admin)), [admin])

  const taken = (staffId, date, time) =>
    bookings.some(b => b.staffId === staffId && b.date === date && b.time === time && b.status !== 'cancelled')

  const isPast = (date, time) => {
    const [h, m] = time.split(':')
    const d = new Date(date + 'T00:00:00')
    d.setHours(+h, +m)
    return d < new Date()
  }

  const addBooking = b => {
    if (taken(b.staffId, b.date, b.time)) return null
    const nb = {
      ...b,
      id: 'b' + Date.now(),
      code: 'LM-' + (1000 + bookings.length + 1 + Math.floor(Math.random() * 90)),
      status: 'pending',
    }
    setBookings(bs => [...bs, nb])
    return nb
  }

  const setStatus = (id, status) => setBookings(bs => bs.map(b => (b.id === id ? { ...b, status } : b)))
  const saveService = s => setServices(ss => (ss.some(x => x.id === s.id) ? ss.map(x => (x.id === s.id ? s : x)) : [...ss, s]))
  const delService = id => setServices(ss => ss.filter(s => s.id !== id))
  const toggleOff = d => setDaysOff(o => (o.includes(d) ? o.filter(x => x !== d) : [...o, d]))
  const login = (u, p) => {
    const ok = u === ADMIN.user && p === ADMIN.pass
    setAdmin(ok)
    return ok
  }
  const resetDemo = () => {
    setBookings(demoBookings())
    setServices(seedServices)
    setDaysOff([])
  }

  return {
    services, staff, bookings, daysOff, admin,
    taken, isPast, addBooking, setStatus, saveService, delService, toggleOff,
    login, logout: () => setAdmin(false), resetDemo,
  }
}

export const EGP = n => `${Number(n).toLocaleString('ar-EG')} ج.م`

export const fmtTime = t => {
  const [h, m] = t.split(':').map(Number)
  const suffix = h >= 12 ? 'م' : 'ص'
  const hh = h % 12 === 0 ? 12 : h % 12
  return `${hh}:${String(m).padStart(2, '0')} ${suffix}`
}

export const DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت']

export const STATUS = {
  pending: { label: 'بانتظار التأكيد', cls: 'bg-amber-100 text-amber-800' },
  confirmed: { label: 'مؤكد', cls: 'bg-emerald-100 text-emerald-800' },
  cancelled: { label: 'ملغي', cls: 'bg-rose-100 text-rose-700' },
  done: { label: 'تم', cls: 'bg-slate-100 text-slate-700' },
}

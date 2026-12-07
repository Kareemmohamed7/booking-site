import { useEffect, useState } from 'react'

export const ADMIN = { user: 'admin', pass: 'admin123' }
export const SLOTS = ['10:00', '10:45', '11:30', '12:15', '13:00', '13:45', '15:00', '15:45', '16:30', '17:15']
const seedServices = [
  { id: 's1', name: 'قص وتسريح', minutes: 45, price: 150, color: '#fbcfe8' },
  { id: 's2', name: 'صبغة شعر', minutes: 90, price: 400, color: '#fde68a' },
  { id: 's3', name: 'مكياج', minutes: 60, price: 500, color: '#ddd6fe' },
  { id: 's4', name: 'عناية بالبشرة', minutes: 50, price: 300, color: '#a7f3d0' },
]
const seedStaff = [
  { id: 'p1', name: 'نورا', role: 'مصففة شعر', color: '#f9a8d4' }, { id: 'p2', name: 'دينا', role: 'خبيرة مكياج', color: '#fcd34d' },
  { id: 'p3', name: 'ياسمين', role: 'عناية بالبشرة', color: '#c4b5fd' }, { id: 'p4', name: 'هبة', role: 'صبغات', color: '#6ee7b7' },
]
const reviews = [
  { n: 'منى أحمد', t: 'خدمة ممتازة والحجز كان سهل جدًا.', s: 5 }, { n: 'سارة علي', t: 'مواعيد دقيقة وشغل نضيف.', s: 5 }, { n: 'إيمان محمد', t: 'أحسن صبغة عملتها.', s: 4 },
]
export const REVIEWS = reviews
const iso = d => d.toISOString().slice(0, 10)
export const nextDays = n => Array.from({ length: n }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i); return d })
export const dayKey = iso
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }
const demo = () => {
  const t = iso(new Date()), t2 = iso(nextDays(2)[1])
  return [
    { id: 'b1', code: 'LM-1001', name: 'منى أحمد', phone: '01000000001', serviceId: 's2', staffId: 'p4', date: t, time: '10:00', status: 'confirmed' },
    { id: 'b2', code: 'LM-1002', name: 'سارة علي', phone: '01000000002', serviceId: 's1', staffId: 'p1', date: t, time: '11:30', status: 'pending' },
    { id: 'b3', code: 'LM-1003', name: 'إيمان محمد', phone: '01000000003', serviceId: 's3', staffId: 'p2', date: t2, time: '13:00', status: 'confirmed' },
  ]
}

export function useStore() {
  const [services, setServices] = useState(() => read('bk_services', seedServices))
  const [staff] = useState(seedStaff)
  const [bookings, setBookings] = useState(() => read('bk_bookings', demo()))
  const [daysOff, setDaysOff] = useState(() => read('bk_off', []))
  const [admin, setAdmin] = useState(() => read('bk_admin', false))
  useEffect(() => localStorage.setItem('bk_services', JSON.stringify(services)), [services])
  useEffect(() => localStorage.setItem('bk_bookings', JSON.stringify(bookings)), [bookings])
  useEffect(() => localStorage.setItem('bk_off', JSON.stringify(daysOff)), [daysOff])
  useEffect(() => localStorage.setItem('bk_admin', JSON.stringify(admin)), [admin])
  const taken = (staffId, date, time) => bookings.some(b => b.staffId === staffId && b.date === date && b.time === time && b.status !== 'cancelled')
  const isPast = (date, time) => { const [h, m] = time.split(':'); const d = new Date(date + 'T00:00:00'); d.setHours(+h, +m); return d < new Date() }
  const addBooking = b => {
    if (taken(b.staffId, b.date, b.time)) return null
    const nb = { ...b, id: 'b' + Date.now(), code: 'LM-' + (1000 + bookings.length + 1 + Math.floor(Math.random() * 90)), status: 'pending' }
    setBookings([...bookings, nb]); return nb
  }
  const setStatus = (id, status) => setBookings(bs => bs.map(b => b.id === id ? { ...b, status } : b))
  const saveService = s => setServices(ss => ss.some(x => x.id === s.id) ? ss.map(x => x.id === s.id ? s : x) : [...ss, s])
  const delService = id => setServices(ss => ss.filter(s => s.id !== id))
  const toggleOff = d => setDaysOff(o => o.includes(d) ? o.filter(x => x !== d) : [...o, d])
  const login = (u, p) => { const ok = u === ADMIN.user && p === ADMIN.pass; setAdmin(ok); return ok }
  return { services, staff, bookings, daysOff, admin, taken, isPast, addBooking, setStatus, saveService, delService, toggleOff, login, logout: () => setAdmin(false) }
}

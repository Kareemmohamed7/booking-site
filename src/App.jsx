import React, { useEffect, useState } from 'react'
import { useStore, SLOTS, REVIEWS, nextDays, dayKey, ADMIN } from './store.js'

const useHash = () => {
  const [h, setH] = useState(location.hash || '#/')
  useEffect(() => { const f = () => { setH(location.hash || '#/'); window.scrollTo(0, 0) }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  return h.slice(1)
}
const go = p => { location.hash = p }
const DAYS = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت']
const ST = { pending: ['بانتظار التأكيد', 'wt'], confirmed: ['مؤكد', 'ok'], cancelled: ['ملغي', 'cx'] }
const fmtTime = t => { const [h, m] = t.split(':'); const hh = +h; return `${hh > 12 ? hh - 12 : hh}:${m} ${hh >= 12 ? 'م' : 'ص'}` }

function Nav({ s }) {
  return <header className="nav"><a className="logo" href="#/">صالون لمسة</a>
    <nav><a href="#/">الخدمات</a><a href="#/team">الفريق</a><a href="#/lookup">حجزي</a>
      {s.admin ? <a href="#/admin">لوحة الإدارة</a> : <a href="#/login">دخول الإدارة</a>}
      <a className="btn primary" href="#/book">احجز الآن</a></nav></header>
}

function Home({ s }) {
  const today = dayKey(new Date())
  return <>
    <section className="hero"><div><h1>جمالك في إيد خبيرة<br />احجزي موعدك في دقيقة</h1><p>اختاري الخدمة والمختصة واليوم والساعة، وتأكيد سريع</p>
      <a className="btn primary" href="#/book">احجزي موعدك</a>
      <div className="stats"><div><b>+2,500</b>عميلة</div><div><b>4.9</b>تقييم</div><div><b>{s.staff.length}</b>مختصات</div></div></div><div className="himg">Salon</div></section>
    <section className="sec"><h2>خدماتنا</h2><div className="g4">{s.services.map(x =>
      <a key={x.id} className="sv" href={`#/book/${x.id}`}><i style={{ background: x.color }} /><b>{x.name}</b><small>{x.minutes} دقيقة</small><div className="pr">{x.price} ج</div></a>)}</div></section>
    <section className="sec"><h2>فريقنا</h2><Team s={s} /></section>
    <section className="sec"><h2>آراء العميلات</h2><div className="rv">{REVIEWS.map(r => <div key={r.n}>{r.t}<b>{r.n} {'★'.repeat(r.s)}{'☆'.repeat(5 - r.s)}</b></div>)}</div></section>
    <section className="sec"><h2>مواعيد العمل</h2><p className="muted">يوميًا من 10 صباحًا حتى 6 مساءً · الجمعة إجازة · القاهرة</p></section>
  </>
}
function Team({ s }) { return <div className="team">{s.staff.map(p => <div key={p.id} className="tm"><i style={{ background: p.color }} /><b>{p.name}</b><small>{p.role}</small></div>)}</div> }

function Book({ s, pre }) {
  const [step, setStep] = useState(pre ? 2 : 1)
  const [f, setF] = useState({ serviceId: pre || '', staffId: '', date: '', time: '', name: '', phone: '' })
  const [done, setDone] = useState(null); const [err, setErr] = useState('')
  const svc = s.services.find(x => x.id === f.serviceId), who = s.staff.find(x => x.id === f.staffId)
  const days = nextDays(10)
  const off = d => s.daysOff.includes(dayKey(d)) || d.getDay() === 5
  const set = (k, v) => setF(o => ({ ...o, [k]: v }))
  const confirm = () => {
    if (f.name.trim().length < 2 || !/^01\d{9}$/.test(f.phone)) return setErr('اكتب الاسم ورقم موبايل صحيح (11 رقم يبدأ بـ01)')
    const b = s.addBooking(f); if (!b) { setErr('الميعاد اتحجز للتو، اختاري ميعادًا آخر'); setStep(3); return }
    setDone(b)
  }
  if (done) return <section className="sec ok-box"><div className="okc"><div className="tick">✓</div><h2>تم استلام حجزك</h2><p>رقم الحجز <b>{done.code}</b></p>
    <p className="muted">{svc.name} مع {who.name} · {done.date} · {fmtTime(done.time)}</p><p className="muted">هنؤكد معاكي على {done.phone}. تقدري تتابعي الحجز من "حجزي".</p><a className="btn primary" href="#/">الرئيسية</a></div></section>
  const steps = ['الخدمة', 'المختصة', 'اليوم والساعة', 'بياناتك']
  return <section className="sec"><h2>احجز موعدك</h2>
    <div className="steps">{steps.map((t, i) => <div key={t} className={i + 1 <= step ? 'on' : ''}><i>{i + 1}</i>{t}</div>)}</div>
    <div className="wrap"><div className="box main">
      {step === 1 && s.services.map(x => <div key={x.id} className={'opt' + (f.serviceId === x.id ? ' on' : '')} onClick={() => { set('serviceId', x.id); setStep(2) }}><span><b>{x.name}</b><small>{x.minutes} دقيقة</small></span><b>{x.price} ج</b></div>)}
      {step === 2 && s.staff.map(p => <div key={p.id} className={'opt' + (f.staffId === p.id ? ' on' : '')} onClick={() => { set('staffId', p.id); setStep(3) }}><span><b>{p.name}</b><small>{p.role}</small></span><i className="dot" style={{ background: p.color }} /></div>)}
      {step === 3 && <><div className="days">{days.map(d => { const k = dayKey(d), o = off(d); return <button key={k} disabled={o} className={'d' + (f.date === k ? ' on' : '')} onClick={() => { set('date', k); set('time', '') }}>{DAYS[d.getDay()]}<b>{d.getDate()}</b></button> })}</div>
        {f.date ? <div className="slots">{SLOTS.map(t => { const x = s.taken(f.staffId, f.date, t) || s.isPast(f.date, t); return <button key={t} disabled={x} className={'t' + (f.time === t ? ' on' : '')} onClick={() => set('time', t)}>{fmtTime(t)}</button> })}</div> : <p className="muted">اختاري اليوم أولًا</p>}
        {err && <div className="err">{err}</div>}
        <button className="btn primary" disabled={!f.time} onClick={() => { setErr(''); setStep(4) }}>التالي</button></>}
      {step === 4 && <><label>الاسم<input value={f.name} onChange={e => set('name', e.target.value)} /></label><label>رقم الموبايل<input value={f.phone} inputMode="numeric" maxLength={11} onChange={e => set('phone', e.target.value.replace(/\D/g, ''))} placeholder="01XXXXXXXXX" /></label>
        {err && <div className="err">{err}</div>}<button className="btn primary" onClick={confirm}>تأكيد الحجز</button></>}
      {step > 1 && <button className="btn ghost back" onClick={() => setStep(step - 1)}>رجوع</button>}
    </div>
      <aside className="box sum"><h3>ملخص الحجز</h3>
        <div><span>الخدمة</span><b>{svc?.name || '-'}</b></div><div><span>المختصة</span><b>{who?.name || '-'}</b></div>
        <div><span>اليوم</span><b>{f.date || '-'}</b></div><div><span>الساعة</span><b>{f.time ? fmtTime(f.time) : '-'}</b></div><div><span>السعر</span><b>{svc ? svc.price + ' ج' : '-'}</b></div></aside></div></section>
}

function Lookup({ s }) {
  const [ph, setPh] = useState(''); const [q, setQ] = useState('')
  const mine = q ? s.bookings.filter(b => b.phone === q) : []
  return <section className="sec"><h2>حجوزاتي</h2><div className="lk"><input placeholder="رقم الموبايل" value={ph} inputMode="numeric" onChange={e => setPh(e.target.value.replace(/\D/g, ''))} /><button className="btn primary" onClick={() => setQ(ph)}>بحث</button></div>
    {q && !mine.length && <p className="muted">لا توجد حجوزات بهذا الرقم</p>}
    {mine.map(b => <div key={b.id} className="box brow"><span><b>{b.code}</b> · {s.services.find(x => x.id === b.serviceId)?.name} مع {s.staff.find(x => x.id === b.staffId)?.name}<small>{b.date} · {fmtTime(b.time)}</small></span>
      <span><em className={ST[b.status][1]}>{ST[b.status][0]}</em>{b.status !== 'cancelled' && <button className="lnk" onClick={() => confirm('إلغاء الحجز؟') && s.setStatus(b.id, 'cancelled')}> إلغاء</button>}</span></div>)}</section>
}

function Login({ s }) {
  const [u, setU] = useState(''); const [p, setP] = useState(''); const [e, setE] = useState('')
  return <section className="sec"><form className="authbox" onSubmit={ev => { ev.preventDefault(); s.login(u, p) ? go('/admin') : setE('بيانات غير صحيحة') }}>
    <h2>دخول الإدارة</h2><input placeholder="اسم المستخدم" value={u} onChange={x => setU(x.target.value)} /><input type="password" placeholder="كلمة المرور" value={p} onChange={x => setP(x.target.value)} />
    {e && <div className="err">{e}</div>}<button className="btn primary">دخول</button><small className="muted c">تجريبي: {ADMIN.user} / {ADMIN.pass}</small></form></section>
}

function Admin({ s }) {
  const [tab, setTab] = useState('bookings'); const [sv, setSv] = useState({ id: '', name: '', minutes: '', price: '' })
  if (!s.admin) return <section className="sec"><p className="muted">للإدارة فقط. <a href="#/login">دخول</a></p></section>
  const today = dayKey(new Date()), tb = s.bookings.filter(b => b.date === today && b.status !== 'cancelled')
  const rev = tb.filter(b => b.status === 'confirmed').reduce((a, b) => a + (s.services.find(x => x.id === b.serviceId)?.price || 0), 0)
  const sorted = [...s.bookings].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
  const saveSv = () => { if (!sv.name || !+sv.price || !+sv.minutes) return; s.saveService({ id: sv.id || 's' + Date.now(), name: sv.name, minutes: +sv.minutes, price: +sv.price, color: '#fbcfe8' }); setSv({ id: '', name: '', minutes: '', price: '' }) }
  return <section className="sec"><div className="adm"><div className="ah"><b>لوحة الإدارة</b><button className="lnk lt" onClick={() => { s.logout(); go('/') }}>خروج</button></div>
    <div className="tabs">{[['bookings', 'الحجوزات'], ['services', 'الخدمات'], ['off', 'الإجازات']].map(([k, l]) => <span key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</span>)}</div>
    <div className="k"><div><b>{tb.length}</b>حجز اليوم</div><div><b>{s.bookings.filter(b => b.status === 'pending').length}</b>بانتظار التأكيد</div><div><b>{rev} ج</b>إيراد اليوم (مؤكد)</div><div><b>{s.bookings.filter(b => b.status === 'cancelled').length}</b>ملغي</div></div>
    {tab === 'bookings' && <table><thead><tr><th>الكود</th><th>العميلة</th><th>الخدمة</th><th>المختصة</th><th>الموعد</th><th>الحالة</th><th></th></tr></thead><tbody>{sorted.map(b => <tr key={b.id}><td>{b.code}</td><td>{b.name}</td><td>{s.services.find(x => x.id === b.serviceId)?.name}</td><td>{s.staff.find(x => x.id === b.staffId)?.name}</td><td>{b.date} {fmtTime(b.time)}</td><td className={ST[b.status][1]}>{ST[b.status][0]}</td>
      <td>{b.status === 'pending' && <button className="lnk lt" onClick={() => s.setStatus(b.id, 'confirmed')}>تأكيد</button>} {b.status !== 'cancelled' && <button className="lnk lt" onClick={() => s.setStatus(b.id, 'cancelled')}>إلغاء</button>}</td></tr>)}</tbody></table>}
    {tab === 'services' && <div className="svp">{s.services.map(x => <div key={x.id} className="r"><span>{x.name} · {x.minutes} د · {x.price} ج</span><span><button className="lnk lt" onClick={() => setSv(x)}>تعديل</button> <button className="lnk lt" onClick={() => s.delService(x.id)}>حذف</button></span></div>)}
      <div className="lrow"><input placeholder="اسم الخدمة" value={sv.name} onChange={e => setSv({ ...sv, name: e.target.value })} /><input placeholder="الدقائق" value={sv.minutes} onChange={e => setSv({ ...sv, minutes: e.target.value })} /><input placeholder="السعر" value={sv.price} onChange={e => setSv({ ...sv, price: e.target.value })} /><button className="btn primary" onClick={saveSv}>{sv.id ? 'حفظ' : 'إضافة'}</button></div></div>}
    {tab === 'off' && <div><p className="muted lt2">اضغطي على اليوم لتعطيله أو تفعيله (الجمعة إجازة تلقائيًا)</p><div className="days">{nextDays(14).map(d => { const k = dayKey(d); return <button key={k} className={'d' + (s.daysOff.includes(k) ? ' on' : '')} onClick={() => s.toggleOff(k)}>{DAYS[d.getDay()]}<b>{d.getDate()}</b></button> })}</div></div>}
  </div></section>
}

export default function App() {
  const s = useStore(); const h = useHash(); const [, p, id] = h.split('/')
  let page = <Home s={s} />
  if (p === 'book') page = <Book s={s} pre={id} key={id || 'x'} />
  else if (p === 'team') page = <section className="sec"><h2>فريقنا</h2><Team s={s} /></section>
  else if (p === 'lookup') page = <Lookup s={s} />
  else if (p === 'login') page = <Login s={s} />
  else if (p === 'admin') page = <Admin s={s} />
  return <><Nav s={s} />{page}<footer className="foot"><span>صالون لمسة · القاهرة</span><span>يوميًا 10 ص - 6 م</span></footer></>
}

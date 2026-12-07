import { useEffect, useMemo, useState } from 'react'
import { motion } from 'motion/react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import BookingWizard from '@/components/BookingWizard'
import MyBookings from '@/components/MyBookings'
import AdminArea from '@/components/AdminArea'
import { Hero, Services, Gallery, Offers, Team, Reviews, Faq, Visit } from '@/components/sections'
import { useStore } from '@/lib/store'

function parseHash() {
  const raw = (window.location.hash || '#/').replace(/^#/, '')
  const parts = raw.split('/').filter(Boolean)
  return parts
}

export default function App() {
  const store = useStore()
  const [route, setRoute] = useState(parseHash())

  useEffect(() => {
    const on = () => setRoute(parseHash())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])

  const page = route[0] || 'home'

  const scrollTo = id => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    if (page !== 'home') {
      window.location.hash = '#/'
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120)
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const body = useMemo(() => {
    if (page === 'book') return <BookingWizard store={store} preselect={{ serviceId: route[0] === 'book' && route[1] !== 'staff' ? route[1] : '', staffId: route[1] === 'staff' ? route[2] : '' }} onGoBookings={() => { window.location.hash = '#/my' }} />
    if (page === 'my') return <MyBookings store={store} />
    if (page === 'admin' || page === 'login') return <AdminArea store={store} />
    return (
      <>
        <Hero onBook={() => { window.location.hash = '#/book' }} />
        <Services services={store.services} onBookService={id => { window.location.hash = `#/book/${id}` }} />
        <Gallery />
        <Offers />
        <Team staff={store.staff} onBookStaff={id => { window.location.hash = `#/book/staff/${id}` }} />
        <Reviews />
        <Faq />
        <Visit />
      </>
    )
  }, [page, route[1], route[2], store])

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header onSection={scrollTo} />
      <motion.main key={page} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="flex flex-1 flex-col">
        {body}
      </motion.main>
      <Footer onSection={scrollTo} />
    </div>
  )
}

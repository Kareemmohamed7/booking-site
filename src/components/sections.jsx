import { motion } from 'motion/react'
import {
  Star, Clock, CalendarCheck, Sparkles, Scissors, Palette, Brush, Droplets,
  MapPin, ArrowLeft, BadgePercent, Gift, Heart,
} from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from '@/components/ui/dialog'
import { images, gallery } from '@/lib/images'
import { REVIEWS, HOURS, EGP, fmtTime, SLOTS } from '@/lib/store'
import { cn } from '@/lib/utils'

const MAPS = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('مدينة نصر القاهرة')

const fade = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, ease: 'easeOut' },
}

export function SectionTitle({ eyebrow, title, sub }) {
  return (
    <div className="mb-8 max-w-2xl">
      {eyebrow && <p className="mb-2 text-xs font-semibold tracking-wide text-primary">{eyebrow}</p>}
      <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
      {sub && <p className="mt-2 text-sm leading-7 text-muted-foreground">{sub}</p>}
    </div>
  )
}

export function Hero({ onBook }) {
  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-b from-secondary/60 to-background">
      <div className="container-x grid items-center gap-10 py-10 lg:grid-cols-2 lg:gap-14 lg:py-16">
        <motion.div {...fade} className="order-1 space-y-6">
          <Badge variant="secondary" className="gap-1.5 rounded-full px-3 py-1 text-xs">
            <Sparkles className="size-3.5" />
            صالون نسائي في القاهرة
          </Badge>
          <h1 className="text-3xl font-extrabold leading-[1.25] sm:text-4xl lg:text-5xl">
            جمالك في إيد خبيرة،
            <br className="hidden sm:block" />
            <span className="text-primary"> وموعدك في دقيقة</span>
          </h1>
          <p className="max-w-xl text-sm leading-8 text-muted-foreground sm:text-base">
            قص وتصفيف، صبغات، مكياج، وعناية بالبشرة — اختاري الخدمة والمختصة والوقت اللي يناسبك،
            والحجز بياخد أقل من دقيقة.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a href="#/book" className={cn(buttonVariants({ size: 'lg' }), 'h-12 gap-2 rounded-full px-6 text-sm')}>
              <CalendarCheck className="size-4" />
              احجزي موعدك
            </a>
            <a href="#services" className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-12 gap-2 rounded-full px-6 text-sm')}>
              شوفي الخدمات
              <ArrowLeft className="size-4" />
            </a>
          </div>
          <dl className="grid max-w-md grid-cols-3 gap-3 pt-2">
            {[['+٢٥٠٠', 'عميلة'], ['٤.٩', 'تقييم'], ['٤', 'مختصات']].map(([v, k]) => (
              <div key={k} className="rounded-2xl bg-card p-3 text-center shadow-sm ring-1 ring-border/60">
                <dt className="text-lg font-bold text-primary">{v}</dt>
                <dd className="text-[11px] text-muted-foreground">{k}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="order-2"
        >
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-xl ring-1 ring-border/60">
              <img
                src={images.hero}
                alt="صالة صالون لمسة"
                className="aspect-[4/3] w-full object-cover"
                loading="eager"
              />
            </div>
            <div className="absolute bottom-4 start-4 rounded-2xl bg-card/95 px-4 py-3 shadow-lg ring-1 ring-border/60 backdrop-blur">
              <p className="flex items-center gap-1.5 text-xs font-semibold">
                <Clock className="size-3.5 text-primary" />
                مفتوح النهاردة ١٠ ص – ٦ م
              </p>
              <p className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground">
                <Star className="size-3 fill-amber-400 text-amber-400" />
                ٤.٩ من ٢٥٠٠ تقييم
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

const SERVICE_ICON = { haircut: Scissors, color: Palette, makeup: Brush, skin: Droplets }

export function Services({ services, onBookService }) {
  return (
    <section id="services" className="container-x scroll-mt-20 py-14">
      <SectionTitle
        eyebrow="خدماتنا"
        title="كل اللي محتاجاه في مكان واحد"
        sub="أسعار ومدة واضحة لكل خدمة، وبتختاري المختصة بنفسك."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => {
          const Icon = SERVICE_ICON[s.img] || Sparkles
          return (
            <motion.div key={s.id} {...fade} transition={{ ...fade.transition, delay: i * 0.06 }}>
              <Card className="h-full gap-0 overflow-hidden p-0 transition-shadow hover:shadow-lg">
                <div className="relative">
                  <img src={images[s.img]} alt={s.name} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                  <span className="absolute end-3 top-3 grid size-8 place-items-center rounded-full bg-card/90 text-primary shadow-sm backdrop-blur">
                    <Icon className="size-4" />
                  </span>
                </div>
                <CardHeader className="px-4 pt-4">
                  <CardTitle className="text-base">{s.name}</CardTitle>
                  <CardDescription className="text-xs leading-6">{s.desc}</CardDescription>
                </CardHeader>
                <CardContent className="px-4 pb-0">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Clock className="size-3.5" />{s.minutes} دقيقة</span>
                    <span className="text-sm font-bold text-foreground">{EGP(s.price)}</span>
                  </div>
                </CardContent>
                <CardFooter className="px-4 pb-4 pt-3">
                  <Button className="h-9 w-full text-xs" onClick={() => onBookService(s.id)}>
                    احجزي {s.name}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

export function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-20 bg-secondary/40 py-14">
      <div className="container-x">
        <SectionTitle eyebrow="الجاليري" title="لمحة من الصالون وشغلنا" sub="صور من المكان ومن شغل الفريق." />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {gallery.map((g, i) => (
            <motion.div key={i} {...fade} transition={{ ...fade.transition, delay: i * 0.04 }}>
              <Dialog>
                <DialogTrigger className="group block w-full overflow-hidden rounded-2xl ring-1 ring-border/60 focus:outline-none">
                  <img
                    src={g.src}
                    alt={g.alt}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </DialogTrigger>
                <DialogContent className="max-w-3xl p-2">
                  <DialogTitle className="sr-only">{g.alt}</DialogTitle>
                  <img src={g.src} alt={g.alt} className="w-full rounded-lg object-contain" />
                </DialogContent>
              </Dialog>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

const OFFERS = [
  { icon: BadgePercent, title: 'أول زيارة خصم ٢٠٪', text: 'على أي خدمة من خدمات الصالون، لأول مرة تزورينا.', tag: 'خصم ٢٠٪' },
  { icon: Gift, title: 'باقة العروسة', text: 'مكياج + تسريحة + عناية بالبشرة بسعر واحد، مع تجربة قبل اليوم الكبير.', tag: 'باقة' },
  { icon: Heart, title: '٤ جلسات عناية بسعر ٣', text: 'احجزي ٤ جلسات عناية بالبشرة وادفعي تمن ٣ — الجلسات صالحة شهرين.', tag: 'توفير' },
]

export function Offers() {
  return (
    <section id="offers" className="container-x scroll-mt-20 py-14">
      <SectionTitle eyebrow="العروض" title="عروض الشهر" sub="عروض سارية على الحجز من الموقع." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {OFFERS.map((o, i) => (
          <motion.div key={o.title} {...fade} transition={{ ...fade.transition, delay: i * 0.06 }}>
            <Card className="h-full border-primary/15 bg-gradient-to-br from-secondary/70 to-card">
              <CardHeader>
                <div className="mb-2 flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
                    <o.icon className="size-5" />
                  </span>
                  <Badge className="rounded-full">{o.tag}</Badge>
                </div>
                <CardTitle className="text-base">{o.title}</CardTitle>
                <CardDescription className="text-xs leading-6">{o.text}</CardDescription>
              </CardHeader>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export function Team({ staff, onBookStaff }) {
  return (
    <section id="team" className="scroll-mt-20 bg-secondary/40 py-14">
      <div className="container-x">
        <SectionTitle eyebrow="فريقنا" title="مختصات بتحب شغلهن" sub="كل واحدة ليها تخصصها، وتقدري تحجزي مع اللي يناسبك." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {staff.map((p, i) => (
            <motion.div key={p.id} {...fade} transition={{ ...fade.transition, delay: i * 0.06 }}>
              <Card className="h-full gap-0 overflow-hidden p-0">
                <img src={images[p.img]} alt={p.name} className="aspect-[3/4] w-full object-cover" loading="lazy" />
                <CardHeader className="px-4 pt-4">
                  <CardTitle className="text-base">{p.name}</CardTitle>
                  <CardDescription className="text-xs font-medium text-primary">{p.role}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 px-4">
                  <p className="text-xs leading-6 text-muted-foreground">{p.bio}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.map(t => (
                      <Badge key={t} variant="secondary" className="rounded-full text-[10px]">{t}</Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="px-4 pb-4">
                  <Button variant="outline" className="h-9 w-full text-xs" onClick={() => onBookStaff(p.id)}>
                    احجزي مع {p.name}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Reviews() {
  return (
    <section className="container-x py-14">
      <SectionTitle eyebrow="آراء العميلات" title="بيقولوا إيه عننا" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {REVIEWS.map((r, i) => (
          <motion.div key={r.n} {...fade} transition={{ ...fade.transition, delay: i * 0.05 }}>
            <Card className="h-full">
              <CardContent className="space-y-3 p-5">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className={cn('size-4', k < r.s ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground/30')} />
                  ))}
                </div>
                <p className="text-sm leading-7 text-muted-foreground">«{r.t}»</p>
                <p className="text-xs font-semibold">{r.n}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

const FAQ = [
  { q: 'إزاي أحجز موعد؟', a: 'اختاري الخدمة، بعدين المختصة، بعدين اليوم والساعة، واكتبي اسمك ورقم موبايلك. هيطلعلك كود حجز تقدري تتابعي بيه.' },
  { q: 'أقدر ألغي أو أعدّل الحجز؟', a: 'أيوه، من صفحة «حجوزاتي» اكتبي رقم الموبايل اللي حجزتي بيه، وهتلاقي حجوزاتك وتقدري تلغي.' },
  { q: 'الأسعار اللي على الموقع نهائية؟', a: 'الأسعار المعروضة هي أسعار الخدمة الأساسية. لو الشعر طويل جدًا أو محتاج علاج إضافي، المختصة هتقولك قبل ما تبدأ.' },
  { q: 'بتقبلوا كاش ولا فيزا؟', a: 'الحجز نفسه مجاني وأونلاين، والدفع في الصالون كاش أو فيزا.' },
  { q: 'هل المكان مناسب للأطفال؟', a: 'أيوه، فيه ركن انتظار مريح، وبنستقبل قص شعر أطفال.' },
]

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 bg-secondary/40 py-14">
      <div className="container-x grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionTitle eyebrow="أسئلة شائعة" title="أي حاجة محتاجة تعرفيها" sub="ولو في سؤال تاني، كلمينا على رقم الصالون." />
        <Accordion className="rounded-2xl bg-card px-4 ring-1 ring-border/60">
          {FAQ.map((f, i) => (
            <AccordionItem key={i} value={'q' + i}>
              <AccordionTrigger className="text-start text-sm font-semibold">{f.q}</AccordionTrigger>
              <AccordionContent className="text-xs leading-7 text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

export function Visit() {
  return (
    <section className="container-x py-14">
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="overflow-hidden p-0">
          <img src={images.hero} alt="الصالون" className="aspect-[16/9] w-full object-cover" loading="lazy" />
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">تعالي في ميعادك</CardTitle>
            <CardDescription className="text-xs leading-6">
              الحجز أونلاين بيوفر عليك الانتظار. اختاري الوقت اللي يناسبك وهنستناك.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              {HOURS.map(h => (
                <div key={h.d} className="flex items-center justify-between rounded-xl bg-muted/60 px-3 py-2 text-sm">
                  <span className="flex items-center gap-2 text-muted-foreground"><Clock className="size-4" />{h.d}</span>
                  <span className="font-semibold">{h.h}</span>
                </div>
              ))}
            </div>
            <a
              href={MAPS}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-xl border border-border px-3 py-3 text-sm transition-colors hover:bg-muted"
            >
              <span className="flex items-center gap-2 text-muted-foreground"><MapPin className="size-4" />مدينة نصر، القاهرة</span>
              <span className="flex items-center gap-1 text-xs font-semibold text-primary">افتحي الخريطة <ArrowLeft className="size-3.5" /></span>
            </a>
            <p className="text-[11px] text-muted-foreground">آخر موعد للاستقبال {fmtTime(SLOTS[SLOTS.length - 1])} — الأوقات المتاحة للحجز من {fmtTime(SLOTS[0])}.</p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

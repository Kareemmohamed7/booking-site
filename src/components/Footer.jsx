import { MapPin, Clock, Phone, Scissors, Camera, Send } from 'lucide-react'
import { HOURS } from '@/lib/store'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const MAPS = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('مدينة نصر القاهرة')

export default function Footer({ onSection }) {
  return (
    <footer className="mt-20 border-t border-border/70 bg-secondary/40">
      <div className="container-x grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground">
              <Scissors className="size-4" />
            </span>
            <span className="text-base font-bold">صالون لمسة</span>
          </div>
          <p className="text-sm leading-7 text-muted-foreground">
            صالون تجميل في القاهرة: قص وتصفيف، صبغات، مكياج، وعناية بالبشرة — بمواعيد مظبوطة وفريق متخصص.
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-bold">روابط سريعة</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {[['services', 'الخدمات'], ['gallery', 'الجاليري'], ['offers', 'العروض'], ['team', 'الفريق'], ['faq', 'أسئلة شائعة']].map(([id, label]) => (
              <li key={id}>
                <button onClick={() => onSection(id)} className="transition-colors hover:text-foreground">{label}</button>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-bold">المواعيد</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {HOURS.map(h => (
              <li key={h.d} className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-1.5"><Clock className="size-3.5" />{h.d}</span>
                <span>{h.h}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-bold">تواصل معنا</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <MapPin className="size-4 shrink-0" />
              <a href={MAPS} target="_blank" rel="noreferrer" className="transition-colors hover:text-foreground">
                مدينة نصر، القاهرة — افتحي الموقع على الخريطة
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 shrink-0" />
              <span className="ltr">0100 000 0000</span>
            </li>
          </ul>
          <div className="flex items-center gap-2 pt-1">
            <span className="grid size-9 place-items-center rounded-full bg-background text-muted-foreground ring-1 ring-border"><Camera className="size-4" /></span>
            <span className="grid size-9 place-items-center rounded-full bg-background text-muted-foreground ring-1 ring-border"><Send className="size-4" /></span>
          </div>
          <a href="#/book" className={cn(buttonVariants({ size: 'lg' }), 'mt-2 h-10 w-full text-sm')}>احجزي موعدك</a>
        </div>
      </div>

      <div className="border-t border-border/70">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-4 text-xs text-muted-foreground sm:flex-row">
          <p>© ٢٠٢٦ صالون لمسة — جميع الحقوق محفوظة.</p>
          <p>بيانات التواصل والصور لأغراض العرض التجريبي.</p>
        </div>
      </div>
    </footer>
  )
}

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, MessageCircle, Phone } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { useLanguage } from '@/contexts/LanguageContext'
import { useSiteSettings, settingString } from '@/hooks/useSiteSettings'
import { translate } from '@/lib/translations'
import type { CategoryRow } from '@/types/database.types'

/** Footer 100% BHY PHONE+ — aucune trace d'anciens projets */
export default function Footer() {
  const { lang } = useLanguage()
  const settings = useSiteSettings()
  const brand = translate(settings?.brand_name as any, lang, 'BHY PHONE+')
  const logoUrl = settingString(settings, 'logo_url')
  const whatsapp = settingString(settings, 'whatsapp_number')
  const phone = settingString(settings, 'phone')
  const address = translate(settings?.address as any, lang)
  const legal = settingString(settings, 'company_legal')
  const [cats, setCats] = useState<CategoryRow[]>([])

  useEffect(() => {
    supabase
      .from('categories').select('*')
      .eq('is_active', true).order('sort_order').limit(6)
      .then(({ data }) => setCats((data ?? []) as CategoryRow[]))
  }, [])

  return (
    <footer className="border-t border-border bg-card">
      <div className="container grid gap-10 py-14 md:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2.5">
            {logoUrl && <img src={logoUrl} alt={brand} className="h-12 w-12 rounded-full object-cover ring-2 ring-primary/40" />}
            <span className="font-display text-xl tracking-[0.18em]">{brand}</span>
          </Link>
          <p className="mt-3 text-sm text-muted-foreground">
            {translate({
              fr: 'Smartphones, informatique & accessoires des plus grandes marques — au cœur de Djerba Midoun.',
              en: 'Smartphones, computers & accessories from top brands — in the heart of Djerba Midoun.',
              ar: 'هواتف وإعلاميات وإكسسوارات من أكبر العلامات — في قلب جربة ميدون.',
            }, lang)}
          </p>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            {translate({ fr: 'Boutique', en: 'Shop', ar: 'المتجر' }, lang)}
          </p>
          <ul className="space-y-2 text-sm">
            {cats.map((c) => (
              <li key={c.id}>
                <Link className="transition hover:text-primary" to={`/category/${c.slug}`}>
                  {translate(c.name_translations, lang)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            {translate({ fr: 'Informations', en: 'Information', ar: 'معلومات' }, lang)}
          </p>
          <ul className="space-y-2 text-sm">
            <li><Link className="transition hover:text-primary" to="/about">{translate({ fr: 'À propos', en: 'About us', ar: 'من نحن' }, lang)}</Link></li>
            <li><Link className="transition hover:text-primary" to="/contact">{translate({ fr: 'Contact', en: 'Contact', ar: 'اتصل بنا' }, lang)}</Link></li>
            <li><Link className="transition hover:text-primary" to="/wishlist">Wishlist</Link></li>
            <li><Link className="transition hover:text-primary" to="/cart">{translate({ fr: 'Panier', en: 'Cart', ar: 'السلة' }, lang)}</Link></li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            {translate({ fr: 'Contact', en: 'Contact', ar: 'اتصل بنا' }, lang)}
          </p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {whatsapp && <li className="flex items-center gap-2"><MessageCircle className="h-4 w-4 text-primary" aria-hidden /> {whatsapp}</li>}
            {phone && <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" aria-hidden /> {phone}</li>}
            {address && <li className="flex items-start gap-2"><MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden /> {address}</li>}
          </ul>
        </div>
      </div>

      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © 2026 {brand} — {legal}
      </div>
    </footer>
  )
}